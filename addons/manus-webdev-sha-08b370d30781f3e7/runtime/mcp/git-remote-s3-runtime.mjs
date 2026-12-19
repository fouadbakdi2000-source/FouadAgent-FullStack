#!/usr/bin/env node
// 终端侧 git-remote-s3 wrapper：沙箱内终端直接对迁入的 s3:// 仓库跑 `git fetch` /
// `git push` 时，由 $HOME/.local/bin/git-remote-s3 shim 调起本脚本。
//
// 行为边界：
// - 只对配置了本地 `manus.s3CredentialConfig` 且目标 URL 匹配 `remote.origin.url` 的
//   仓库经 sandbox loopback（POST /v1/addon-runtime/credentials）现取短效 STS 凭据，
//   注入子进程环境变量后执行真正的 git-remote-s3；凭据永不落盘、不进 shell env 或输出。
// - 非 Manus 接线仓库或指向其他 s3:// URL 的命令原样透传给真正的 git-remote-s3。
import { execFileSync, spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import { fileURLToPath } from 'node:url'

const RUNTIME_GIT_CREDENTIAL_SCHEMA = 'manus.webdev.runtime_git_credential/v1'
const WRAPPER_SHIM_MARKER = '# manus-webdev-git-remote-s3-wrapper'
const FETCH_TIMEOUT_MS = 20 * 1000
const FALLBACK_BIN_DIRS = ['/opt/manus-git-s3/bin', '/usr/local/bin', '/usr/bin', '/bin']
const OBJECT_ID = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/u
const SHALLOW_HISTORY_REPAIR =
  'To repair it, fetch the missing commits from the repository they came from (`git fetch --unshallow URL BRANCH`). ' +
  'If that history is unavailable or must not be imported, keep the files and drop the incomplete commits instead: ' +
  '`git reset --soft origin/main`, make a normal commit, and tell the user its commit ID differs from the imported one. ' +
  'Do not edit files under .git and do not force-push.'
const CONFLICTING_AWS_ENV_KEYS = [
  'AWS_PROFILE',
  'AWS_DEFAULT_PROFILE',
  'AWS_SHARED_CREDENTIALS_FILE',
  'AWS_CONFIG_FILE',
  'AWS_CONTAINER_CREDENTIALS_RELATIVE_URI',
  'AWS_CONTAINER_CREDENTIALS_FULL_URI',
  'AWS_WEB_IDENTITY_TOKEN_FILE',
  'AWS_ROLE_ARN',
  'AWS_ROLE_SESSION_NAME',
  'AWS_ENDPOINT_URL',
  'AWS_ENDPOINT_URL_S3',
]

await main()

async function main() {
  const remoteArgs = process.argv.slice(2)
  const realBinary = resolveRealGitRemoteS3()
  if (!realBinary) {
    process.stderr.write('[manus-git] Real git-remote-s3 binary was not found on PATH.\n')
    process.exit(127)
  }

  const baseEnv = { ...process.env }
  delete baseEnv.MANUS_GIT_REMOTE_S3_SHIM

  const remoteUrl = remoteArgs[1]
  const parsedRemote = remoteUrl ? parseS3GitUrl(remoteUrl) : undefined
  if (!parsedRemote) {
    runRealAndExit(realBinary, remoteArgs, baseEnv)
    return
  }

  const configPath = readLocalGitConfig('manus.s3CredentialConfig')
  if (!configPath) {
    runRealAndExit(realBinary, remoteArgs, baseEnv)
    return
  }

  const originUrl = readLocalGitConfig('remote.origin.url')
  const parsedOrigin = originUrl ? parseS3GitUrl(originUrl) : undefined
  if (!parsedOrigin || !sameS3Target(parsedRemote, parsedOrigin)) {
    runRealAndExit(realBinary, remoteArgs, baseEnv)
    return
  }

  const config = readConfig(configPath)
  if (!config) {
    process.stderr.write('[manus-git] S3 Git credential configuration is invalid or unreadable.\n')
    process.exit(1)
  }

  const credential = await mintS3Credential(config, parsedRemote)
  if (!credential) {
    process.exit(1)
  }

  const childEnv = { ...baseEnv }
  for (const key of CONFLICTING_AWS_ENV_KEYS) {
    delete childEnv[key]
  }
  childEnv.AWS_ACCESS_KEY_ID = credential.s3.accessKeyId
  childEnv.AWS_SECRET_ACCESS_KEY = credential.s3.secretAccessKey
  childEnv.AWS_SESSION_TOKEN = credential.s3.sessionToken
  childEnv.AWS_DEFAULT_REGION = credential.s3.region
  childEnv.AWS_REGION = credential.s3.region
  childEnv.AWS_EC2_METADATA_DISABLED = 'true'
  // Isolate botocore from user-configured ~/.aws/config (e.g. R2/MinIO endpoint_url)
  // and ~/.aws/credentials so Manus STS requests never go to third-party endpoints.
  childEnv.AWS_CONFIG_FILE = '/dev/null'
  childEnv.AWS_SHARED_CREDENTIALS_FILE = '/dev/null'
  childEnv.AWS_IGNORE_CONFIGURED_ENDPOINT_URLS = 'true'

  const shallowCommits = readRecordedShallowCommits()
  if (shallowCommits.size > 0) {
    runRealWithShallowPushGuard(realBinary, remoteArgs, childEnv, shallowCommits)
    return
  }

  runRealAndExit(realBinary, remoteArgs, childEnv)
}

function superviseRealChild(child, cleanup = () => {}, refused = () => false) {
  const signalHandlers = new Map()
  for (const signal of ['SIGINT', 'SIGTERM']) {
    const handler = () => {
      try {
        child.kill(signal)
      } catch {
        // Ignore already-exited child.
      }
    }
    signalHandlers.set(signal, handler)
    process.on(signal, handler)
  }
  const finish = (code, signal) => {
    cleanup()
    for (const [name, handler] of signalHandlers) {
      process.removeListener(name, handler)
    }
    // Remove our forwarding handlers before re-raising: otherwise the wrapper
    // catches its own signal and can stay alive with the helper's stdin open.
    if (signal && !refused()) {
      process.kill(process.pid, signal)
      return
    }
    process.exit(refused() ? 1 : code ?? 1)
  }
  child.once('error', () => {
    if (!refused()) process.stderr.write('[manus-git] Failed to start git-remote-s3.\n')
    finish(127)
  })
  child.once('exit', finish)
}

function runRealAndExit(binary, args, env) {
  const child = spawn(binary, args, { stdio: 'inherit', env })
  superviseRealChild(child)
}

function runRealWithShallowPushGuard(binary, args, env, shallowCommits) {
  const child = spawn(binary, args, { stdio: ['pipe', 'inherit', 'inherit'], env })
  let aborted = false
  child.stdin.on('error', () => {
    // Ignore EPIPE if child exits early.
  })

  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity })
  const cleanup = () => {
    rl.close()
    process.stdin.pause()
    child.stdin.destroy()
  }
  superviseRealChild(child, cleanup, () => aborted)
  rl.on('line', line => {
    if (aborted) return
    if (line.startsWith('push ')) {
      const spec = line.slice('push '.length)
      const colon = spec.indexOf(':')
      const rawSrc = (colon >= 0 ? spec.slice(0, colon) : spec).replace(/^\+/u, '').trim()
      if (rawSrc) {
        const boundaries = findShallowBoundaries(rawSrc, shallowCommits)
        if (boundaries.length > 0) {
          aborted = true
          const others = boundaries.length > 1 ? ` (and ${boundaries.length - 1} more)` : ''
          process.stderr.write(
            `[manus-git] Push refused: the history being pushed is shallow. Commit ${boundaries[0]}${others} is a shallow boundary, ` +
              'so its parent commits are missing from this repository and a version saved from it may not be restorable in a new sandbox. ' +
              'Nothing was pushed; working files, HEAD and local commits are unchanged. ' +
              `${SHALLOW_HISTORY_REPAIR} Then push again.\n`,
          )
          cleanup()
          try {
            child.kill('SIGTERM')
          } catch {
            // Ignore already-exited child.
          }
          return
        }
      }
    }
    child.stdin.write(`${line}\n`)
  })
  rl.on('close', () => {
    if (!aborted && !child.stdin.destroyed) {
      child.stdin.end()
    }
  })
}

