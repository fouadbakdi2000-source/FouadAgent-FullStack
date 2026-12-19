// A Godot Web export boots only if the shell's inline script loads the engine
// script, constructs the engine and starts it, without throwing first. The
// exporter accepts any custom HTML shell, so check the exported (and the
// sharing-decorated) page before Preview or a release reports a game that can
// never leave its loading screen.

const ENGINE_SCRIPT = /(?:^|[^\w.$/-]|\.\/)index\.js\b/
const ENGINE_CREATE = /\bnew\s+(?:(?:window|globalThis|self)\s*\.\s*)?Engine\s*\(/
const ENGINE_START = /\.\s*startGame\s*\(/
const SCRIPT = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi
const JAVASCRIPT_TYPES = new Set(['', 'text/javascript', 'application/javascript', 'module'])
// document.getElementById('id') or document.querySelector('#id'), optionally followed by a
// direct member access (`?.` and other guarded forms are not member accesses).
const LOOKUP = /\bdocument\s*\.\s*(?:getElementById\s*\(\s*(["'`])([^"'`\\$]+)\1\s*\)|querySelector\s*\(\s*(["'`])#([\w-]+)\3\s*\))(\s*\.\s*([A-Za-z_$][\w$]*))?/g
// `const name = ` immediately before a lookup binds the node to a variable.
const BINDING = /\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*$/
// Only a lookup that ends the initializer binds the node itself; `lookup || fallback`,
// `lookup ?? fallback`, `lookup ? a : b` and `lookup?.member` bind something else.
const BOUND_LOOKUP_END = /^[ \t]*(?:[;,\r\n}]|$)/
// Strings and trailing `//` comments, matched in source order. Quoted strings stay on one
// line, so an apostrophe in a comment or a quote in a regex literal can only mispair locally.
const LEXEME = /'(?:\\[\s\S]|[^'\\\n])*'|"(?:\\[\s\S]|[^"\\\n])*"|`(?:\\[\s\S]|[^`\\])*`|\/\/[^\n]*/g
const SAFE_ID = /^[A-Za-z_][\w:.-]{0,63}$/
const SAFE_PROPERTY = /^[A-Za-z_$][\w$]{0,63}$/
const SAFE_PATH = /^(?!.*\.\.)[A-Za-z0-9_][\w./-]{0,127}$/
const LOADER_ID = /^(?:loading|loader|splash|status)(?:-(?:overlay|screen))?$/i
const STYLE = /<style\b([^>]*)>([\s\S]*?)<\/style\s*>/gi
// Consume whole quoted attribute values: a data-src or src= inside another attribute is not a request.
const TAG = /<([a-z][\w:-]*)(?=[\s/>])((?:[^>"']|"[^"]*"|'[^']*')*)>/gi
const ATTRIBUTE = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g
const BOOT_FIX = "keep the runtime loading-shell.html boot sequence: load the engine script from '$GODOT_URL', create `new Engine({ ...config, canvas })` and `await engine.startGame({ onProgress })`"
const SHELL = "the project's custom HTML shell (export_presets.cfg custom_html_shell, usually web/loading.html)"
const FILE_FIX = 'inline small custom resources, upload them to project storage and use the returned /manus-storage/<key> path, or remove the reference; ' +
  'leave index.wasm and index.pck to the platform loader'
export const GAME_LOADING_SCREEN_RECOVERY = `Fix ${SHELL} and rebuild: ${BOOT_FIX}; ` +
  "treat decorative nodes as optional (`const node = document.getElementById('id'); if (node) ...`) or restore the element with that id. " +
  `Keep a working hidden state when restyling the loader (for example, #loading[hidden] { display: none; }); ${FILE_FIX}. ` +
  'Rebuilding without changing the shell will fail the same way.'

function describe(issue, shared) {
  if (issue.kind === 'engine_script') return "it never loads the Godot engine script (index.js, the exported '$GODOT_URL')"
  if (issue.kind === 'engine_create') return 'it never creates the engine with `new Engine(config)`'
  if (issue.kind === 'engine_start') return 'it never calls `engine.startGame(...)`'
  if (issue.kind === 'hidden_overridden') {
    if (!issue.id) {
      return 'its CSS gives an element an explicit display that overrides the hidden attribute the boot script uses to hide it, ' +
        'so that element stays over the game after it starts; add an `#id[hidden] { display: none; }` rule for it'
    }
    return `its CSS gives #${issue.id} an explicit display that overrides the hidden attribute the boot script uses to hide it, ` +
      `so #${issue.id} stays over the game after it starts; add \`#${issue.id}[hidden] { display: none; }\` ` +
      '(the runtime loading-shell.html keeps `#loading[hidden], [hidden] { display: none; }`)'
  }
  if (issue.kind === 'missing_file') {
    if (!issue.path) return `it requests a file next to the page that the build output does not contain; ${FILE_FIX}`
    return (issue.prefix
      ? `it requests files starting with ./${issue.path}, but the build output has none`
      : `it requests ./${issue.path}, which the build output does not contain`) + `; ${FILE_FIX}`
  }
  if (!issue.id) {
    return 'its boot script dereferences an element id the page does not contain' +
      (shared ? ' after Game sharing replaced its <title> and <link rel="icon"> tags' : '') +
      '; null-check every element lookup in the boot script or restore the element'
  }
  const access = issue.property ? `.${issue.property}` : ''
  return `its boot script reads document.getElementById('${issue.id}')${access} without a null check, but the page has no element with id="${issue.id}"` +
    (shared ? ' after Game sharing replaced its <title> and <link rel="icon"> tags' : '') +
    `; guard it (const node = document.getElementById('${issue.id}'); if (node) ...) or restore the element`
}

function boundedIssues(issues) {
  const result = []
  for (const issue of Array.isArray(issues) ? issues.slice(0, 8) : []) {
    if (['engine_script', 'engine_create', 'engine_start'].includes(issue?.kind)) result.push({ kind: issue.kind })
    else if (issue?.kind === 'missing_element' || issue?.kind === 'hidden_overridden') {
      // An id that cannot be echoed safely still reports the right problem, without the id.
      if (typeof issue.id === 'string' && SAFE_ID.test(issue.id)) {
        result.push({ kind: issue.kind, id: issue.id, ...(issue.kind === 'missing_element' && typeof issue.property === 'string' && SAFE_PROPERTY.test(issue.property) ? { property: issue.property } : {}) })
      } else if (!result.some(seen => seen.kind === issue.kind && !seen.id)) result.push({ kind: issue.kind })
    } else if (issue?.kind === 'missing_file') {
      if (typeof issue.path === 'string' && SAFE_PATH.test(issue.path)) result.push({ kind: issue.kind, path: issue.path, ...(issue.prefix === true ? { prefix: true } : {}) })
      else if (!result.some(seen => seen.kind === issue.kind && !seen.path)) result.push({ kind: issue.kind })
    }
  }
  return result.length ? result : [{ kind: 'engine_start' }]
}

/** Only fixed templates and validated identifiers reach the message, so it may cross the release diagnostic boundary. */
export class GameLoadingScreenError extends Error {
  constructor(issues, { shared = false } = {}) {
    const bounded = boundedIssues(issues)
    super(`Game loading screen cannot start the game: ${bounded.map(issue => describe(issue, shared === true)).join('; ')}. ` +
      `Fix ${SHELL} and rebuild; ${BOOT_FIX}.`)
    this.name = 'GameLoadingScreenError'
    this.code = 'game_loading_screen_invalid'
    this.issues = bounded
    this.shared = shared === true
    this.recovery = GAME_LOADING_SCREEN_RECOVERY
  }
}

function inlineScripts(html) {
  const scripts = []
  for (const [, attributes, body] of html.matchAll(SCRIPT)) {
    if (/(?:^|\s)src\s*=/i.test(attributes)) continue
    const type = /(?:^|\s)type\s*=\s*(["']?)([^"'\s>]*)\1/i.exec(attributes)?.[2]?.toLowerCase() ?? ''
    if (JAVASCRIPT_TYPES.has(type)) scripts.push(body.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, ''))
  }
  return scripts
}

// Ids assigned anywhere in the page, including markup built by script and
// `.id =` / setAttribute('id', ...) assignments, count as present.
function declaredIds(html) {
  const ids = new Set()
  for (const match of html.matchAll(/(?<![\w-])id\s*=\s*(?:(["'`])([^"'`]*)\1|([^\s"'`>]+))/gi)) ids.add(match[2] ?? match[3])
  for (const match of html.matchAll(/setAttribute\s*\(\s*["'`]id["'`]\s*,\s*(["'`])([^"'`]*)\1/g)) ids.add(match[2])
  return ids
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

// A node bound to `name` is dereferenced unguarded when the script reads `name.member`
// and never null-checks `name` (`if (name)`, `name &&`, `name?.`, `!name`, `name == null`, ...).
// `code` is the script with string literals blanked, so prose never reads as a member access.
function unguardedMember(code, name) {
  const variable = escapeRegExp(name)
  const guard = new RegExp(`(?<![\\w$.])${variable}\\s*(?:\\?|&&|\\|\\||[!=]==?)|!\\s*${variable}(?![\\w$])|\\b(?:if|while)\\s*\\(\\s*${variable}\\s*\\)`)
  if (guard.test(code)) return undefined
  return new RegExp(`(?<![\\w$.])${variable}\\s*\\.\\s*([A-Za-z_$][\\w$]*)`).exec(code)?.[1]
}

function pageElements(page) {
  const elements = []
  const markup = page.replace(SCRIPT, '<script$1></script>').replace(STYLE, '')
    .replace(/<(template|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '')
  for (const [, name, raw] of markup.matchAll(TAG)) {
    const attrs = new Map()
    for (const [, key, double, single, bare] of raw.matchAll(ATTRIBUTE)) {
      if (!attrs.has(key.toLowerCase())) attrs.set(key.toLowerCase(), double ?? single ?? bare ?? '')
    }
    elements.push({ tag: name.toLowerCase(), attrs })
  }
  return elements
}

// Only decide the simple display cascade we can prove. Complex selectors/conditional
// rules that might hide the node are left to the browser, never grounds for rejection.
function displayRules(page) {
  const rules = []
  for (const [, attrs, body] of page.replace(SCRIPT, '').matchAll(STYLE)) {
    if (/@import\b/i.test(body)) return []
    const conditionalSheet = /(?:^|\s)(?:media|disabled|type)\b/i.test(attrs)
    const css = body.replace(/\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, ' ')
    let depth = 0, start = 0, selector = ''
    for (const brace of css.matchAll(/[{}]/g)) {
      const text = css.slice(start, brace.index).trim()
      start = brace.index + 1
      if (brace[0] === '{') { selector = text; depth++; continue }
      depth--
      if (selector) for (const entry of selector.split(',')) rules.push({ selector: entry.trim(), declarations: text, conditional: conditionalSheet || depth !== 0 })
      selector = ''
    }
  }
  return rules
}

function hiddenOverridden(element, rules) {
  const id = element.attrs.get('id')
  const key = '#' + id
  const tagPrefix = new RegExp(`^${escapeRegExp(element.tag)}(?=[#\\[])`, 'i')
  let winner = -1, visible = false, uncertain = false
  function apply(declarations, rank, conditional) {
    // An applicable fade/visibility rule is enough to make a stuck overlay unproven.
    if (/(?:^|;)\s*(?:visibility\s*:\s*(?:hidden|collapse)|content-visibility\s*:\s*hidden|opacity\s*:\s*(?:0+(?:\.0+)?|\.0+)%?)\s*(?:!\s*important\s*)?(?=;|$)/i.test(declarations)) uncertain = true
    for (const [, value, important] of declarations.matchAll(/(?:^|;)\s*display\s*:\s*([^;!]+?)\s*(!\s*important\s*)?(?=;|$)/gi)) {
      const score = rank + (important ? 100 : 0)
      const shows = /^(?:grid|inline-grid|flex|inline-flex|block|inline-block|inline|table|contents)$/i.test(value.trim())
      if (conditional || rank < 0) { if (!shows) uncertain = true; continue }
      if (score >= winner) { winner = score; visible = shows }
    }
  }
  for (const { selector, declarations, conditional } of rules) {
    const subject = selector.replace(tagPrefix, '')
    const typed = subject !== selector ? 1 : 0
    // Descendants of this id and pseudo-elements cannot be the loader itself.
    if (selector.includes('::') || selector.startsWith(key + ' ') || selector.startsWith(key + '>')) continue
    if (subject === key) apply(declarations, 10 + typed, conditional)
    else if (subject === key + '[hidden]' || subject === '[hidden]' + key) apply(declarations, 12 + typed, conditional)
    else if (subject === '[hidden]' || subject === '*[hidden]') apply(declarations, 2 + typed, conditional)
    else if (/^\.[\w-]+$/.test(selector) && !(element.attrs.get('class') ?? '').split(/\s+/).includes(selector.slice(1))) continue
    else if (/^[a-z][\w-]*$/i.test(selector) && selector.toLowerCase() !== element.tag) continue
    else if (!/^#[\w-]+(?:\[hidden\])?$/.test(subject)) apply(declarations, -1, true)
  }
  apply(element.attrs.get('style') ?? '', 50, false)
  return visible && !uncertain
}

// Restrict script references to file loads, not arbitrary './...' strings, navigation
// or API routes. Recognize a literal fetch, a const used by fetch, and a literal
// prefix passed to a chunk loader inside an engine-fetch override. Never run JS.
function scriptFileReferences(script, add) {
  // This is a best-effort check of inline boot code, not a JS bundler.
  if (script.length > 128 * 1024) return
  const code = script.replace(LEXEME, token => ' '.repeat(token.length))
  const fetchers = ['fetch']
  for (const [, alias] of code.matchAll(/\bconst\s+([\w$]+)\s*=\s*(?:window|globalThis)\.fetch\.bind\(\s*(?:window|globalThis)\s*\)/g)) fetchers.push(escapeRegExp(alias))
  const call = `(?<![\\w$.])(?:(?:window|globalThis)\\s*\\.\\s*)?(?:${fetchers.join('|')})\\s*\\(\\s*`
  const direct = new RegExp(call + '$')
  const fetchArguments = text => new Set(Array.from(text.matchAll(new RegExp(call + '([\\w$]+)\\s*[,)]', 'g')), match => match[1]))
  const used = fetchArguments(code)
  const chunkLoaders = new Set()
  // A bound helper takes a prefix as its first parameter and fetches either
  // prefix + suffix directly, or a local filename constructed from that prefix.
  if (/\b(?:window|globalThis)\.fetch\s*=/.test(code)) {
    const helpers = /\bconst\s+([\w$]+)\s*=\s*\(\s*([\w$]+)\s*,[^(){};]*\)\s*=>\s*\{/g
    for (const def of code.matchAll(helpers)) {
      const start = def.index + def[0].length
      let end = start, depth = 1
      while (end < code.length && depth) { if (code[end] === '{') depth++; if (code[end++] === '}') depth-- }
      const body = code.slice(start, end), param = escapeRegExp(def[2])
      const args = fetchArguments(body)
      const assembled = new RegExp('\\bconst\\s+([\\w$]+)\\s*=\\s*`\\$\\{\\s*' + param + '\\s*\\}', 'g')
      if (new RegExp(call + param + '\\s*\\+').test(body) ||
          Array.from(script.slice(start, end).matchAll(assembled)).some(match => args.has(match[1]))) chunkLoaders.add(def[1])
    }
  }
  for (const match of script.matchAll(LEXEME)) {
    const literal = match[0]
    if (!literal.slice(1).startsWith('./') || literal.includes('\\')) continue
    const before = code.slice(Math.max(0, match.index - 160), match.index)
    const tail = script.slice(match.index + literal.length, match.index + literal.length + 160)
    const value = literal.slice(1, -1)
    const callee = /(?<![\w$.])([\w$]+)\s*\(\s*$/.exec(before)?.[1]
    if (chunkLoaders.has(callee) && /^\s*,\s*[1-9]\d*\s*[,)]/.test(tail)) {
      add(value, true, true)
      continue
    }
    const binding = BINDING.exec(before)?.[1]
    if (!(direct.test(before) && /^\s*[,)]/.test(tail)) && !(binding && BOUND_LOOKUP_END.test(tail) && used.has(binding))) continue
    const dynamic = literal.startsWith('`') ? value.indexOf('${') : -1
    add(dynamic < 0 ? value : value.slice(0, dynamic), dynamic >= 0, true)
  }
}

function missingPageFiles(elements, scripts, files, remappedFiles) {
  // A nontrivial <base href> changes where all relative references resolve.
  if (elements.some(({ tag, attrs }) => tag === 'base' && attrs.has('href') && !['', '.', './'].includes(attrs.get('href')))) return []
  const inventory = new Set(files), remapped = new Set(remappedFiles), issues = new Map()
  function add(reference, prefix = false, fetched = false) {
    if (!reference) return
    const path = reference.trim().split(/[?#]/)[0].replace(/^(?:\.\/)+/, '')
    if (!SAFE_PATH.test(path) || /(?:^|\/)\.\//.test(path) || path.endsWith('/') || path.includes('//') || (!prefix && !/\.[a-z0-9]+$/i.test(path))) return
    if (path.startsWith('__manus__/') || path.startsWith('manus-storage/')) return // Virtual routes, not export files.
    if (fetched && remapped.has(path)) return // The publish shim remaps fetch(), not HTML attributes.
    if (prefix ? files.some(file => file.startsWith(path)) : inventory.has(path)) return
    issues.set(`${prefix}:${path}`, { kind: 'missing_file', path, ...(prefix ? { prefix: true } : {}) })
  }
  for (const { tag, attrs } of elements) {
    // A missing decoration, stylesheet or preload does not prevent the engine from starting.
    if (tag === 'script' && JAVASCRIPT_TYPES.has((attrs.get('type') ?? '').trim().toLowerCase())) add(attrs.get('src'))
  }
  for (const script of scripts) scriptFileReferences(script, add)
  return [...issues.values()]
}

/** Returns the startup contract violations of an exported Godot index.html. */
export function godotLoadingScreenIssues(html, { files, remappedFiles = [] } = {}) {
  const page = String(html).replace(/<!--[\s\S]*?-->/g, '')
  const scripts = inlineScripts(page)
  const boot = scripts.filter(script => ENGINE_CREATE.test(script) || ENGINE_START.test(script))
  const issues = []
  if (!ENGINE_SCRIPT.test(page)) issues.push({ kind: 'engine_script' })
  if (!boot.some(script => ENGINE_CREATE.test(script))) issues.push({ kind: 'engine_create' })
  if (!boot.some(script => ENGINE_START.test(script))) issues.push({ kind: 'engine_start' })
  // Only a throw inside the boot script stops the engine. An id is reported
  // when every lookup of it dereferences the result directly, either in place
  // or through an unguarded variable binding (`const bar = ...; bar.firstChild`),
  // so a lookup that is null-checked anywhere (`if (document.getElementById(id))`) passes.
  const lookups = new Map()
  const hidden = new Set(), otherwiseHidden = new Set()
  for (const script of boot) {
    const code = script.replace(LEXEME, token => token.startsWith('//') ? '' : '""')
    for (const match of script.matchAll(LOOKUP)) {
      const id = match[2] ?? match[4]
      const bindsNode = !match[5] && BOUND_LOOKUP_END.test(script.slice(match.index + match[0].length))
      const binding = bindsNode ? BINDING.exec(script.slice(Math.max(0, match.index - 200), match.index))?.[1] : undefined
      const rest = script.slice(match.index + match[0].length)
      if (LOADER_ID.test(id) && !match[5] && /\.\s*removeChild\s*\(\s*$/.test(script.slice(Math.max(0, match.index - 80), match.index)) && /^\s*\)/.test(rest)) otherwiseHidden.add(id)
      if (LOADER_ID.test(id) && ['style', 'className', 'classList', 'remove', 'replaceWith'].includes(match[6])) otherwiseHidden.add(id)
      if (LOADER_ID.test(id) && match[6] === 'hidden' && /^\s*=\s*true\b/.test(rest)) hidden.add(id)
      if (binding && LOADER_ID.test(id)) {
        const node = `(?<![\\w$.])${escapeRegExp(binding)}\\s*\\.\\s*`
        if (new RegExp(node + 'hidden\\s*=\\s*true\\b').test(code)) hidden.add(id)
        if (new RegExp(node + '(?:style|classList|className|remove|replaceWith)\\b').test(code) ||
            new RegExp(`\\.\\s*removeChild\\s*\\(\\s*${escapeRegExp(binding)}\\s*\\)`).test(code)) otherwiseHidden.add(id)
      }
      const property = match[6] ?? (binding ? unguardedMember(code, binding) : undefined)
      const seen = lookups.get(id) ?? { direct: true, property }
      seen.direct &&= Boolean(property)
      lookups.set(id, seen)
    }
  }
  const ids = declaredIds(page)
  for (const [id, lookup] of lookups) {
    if (lookup.direct && !ids.has(id)) issues.push({ kind: 'missing_element', id, property: lookup.property })
  }
  // Large embedded bundles/art are not evidence of a broken loader. Keep the
  // original boot contract, but skip additional heuristics on oversized shells.
  if (page.length > 2 * 1024 * 1024) return issues
  const elements = pageElements(page)
  if (hidden.size && !/<style\b[^>]*\btitle\s*=/i.test(page) && !elements.some(({ tag, attrs }) => tag === 'link' && /\bstylesheet\b/i.test(attrs.get('rel') ?? ''))) {
    const rules = displayRules(page)
    for (const element of elements) {
      const id = element.attrs.get('id')
      if (hidden.has(id) && !otherwiseHidden.has(id) && hiddenOverridden(element, rules)) issues.push({ kind: 'hidden_overridden', id })
    }
  }
  if (files) issues.push(...missingPageFiles(elements, scripts, files, remappedFiles))
  return issues
}

/** Throws an actionable GameLoadingScreenError when the page cannot boot Godot. */
export function assertGodotLoadingScreen(html, { shared = false, files, remappedFiles } = {}) {
  const issues = godotLoadingScreenIssues(html, { files, remappedFiles })
  if (issues.length) throw new GameLoadingScreenError(issues, { shared })
}
