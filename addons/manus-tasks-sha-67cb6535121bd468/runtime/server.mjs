// node_modules/@manus/addon-kit/packages/addon-tools/src/mcpServer.ts
import readline from "node:readline";
function createMcpServer(options) {
  const protocolVersion = options.protocolVersion ?? "2024-11-05";
  const capabilities = options.capabilities ?? { tools: {} };
  function respond(id, result) {
    process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", id, result })}
`);
  }
  function fail(id, code, message) {
    process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", id, error: { code, message } })}
`);
  }
  const io = { respond, fail };
  async function handleMessage(message) {
    const { id, method, params } = message;
    if (method === "initialize") {
      respond(id, {
        protocolVersion,
        serverInfo: options.serverInfo,
        capabilities
      });
      return;
    }
    if (method === "tools/list") {
      respond(id, { tools: options.listTools() });
      return;
    }
    if (method === "tools/call") {
      await options.callTool(id, params, io);
      return;
    }
    if (method === "ping") {
      respond(id, {});
      return;
    }
    if (method === "notifications/initialized") {
      return;
    }
    fail(id, -32601, `unknown method: ${method}`);
  }
  function start() {
    const input = readline.createInterface({ input: process.stdin, terminal: false });
    input.on("line", (line) => {
      if (!line.trim())
        return;
      try {
        handleMessage(JSON.parse(line));
      } catch (error) {
        fail(null, -32700, String(error instanceof Error ? error.message : error));
      }
    });
    let shuttingDown = false;
    function shutdown() {
      if (shuttingDown)
        return;
      shuttingDown = true;
      (async () => {
        await options.onShutdown?.();
      })().finally(() => process.exit(0));
    }
    input.on("close", shutdown);
    process.on("SIGTERM", shutdown);
    process.on("SIGINT", shutdown);
  }
  return { start, respond, fail };
}
// addons/manus-tasks/runtime/access.ts
function accessResult() {
  const data = {
    ready: false,
    reason: "runtime_http_access_unavailable"
  };
  return {
    content: [{ type: "text", text: JSON.stringify(data) }],
    structuredContent: data
  };
}
// node_modules/@manus/addon-kit/packages/addon-backend/src/subjectProfileService.ts
var PROFILE_CACHE_TTL_MS = 10 * 60000;
// node_modules/@manus/addon-kit/packages/addon-protocol/src/hostPermissions.ts
var ADDON_HOST_PERMISSIONS = {
  AUDIO_TRANSCRIBE: "audio.transcribe"
};