function gitBinaryPath() {
  return fs.existsSync('/usr/bin/git') ? '/usr/bin/git' : 'git'
}

function readRecordedShallowCommits() {
  try {
    const shallowPath = execFileSync(gitBinaryPath(), ['rev-parse', '--path-format=absolute', '--git-path', 'shallow'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 5_000,
      env: {
        ...process.env,
        GIT_CONFIG_NOSYSTEM: '1',
        GIT_CONFIG_GLOBAL: '/dev/null',
        GIT_TERMINAL_PROMPT: '0',
      },
    }).trim()
    if (!shallowPath) return new Set()
    const text = fs.readFileSync(shallowPath, 'utf8')
    return new Set(text.split('\n').map(line => line.trim()).filter(line => OBJECT_ID.test(line)))
  } catch {
    return new Set()
  }
}

function findShallowBoundaries(rev, shallowCommits) {
  try {
    const stdout = execFileSync(gitBinaryPath(), ['rev-list', '--max-parents=0', rev, '--'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 10_000,
      env: {
        ...process.env,
        GIT_CONFIG_NOSYSTEM: '1',
        GIT_CONFIG_GLOBAL: '/dev/null',
        GIT_TERMINAL_PROMPT: '0',
      },
    })
    return stdout.split('\n').map(line => line.trim()).filter(sha => shallowCommits.has(sha))
  } catch {
    // Fail closed if a shallow file exists but rev-list cannot inspect the source ref.
    return [...shallowCommits].slice(0, 1)
  }
}