// node_modules/@manus/addon-kit/packages/addon-backend/src/hostClient.ts
var audioTranscriptionScope = ADDON_HOST_PERMISSIONS.AUDIO_TRANSCRIBE;
var maxAudioBytes = 100 * 1024 * 1024;
// node_modules/@manus/addon-kit/packages/addon-backend/src/deviceHostAccess.ts
var DEVICE_HOST_ACCESS_META_KEY = "ai.manus/hostAccess";
function readDeviceHostAccess(value) {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return;
  const grant = value;
  if (typeof grant.addonId !== "string" || !grant.addonId || typeof grant.addonRevision !== "string" || !grant.addonRevision || typeof grant.endpoint !== "string" || !isHostEndpoint(grant.endpoint) || typeof grant.accessToken !== "string" || !grant.accessToken || grant.accessToken.length > 32768 || typeof grant.expiresAt !== "number" || !Number.isFinite(grant.expiresAt) || !Array.isArray(grant.grantedScopes) || grant.grantedScopes.length > 128 || !grant.grantedScopes.every((scope) => typeof scope === "string"))
    return;
  return {
    addonId: grant.addonId,
    addonRevision: grant.addonRevision,
    endpoint: grant.endpoint,
    accessToken: grant.accessToken,
    expiresAt: grant.expiresAt,
    grantedScopes: [...grant.grantedScopes]
  };
}
function isHostEndpoint(value) {
  if (!value || value.length > 2048)
    return false;
  try {
    const endpoint = new URL(value);
    return ["http:", "https:"].includes(endpoint.protocol) && !endpoint.username && !endpoint.password && !endpoint.search && !endpoint.hash && (endpoint.protocol === "https:" || ["localhost", "127.0.0.1", "[::1]"].includes(endpoint.hostname));
  } catch {
    return false;
  }
}
// node_modules/@manus/addon-kit/packages/addon-protocol/src/envelope.ts
var MAX_MANUS_ADDON_INLINE_RESOURCE_BYTES = 32 * 1024;
// node_modules/@manus/addon-kit/packages/addon-protocol/src/invocationContext.ts
var MANUS_ADDON_INVOCATION_CONTEXT_META_KEY = "ai.manus/invocationContext";
function addonInvocationContextFromToolCall(params) {
  if (!params || typeof params !== "object" || Array.isArray(params)) {
    return;
  }
  const meta = params._meta;
  if (!meta || typeof meta !== "object" || Array.isArray(meta)) {
    return;
  }
  const value = meta[MANUS_ADDON_INVOCATION_CONTEXT_META_KEY];
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return;
  }
  const record = value;
  const sessionId = typeof record.sessionId === "string" ? record.sessionId.trim() : "";
  if (!sessionId) {
    return;
  }
  const workspaceId = typeof record.workspaceId === "string" ? record.workspaceId.trim() || null : null;
  const directoryId = typeof record.directoryId === "string" ? record.directoryId.trim() || null : null;
  const workingDirectory = typeof record.workingDirectory === "string" ? record.workingDirectory.trim() || null : null;
  const dataDirectory = typeof record.dataDirectory === "string" ? record.dataDirectory.trim() || null : null;
  return {
    sessionId,
    workspaceId,
    directoryId,
    workingDirectory,
    dataDirectory
  };
}
// node_modules/@manus/addon-kit/packages/addon-protocol/src/oauth.ts
var OAUTH_PROVIDERS = {
  GOOGLE_DRIVE: "google_drive",
  ONE_DRIVE_PERSONAL: "one_drive_personal",
  ONE_DRIVE_BUSINESS: "one_drive_business",
  GOOGLE_GMAIL: "google_gmail",
  GOOGLE_CALENDAR: "google_calendar",
  GOOGLE_ADS: "google_ads",
  GITHUB: "github",
  FIGMA: "figma",
  MICROSOFT_OUTLOOK: "microsoft_outlook",
  MICROSOFT_CALENDAR: "microsoft_calendar",
  META_MARKETING: "meta_marketing",
  META_CREATORS: "meta_creators",
  INSTAGRAM: "instagram",
  SHOPIFY: "shopify",
  X: "x",
  NOTION: "notion"
};
var OAUTH_PROVIDER_VALUES = Object.values(OAUTH_PROVIDERS);
var OAUTH_ENV_SOURCES = {
  ACCESS_TOKEN: "oauth.access_token",
  ACCOUNT: "oauth.account",
  ACCOUNT_UID: "oauth.account_uid"
};
var OAUTH_ENV_SOURCE_VALUES = Object.values(OAUTH_ENV_SOURCES);
var MCP_EXECUTION_MODES = {
  RUNTIME: "runtime_mcp",
  DEVICE: "device_mcp",
  CONNECTOR: "connector_mcp"
};
// node_modules/@manus/addon-kit/packages/addon-protocol/src/executionModes.ts
var MCP_EXECUTION_MODE_VALUES = [
  MCP_EXECUTION_MODES.RUNTIME,
  MCP_EXECUTION_MODES.DEVICE,
  MCP_EXECUTION_MODES.CONNECTOR
];
// node_modules/@manus/addon-kit/packages/addon-protocol/src/agentHooks.ts
var ADDON_HOOK_TRIGGERS = {
  FILE_EDIT_COMPLETED: "host_file_edit_completed",
  USER_CHAT: "host_user_chat",
  TODO_COMPLETED: "host_todo_completed",
  TERMINAL_PRE_EXEC: "host_terminal_pre_exec",
  TERMINAL_POST_EXEC: "host_terminal_post_exec"
};
var ADDON_HOOK_RESULT_KINDS = {
  AGENT_REMINDER: "agent_reminder",
  MODEL_CALL: "model_call",
  SUBAGENT_START: "subagent_start",
  EXECUTION_BLOCK: "execution_block"
};
var ADDON_SUBAGENT_MAX_INSTRUCTIONS_BYTES = 64 * 1024;
var ADDON_HOOK_RESULT_KINDS_BY_TRIGGER = {
  [ADDON_HOOK_TRIGGERS.FILE_EDIT_COMPLETED]: [
    ADDON_HOOK_RESULT_KINDS.AGENT_REMINDER,
    ADDON_HOOK_RESULT_KINDS.MODEL_CALL
  ],
  [ADDON_HOOK_TRIGGERS.USER_CHAT]: [ADDON_HOOK_RESULT_KINDS.AGENT_REMINDER],
  [ADDON_HOOK_TRIGGERS.TODO_COMPLETED]: [
    ADDON_HOOK_RESULT_KINDS.AGENT_REMINDER,
    ADDON_HOOK_RESULT_KINDS.SUBAGENT_START
  ],
  [ADDON_HOOK_TRIGGERS.TERMINAL_PRE_EXEC]: [
    ADDON_HOOK_RESULT_KINDS.AGENT_REMINDER,
    ADDON_HOOK_RESULT_KINDS.EXECUTION_BLOCK
  ],
  [ADDON_HOOK_TRIGGERS.TERMINAL_POST_EXEC]: [ADDON_HOOK_RESULT_KINDS.AGENT_REMINDER]
};
// node_modules/@manus/addon-kit/packages/addon-protocol/src/notifications.ts
var ADDON_WIDGET_NOTIFICATION_LIMITS = {
  maxDefinitions: 32,
  maxTextLength: 2000,
  maxPayloadBytes: 32 * 1024
};
// node_modules/@manus/addon-kit/packages/addon-protocol/src/updateModes.ts
var ADDON_UPDATE_MODES = {
  HOT: "hot",
  RESTART: "restart"
};
var DEFAULT_ADDON_UPDATE_MODE = ADDON_UPDATE_MODES.RESTART;
// addons/manus-tasks/runtime/hostFetch.ts
import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
import { pipeline, Readable } from "node:stream";
import * as tls from "node:tls";
var trustedCertificates;
function caCertificates() {
  const read = tls.getCACertificates;
  if (!read)
    return;
  if (trustedCertificates === undefined) {
    try {
      trustedCertificates = [...new Set([...read("default"), ...read("system")])];
    } catch {
      trustedCertificates = [];
    }
  }
  return trustedCertificates.length > 0 ? trustedCertificates : undefined;
}
var NULL_BODY_STATUSES = new Set([204, 205, 304]);
var hostFetch = (input, init) => new Promise((resolve, reject) => {
  const url = new URL(input);
  const secure = url.protocol === "https:";
  if (!secure && url.protocol !== "http:") {
    reject(new TypeError("unsupported protocol"));
    return;
  }
  const headers = Object.fromEntries(new Headers(init?.headers).entries());
  const options = { method: init?.method ?? "GET", headers };
  const signal = init?.signal ?? undefined;
  if (signal?.aborted) {
    reject(signal.reason);
    return;
  }
  const handle = (res) => {
    const status = res.statusCode ?? 0;
    if (status < 200 || status > 599) {
      res.destroy();
      reject(new TypeError("invalid response status"));
      return;
    }
    const body = NULL_BODY_STATUSES.has(status) ? null : Readable.toWeb(res);
    if (!body)
      res.resume();
    resolve(new Response(body, { status }));
  };
  const req = secure ? httpsRequest(url, { ...options, ca: caCertificates() }, handle) : httpRequest(url, options, handle);
  signal?.addEventListener("abort", () => {
    const reason = signal.reason instanceof Error ? signal.reason : new Error("aborted");
    reject(reason);
    req.destroy(reason);
  }, { once: true });
  req.on("error", reject);
  const body = init?.body;
  if (body === undefined || body === null) {
    req.end();
  } else if (typeof body === "string" || body instanceof Uint8Array) {
    req.end(body);
  } else if (body instanceof ReadableStream) {
    pipeline(Readable.fromWeb(body), req, (error) => {
      if (error)
        reject(error);
    });
  } else {
    const error = new TypeError("unsupported request body");
    reject(error);
    req.destroy(error);
  }
});

// addons/manus-tasks/runtime/sectionName.ts
var space = "[\t-\r    - \u2028\u2029  　]";
var nonSpace = `[^${space.slice(1, -1)}]`;
var edges = new RegExp(`^${space}+|${space}+$`, "gu");
var sectionNamePattern = `^${space}*${nonSpace}(?:[\\s\\S]{0,78}${nonSpace})?${space}*$`;
function normalizeSectionName(name) {
  return name.replace(edges, "");
}

// addons/manus-tasks/runtime/server-info.ts
var serverInfo = { name: "manus-tasks", version: "0.0.46" };

// addons/manus-tasks/runtime/uploadFile.ts
import { constants, createReadStream } from "node:fs";
import { access, stat } from "node:fs/promises";
import { basename, isAbsolute } from "node:path";
import { Readable as Readable2 } from "node:stream";
var UPLOAD_FILE_TOOL = "upload_file";
var MAX_UPLOAD_FILES = 20;
var MAX_UPLOAD_FILE_BYTES = 512 * 1024 * 1024;
var UPLOAD_DEADLINE_MS = 270000;
var UPLOAD_PUT_WINDOW_MS = 170000;
var BLOCKED_EXTENSIONS = new Set([
  ".exe",
  ".dll",
  ".bin",
  ".com",
  ".scr",
  ".msi",
  ".app",
  ".bat",
  ".cmd",
  ".sh",
  ".ps1",
  ".dmg",
  ".pkg",
  ".deb",
  ".rpm"
]);
var FILE_SOURCES = ["file_id", "file_url", "file_data"];
async function callUploadFileTool(params, fetchImpl = hostFetch, deadlineMs = UPLOAD_DEADLINE_MS, putWindowMs = UPLOAD_PUT_WINDOW_MS) {
  const authorized = authorizeCall(params);
  if (!("grant" in authorized))
    return authorized;
  const args = isRecord(params) ? params.arguments : undefined;
  if (!isRecord(args) || !hasOnly(args, ["paths"]))
    return failure("upload_file accepts only paths");
  const paths = args.paths;
  if (!Array.isArray(paths) || paths.length === 0 || paths.length > MAX_UPLOAD_FILES) {
    return failure(`paths must list 1 to ${MAX_UPLOAD_FILES} files`);
  }
  const files = await checkLocalFiles(paths);
  if (typeof files === "string")
    return failure(files);
  const uploaded = await uploadLocalFiles(authorized.grant, files, fetchImpl, deadlineMs, putWindowMs);
  if (typeof uploaded === "string")
    return failure(`${uploaded}; no file_id was returned, retry the whole call`);
  const result = { files: uploaded };
  return { content: [{ type: "text", text: JSON.stringify(result) }], structuredContent: result };
}
async function uploadContentFiles(grant, content, fetchImpl, deadlineMs, putWindowMs = UPLOAD_PUT_WINDOW_MS) {
  const indexes = content.flatMap((part, index) => isRecord(part) && Object.hasOwn(part, "file_path") ? [index] : []);
  if (indexes.length === 0)
    return [...content];
  if (indexes.length > MAX_UPLOAD_FILES) {
    return `a message can attach at most ${MAX_UPLOAD_FILES} local files; nothing was sent`;
  }
  const parts = indexes.map((index) => content[index]);
  for (const part of parts) {
    if (part.type !== "file" && part.type !== "voice" || FILE_SOURCES.some((key) => Object.hasOwn(part, key))) {
      return "invalid_argument: a file_path part needs type file or voice and no file_id, file_url or file_data; nothing was sent";
    }
  }
  const files = await checkLocalFiles(parts.map((part) => part.file_path));
  if (typeof files === "string")
    return `${files}; nothing was sent`;
  const uploaded = await uploadLocalFiles(grant, files, fetchImpl, deadlineMs, putWindowMs);
  if (typeof uploaded === "string")
    return `${uploaded}; nothing was sent, retry the whole call`;
  const resolved = [...content];
  indexes.forEach((index, n) => {
    const { file_path: _path, ...rest } = parts[n];
    resolved[index] = { ...rest, file_id: uploaded[n].file_id };
  });
  return resolved;
}
async function checkLocalFiles(paths) {
  const files = [];
  for (const path of paths) {
    const checked = await checkLocalFile(path);
    if (typeof checked === "string")
      return checked;
    files.push(checked);
  }
  return files;
}
async function uploadLocalFiles(grant, files, fetchImpl, deadlineMs, putWindowMs) {
  const deadline = Date.now() + deadlineMs;
  const uploaded = [];
  for (const file of files) {
    const outcome = await uploadOne(grant, file, fetchImpl, deadline, putWindowMs);
    if (typeof outcome === "string")
      return `upload failed for ${file.path}: ${outcome}`;
    uploaded.push(outcome);
  }
  return uploaded;
}
async function checkLocalFile(path) {
  if (typeof path !== "string" || !path || !isAbsolute(path)) {
    return `path must be absolute: ${JSON.stringify(path)}`;
  }
  const filename = basename(path);
  const extension = fileExtension(filename);
  if (!extension)
    return `file has no extension: ${path}`;
  if (BLOCKED_EXTENSIONS.has(extension))
    return `file type ${extension} is not allowed: ${path}`;
  try {
    const info = await stat(path);
    if (!info.isFile())
      return `not a regular file: ${path}`;
    if (info.size > MAX_UPLOAD_FILE_BYTES)
      return `file exceeds 512 MB: ${path}`;
    await access(path, constants.R_OK);
    return { path, filename, size: info.size };
  } catch {
    return `cannot read file: ${path}`;
  }
}
function fileExtension(filename) {
  const cut = filename.search(/[?#]/);
  const name = cut === -1 ? filename : filename.slice(0, cut);
  const dot = name.lastIndexOf(".");
  return dot === -1 ? "" : name.slice(dot).toLowerCase();
}
async function uploadOne(grant, file, fetchImpl, deadline, putWindowMs) {
  const remaining = (until = deadline) => Math.max(1, until - Date.now());
  if (deadline <= Date.now())
    return "upload timed out";
  const putDeadline = Math.min(deadline, Date.now() + putWindowMs);
  const created = await invokeProcedure(grant, "UploadFile", { filename: file.filename }, fetchImpl, remaining());
  if (created.isError)
    return created.content[0]?.text ?? "manus api request rejected";
  const data = created.structuredContent;
  const record = isRecord(data) && isRecord(data.file) ? data.file : undefined;
  const fileId = typeof record?.id === "string" ? record.id : "";
  const uploadUrl = isRecord(data) && typeof data.upload_url === "string" ? data.upload_url : "";
  if (!fileId || !isHttpsUrl(uploadUrl))
    return "invalid manus api response";
  if (putDeadline <= Date.now())
    return "upload timed out";
  const body = file.size === 0 ? new Uint8Array : Readable2.toWeb(createReadStream(file.path, { start: 0, end: file.size - 1 }));
  let response;
  try {
    response = await fetchImpl(uploadUrl, {
      method: "PUT",
      headers: { "Content-Length": String(file.size) },
      body,
      redirect: "manual",
      signal: AbortSignal.timeout(remaining(putDeadline))
    });
  } catch (error) {
    if (body instanceof ReadableStream)
      await body.cancel().catch(() => {});
    return error instanceof Error && error.name === "TimeoutError" ? "upload timed out" : "file storage unavailable";
  }
  await response.body?.cancel().catch(() => {});
  if (response.status < 200 || response.status > 299)
    return `file storage rejected the upload (HTTP ${response.status})`;
  return { path: file.path, file_id: fileId, filename: file.filename, size_bytes: file.size };
}
function isHttpsUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

// addons/manus-tasks/runtime/manusApi.ts
var TASKS = "manus_api.tasks";
var PROJECTS = "manus_api.projects";
var manusApiContracts = {
  create_task: {
    procedure: "CreateTask",
    scope: TASKS,
    defaultsToCurrentTask: false,
    arguments: [
      "message",
      "title",
      "project_id",
      "locale",
      "interactive_mode",
      "hide_in_task_list",
      "share_visibility",
      "agent_profile",
      "speed_mode",
      "main_model_id",
      "sub_model_id",
      "structured_output_schema",
      "execution_environment"
    ]
  },
  update_task: {
    procedure: "UpdateTask",
    scope: TASKS,
    defaultsToCurrentTask: true,
    arguments: [
      "task_id",
      "title",
      "enable_visible_in_task_list",
      "share_visibility",
      "pinned",
      "favorite",
      "project_id",
      "is_archived",
      "section_id"
    ]
  },
  list_tasks: {
    procedure: "ListTasks",
    scope: TASKS,
    defaultsToCurrentTask: false,
    arguments: [
      "limit",
      "cursor",
      "order",
      "scope",
      "agent_id",
      "project_id",
      "oauth_client_id",
      "api_key_id",
      "is_archived",
      "sort",
      "owner_ids",
      "owned_only",
      "participant_id",
      "keyword",
      "status",
      "is_favorite",
      "is_shared",
      "section_id"
    ]
  },
  list_sections: {
    procedure: "ListSections",
    scope: TASKS,
    defaultsToCurrentTask: false,
    arguments: []
  },
  create_section: {
    procedure: "CreateSection",
    scope: TASKS,
    defaultsToCurrentTask: false,
    arguments: ["name"]
  },
  update_section: {
    procedure: "UpdateSection",
    scope: TASKS,
    defaultsToCurrentTask: false,
    arguments: ["section_id", "name"]
  },
  send_task_message: {
    procedure: "SendMessage",
    scope: TASKS,
    defaultsToCurrentTask: false,
    arguments: [
      "task_id",
      "message",
      "agent_profile",
      "speed_mode",
      "main_model_id",
      "sub_model_id",
      "structured_output_schema",
      "clear_connectors"
    ]
  },
  list_task_messages: {
    procedure: "ListMessages",
    scope: TASKS,
    defaultsToCurrentTask: false,
    arguments: ["task_id", "limit", "cursor", "order"]
  },
  create_project: {
    procedure: "CreateProject",
    scope: PROJECTS,
    defaultsToCurrentTask: false,
    arguments: ["name", "instruction"]
  },
  update_project: {
    procedure: "UpdateProject",
    scope: PROJECTS,
    defaultsToCurrentTask: false,
    arguments: ["project_id", "name", "description", "instruction", "connector_ids", "skill_ids"]
  },
  list_projects: { procedure: "ListProjects", scope: PROJECTS, defaultsToCurrentTask: false, arguments: [] },
  list_task_members: {
    procedure: "ListTaskMembers",
    scope: TASKS,
    defaultsToCurrentTask: true,
    arguments: ["query"]
  },
  invite_task_collaborator: {
    procedure: "InviteTaskCollaborator",
    scope: TASKS,
    defaultsToCurrentTask: true,
    arguments: ["email", "permission"]
  },
  revoke_task_collaborator_invite: {
    procedure: "RevokeTaskCollaboratorInvite",
    scope: TASKS,
    defaultsToCurrentTask: true,
    arguments: ["email"]
  },
  handover_task: {
    procedure: "HandOverTask",
    scope: TASKS,
    defaultsToCurrentTask: true,
    arguments: ["email"]
  },
  cancel_task_handover: {
    procedure: "CancelTaskHandover",
    scope: TASKS,
    defaultsToCurrentTask: true,
    arguments: []
  },
  outline_task: {
    procedure: "OutlineTask",
    scope: TASKS,
    defaultsToCurrentTask: false,
    textResult: true,
    arguments: ["task_id"]
  },
  search_task: {
    procedure: "SearchTask",
    scope: TASKS,
    defaultsToCurrentTask: false,
    textResult: true,
    arguments: ["task_id", "query", "scope"]
  },
  list_task_files: {
    procedure: "ListTaskFiles",
    scope: TASKS,
    defaultsToCurrentTask: false,
    textResult: true,
    arguments: ["task_id", "offset", "limit"]
  },
  read_task_conversation: {
    procedure: "ReadTaskConversation",
    scope: TASKS,
    defaultsToCurrentTask: false,
    textResult: true,
    arguments: ["task_id", "start_segment_endpoint", "end_segment_endpoint", "around_event_id", "after"]
  }
};
var MESSAGE_ARGUMENTS = ["content", "connectors", "enable_skills", "force_skills", "task_references"];
var EXECUTION_ENVIRONMENT_ARGUMENTS = ["kind", "device_id", "working_directory", "worktree"];
var MAX_RESPONSE_BYTES = 8 << 20;
var REQUEST_TIMEOUT_MS = 30000;
var REPORTED_ERROR_CODES = [
  "invalid_argument",
  "unauthenticated",
  "permission_denied",
  "not_found",
  "already_exists",
  "failed_precondition",
  "resource_exhausted",
  "out_of_range",
  "aborted",
  "canceled"
];
function failure(text) {
  return { isError: true, content: [{ type: "text", text }] };
}
function isRecord(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
function hasOnly(value, allowed) {
  return Object.keys(value).every((key) => allowed.includes(key));
}
function isManusApiTool(name) {
  return Object.hasOwn(manusApiContracts, name);
}
function authorizeCall(params) {
  const sessionId = addonInvocationContextFromToolCall(params)?.sessionId?.trim();
  if (!sessionId)
    return failure("manus api requires a session");
  const meta = isRecord(params) && isRecord(params._meta) ? params._meta : {};
  const grant = readDeviceHostAccess(meta[DEVICE_HOST_ACCESS_META_KEY]);
  if (!grant || grant.addonId !== serverInfo.name || grant.expiresAt <= Date.now() / 1000) {
    return failure("invalid host access");
  }
  return { sessionId, grant };
}
async function callManusApiTool(name, params, fetchImpl = hostFetch) {
  const contract = isManusApiTool(name) ? manusApiContracts[name] : undefined;
  if (!contract)
    return failure("unsupported manus api tool");
  const authorized = authorizeCall(params);
  if (!("grant" in authorized))
    return authorized;
  const raw = isRecord(params) ? params.arguments : undefined;
  if (raw !== undefined && raw !== null && !isRecord(raw))
    return failure("invalid manus api arguments");
  let args = raw ?? {};
  if (!hasOnly(args, contract.arguments))
    return failure("unsupported manus api argument");
  if (name === "create_section" || name === "update_section") {
    if (typeof args.name !== "string")
      return failure("invalid_argument: name is required");
    const sectionName = normalizeSectionName(args.name);
    if (Array.from(sectionName).length < 1 || Array.from(sectionName).length > 80) {
      return failure("invalid_argument: name must contain 1–80 Unicode characters after trimming");
    }
    args = { ...args, name: sectionName };
  }
  if (name === "update_section") {
    if (typeof args.section_id !== "string" || args.section_id.length === 0 || Array.from(args.section_id).length > 128) {
      return failure("invalid_argument: section_id must contain 1–128 characters");
    }
  }
  if (name === "update_task" && args.section_id !== undefined) {
    if (typeof args.section_id !== "string" || Array.from(args.section_id).length > 128) {
      return failure("invalid_argument: section_id must contain at most 128 characters");
    }
    if (Object.keys(args).some((key) => key !== "task_id" && key !== "section_id")) {
      return failure("invalid_argument: send section_id separately from other task settings");
    }
  }
  if (name === "list_tasks")
    args = withDefaultListSort(args);
  if (isRecord(args.message) && !hasOnly(args.message, MESSAGE_ARGUMENTS)) {
    return failure("unsupported manus api argument");
  }
  const environment = args.execution_environment;
  if (environment !== undefined && environment !== null) {
    if (!isRecord(environment))
      return failure("invalid manus api execution environment");
    if (!hasOnly(environment, EXECUTION_ENVIRONMENT_ARGUMENTS))
      return failure("unsupported manus api argument");
  }
  if (contract.defaultsToCurrentTask && (args.task_id === undefined || args.task_id === null || args.task_id === "")) {
    args = { ...args, task_id: authorized.sessionId };
  }
  const message = args.message;
  if (isRecord(message) && Array.isArray(message.content)) {
    const content = await uploadContentFiles(authorized.grant, message.content, fetchImpl, UPLOAD_DEADLINE_MS - REQUEST_TIMEOUT_MS);
    if (typeof content === "string")
      return failure(content);
    args = { ...args, message: { ...message, content } };
  }
  const result = await invokeProcedure(authorized.grant, contract.procedure, args, fetchImpl);
  return contract.textResult ? unwrapTextResult(result) : result;
}
var CREATED_AT_ONLY_LIST_ARGUMENTS = ["agent_id", "oauth_client_id", "api_key_id"];
var hasValue = (value) => value !== undefined && value !== null && value !== "";
function withDefaultListSort(args) {
  if (hasValue(args.sort))
    return args;
  const needsCreatedAt = CREATED_AT_ONLY_LIST_ARGUMENTS.some((key) => hasValue(args[key])) || args.order === "asc" || args.scope === "agent_subtask";
  return needsCreatedAt ? args : { ...args, sort: "last_activity" };
}
async function invokeProcedure(grant, procedure, args, fetchImpl = hostFetch, timeoutMs = REQUEST_TIMEOUT_MS) {
  const endpoint = grant.endpoint.replace(/\/+$/, "");
  let response;
  try {
    response = await fetchImpl(`${endpoint}/openapi.v2.OpenapiV2Service/${procedure}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${grant.accessToken}`,
        "Content-Type": "application/json",
        "Connect-Protocol-Version": "1"
      },
      body: JSON.stringify(args),
      redirect: "manual",
      signal: AbortSignal.timeout(Math.min(timeoutMs, REQUEST_TIMEOUT_MS))
    });
  } catch {
    return failure("manus api request unavailable");
  }
  const body = await readLimited(response);
  if (body === undefined)
    return failure("manus api response unavailable; request a smaller page");
  if (response.status !== 200) {
    if (response.status >= 400 && response.status < 500)
      return requestError(body, grant.accessToken);
    return failure("manus api request rejected");
  }
  let data;
  try {
    data = JSON.parse(body);
  } catch {
    return failure("invalid manus api response");
  }
  if (!isRecord(data))
    return failure("invalid manus api response");
  return { content: [{ type: "text", text: body }], structuredContent: data };
}
function unwrapTextResult(result) {
  if (result.isError)
    return result;
  const content = result.structuredContent?.content;
  if (content !== undefined && typeof content !== "string")
    return failure("invalid manus api response");
  return { content: [{ type: "text", text: content ?? "" }] };
}
async function readLimited(response) {
  if (!response.body)
    return "";
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    for (;; ) {
      const { done, value } = await reader.read();
      if (done)
        break;
      size += value.byteLength;
      if (size > MAX_RESPONSE_BYTES) {
        await reader.cancel().catch(() => {});
        return;
      }
      chunks.push(value);
    }
  } catch {
    return;
  }
  return Buffer.concat(chunks).toString("utf8");
}
function requestError(body, token) {
  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    return failure("manus api request rejected");
  }
  if (!isRecord(payload) || typeof payload.code !== "string" || !REPORTED_ERROR_CODES.includes(payload.code)) {
    return failure("manus api request rejected");
  }
  const message = (typeof payload.message === "string" ? payload.message : "").replaceAll(token, "[redacted]").replace(/\p{Cc}/gu, " ");
  return failure(`${payload.code}: ${Array.from(message).slice(0, 512).join("")}`);
}