function resolveRealGitRemoteS3() {
  const selfPaths = new Set()
  const addSelf = target => {
    if (!target) return
    selfPaths.add(target)
    try {
      selfPaths.add(fs.realpathSync(target))
    } catch {
      // Ignore missing path.
    }
  }
  addSelf(fileURLToPath(import.meta.url))
  addSelf(process.env.MANUS_GIT_REMOTE_S3_SHIM)
  addSelf(path.join(os.homedir(), '.local', 'bin', 'git-remote-s3'))

  const seenDirs = new Set()
  const dirs = [
    ...(process.env.PATH ? process.env.PATH.split(path.delimiter) : []),
    ...FALLBACK_BIN_DIRS,
  ]
  for (const rawDir of dirs) {
    const dir = rawDir.trim()
    if (!dir || seenDirs.has(dir)) continue
    seenDirs.add(dir)
    const candidate = path.join(dir, 'git-remote-s3')
    if (selfPaths.has(candidate)) continue
    try {
      fs.accessSync(candidate, fs.constants.X_OK)
      const stat = fs.statSync(candidate)
      if (!stat.isFile()) continue
      const real = fs.realpathSync(candidate)
      if (selfPaths.has(real)) continue
      if (isWrapperShim(real)) continue
      return candidate
    } catch {
      // Not present or not executable in this directory.
    }
  }
  return undefined
}

function isWrapperShim(filePath) {
  try {
    const fd = fs.openSync(filePath, 'r')
    try {
      const buf = Buffer.allocUnsafe(256)
      const bytes = fs.readSync(fd, buf, 0, buf.length, 0)
      return buf.subarray(0, bytes).toString('utf8').includes(WRAPPER_SHIM_MARKER)
    } finally {
      fs.closeSync(fd)
    }
  } catch {
    return false
  }
}

function readLocalGitConfig(key) {
  const gitBinary = fs.existsSync('/usr/bin/git') ? '/usr/bin/git' : 'git'
  try {
    const stdout = execFileSync(gitBinary, ['config', '--local', '--get', key], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 5_000,
      env: {
        ...process.env,
        GIT_CONFIG_NOSYSTEM: '1',
        GIT_CONFIG_GLOBAL: '/dev/null',
        GIT_TERMINAL_PROMPT: '0',
      },
    })
    return stdout.trim() || undefined
  } catch {
    return undefined
  }
}