// addons/manus-tasks/runtime/tools.ts
var string = { type: "string" };
var boolean = { type: "boolean" };
var strings = { type: "array", items: string };
var order = { type: "string", enum: ["asc", "desc"] };
var sectionID = {
  ...string,
  minLength: 1,
  maxLength: 128,
  description: "An ID returned by list_sections or create_section; do not guess. Resolve duplicate names by ID."
};
var sectionName = {
  ...string,
  minLength: 1,
  pattern: sectionNamePattern,
  description: "Section name, trimmed before saving; 1–80 Unicode characters after trimming. Duplicate names are allowed."
};
var contentPart = {
  oneOf: [
    {
      type: "object",
      properties: { type: { const: "text" }, text: string },
      required: ["type", "text"],
      additionalProperties: false
    },
    ...["file_id", "file_url", "file_data", "file_path"].map((source) => ({
      type: "object",
      properties: {
        type: { type: "string", enum: ["file", "voice"] },
        [source]: { ...string, minLength: 1 },
        filename: { ...string, minLength: 1 },
        mime_type: string
      },
      required: source === "file_data" ? ["type", source, "filename"] : ["type", source],
      additionalProperties: false
    }))
  ]
};
var message = {
  type: "object",
  properties: {
    content: {
      anyOf: [string, { type: "array", minItems: 1, items: contentPart }],
      description: 'Text, or ordered text and file parts. To attach a local file, add {"type":"file","file_path":"<absolute path>"} where it belongs; the tool uploads it before sending (upload_file limits apply) and sends nothing if an upload fails. Do not call upload_file first, and do not paste local paths or signed file URLs into the text. Use file_id parts for files already uploaded with upload_file. If a file_path part fails with "file content part must have one of", nothing was sent and this host predates file_path: call upload_file and send file_id parts instead.'
    },
    connectors: strings,
    enable_skills: strings,
    force_skills: strings,
    task_references: { ...strings, maxItems: 20 }
  },
  required: ["content"],
  additionalProperties: false
};
var readableTaskId = {
  ...string,
  description: 'The task id to read (from `list_tasks`, a `<referenced_task id="..." />` pointer, or a task link).'
};
var segmentEndpoint = "Segment endpoint id (from `outline_task`)";
var agentProfiles = ["lite", "standard", "max", "max-medium", "max-high", "max-extra", "max-ultra"];
var speedModes = ["normal", "fast", "ultrafast"];
var memberEmail = { ...string, minLength: 3, maxLength: 320 };
function tool(name, description, properties, required = []) {
  return { name, description, inputSchema: { type: "object", properties, required, additionalProperties: false } };
}
var manusApiTools = [
  tool("get_access", "Get a temporary Manus API key for scripts when a request covers 10 or more tasks, for example searching task history and acting on the matches, or renaming, pinning, archiving or moving many tasks. Also call it, regardless of count, for operations with no direct tool: stopping a task (`task.stop`), reusable agents (`agent.create`, `agent.list`, `agent.detail`) and reading a full Project configuration (`project.detail`). It does not ask the user for approval. After success, read the API credentials from the terminal environment. Otherwise, for the current task or fewer than 10 tasks, call the other MCP tools directly; they do not require this step.", {}),
  tool("create_task", "Start a separate user-visible Manus task only when the user explicitly asks for a new task or accepts a new-task suggestion; no additional confirmation is needed then. Otherwise continue in the current task, using internal subagents/workflow as appropriate. Duration, complexity, parallelism and a new execution phase do not justify creating a task. Defaults to the current device, working directory, Project and agent profile (including Max thinking level), plus current Skills, Connectors and Addons (including connector_mcp). Model selection uses the selected Project's default or Auto, not the source task's models. Explicit fields override those defaults. Include all instructions and context it needs; it does not inherit this conversation.", {
    message,
    title: {
      ...string,
      description: "Omit by default so Manus generates the task title. Set only when the user explicitly specifies a title."
    },
    project_id: {
      ...string,
      description: "Omit to inherit the current Project. Set an ID to override, or an empty string for no Project."
    },
    execution_environment: {
      type: "object",
      properties: {
        kind: { type: "string", enum: ["device", "sandbox"] },
        device_id: { ...string, minLength: 1 },
        working_directory: { ...string, minLength: 1 },
        worktree: {
          ...boolean,
          description: "true runs the new task in its own Git worktree, like the worktree option when creating a task. Omit or false shares the directory."
        }
      },
      additionalProperties: false,
      description: "Omit to inherit the current device and directory. kind=device requires an inherited device or an explicit authorized device_id. working_directory also requires a device; a sandbox source must supply device_id. Changing device without a directory uses its default workspace. kind=sandbox creates a fresh sandbox and forbids device_id/working_directory/worktree. worktree=true creates the worktree from working_directory, or else from the current task's selected folder rather than its current worktree; that folder must be a Git repository root on a Desktop. A sandbox, another device type or a missing folder is rejected, and the task pauses if the worktree cannot be prepared; it never falls back to the shared folder. If a call with worktree fails with 'unsupported manus api argument', the Manus Desktop app is too old for it: ask the user to update the app. Use only when the user specifies another target or asks for a separate worktree, including through project instructions."
    },
    locale: string,
    interactive_mode: boolean,
    hide_in_task_list: boolean,
    share_visibility: { type: "string", enum: ["private", "team", "public"] },
    agent_profile: {
      type: "string",
      enum: agentProfiles,
      description: "Omit to inherit the current task profile and Max thinking level. Set only when the user asks for a mode; max-<level> picks the Max thinking level."
    },
    speed_mode: {
      type: "string",
      enum: speedModes,
      description: "Omit to inherit the current task speed mode. Set only when the user asks for one; fast and ultrafast apply to Max tasks."
    },
    main_model_id: {
      ...string,
      "x-manus-model-candidates": "main",
      description: "Main model ID. Omit to use the selected Project's default or Auto; never inherit the source task's model selection. Set only when the user explicitly specifies a model; use a value from this parameter's enum, with auto selecting Auto."
    },
    sub_model_id: {
      ...string,
      "x-manus-model-candidates": "sub",
      description: "Sub model ID. Omit to use the selected Project's default or Auto; never inherit the source task's model selection. Set only when the user explicitly specifies a model; use a value from this parameter's enum, with auto selecting Auto."
    },
    structured_output_schema: { type: "object" }
  }, ["message"]),
  tool("update_task", "Rename, hide, share, archive, pin or favorite a Manus task, or move it into, between or out of a Project or Section. Omit task_id for the current task; supply an ID for another task. pinned and favorite apply to any task you can access; other settings, including project_id, section_id and is_archived, require a task you own. Provide at least one setting; omitted settings stay unchanged. Change only what the user requested. For a Section move, call list_sections to resolve the name first; if names repeat, ask the user to choose an ID. Update section_id separately from other settings, including pinned. Move from section A to B by setting B’s ID directly; use an empty string to move out. An update_task success response confirms the change. Optionally compare section_id or your personal pinned status in an already retrieved list; do not paginate just to verify a move. Missing optional read-back does not negate a successful update. If a call with is_archived or section_id fails with 'unsupported manus api argument' on Manus Desktop, the task was not changed and the app is too old for that setting: ask the user to update the app. Elsewhere, that error means an argument outside this schema; correct the arguments instead. No get_access call is needed.", {
    task_id: { ...string, minLength: 1, description: "Omit to update the current task." },
    title: { ...string, minLength: 1 },
    enable_visible_in_task_list: {
      ...boolean,
      description: "Set false to hide the task from the task list, or true to show it again."
    },
    share_visibility: { type: "string", enum: ["private", "team", "public"] },
    section_id: {
      ...string,
      maxLength: 128,
      description: "Use an ID returned by list_sections or create_section; do not guess. Set an empty string to remove the task from its section, or the destination ID to move between sections. The task keeps its Project. Send section_id in its own request, without any other setting."
    },
    pinned: { ...boolean, description: "Set true to pin the task, or false to unpin it." },
    favorite: { ...boolean, description: "Add the task to or remove it from your favorites." },
    project_id: {
      ...string,
      maxLength: 65,
      description: "Move the task to this Project, using an ID returned by list_projects, or pass an empty string to remove it from its Project. The task keeps its Section."
    },
    is_archived: {
      ...boolean,
      description: "Set true to archive the task or false to unarchive it. Archive only when the user asks to archive; hiding is enable_visible_in_task_list. Agent tasks and their subtasks cannot be archived: report that error and do not hide the task instead."
    }
  }),
  tool("list_tasks", `List tasks you can see on the Manus web, including IDs, status, owner, project_id, last_activity_at, current section_id (omitted when the task is not in a custom Section), your personal pinned boolean (true means pinned, false means unpinned), and your personal is_unread boolean (true means the task has new results you have not opened in Manus). By default (sort="last_activity") this is the same set and order as the web task list: your own tasks, tasks shared with you, and colleagues' tasks in Projects where you have full access, newest activity first. Use owner_ids, owned_only, participant_id, keyword, status, is_favorite, is_shared and section_id to filter like the web list; they require sort="last_activity". Set sort="created_at" to list only tasks you created, ordered by creation time (supports order, agent_id, oauth_client_id and api_key_id). pinned and is_unread are not filter parameters (section_id is only a filter with sort="last_activity"). Listing tasks does not mark them as read. To filter by Project, pass both scope="project" and project_id; project_id alone does not filter. Follow next_cursor to retrieve another page; a cursor works only with the same sort and filters that produced it. Use list_sections to resolve section IDs to names.`, {
    limit: { type: "integer", minimum: 1, maximum: 100 },
    cursor: string,
    order,
    scope: {
      type: "string",
      enum: ["all", "agent_subtask", "project", "standard"],
      description: 'Defaults to all. For a specific Project, set scope="project" and supply project_id.'
    },
    agent_id: string,
    project_id: { ...string, description: 'Required when scope="project"; ignored for other scopes.' },
    oauth_client_id: string,
    api_key_id: string,
    is_archived: {
      ...boolean,
      description: 'Set true to list only archived tasks or false to exclude them. With the default sort="last_activity", omitting it returns only unarchived tasks, like the web task list; pass true to see archived ones.'
    },
    sort: {
      type: "string",
      enum: ["last_activity", "created_at"],
      description: "Defaults to last_activity: everything you can see on the Manus web, newest activity first (descending only). created_at lists only tasks you created."
    },
    owner_ids: {
      ...strings,
      maxItems: 100,
      description: 'Only tasks started by these user IDs (the owner.id returned in a task). Requires sort="last_activity".'
    },
    owned_only: {
      ...boolean,
      description: 'true: only tasks you started. Cannot be combined with keyword. Requires sort="last_activity".'
    },
    participant_id: {
      ...string,
      description: 'Only tasks this user ID takes part in. Requires sort="last_activity".'
    },
    keyword: {
      ...string,
      description: 'Search task titles and content like the web search box. Cannot be combined with owned_only or section_id. Without scope="project" it is a global search that only combines with is_archived; adding owner_ids, participant_id, status, is_favorite, is_shared or scope="standard" is rejected. Requires sort="last_activity".'
    },
    status: {
      type: "array",
      items: { type: "string", enum: ["waiting", "running", "stopped", "error"] },
      description: 'Only tasks in these states. Requires sort="last_activity".'
    },
    is_favorite: { ...boolean, description: 'true: only your favorites. Requires sort="last_activity".' },
    is_shared: { ...boolean, description: 'true: only shared tasks. Requires sort="last_activity".' },
    section_id: {
      ...string,
      maxLength: 128,
      description: 'Only tasks in this custom Section (an ID from list_sections). Cannot be combined with scope="project" or keyword. Requires sort="last_activity".'
    }
  }),
  tool("list_sections", "List your custom Manus sidebar Sections with IDs and names. These are personal task-list Sections, not Projects or default sidebar partitions. Call this before moving a task or renaming a section by name. Duplicate names are allowed; ask the user to choose an ID if ambiguous. Do not guess IDs. No get_access call is needed.", {}),
  tool("create_section", "Create a personal custom Manus sidebar section only when requested by the user. Names are trimmed and limited to 1–80 Unicode characters; at most 50 custom sections are allowed. Duplicate names are allowed. Returns section with id and name; use that ID for later operations. Creating a section does not move tasks or create a Project. No get_access call is needed.", { name: sectionName }, ["name"]),
  tool("update_section", "Rename one of your custom Manus sidebar sections when requested by the user. Default sidebar partitions cannot be renamed. Resolve its ID with list_sections first; duplicate names require the user to choose an ID. Names are trimmed and limited to 1–80 Unicode characters. Returns section with id and name. This does not move tasks, change Projects, or change pin state. No get_access call is needed.", { section_id: sectionID, name: sectionName }, ["section_id", "name"]),
  tool("send_task_message", "Send instructions to a task you can chat in on the Manus web: your own tasks, and other people's tasks where you have write access (a read-write collaborator, or a full-access Project member). A task you can only view is reported as not found. This may resume its execution and does not ask for an additional confirmation. On someone else's task the message continues with that task's current settings: do not pass connectors, clear_connectors, enable_skills, force_skills, task_references, agent_profile, speed_mode or structured_output_schema, they are rejected; voice content and hidden-text content are also rejected. Credits are charged to the task's owner. The result's status is delivered (the message is in the task), or pending_owner_review (the owner must approve it first; they decide later and the request expires after 24 hours). A pending_owner_review is not a failure and not final: do not resend or reword the message; call list_task_messages later to see whether it was accepted, and tell the user it is waiting for the owner.", {
    task_id: string,
    message,
    agent_profile: {
      type: "string",
      enum: agentProfiles,
      description: "Omit to keep the target task profile and Max thinking level. Set only when the user asks to switch; max-<level> picks the Max thinking level."
    },
    speed_mode: {
      type: "string",
      enum: speedModes,
      description: "Omit to keep the target task speed mode. Set only when the user asks to switch; fast and ultrafast apply to Max tasks."
    },
    main_model_id: {
      ...string,
      "x-manus-model-candidates": "main",
      description: "Main model ID. Omit to keep the target task's current model selection; never inherit the source task's model selection. Set only when the user explicitly specifies a model; use a value from this parameter's enum, with auto selecting Auto. Rejected on someone else's task."
    },
    sub_model_id: {
      ...string,
      "x-manus-model-candidates": "sub",
      description: "Sub model ID. Omit to keep the target task's current model selection; never inherit the source task's model selection. Set only when the user explicitly specifies a model; use a value from this parameter's enum, with auto selecting Auto. Rejected on someone else's task."
    },
    structured_output_schema: { type: "object" },
    clear_connectors: boolean
  }, ["task_id", "message"]),
  tool("list_task_messages", "Read the public message history of an accessible task. Follow next_cursor for another page.", {
    task_id: string,
    limit: { type: "integer", minimum: 1, maximum: 200 },
    cursor: string,
    order
  }, ["task_id"]),
  tool("upload_file", "Upload local files once to reuse them in several create_task or send_task_message calls; to attach files to one message, use file_path parts in that message instead. Accepts absolute paths readable on this computer, up to 20 files of at most 512 MB each, and returns a file_id per path. Each file must finish uploading within 3 minutes, and each file_id expires after 48 hours.", {
    paths: {
      type: "array",
      minItems: 1,
      maxItems: 20,
      items: { ...string, minLength: 1 },
      description: "Absolute local file paths, each with a file extension. Executables, scripts and installers (such as .exe, .sh, .bat, .dmg, .pkg) are rejected."
    }
  }, ["paths"]),
  tool("outline_task", 'Get the outline of an accessible task (your own, shared/collaborator, or referenced via `<referenced_task id="..." />`): its segments (with segment endpoint ids usable for `read_task_conversation`) and a rough scale, to help decide what to read. Endpoint lines are annotated, when known, with the start time of the segment each endpoint begins (`<endpoint id> — segment starts <ISO time>`) so you can pick the right segment by time. When calling `read_task_conversation`, pass ONLY the endpoint id (the part before ` — `), never the whole line.', { task_id: readableTaskId }, ["task_id"]),
  tool("search_task", "Search an accessible task (your own, shared/collaborator, or referenced). Conversation search covers all segments stored in that task and returns safe highlighted snippets, each tagged with its event id as `[event: <id>]`. (For a task created by forking, history from before the fork point lives in the original task and is NOT searched — use `outline_task` + `read_task_conversation` to read those earlier segments.) File search matches file names as indexed: the display title when the file has one (e.g. the first heading of a delivered markdown file), otherwise the physical filename. File CONTENT, sandbox paths, and deploy/site links are NOT searched, and arbitrary substring matching is not guaranteed — when a file you expect is not found, use `list_task_files` to enumerate everything instead of retrying variations. Each file match is a downloadable URL locator (filename / title / type / url) — fetch the file yourself from that URL. To read the full context around a conversation match, pass its event id to `read_task_conversation` as `around_event_id` (jumps straight to the segment that contains it, even in an early segment — no `outline_task` needed).", {
    task_id: readableTaskId,
    query: { ...string, description: "Keyword or phrase to search for." },
    scope: {
      type: "string",
      enum: ["conversation", "files", "all"],
      default: "all",
      description: "Where to search. Default is all."
    }
  }, ["task_id", "query"]),
  tool("list_task_files", "List the files/artifacts of an accessible task (no query needed), most recent first: one line per file with its physical filename, display title (when different), type, and a downloadable URL locator — fetch the file yourself from that URL. Paginated: when the response says more files exist, call again with the suggested `offset`. Use this to enumerate what files exist before (or instead of) `search_task` when you don't know an exact filename or title.", {
    task_id: readableTaskId,
    offset: {
      type: "integer",
      minimum: 0,
      description: "(Optional) Number of files to skip, for pagination. Default 0."
    },
    limit: {
      type: "integer",
      minimum: 1,
      description: "(Optional) Max files to return per call (default 50, max 200)."
    }
  }, ["task_id"]),
  tool("read_task_conversation", "Read ONE segment of an accessible task's conversation per call. Returns JSONL: the first line is metadata (task / scope / event count), then one filtered frontend event per line — the same event data that powers that task's replay view (raw internal session events are never included), with render-only noise stripped (fallback / noRender / planStepId etc.). Each event keeps its `id`, `type` and `timestamp`, so you can grep the saved file by an event id from `search_task`; if a searched id is not in the output (e.g. it maps to a render-internal event), the metadata line's `note` says so. A large result is saved to a file with a truncated inline preview. Omit the segment bounds to read the latest segment. To read an earlier segment, pass a SINGLE endpoint from `outline_task`: `start_segment_endpoint=X` reads the segment starting at X; `end_segment_endpoint=Y` reads the segment ending at Y. If you pass both, they must be two ADJACENT endpoints from the `outline_task` list (non-adjacent pairs are rejected — this tool cannot read multiple segments in one call).", {
    task_id: readableTaskId,
    start_segment_endpoint: {
      ...string,
      description: `(Optional) ${segmentEndpoint}; reads the single segment that STARTS at this endpoint.`
    },
    end_segment_endpoint: {
      ...string,
      description: `(Optional) ${segmentEndpoint}; reads the single segment that ENDS at this endpoint. If both bounds are set they must be adjacent endpoints in the \`outline_task\` list.`
    },
    around_event_id: {
      ...string,
      description: "(Optional) An event id from a `search_task` conversation match (`[event: <id>]`), the `event_id` of a `<referenced_task>` pointer, or the `messageId` query parameter of a pasted Manus message link (`/app/<task_id>?messageId=<id>`). Reads the segment that contains that event, so you can jump straight to a message in an early segment without `outline_task`. When set, it overrides the segment bounds above. If the segment is long, the response starts at that event when present; read on with the metadata's `nextEventId`, or from the segment start with `segmentFirstEventId`, as `around_event_id`."
    },
    after: {
      type: "number",
      description: "(Optional) A time in Unix milliseconds. Returns only the events of the segment read whose `timestamp` is after it; the metadata line counts the older events left out."
    }
  }, ["task_id"]),
  tool("create_project", "Create a Manus project without an additional confirmation.", {
    name: string,
    instruction: string
  }, ["name"]),
  tool("update_project", "Update an accessible project without an additional confirmation. Omitted or null fields remain unchanged. connector_ids and skill_ids replace the entire list; an empty array clears it. For additions or removals, obtain the current complete list first; project summaries do not contain it. Do not guess existing IDs. A complete replacement explicitly supplied by the user can be applied directly.", {
    project_id: string,
    name: { type: ["string", "null"] },
    description: { type: ["string", "null"] },
    instruction: { type: ["string", "null"] },
    connector_ids: { type: ["array", "null"], items: string, maxItems: 500 },
    skill_ids: { type: ["array", "null"], items: string, maxItems: 50 }
  }, ["project_id"]),
  tool("list_projects", "List accessible Manus projects.", {}),
  tool("list_task_members", "List the current task's owner, joined people, pending invitations and handover state, including whether it can be handed over and to whom. Read references/members-and-handover.md in the manus-tasks skill before the first call.", {
    query: {
      ...string,
      maxLength: 320,
      description: "Optional. Filter members and handover candidates by name or email (case-insensitive substring)."
    }
  }),
  tool("invite_task_collaborator", "Invite one person by email to the current task, only when a person in this task asks. Never guess the email. Read references/members-and-handover.md in the manus-tasks skill before the first call.", {
    email: memberEmail,
    permission: {
      type: "string",
      enum: ["read", "write"],
      description: "write lets the person chat with the agent in this task; read lets them view only. Omit to use write, the same default as the Share panel. Use read only when the user asks for view-only access."
    }
  }, ["email"]),
  tool("revoke_task_collaborator_invite", "Cancel a pending invitation on the current task, only when a person in this task asks. Read references/members-and-handover.md in the manus-tasks skill before the first call.", { email: memberEmail }, ["email"]),
  tool("handover_task", "Hand the current task over to one handover candidate, only when a person in this task asks. They become the owner only after accepting on the handover card. Never guess the email. Read references/members-and-handover.md in the manus-tasks skill before the first call.", { email: memberEmail }, ["email"]),
  tool("cancel_task_handover", "Withdraw the pending handover that the owner started on the current task, only when a person in this task asks. Read references/members-and-handover.md in the manus-tasks skill before the first call.", {})
];

// addons/manus-tasks/runtime/server.ts
var server2 = createMcpServer({
  serverInfo,
  listTools: () => manusApiTools,
  callTool: async (id, params, io) => {
    const name = String(params?.name ?? "");
    if (!manusApiTools.some((tool) => tool.name === name)) {
      io.fail(id, -32602, `unknown tool: ${name}`);
      return;
    }
    if (name === "get_access")
      io.respond(id, accessResult());
    else if (name === UPLOAD_FILE_TOOL)
      io.respond(id, await callUploadFileTool(params));
    else
      io.respond(id, await callManusApiTool(name, params));
  }
});
server2.start();