function parseS3GitUrl(value) {
  let url
  try {
    url = new URL(value)
  } catch {
    return undefined
  }
  if (
    url.protocol !== 's3:' ||
    url.username ||
    url.password ||
    url.port ||
    url.search ||
    url.hash ||
    !/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/i.test(url.hostname)
  ) {
    return undefined
  }
  const normalizedPath = url.pathname.replace(/^\/+|\/+$/gu, '')
  if (!normalizedPath || normalizedPath.split('/').some(part => part === '.' || part === '..')) {
    return undefined
  }
  return {
    host: url.hostname.toLowerCase(),
    path: normalizedPath,
  }
}

function sameS3Target(left, right) {
  return left.host === right.host && left.path === right.path
}

function readConfig(target) {
  let value
  try {
    value = JSON.parse(fs.readFileSync(target, 'utf8'))
  } catch {
    return undefined
  }
  if (
    !value ||
    typeof value !== 'object' ||
    typeof value.runtime_api !== 'string' ||
    !/^https?:\/\//u.test(value.runtime_api) ||
    typeof value.addon_id !== 'string' ||
    !value.addon_id ||
    typeof value.provider_id !== 'string' ||
    !value.provider_id ||
    typeof value.resource_id !== 'string' ||
    !value.resource_id ||
    value.resource_id.length > 128
  ) {
    return undefined
  }
  return value
}

function isNonEmptySingleLine(value) {
  return typeof value === 'string' && value.length > 0 && !/[\r\n\0]/u.test(value)
}

function isValidS3RuntimeCredential(body, expectedTarget) {
  if (
    !body ||
    typeof body !== 'object' ||
    body.schema !== RUNTIME_GIT_CREDENTIAL_SCHEMA ||
    typeof body.remoteUrl !== 'string' ||
    typeof body.expiresAt !== 'string' ||
    !body.s3 ||
    typeof body.s3 !== 'object'
  ) {
    return false
  }
  const expiresAtMs = Date.parse(body.expiresAt)
  if (!Number.isFinite(expiresAtMs) || expiresAtMs <= Date.now()) {
    return false
  }
  const actualTarget = parseS3GitUrl(body.remoteUrl)
  if (!actualTarget || !sameS3Target(actualTarget, expectedTarget)) {
    return false
  }
  return (
    isNonEmptySingleLine(body.s3.accessKeyId) &&
    isNonEmptySingleLine(body.s3.secretAccessKey) &&
    isNonEmptySingleLine(body.s3.sessionToken) &&
    isNonEmptySingleLine(body.s3.region)
  )
}

async function mintS3Credential(target, s3Target) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
  try {
    const response = await fetch(
      `${target.runtime_api.replace(/\/+$/u, '')}/v1/addon-runtime/credentials`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          addon_id: target.addon_id,
          provider_id: target.provider_id,
          resource_id: target.resource_id,
          kind: 'git',
          context: {
            protocol: 's3',
            host: s3Target.host,
            path: s3Target.path,
          },
        }),
        signal: controller.signal,
      },
    )
    if (!response.ok) {
      controller.abort()
      process.stderr.write(`[manus-git] S3 Git credential request failed (HTTP ${response.status}).\n`)
      return undefined
    }
    const body = await response.json()
    if (!isValidS3RuntimeCredential(body, s3Target)) {
      process.stderr.write('[manus-git] Runtime returned an invalid or mismatched S3 Git credential.\n')
      return undefined
    }
    return body
  } catch (error) {
    const reason = controller.signal.aborted
      ? 'timed out'
      : error instanceof SyntaxError
        ? 'returned invalid JSON'
        : 'could not be reached'
    process.stderr.write(`[manus-git] S3 Git credential service ${reason}.\n`)
    return undefined
  } finally {
    clearTimeout(timer)
  }
}
