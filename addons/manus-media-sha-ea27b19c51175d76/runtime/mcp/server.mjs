// apps/mcp/src/server.ts
import { pathToFileURL } from "node:url";

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/mcpServer.ts
import readline from "node:readline";

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/mcpConnectionLifecycle.ts
var MCP_CONNECTION_LIFECYCLE_CAPABILITY = "manus.addon.connection-lifecycle/v1";
var MCP_CAN_SHUTDOWN_METHOD = "manus/lifecycle/canShutdown";

class McpConnectionLifecycle {
  leases = 0;
  get isIdle() {
    return this.leases === 0;
  }
  acquire() {
    this.leases += 1;
    let released = false;
    return () => {
      if (released)
        return;
      released = true;
      this.leases -= 1;
    };
  }
}

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/mcpServer.ts
function createMcpServer(options) {
  const protocolVersion = options.protocolVersion ?? "2024-11-05";
  const capabilities = { ...options.capabilities ?? { tools: {} } };
  if (options.connectionLifecycle) {
    capabilities.experimental = {
      ...capabilities.experimental,
      [MCP_CONNECTION_LIFECYCLE_CAPABILITY]: true
    };
  }
  function respond(id, result) {
    process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", id, result })}
`);
  }
  function fail(id, code, message) {
    process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", id, error: { code, message } })}
`);
  }
  async function handleMessage(message, io) {
    const { respond, fail } = io;
    const { id, method, params } = message;
    if (method === "initialize") {
      respond(id, {
        protocolVersion,
        serverInfo: options.serverInfo,
        capabilities
      });
      return;
    }
    if (method === MCP_CAN_SHUTDOWN_METHOD && options.connectionLifecycle) {
      respond(id, { idle: options.connectionLifecycle.isIdle });
      return;
    }
    if (method === "tools/list") {
      respond(id, { tools: options.listTools() });
      return;
    }
    if (method === "tools/call") {
      const release = options.connectionLifecycle?.acquire();
      try {
        await options.callTool(id, params, io);
      } finally {
        release?.();
      }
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
        const message = JSON.parse(line);
        let responded = false;
        const io = {
          respond: (id, result) => {
            if (responded)
              return;
            respond(id, result);
            responded = true;
          },
          fail: (id, code, message) => {
            if (responded)
              return;
            fail(id, code, message);
            responded = true;
          }
        };
        handleMessage(message, io).catch((error) => {
          console.error("[mcp] request handler failed", error instanceof Error ? error.name : typeof error);
          if (error instanceof Error && error.stack)
            console.error(error.stack.split(`
`).slice(1).join(`
`));
          io.fail(message?.id ?? null, -32603, String(error instanceof Error ? error.message : error));
        });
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
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/uri.ts
var defaultPageParamAliases = ["page"];
function parseResourceURI(uri, options = {}) {
  const url = new URL(uri);
  if (url.protocol !== "manus-resource:") {
    throw new Error("unsupported_resource_uri_scheme");
  }
  const addonId = decodeURIComponent(url.hostname);
  const segments = pathSegments(url);
  const parsedResourceKey = segments.shift();
  if (!parsedResourceKey) {
    throw new Error("missing_resource_key");
  }
  return {
    addonId,
    resourceKey: parsedResourceKey,
    path: segments.join("/"),
    projectId: segments[0],
    title: url.searchParams.get("title") ?? undefined,
    versionId: versionIDFromSearch(url),
    pageNumber: pageNumberFromSearch(url, options.pageParamAliases)
  };
}
function pathSegments(url) {
  return url.pathname.replace(/^\/+/, "").split("/").filter(Boolean).map((segment) => decodeURIComponent(segment));
}
function versionIDFromSearch(url) {
  return url.searchParams.get("version_id") ?? url.searchParams.get("versionId") ?? url.searchParams.get("v") ?? undefined;
}
function pageNumberFromSearch(url, aliases = defaultPageParamAliases) {
  let raw = "";
  for (const alias of aliases) {
    const value = url.searchParams.get(alias);
    if (value !== null) {
      raw = value;
      break;
    }
  }
  const parsed = Number(raw);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    return;
  }
  return parsed;
}

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/cardFullscreen.ts
function isAddonCardFullscreenChromeOwner(value) {
  return value === "host" || value === "addon";
}
function normalizeAddonCardFullscreenConfig(input, options) {
  if (!isRecord(input))
    return;
  const rejectUnknownKeys = options?.rejectUnknownKeys === true;
  if (rejectUnknownKeys && Object.keys(input).some((key) => key !== "enabled" && key !== "chrome")) {
    return;
  }
  const { enabled, chrome } = input;
  if (typeof enabled !== "boolean")
    return;
  if (chrome === undefined) {
    return {
      enabled,
      chrome: { expand: "host", exit: "host" }
    };
  }
  if (!isRecord(chrome))
    return;
  if (rejectUnknownKeys && Object.keys(chrome).some((key) => key !== "expand" && key !== "exit")) {
    return;
  }
  const { expand, exit } = chrome;
  let normalizedExpand = "host";
  if (expand !== undefined) {
    if (!isAddonCardFullscreenChromeOwner(expand))
      return;
    normalizedExpand = expand;
  }
  let normalizedExit = "host";
  if (exit !== undefined) {
    if (!isAddonCardFullscreenChromeOwner(exit))
      return;
    normalizedExit = exit;
  }
  return {
    enabled,
    chrome: {
      expand: normalizedExpand,
      exit: normalizedExit
    }
  };
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/file.ts
var MANUS_WIDGET_FILE_MAX_BYTES = 256 * 1024 * 1024;
var MANUS_WIDGET_JSON_MAX_BYTES = 64 * 1024;
function normalizeWidgetJsonRecord(value, { maxBytes = MANUS_WIDGET_JSON_MAX_BYTES, maxNodes = 4096 } = {}) {
  if (!isRecord2(value))
    return;
  let nodes = 0;
  let size = 0;
  const ancestors = new Set;
  const visit = (input, depth) => {
    if (++nodes > maxNodes || depth > 16)
      throw new Error("invalid_widget_json");
    if (typeof input === "string") {
      size += input.length;
      if (size > maxBytes)
        throw new Error("invalid_widget_json");
      return input;
    }
    if (input === null)
      return null;
    if (typeof input === "boolean")
      return input;
    if (typeof input === "number" && Number.isFinite(input))
      return input;
    if (typeof input !== "object" || input === null || ancestors.has(input))
      throw new Error("invalid_widget_json");
    ancestors.add(input);
    let result;
    if (Array.isArray(input))
      result = input.map((item) => visit(item, depth + 1));
    else {
      if (Object.getPrototypeOf(input) !== Object.prototype && Object.getPrototypeOf(input) !== null)
        throw new Error("invalid_widget_json");
      const record = {};
      for (const [key, item] of Object.entries(input)) {
        if (key === "__proto__" || key === "constructor" || key === "prototype")
          throw new Error("invalid_widget_json");
        size += key.length;
        record[key] = visit(item, depth + 1);
      }
      result = record;
    }
    ancestors.delete(input);
    return result;
  };
  try {
    const result = visit(value, 0);
    return new TextEncoder().encode(JSON.stringify(result)).byteLength <= maxBytes ? result : undefined;
  } catch {
    return;
  }
}
function isRecord2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/notifications.ts
var ADDON_WIDGET_NOTIFICATION_LIMITS = {
  maxDefinitions: 32,
  maxTextLength: 2000,
  maxImTextLength: 280,
  maxPayloadBytes: 32 * 1024
};
var ADDON_WIDGET_NOTIFY_CARD_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/;

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/interaction.ts
var ADDON_INTERACTION_SCHEMA = "manus.addon.interaction/v1";
var ADDON_INTERACTION_CONTEXT_META_KEY = "ai.manus/interactionContext";
var ADDON_INTERACTION_LIMITS = {
  maxPerResult: 4,
  maxDescriptorBytes: 32 * 1024,
  maxContentBytes: 32 * 1024,
  maxTitleLength: 120,
  maxMessageLength: 4000,
  maxProperties: 32,
  maxOptions: 64,
  maxOptionTitleLength: 200,
  maxMedia: 16,
  maxAltLength: 200,
  maxUrlLength: 2048,
  maxLinks: 8,
  maxLinkLabelLength: 80,
  maxInfoDataBytes: 8 * 1024
};
var CARD_TYPE_PATTERN = /^[a-z0-9][a-z0-9._-]{0,63}$/;
var PROPERTY_NAME_PATTERN = /^[A-Za-z][A-Za-z0-9_]{0,63}$/;
var MEDIA_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;
var STRING_FORMATS = ["email", "uri", "date", "date-time"];
var ADDON_INTERACTION_KINDS = ["elicitation", "info"];
var ADDON_INTERACTION_PRESENTATIONS = ["widget", "elicitation", "chat", "none"];
var ADDON_INTERACTION_EXPIRY_ACTIONS = ["accept_default", "cancel"];
function isFailure(result) {
  return result.ok === false;
}
function isRecord3(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function fail(reason) {
  return { ok: false, reason };
}
function byteLength(value) {
  const encoded = JSON.stringify(value);
  return encoded === undefined ? Number.POSITIVE_INFINITY : new TextEncoder().encode(encoded).byteLength;
}
function extraKey(record, allowed) {
  return Object.keys(record).find((key) => !allowed.includes(key));
}
function isNonNegativeInteger(value) {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}
function isPositiveInteger(value) {
  return typeof value === "number" && Number.isInteger(value) && value >= 1;
}
function boundedText(value, max) {
  if (typeof value !== "string")
    return;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed.length <= max ? trimmed : undefined;
}
function httpsUrl(value) {
  if (typeof value !== "string" || value.length > ADDON_INTERACTION_LIMITS.maxUrlLength)
    return;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" && !parsed.username && !parsed.password ? value : undefined;
  } catch {
    return;
  }
}
function optionValues(schema) {
  if (schema.type === "array") {
    return "anyOf" in schema.items ? schema.items.anyOf.map((option) => option.const) : schema.items.enum;
  }
  if (schema.type !== "string")
    return;
  if ("enum" in schema && Array.isArray(schema.enum))
    return schema.enum;
  if ("oneOf" in schema && Array.isArray(schema.oneOf))
    return schema.oneOf.map((option) => option.const);
  return;
}
function validateTitledOptions(value, where) {
  if (!Array.isArray(value) || value.length === 0 || value.length > ADDON_INTERACTION_LIMITS.maxOptions) {
    return `${where} must list 1-${ADDON_INTERACTION_LIMITS.maxOptions} options`;
  }
  const seen = new Set;
  for (const option of value) {
    if (!isRecord3(option) || extraKey(option, ["const", "title"]))
      return `${where} options allow only const and title`;
    if (typeof option.const !== "string" || option.const.length === 0)
      return `${where} option const must be a string`;
    if (!boundedText(option.title, ADDON_INTERACTION_LIMITS.maxOptionTitleLength)) {
      return `${where} option title must be 1-${ADDON_INTERACTION_LIMITS.maxOptionTitleLength} characters`;
    }
    if (seen.has(option.const))
      return `${where} option const values must be unique`;
    seen.add(option.const);
  }
  return;
}
function validatePlainOptions(value, where) {
  if (!Array.isArray(value) || value.length === 0 || value.length > ADDON_INTERACTION_LIMITS.maxOptions) {
    return `${where} must list 1-${ADDON_INTERACTION_LIMITS.maxOptions} options`;
  }
  if (!value.every((item) => typeof item === "string" && item.length > 0))
    return `${where} options must be strings`;
  if (new Set(value).size !== value.length)
    return `${where} options must be unique`;
  return;
}
function validateProperty(name, schema) {
  const where = `requestedSchema.properties.${name}`;
  if (!isRecord3(schema))
    return `${where} must be an object`;
  if (schema.title !== undefined && typeof schema.title !== "string")
    return `${where}.title must be a string`;
  if (schema.description !== undefined && typeof schema.description !== "string") {
    return `${where}.description must be a string`;
  }
  const type = schema.type;
  if (type === "string" && (schema.enum !== undefined || schema.oneOf !== undefined)) {
    const extra = extraKey(schema, ["type", "title", "description", "enum", "oneOf", "default"]);
    if (extra)
      return `${where}.${extra} is not supported`;
    if (schema.enum !== undefined && schema.oneOf !== undefined)
      return `${where} must use enum or oneOf, not both`;
    const error = schema.enum !== undefined ? validatePlainOptions(schema.enum, where) : validateTitledOptions(schema.oneOf, where);
    if (error)
      return error;
    if (schema.default !== undefined && !optionValues(schema)?.includes(schema.default)) {
      return `${where}.default must be one of the options`;
    }
    return;
  }
  if (type === "string") {
    const extra = extraKey(schema, ["type", "title", "description", "minLength", "maxLength", "format", "default"]);
    if (extra)
      return `${where}.${extra} is not supported`;
    if (schema.minLength !== undefined && !isNonNegativeInteger(schema.minLength))
      return `${where}.minLength is invalid`;
    if (schema.maxLength !== undefined && !isNonNegativeInteger(schema.maxLength))
      return `${where}.maxLength is invalid`;
    if (isNonNegativeInteger(schema.minLength) && isNonNegativeInteger(schema.maxLength) && schema.minLength > schema.maxLength) {
      return `${where}.minLength exceeds maxLength`;
    }
    if (schema.format !== undefined && !STRING_FORMATS.includes(schema.format)) {
      return `${where}.format must be one of ${STRING_FORMATS.join(", ")}`;
    }
    if (schema.default !== undefined && typeof schema.default !== "string")
      return `${where}.default must be a string`;
    return;
  }
  if (type === "number" || type === "integer") {
    const extra = extraKey(schema, ["type", "title", "description", "minimum", "maximum", "default"]);
    if (extra)
      return `${where}.${extra} is not supported`;
    for (const key of ["minimum", "maximum", "default"]) {
      const value = schema[key];
      if (value !== undefined && (typeof value !== "number" || !Number.isFinite(value)))
        return `${where}.${key} is invalid`;
    }
    if (type === "integer" && schema.default !== undefined && !Number.isInteger(schema.default)) {
      return `${where}.default must be an integer`;
    }
    return;
  }
  if (type === "boolean") {
    const extra = extraKey(schema, ["type", "title", "description", "default"]);
    if (extra)
      return `${where}.${extra} is not supported`;
    if (schema.default !== undefined && typeof schema.default !== "boolean")
      return `${where}.default must be a boolean`;
    return;
  }
  if (type === "array") {
    const extra = extraKey(schema, ["type", "title", "description", "minItems", "maxItems", "items", "default"]);
    if (extra)
      return `${where}.${extra} is not supported`;
    const items = schema.items;
    if (!isRecord3(items))
      return `${where}.items must be an object`;
    let error;
    if (items.anyOf !== undefined) {
      if (extraKey(items, ["anyOf"]))
        return `${where}.items allows only anyOf or type+enum`;
      error = validateTitledOptions(items.anyOf, `${where}.items`);
    } else {
      if (extraKey(items, ["type", "enum"]) || items.type !== "string") {
        return `${where}.items must be { type: "string", enum } or { anyOf }`;
      }
      error = validatePlainOptions(items.enum, `${where}.items`);
    }
    if (error)
      return error;
    if (schema.minItems !== undefined && !isNonNegativeInteger(schema.minItems))
      return `${where}.minItems is invalid`;
    if (schema.maxItems !== undefined && !isNonNegativeInteger(schema.maxItems))
      return `${where}.maxItems is invalid`;
    if (schema.default !== undefined) {
      const values = optionValues(schema) ?? [];
      if (!Array.isArray(schema.default) || !schema.default.every((item) => typeof item === "string" && values.includes(item)) || new Set(schema.default).size !== schema.default.length) {
        return `${where}.default must be a unique subset of the options`;
      }
    }
    return;
  }
  return `${where}.type must be string, number, integer, boolean, or array`;
}
function validateElicitRequestedSchema(value) {
  if (!isRecord3(value))
    return "requestedSchema must be an object";
  const extra = extraKey(value, ["type", "properties", "required"]);
  if (extra)
    return `requestedSchema.${extra} is not supported`;
  if (value.type !== "object")
    return 'requestedSchema.type must be "object"';
  if (!isRecord3(value.properties))
    return "requestedSchema.properties must be an object";
  const names = Object.keys(value.properties);
  if (names.length > ADDON_INTERACTION_LIMITS.maxProperties) {
    return `requestedSchema allows at most ${ADDON_INTERACTION_LIMITS.maxProperties} properties`;
  }
  for (const name of names) {
    if (!PROPERTY_NAME_PATTERN.test(name))
      return `property name ${JSON.stringify(name)} is invalid`;
    const error = validateProperty(name, value.properties[name]);
    if (error)
      return error;
  }
  if (value.required !== undefined) {
    if (!Array.isArray(value.required))
      return "requestedSchema.required must be an array";
    if (new Set(value.required).size !== value.required.length)
      return "requestedSchema.required must be unique";
    for (const name of value.required) {
      if (typeof name !== "string" || !names.includes(name))
        return `required property ${JSON.stringify(name)} is not defined`;
    }
  }
  return;
}
function normalizeElicitation(value) {
  if (!isRecord3(value))
    return fail("elicitation must be an object");
  if ((value.mode ?? "form") !== "form")
    return fail('elicitation.mode must be "form"');
  const extra = extraKey(value, ["mode", "message", "requestedSchema"]);
  if (extra)
    return fail(`elicitation.${extra} is not supported`);
  const message = boundedText(value.message, ADDON_INTERACTION_LIMITS.maxMessageLength);
  if (!message)
    return fail(`elicitation.message must be 1-${ADDON_INTERACTION_LIMITS.maxMessageLength} characters`);
  const error = validateElicitRequestedSchema(value.requestedSchema);
  if (error)
    return fail(error);
  return {
    ok: true,
    value: { mode: "form", message, requestedSchema: structuredClone(value.requestedSchema) }
  };
}
function normalizeDisplay(value, elicitation) {
  if (!isRecord3(value))
    return fail("display must be an object");
  const extra = extraKey(value, ["media", "optionMedia"]);
  if (extra)
    return fail(`display.${extra} is not supported`);
  const media = [];
  if (value.media !== undefined) {
    if (!Array.isArray(value.media) || value.media.length > ADDON_INTERACTION_LIMITS.maxMedia) {
      return fail(`display.media must be an array of at most ${ADDON_INTERACTION_LIMITS.maxMedia} items`);
    }
    const ids = new Set;
    for (const item of value.media) {
      if (!isRecord3(item) || extraKey(item, ["id", "type", "url", "alt", "width", "height"])) {
        return fail("display.media items allow only id, type, url, alt, width, height");
      }
      if (typeof item.id !== "string" || !MEDIA_ID_PATTERN.test(item.id) || ids.has(item.id)) {
        return fail("display.media ids must be valid and unique");
      }
      ids.add(item.id);
      if (item.type !== "image")
        return fail('display.media type must be "image"');
      const url = httpsUrl(item.url);
      if (!url)
        return fail("display.media url must be an https URL without credentials");
      const alt = boundedText(item.alt, ADDON_INTERACTION_LIMITS.maxAltLength);
      if (!alt)
        return fail(`display.media alt must be 1-${ADDON_INTERACTION_LIMITS.maxAltLength} characters`);
      if (item.width !== undefined && !isPositiveInteger(item.width) || item.height !== undefined && !isPositiveInteger(item.height)) {
        return fail("display.media width and height must be positive integers");
      }
      media.push({
        id: item.id,
        type: "image",
        url,
        alt,
        ...item.width !== undefined ? { width: item.width } : {},
        ...item.height !== undefined ? { height: item.height } : {}
      });
    }
  }
  let optionMedia;
  if (value.optionMedia !== undefined) {
    if (!elicitation)
      return fail("display.optionMedia is only for elicitation cards");
    if (!isRecord3(value.optionMedia))
      return fail("display.optionMedia must be an object");
    const mediaIds = new Set(media.map((item) => item.id));
    optionMedia = {};
    for (const [property, mapping] of Object.entries(value.optionMedia)) {
      const schema = elicitation.requestedSchema.properties[property];
      const options = schema ? optionValues(schema) : undefined;
      if (!options)
        return fail(`display.optionMedia.${property} must reference a select property`);
      if (!isRecord3(mapping))
        return fail(`display.optionMedia.${property} must be an object`);
      const normalized = {};
      for (const [option, mediaId] of Object.entries(mapping)) {
        if (!options.includes(option))
          return fail(`display.optionMedia.${property}.${option} is not an option`);
        if (typeof mediaId !== "string" || !mediaIds.has(mediaId)) {
          return fail(`display.optionMedia.${property}.${option} must reference display.media`);
        }
        normalized[option] = mediaId;
      }
      optionMedia[property] = normalized;
    }
  }
  return { ok: true, value: { ...media.length > 0 ? { media } : {}, ...optionMedia ? { optionMedia } : {} } };
}
var LINK_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;
function normalizeInfo(value) {
  if (!isRecord3(value))
    return fail("info must be an object");
  const extra = extraKey(value, ["message", "links", "data"]);
  if (extra)
    return fail(`info.${extra} is not supported`);
  const message = boundedText(value.message, ADDON_INTERACTION_LIMITS.maxMessageLength);
  if (!message)
    return fail(`info.message must be 1-${ADDON_INTERACTION_LIMITS.maxMessageLength} characters`);
  const links = [];
  if (value.links !== undefined) {
    if (!Array.isArray(value.links) || value.links.length > ADDON_INTERACTION_LIMITS.maxLinks) {
      return fail(`info.links must be an array of at most ${ADDON_INTERACTION_LIMITS.maxLinks} items`);
    }
    const ids = new Set;
    for (const item of value.links) {
      if (!isRecord3(item) || extraKey(item, ["id", "label", "url"]))
        return fail("info.links items allow only id, label, url");
      if (typeof item.id !== "string" || !LINK_ID_PATTERN.test(item.id) || ids.has(item.id)) {
        return fail("info.links ids must be valid and unique");
      }
      ids.add(item.id);
      const label = boundedText(item.label, ADDON_INTERACTION_LIMITS.maxLinkLabelLength);
      if (!label)
        return fail(`info.links label must be 1-${ADDON_INTERACTION_LIMITS.maxLinkLabelLength} characters`);
      const url = httpsUrl(item.url);
      if (!url)
        return fail("info.links url must be an https URL without credentials");
      links.push({ id: item.id, label, url });
    }
  }
  let data;
  if (value.data !== undefined) {
    if (!isRecord3(value.data))
      return fail("info.data must be an object");
    if (byteLength(value.data) > ADDON_INTERACTION_LIMITS.maxInfoDataBytes) {
      return fail(`info.data exceeds ${ADDON_INTERACTION_LIMITS.maxInfoDataBytes} bytes`);
    }
    data = structuredClone(value.data);
  }
  return {
    ok: true,
    value: {
      message,
      ...links.length > 0 ? { links } : {},
      ...data !== undefined ? { data } : {}
    }
  };
}
var COMMON_KEYS = ["schema", "kind", "cardId", "title", "cardType", "display"];
function normalizeAddonInteraction(value) {
  if (!isRecord3(value))
    return fail("interaction must be an object");
  if (value.schema !== ADDON_INTERACTION_SCHEMA)
    return fail(`schema must be ${ADDON_INTERACTION_SCHEMA}`);
  if (!ADDON_INTERACTION_KINDS.includes(value.kind)) {
    return fail(`unsupported kind ${JSON.stringify(value.kind)}`);
  }
  const kind = value.kind;
  const extra = extraKey(value, kind === "info" ? [...COMMON_KEYS, "info"] : [...COMMON_KEYS, "elicitation", "expiresAt", "expiryAction", "sensitive"]);
  if (extra)
    return fail(`interaction.${extra} is not supported`);
  if (typeof value.cardId !== "string" || !ADDON_WIDGET_NOTIFY_CARD_ID_PATTERN.test(value.cardId)) {
    return fail("cardId is invalid");
  }
  const title = boundedText(value.title, ADDON_INTERACTION_LIMITS.maxTitleLength);
  if (!title)
    return fail(`title must be 1-${ADDON_INTERACTION_LIMITS.maxTitleLength} characters`);
  if (value.cardType !== undefined && (typeof value.cardType !== "string" || !CARD_TYPE_PATTERN.test(value.cardType))) {
    return fail("cardType must match [a-z0-9][a-z0-9._-]{0,63}");
  }
  const common = {
    cardId: value.cardId,
    title,
    ...value.cardType !== undefined ? { cardType: value.cardType } : {}
  };
  let normalized;
  if (kind === "info") {
    const info = normalizeInfo(value.info);
    if (isFailure(info))
      return info;
    let display;
    if (value.display !== undefined) {
      const result = normalizeDisplay(value.display, undefined);
      if (isFailure(result))
        return result;
      display = result.value;
    }
    normalized = {
      kind: "info",
      ...common,
      info: info.value,
      ...display && Object.keys(display).length > 0 ? { display } : {}
    };
  } else {
    const elicitation = normalizeElicitation(value.elicitation);
    if (isFailure(elicitation))
      return elicitation;
    let display;
    if (value.display !== undefined) {
      const result = normalizeDisplay(value.display, elicitation.value);
      if (isFailure(result))
        return result;
      display = result.value;
    }
    if (value.expiresAt !== undefined && !isPositiveInteger(value.expiresAt))
      return fail("expiresAt must be Unix milliseconds");
    if (value.expiryAction !== undefined) {
      if (!ADDON_INTERACTION_EXPIRY_ACTIONS.includes(value.expiryAction)) {
        return fail("expiryAction must be accept_default or cancel");
      }
      if (value.expiresAt === undefined)
        return fail("expiryAction requires expiresAt");
      if (value.expiryAction === "accept_default") {
        const schema = elicitation.value.requestedSchema;
        const missing = (schema.required ?? []).find((name) => schema.properties[name]?.default === undefined);
        if (missing)
          return fail(`accept_default requires a default for required property ${missing}`);
      }
    }
    if (value.sensitive !== undefined && value.sensitive !== true)
      return fail("sensitive must be true when present");
    if (value.sensitive === true) {
      const withDefault = Object.entries(elicitation.value.requestedSchema.properties).find(([, property]) => property.default !== undefined);
      if (withDefault)
        return fail(`sensitive cards must not set a default (${withDefault[0]})`);
      if (value.expiryAction === "accept_default")
        return fail("sensitive cards cannot use accept_default");
    }
    normalized = {
      kind: "elicitation",
      ...common,
      elicitation: elicitation.value,
      ...display && Object.keys(display).length > 0 ? { display } : {},
      ...value.expiresAt !== undefined ? { expiresAt: value.expiresAt } : {},
      ...value.expiryAction !== undefined ? { expiryAction: value.expiryAction } : {},
      ...value.sensitive === true ? { sensitive: true } : {}
    };
  }
  if (byteLength(normalized) > ADDON_INTERACTION_LIMITS.maxDescriptorBytes) {
    return fail(`interaction exceeds ${ADDON_INTERACTION_LIMITS.maxDescriptorBytes} bytes`);
  }
  return { ok: true, value: normalized };
}
function normalizeAddonInteractions(value) {
  if (value === undefined)
    return { interactions: [], rejected: [] };
  if (!Array.isArray(value))
    return { interactions: [], rejected: ["interactions must be an array"] };
  if (value.length > ADDON_INTERACTION_LIMITS.maxPerResult) {
    return { interactions: [], rejected: [`at most ${ADDON_INTERACTION_LIMITS.maxPerResult} interactions per result`] };
  }
  const interactions = [];
  const rejected = [];
  for (const item of value) {
    const normalized = normalizeAddonInteraction(item);
    if (isFailure(normalized))
      rejected.push(normalized.reason);
    else
      interactions.push(normalized.value);
  }
  if (new Set(interactions.map((item) => item.cardId)).size !== interactions.length) {
    return { interactions: [], rejected: [...rejected, "interaction cardIds must be unique within one result"] };
  }
  return { interactions, rejected };
}
function readAddonInteractionContext(meta) {
  if (!isRecord3(meta))
    return;
  const context = meta[ADDON_INTERACTION_CONTEXT_META_KEY];
  if (!isRecord3(context))
    return;
  const presentation = context.presentation;
  if (!ADDON_INTERACTION_PRESENTATIONS.includes(presentation))
    return;
  const info = isRecord3(context.info) ? { info: {} } : {};
  const im = isRecord3(context.im) ? { im: {} } : {};
  if (presentation === "elicitation") {
    return isRecord3(context.elicitation) && isRecord3(context.elicitation.form) ? { presentation, elicitation: { form: {} }, ...info, ...im } : undefined;
  }
  return { presentation, ...info, ...im };
}

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/envelope.ts
var MANUS_ADDON_RESULT_SCHEMA = "manus.addon.result/v1";
var MAX_MANUS_ADDON_INLINE_RESOURCE_BYTES = 256 * 1024;
var MAX_MANUS_ADDON_INITIAL_DATA_NODES = 32768;
var ADDON_REPLACE_KEY_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/;
function normalizeAddonReplaceKey(value) {
  if (typeof value !== "string" || !ADDON_REPLACE_KEY_PATTERN.test(value))
    return;
  return value;
}
function validateAddonInlineResourceSnapshot(addonId, snapshot) {
  let parsed;
  try {
    parsed = parseResourceURI(snapshot.resourceUri);
  } catch {
    throw new Error("Inline Resource URI must be valid");
  }
  if (parsed.addonId !== addonId) {
    throw new Error("Inline Resource URI must belong to the Addon");
  }
  if (snapshot.descriptor.dataSource !== "inline") {
    throw new Error("Inline Resource descriptor must use dataSource=inline");
  }
  if (!Object.hasOwn(snapshot, "renderData")) {
    throw new Error("Inline Resource snapshot must include renderData");
  }
  const fullWidth = snapshot.descriptor.chatCard?.fullWidth;
  if (fullWidth !== undefined && typeof fullWidth !== "boolean") {
    throw new Error("Inline Resource chatCard.fullWidth must be a boolean");
  }
  const replyable = snapshot.descriptor.chatCard?.replyable;
  if (replyable !== undefined && typeof replyable !== "boolean") {
    throw new Error("Inline Resource chatCard.replyable must be a boolean");
  }
  if (snapshot.descriptor.replaceKey !== undefined && !normalizeAddonReplaceKey(snapshot.descriptor.replaceKey)) {
    throw new Error("Inline Resource replaceKey must match ADDON_REPLACE_KEY_PATTERN");
  }
  if (snapshot.descriptor.supportsTaskCompletion !== undefined && typeof snapshot.descriptor.supportsTaskCompletion !== "boolean") {
    throw new Error("Inline Resource supportsTaskCompletion must be a boolean");
  }
  const fullscreen = snapshot.descriptor.chatCard?.fullscreen;
  if (fullscreen !== undefined && !normalizeAddonCardFullscreenConfig(fullscreen, { rejectUnknownKeys: true })) {
    throw new Error("Inline Resource chatCard.fullscreen must be a valid fullscreen config");
  }
  const inlineViewer = snapshot.descriptor.viewer;
  if (inlineViewer && "resourceUri" in inlineViewer && inlineViewer.resourceUri !== undefined) {
    throw new Error("Inline Resource descriptor must not declare viewer.resourceUri");
  }
  const widgetIds = [
    snapshot.descriptor.chatCard?.widgetId,
    snapshot.descriptor.viewer?.widgetId
  ].filter((value) => Boolean(value));
  if (widgetIds.length === 0 || widgetIds.some((widgetId) => !/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/.test(widgetId))) {
    throw new Error("Inline Resource descriptor must reference a valid Widget ID");
  }
  const descriptor = { ...snapshot.descriptor };
  const notificationText = normalizeAddonNotificationText(descriptor.notificationText);
  if (notificationText !== undefined)
    descriptor.notificationText = notificationText;
  else
    delete descriptor.notificationText;
  const notificationButtonText = normalizeAddonNotificationButtonText(descriptor.notificationButtonText);
  if (notificationButtonText !== undefined)
    descriptor.notificationButtonText = notificationButtonText;
  else
    delete descriptor.notificationButtonText;
  const normalized = {
    ...snapshot,
    descriptor: {
      ...descriptor,
      schema: "manus.addon.resource/v1",
      addonId,
      resourceUri: snapshot.resourceUri
    }
  };
  const bytes = new TextEncoder().encode(JSON.stringify(normalized)).byteLength;
  if (bytes > MAX_MANUS_ADDON_INLINE_RESOURCE_BYTES) {
    throw new Error(`Inline Resource snapshot exceeds ${MAX_MANUS_ADDON_INLINE_RESOURCE_BYTES} bytes`);
  }
  return normalized;
}
function createAddonResourceLink(input) {
  if (!input.name.trim()) {
    throw new Error("Addon ResourceLink name must not be empty");
  }
  try {
    const parsed = parseResourceURI(input.uri);
    if (!parsed.addonId || !parsed.resourceKey || !parsed.path) {
      throw new Error("invalid");
    }
  } catch {
    throw new Error("Addon ResourceLink URI must be valid");
  }
  return {
    type: "resource_link",
    uri: input.uri,
    name: input.name,
    ...input.title ? { title: input.title } : {},
    ...input.description ? { description: input.description } : {},
    ...input.mimeType ? { mimeType: input.mimeType } : {},
    annotations: { audience: ["user"] }
  };
}
function createAddonResourceToolResult({
  addonId,
  resource,
  widgetUri,
  title,
  text,
  modelSummary,
  effects,
  interactions,
  version
}) {
  if (!text.trim()) {
    throw new Error("Addon Resource result text must not be empty");
  }
  const normalizedResource = normalizeAddonResultResource(resource);
  const resourceUri = normalizedResource.resourceUri;
  const wireInteractions = serializeAddonInteractions(interactions ?? []);
  const addonResult = {
    schema: MANUS_ADDON_RESULT_SCHEMA,
    addonId,
    resources: [
      {
        ...normalizedResource,
        resourceUri,
        widgetUri,
        ...title ? { title } : {}
      }
    ],
    widgets: widgetUri ? [
      {
        widgetUri,
        resourceUri,
        mode: "show",
        ...version ? { version } : {}
      }
    ] : [],
    ...Array.isArray(effects) && effects.length > 0 ? { effects } : {},
    ...wireInteractions.length > 0 ? { interactions: wireInteractions } : {},
    ...modelSummary ? { modelSummary } : {}
  };
  return {
    content: [{ type: "text", text }],
    structuredContent: {
      addon_result: addonResult,
      resource_uri: resourceUri,
      widget_uri: widgetUri,
      ...modelSummary ? { model_summary: modelSummary } : {}
    },
    _meta: {
      [MANUS_ADDON_RESULT_SCHEMA]: addonResult
    }
  };
}
function normalizeAddonResultResource(resource) {
  const resourceUri = resource?.resourceUri ?? resource?.uri;
  if (resource?.preventAutoCollapse !== undefined && typeof resource.preventAutoCollapse !== "boolean") {
    throw new Error("Addon Resource preventAutoCollapse must be a boolean");
  }
  if (resource?.chatCard?.replyable !== undefined && typeof resource.chatCard.replyable !== "boolean") {
    throw new Error("Addon Resource chatCard.replyable must be a boolean");
  }
  const resultViewer = resource?.viewer;
  if (resultViewer && Object.hasOwn(resultViewer, "resourceUri") && resultViewer.resourceUri !== undefined) {
    throw new Error("Addon Resource result viewer must not declare resourceUri");
  }
  if (resource?.replaceKey !== undefined && !normalizeAddonReplaceKey(resource.replaceKey)) {
    throw new Error("Addon Resource replaceKey must match ADDON_REPLACE_KEY_PATTERN");
  }
  if (resource?.supportsTaskCompletion !== undefined && typeof resource.supportsTaskCompletion !== "boolean") {
    throw new Error("Addon Resource supportsTaskCompletion must be a boolean");
  }
  if (resource?.initialData !== undefined) {
    validateAddonResourceInitialData(resource);
  }
  const normalizedResource = {
    ...resource,
    resourceUri
  };
  const notificationText = normalizeAddonNotificationText(normalizedResource.notificationText);
  if (notificationText !== undefined)
    normalizedResource.notificationText = notificationText;
  else
    delete normalizedResource.notificationText;
  const notificationButtonText = normalizeAddonNotificationButtonText(normalizedResource.notificationButtonText);
  if (notificationButtonText !== undefined)
    normalizedResource.notificationButtonText = notificationButtonText;
  else
    delete normalizedResource.notificationButtonText;
  return normalizedResource;
}
function serializeAddonInteractions(interactions) {
  const wireInteractions = interactions.map((card) => ({
    ...structuredClone(card),
    schema: ADDON_INTERACTION_SCHEMA
  }));
  const checkedInteractions = normalizeAddonInteractions(wireInteractions);
  if (checkedInteractions.rejected.length > 0) {
    throw new Error(`Addon interactions are invalid: ${checkedInteractions.rejected.join("; ")}`);
  }
  return wireInteractions;
}
function normalizeAddonNotificationText(value) {
  if (typeof value !== "string")
    return;
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value))
    return;
  const text = value.trim();
  if (!text)
    return;
  let length = 0;
  for (const _codePoint of text) {
    if (++length > 600)
      return;
  }
  return text;
}
function normalizeAddonNotificationButtonText(value) {
  if (typeof value !== "string")
    return;
  if (/[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u2028-\u202e\u2066-\u2069\ufeff]/.test(value))
    return;
  const text = value.trim();
  if (!text)
    return;
  let length = 0;
  for (const codePoint of text) {
    const scalar = codePoint.codePointAt(0);
    if (scalar >= 55296 && scalar <= 57343 || ++length > 20)
      return;
  }
  return text;
}
function validateAddonResourceInitialData(resource) {
  const initialData = resource.initialData;
  if (!initialData || typeof initialData !== "object" || Array.isArray(initialData)) {
    throw new Error("Addon Resource initialData must be an object");
  }
  const { mutable, renderData } = initialData;
  if (typeof mutable !== "boolean") {
    throw new Error("Addon Resource initialData.mutable must be a boolean");
  }
  const normalized = normalizeWidgetJsonRecord(renderData, {
    maxBytes: Number.POSITIVE_INFINITY,
    maxNodes: MAX_MANUS_ADDON_INITIAL_DATA_NODES
  });
  if (!normalized) {
    throw new Error(`Addon Resource initialData.renderData must be a JSON object with at most 16 levels and ${MAX_MANUS_ADDON_INITIAL_DATA_NODES} values, finite numbers and no reserved keys`);
  }
  if (new TextEncoder().encode(JSON.stringify(normalized)).byteLength > MAX_MANUS_ADDON_INLINE_RESOURCE_BYTES) {
    throw new Error(`Addon Resource initialData.renderData exceeds ${MAX_MANUS_ADDON_INLINE_RESOURCE_BYTES} bytes`);
  }
  const descriptor = resource.descriptor;
  if (descriptor && typeof descriptor === "object" && descriptor.dataSource === "inline") {
    throw new Error("Inline Resource must not declare initialData");
  }
  const chatCard = resource.chatCard;
  if (typeof chatCard?.widgetId !== "string" || !chatCard.widgetId) {
    throw new Error("Addon Resource initialData requires chatCard.widgetId");
  }
  if (chatCard.fullWidth !== undefined && typeof chatCard.fullWidth !== "boolean") {
    throw new Error("Addon Resource chatCard.fullWidth must be a boolean");
  }
  if (chatCard.readyEvent !== undefined && (typeof chatCard.readyEvent !== "string" || !chatCard.readyEvent || chatCard.readyEvent.length > 128)) {
    throw new Error("Addon Resource chatCard.readyEvent must be a non-empty string of at most 128 characters");
  }
  if (chatCard.fullscreen !== undefined && !normalizeAddonCardFullscreenConfig(chatCard.fullscreen, { rejectUnknownKeys: true })) {
    throw new Error("Addon Resource chatCard.fullscreen must be a valid fullscreen config");
  }
}
function resourceIdentity(uri) {
  const parsed = parseResourceURI(uri);
  if (!parsed.addonId || !parsed.resourceKey || !parsed.path) {
    throw new Error("invalid_resource_uri");
  }
  return {
    addonId: parsed.addonId,
    resourceKey: parsed.resourceKey,
    path: parsed.path
  };
}
function isSameResource(left, right) {
  return left.addonId === right.addonId && left.resourceKey === right.resourceKey && left.path === right.path;
}
function withAddonResourceLink(result, input) {
  const resourceLink = createAddonResourceLink(input);
  const linkIdentity = resourceIdentity(resourceLink.uri);
  const addonResult = result.structuredContent.addon_result;
  const matchesResult = addonResult.resources.some((resource) => [
    resource.resourceUri,
    resource.resource_uri,
    resource.baseResourceUri,
    resource.base_resource_uri,
    resource.versionedResourceUri,
    resource.versioned_resource_uri,
    resource.uri
  ].some((candidate) => {
    if (typeof candidate !== "string")
      return false;
    try {
      return isSameResource(resourceIdentity(candidate), linkIdentity);
    } catch {
      return false;
    }
  }));
  if (!matchesResult || linkIdentity.addonId !== addonResult.addonId) {
    throw new Error("Addon ResourceLink URI must match a result Resource");
  }
  return {
    ...result,
    content: [...result.content, resourceLink]
  };
}
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/clientContext.ts
function normalizeAddonClientContext(value) {
  if (!value || typeof value !== "object" || !("platform" in value))
    return;
  const { platform } = value;
  if (platform !== "ios" && platform !== "android" && platform !== "web" && platform !== "desktop") {
    return;
  }
  const version = "version" in value && typeof value.version === "string" ? value.version.trim() : "";
  const productName = "productName" in value ? value.productName : undefined;
  return {
    platform,
    ...productName === "manus" || productName === "manus-agents" ? { productName } : {},
    .../^[A-Za-z0-9][A-Za-z0-9._+-]{0,63}$/.test(version) ? { version } : {}
  };
}

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/invocationContext.ts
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
  const desktopId = typeof record.desktopId === "string" ? record.desktopId.trim() || null : null;
  const client = normalizeAddonClientContext(record.client);
  return {
    sessionId,
    workspaceId,
    directoryId,
    workingDirectory,
    dataDirectory,
    desktopId,
    ...client ? { client } : {}
  };
}
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/deviceOAuthAccounts.ts
var MANUS_ADDON_OAUTH_ACCOUNTS_META_KEY = "ai.manus/oauthAccounts";
var MAX_API_HOST_LENGTH = 2048;
var MAX_ACCOUNT_VALUE_LENGTH = 4096;
var MAX_ACCOUNTS = 100;
var ACCOUNT_UID_PATTERN = /^[A-Za-z0-9-]{1,128}$/;
var RESERVED_KEYS = new Set(["__proto__", "constructor", "prototype"]);
function addonDeviceOAuthAccountsFromToolCall(params) {
  if (!isRecord4(params))
    return;
  const meta = params._meta;
  if (!isRecord4(meta))
    return;
  const value = meta[MANUS_ADDON_OAUTH_ACCOUNTS_META_KEY];
  if (!isRecord4(value))
    return;
  const apiHost = readApiHost(value.apiHost);
  if (!apiHost || !isRecord4(value.accounts))
    return;
  const accounts = Object.create(null);
  let found = false;
  for (const [alias, raw] of Object.entries(value.accounts)) {
    if (!alias || RESERVED_KEYS.has(alias) || !isRecord4(raw))
      continue;
    const entry = {};
    const account = readAccountValue(raw.account);
    if (account !== undefined)
      entry.account = account;
    const accountUid = readAccountValue(raw.accountUid);
    if (accountUid !== undefined)
      entry.accountUid = accountUid;
    const list = readAccountList(raw.accounts);
    if (list !== undefined)
      entry.accounts = list;
    if (Object.keys(entry).length === 0)
      continue;
    accounts[alias] = entry;
    found = true;
  }
  return found ? { apiHost, accounts } : undefined;
}
function readApiHost(value) {
  if (typeof value !== "string" || !value || value.length > MAX_API_HOST_LENGTH)
    return;
  try {
    const url = new URL(value);
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password)
      return;
  } catch {
    return;
  }
  return value;
}
function readAccountValue(value) {
  if (typeof value !== "string" || !value.trim() || value.length > MAX_ACCOUNT_VALUE_LENGTH)
    return;
  return hasControlCharacter(value) ? undefined : value;
}
function readAccountList(value) {
  if (!Array.isArray(value) || value.length === 0 || value.length > MAX_ACCOUNTS)
    return;
  const seen = new Set;
  const accounts = [];
  for (const item of value) {
    if (!isRecord4(item))
      return;
    const uid = item.account_uid;
    const name = item.display_name ?? "";
    if (typeof uid !== "string" || !ACCOUNT_UID_PATTERN.test(uid) || seen.has(uid) || typeof name !== "string")
      return;
    seen.add(uid);
    accounts.push({ account_uid: uid, display_name: stripControlCharacters(name) });
  }
  return accounts;
}
function hasControlCharacter(value) {
  for (const char of value) {
    const code = char.charCodeAt(0);
    if (code < 32 || code === 127)
      return true;
  }
  return false;
}
function stripControlCharacters(value) {
  return [...value].filter((char) => char.charCodeAt(0) >= 32 && char.charCodeAt(0) !== 127).join("");
}
function isRecord4(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/evalContext.ts
var MANUS_ADDON_EVAL_CONTEXT_META_KEY = "ai.manus/evalContext";
function addonEvalContextFromToolCall(params) {
  if (!params || typeof params !== "object" || Array.isArray(params)) {
    return;
  }
  const meta = params._meta;
  if (!meta || typeof meta !== "object" || Array.isArray(meta)) {
    return;
  }
  const value = meta[MANUS_ADDON_EVAL_CONTEXT_META_KEY];
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return;
  }
  const autoSkipInteraction = value.autoSkipInteraction;
  if (typeof autoSkipInteraction !== "boolean") {
    return;
  }
  const fixtures = value.fixtures;
  return fixtures && typeof fixtures === "object" && !Array.isArray(fixtures) ? { autoSkipInteraction, fixtures } : { autoSkipInteraction };
}
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/bridge.ts
var MANUS_WIDGET_AUDIO_MAX_BYTES = 25 * 1024 * 1024;
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/entryEvent.ts
var MANUS_ADDON_ENTRY_EVENT_MAX_BYTES = 16 * 1024;
var FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/browserIntegration.ts
var FORBIDDEN_KEYS2 = new Set([
  "proto",
  "prototype",
  "constructor",
  "tabid",
  "definegetter",
  "definesetter",
  "lookupgetter",
  "lookupsetter",
  "tostring",
  "tolocalestring",
  "valueof",
  "hasownproperty",
  "isprototypeof",
  "propertyisenumerable",
  "credentials",
  "credential",
  "password",
  "secret",
  "secretuid",
  "token",
  "accesstoken",
  "refreshtoken",
  "integrationkey",
  "privatekey",
  "publickey",
  "keyid",
  "authorization",
  "cookie",
  "cookies",
  "apikey",
  "secretkey",
  "clientsecret",
  "bearertoken",
  "idtoken",
  "jwt",
  "sessioncookie",
  "passphrase",
  "otp",
  "totp",
  "pin",
  "sessiontoken",
  "sealedenvelope",
  "envelope",
  "jwe",
  "sealedcredentials",
  "encryptedcredentials"
]);
var BROWSER_INTEGRATION_MAX_WIRE_BYTES = 32 * 1024;
var BROWSER_INTEGRATION_MAX_ARGUMENT_BYTES = 16 * 1024;
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/nativeApplications.ts
var EXCLUDED_PROTOCOLS = new Set([
  "http:",
  "https:",
  "ftp:",
  "ftps:",
  "ws:",
  "wss:",
  "file:",
  "filesystem:",
  "data:",
  "blob:",
  "javascript:",
  "vbscript:",
  "about:",
  "view-source:",
  "devtools:",
  "chrome:",
  "chromium:",
  "edge:",
  "opera:",
  "brave:",
  "vivaldi:",
  "safari:",
  "resource:",
  "moz-safe-about:",
  "mailto:",
  "tel:",
  "sms:",
  "intent:",
  "content:",
  "android-app:",
  "shell:",
  "cmd:",
  "powershell:",
  "x-man-page:",
  "man:",
  "help:",
  "search:",
  "search-ms:",
  "ms-settings:",
  "terminal:",
  "vscode:",
  "vscode-insiders:",
  "manus:",
  "manusdev:",
  "manus-resource:",
  "manus-widget:",
  "cue:"
]);
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/oauth.ts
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
  ACCOUNT_UID: "oauth.account_uid",
  ACCOUNTS: "oauth.accounts"
};
var OAUTH_ENV_SOURCE_VALUES = Object.values(OAUTH_ENV_SOURCES);
var MCP_EXECUTION_MODES = {
  RUNTIME: "runtime_mcp",
  DEVICE: "device_mcp",
  CONNECTOR: "connector_mcp"
};
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/executionModes.ts
var MCP_EXECUTION_MODE_VALUES = [
  MCP_EXECUTION_MODES.RUNTIME,
  MCP_EXECUTION_MODES.DEVICE,
  MCP_EXECUTION_MODES.CONNECTOR
];
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/agentHooks.ts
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
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/asyncJob.ts
var ADDON_JOB_START_EFFECT_TYPE = "job_start";
var ADDON_JOB_START_MODES = ["workflow", "async_task"];
var ADDON_JOB_IDEMPOTENCY_KEY_MAX_LENGTH = 160;
var ADDON_JOB_INPUT_MAX_BYTES = 64 * 1024;
var ADDON_JOB_MIN_WALL_TIMEOUT_MS = 60000;
var ADDON_JOB_MAX_WALL_TIMEOUT_MS = 2 * 60 * 60 * 1000;
var ADDON_JOB_DEFAULT_ASYNC_TASK_WALL_TIMEOUT_MS = 35 * 60 * 1000;
function isPlainRecord(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}
function utf8ByteLength(text) {
  if (typeof TextEncoder !== "undefined") {
    return new TextEncoder().encode(text).byteLength;
  }
  return text.length * 3;
}
function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}
function isValidMode(value) {
  return typeof value === "string" && ADDON_JOB_START_MODES.includes(value);
}
function isNonNegativeFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function isValidWallTimeoutMs(value) {
  return typeof value === "number" && Number.isInteger(value) && value >= ADDON_JOB_MIN_WALL_TIMEOUT_MS && value <= ADDON_JOB_MAX_WALL_TIMEOUT_MS;
}
function parseJobPresentation(type, resourceUri) {
  if (type !== "resource_card" || typeof resourceUri !== "string")
    return;
  try {
    if (new URL(resourceUri).href !== resourceUri)
      return;
    if (!parseResourceURI(resourceUri).addonId)
      return;
  } catch {
    return;
  }
  return { type, resource_uri: resourceUri };
}
function assertBoundedInput(input) {
  if (!isPlainRecord(input)) {
    throw new TypeError("job_start input must be a plain JSON object");
  }
  let serialized;
  try {
    serialized = JSON.stringify(input);
  } catch {
    throw new TypeError("job_start input must be JSON-serializable");
  }
  if (utf8ByteLength(serialized) > ADDON_JOB_INPUT_MAX_BYTES) {
    throw new TypeError(`job_start input exceeds ${ADDON_JOB_INPUT_MAX_BYTES} bytes`);
  }
  return JSON.parse(serialized);
}
function createAddonJobStartEffect(input) {
  const brief = typeof input.brief === "string" ? input.brief.trim() : "";
  if (!brief) {
    throw new TypeError("job_start brief must be a non-empty string");
  }
  const resumeTool = typeof input.resumeTool === "string" ? input.resumeTool.trim() : "";
  if (!resumeTool) {
    throw new TypeError("job_start resumeTool must be a non-empty string");
  }
  const mode = input.mode;
  if (mode !== undefined && !isValidMode(mode)) {
    throw new TypeError(`invalid job_start mode: ${String(mode)}`);
  }
  let cancelTool;
  if (input.cancelTool !== undefined) {
    cancelTool = input.cancelTool.trim();
    if (!cancelTool) {
      throw new TypeError("job_start cancelTool must be a non-empty string when provided");
    }
  }
  let idempotencyKey;
  if (input.idempotencyKey !== undefined) {
    idempotencyKey = input.idempotencyKey.trim();
    if (!idempotencyKey || idempotencyKey.length > ADDON_JOB_IDEMPOTENCY_KEY_MAX_LENGTH) {
      throw new TypeError(`job_start idempotencyKey must be 1..${ADDON_JOB_IDEMPOTENCY_KEY_MAX_LENGTH} characters`);
    }
  }
  if (input.wallTimeoutMs !== undefined && !isValidWallTimeoutMs(input.wallTimeoutMs)) {
    throw new TypeError(`job_start wallTimeoutMs must be an integer between ${ADDON_JOB_MIN_WALL_TIMEOUT_MS} and ${ADDON_JOB_MAX_WALL_TIMEOUT_MS}`);
  }
  if (input.wallTimeoutMs !== undefined && mode !== "async_task") {
    throw new TypeError('job_start wallTimeoutMs is only supported when mode is "async_task"');
  }
  let presentation;
  if (input.presentation !== undefined) {
    if (mode !== "async_task") {
      throw new TypeError('job_start presentation is only supported when mode is "async_task"');
    }
    presentation = parseJobPresentation(input.presentation?.type, input.presentation?.resourceUri);
    if (!presentation) {
      throw new TypeError("job_start presentation must be a resource_card with a valid resourceUri");
    }
  }
  const normalizedInput = input.input !== undefined ? assertBoundedInput(input.input) : undefined;
  let proposal;
  if (mode === "async_task") {
    proposal = { estimated_agent_calls: 0, max_agent_calls: 0 };
  } else if (input.proposal !== undefined) {
    const next = {};
    if (input.proposal.estimatedAgentCalls !== undefined) {
      if (!isNonNegativeFiniteNumber(input.proposal.estimatedAgentCalls)) {
        throw new TypeError("job_start proposal.estimatedAgentCalls must be a non-negative finite number");
      }
      next.estimated_agent_calls = input.proposal.estimatedAgentCalls;
    }
    if (input.proposal.maxAgentCalls !== undefined) {
      if (!isNonNegativeFiniteNumber(input.proposal.maxAgentCalls)) {
        throw new TypeError("job_start proposal.maxAgentCalls must be a non-negative finite number");
      }
      next.max_agent_calls = input.proposal.maxAgentCalls;
    }
    if (Object.keys(next).length > 0) {
      proposal = next;
    }
  }
  return {
    type: ADDON_JOB_START_EFFECT_TYPE,
    ...mode ? { mode } : {},
    brief,
    ...normalizedInput ? { input: normalizedInput } : {},
    resume_tool: resumeTool,
    ...cancelTool ? { cancel_tool: cancelTool } : {},
    ...idempotencyKey ? { idempotency_key: idempotencyKey } : {},
    ...input.wallTimeoutMs !== undefined ? { wall_timeout_ms: input.wallTimeoutMs } : {},
    ...presentation ? { presentation } : {},
    delivery: "immediate",
    ...proposal ? { proposal } : {}
  };
}
function parseAddonJobResumeToolArguments(value) {
  if (!isPlainRecord(value))
    return;
  const jobId = isNonEmptyString(value.job_id) ? value.job_id.trim() : "";
  const attempt = value.attempt;
  const attemptToken = isNonEmptyString(value.attempt_token) ? value.attempt_token.trim() : "";
  const recovering = value.recovering;
  if (!jobId || typeof attempt !== "number" || !Number.isInteger(attempt) || attempt <= 0 || !attemptToken) {
    return;
  }
  if (typeof recovering !== "boolean") {
    return;
  }
  return {
    job_id: jobId,
    attempt,
    attempt_token: attemptToken,
    recovering
  };
}
function parseAddonJobCancelToolArguments(value) {
  if (!isPlainRecord(value))
    return;
  const jobId = isNonEmptyString(value.job_id) ? value.job_id.trim() : "";
  if (!jobId)
    return;
  let attempt;
  if ("attempt" in value && value.attempt !== undefined) {
    if (typeof value.attempt !== "number" || !Number.isInteger(value.attempt) || value.attempt < 0) {
      return;
    }
    attempt = value.attempt;
  }
  let input;
  if ("input" in value && value.input !== undefined) {
    if (!isPlainRecord(value.input))
      return;
    input = value.input;
  }
  let pauseOnly;
  if ("pause_only" in value && value.pause_only !== undefined) {
    if (typeof value.pause_only !== "boolean")
      return;
    pauseOnly = value.pause_only;
  }
  let reason;
  if ("reason" in value && value.reason !== undefined) {
    if (typeof value.reason !== "string")
      return;
    const trimmed = value.reason.trim();
    if (trimmed)
      reason = trimmed;
  }
  return {
    job_id: jobId,
    ...attempt !== undefined ? { attempt } : {},
    ...input !== undefined ? { input } : {},
    ...pauseOnly !== undefined ? { pause_only: pauseOnly } : {},
    ...reason !== undefined ? { reason } : {}
  };
}
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/updateModes.ts
var ADDON_UPDATE_MODES = {
  HOT: "hot",
  RESTART: "restart"
};
var DEFAULT_ADDON_UPDATE_MODE = ADDON_UPDATE_MODES.RESTART;
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-protocol/src/composerReferenceV2.ts
var ADDON_COMPOSER_REFERENCE_V2_MAX_PREVIEW_IMAGE_BYTES = 2 * 1024 * 1024;
var ADDON_COMPOSER_REFERENCE_V2_MAX_TOTAL_PREVIEW_BYTES = 8 * 1024 * 1024;
var ADDON_COMPOSER_REFERENCE_V2_MAX_USER_MESSAGE_BYTES = 9 * 1024 * 1024;
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/zodJsonSchema.ts
function getV3Def(schema) {
  if (!schema || typeof schema !== "object")
    return;
  const def = schema._def;
  return def && typeof def.typeName === "string" ? def : undefined;
}
function getV4Def(schema) {
  if (!schema || typeof schema !== "object")
    return;
  const def = schema._zod?.def;
  return def && typeof def.type === "string" ? def : undefined;
}
function isOptionalSchema(schema) {
  const v4 = getV4Def(schema);
  if (v4) {
    if (v4.type === "optional" || v4.type === "default" || v4.type === "prefault")
      return true;
    if (v4.type === "readonly" && v4.innerType)
      return isOptionalSchema(v4.innerType);
    if (v4.type === "pipe" && v4.in)
      return isOptionalSchema(v4.in);
    return false;
  }
  const v3 = getV3Def(schema);
  if (!v3)
    return false;
  if (v3.typeName === "ZodOptional" || v3.typeName === "ZodDefault")
    return true;
  if (v3.typeName === "ZodReadonly" && v3.innerType)
    return isOptionalSchema(v3.innerType);
  if (v3.typeName === "ZodEffects" && v3.schema)
    return isOptionalSchema(v3.schema);
  if (v3.typeName === "ZodPipeline" && v3.innerType)
    return isOptionalSchema(v3.innerType);
  return false;
}
function applyDescription(target, schema) {
  const desc = schema?.description ?? getV3Def(schema)?.description;
  if (typeof desc === "string" && desc.length > 0 && target.description === undefined) {
    return { ...target, description: desc };
  }
  return target;
}
function convertV3StringChecks(checks) {
  const result = { type: "string" };
  if (!checks)
    return result;
  for (const check of checks) {
    switch (check.kind) {
      case "min":
        if (typeof check.value === "number")
          result.minLength = check.value;
        break;
      case "max":
        if (typeof check.value === "number")
          result.maxLength = check.value;
        break;
      case "length":
        if (typeof check.value === "number") {
          result.minLength = check.value;
          result.maxLength = check.value;
        }
        break;
      case "regex":
        if (check.regex instanceof RegExp)
          result.pattern = check.regex.source;
        break;
      case "uuid":
        result.format = "uuid";
        break;
      case "email":
        result.format = "email";
        break;
      case "url":
        result.format = "uri";
        break;
      case "datetime":
        result.format = "date-time";
        break;
    }
  }
  return result;
}
function convertV3NumberChecks(checks) {
  const result = { type: "number" };
  if (!checks)
    return result;
  for (const check of checks) {
    switch (check.kind) {
      case "int":
        result.type = "integer";
        break;
      case "min":
        if (typeof check.value === "number") {
          if (check.inclusive === false)
            result.exclusiveMinimum = check.value;
          else
            result.minimum = check.value;
        }
        break;
      case "max":
        if (typeof check.value === "number") {
          if (check.inclusive === false)
            result.exclusiveMaximum = check.value;
          else
            result.maximum = check.value;
        }
        break;
      case "multipleOf":
        if (typeof check.value === "number")
          result.multipleOf = check.value;
        break;
    }
  }
  return result;
}
function unwrapV4CheckDef(check) {
  return check._zod?.def ?? check.def;
}
function convertV4String(def) {
  const result = { type: "string" };
  for (const check of def.checks ?? []) {
    const c = unwrapV4CheckDef(check);
    if (!c)
      continue;
    if (c.check === "min_length" && typeof c.minimum === "number") {
      result.minLength = c.minimum;
    } else if (c.check === "max_length" && typeof c.maximum === "number") {
      result.maxLength = c.maximum;
    } else if (c.check === "length_equals" && typeof c.length === "number") {
      result.minLength = c.length;
      result.maxLength = c.length;
    } else if (c.check === "string_format") {
      if (c.format === "uuid")
        result.format = "uuid";
      else if (c.format === "email")
        result.format = "email";
      else if (c.format === "url")
        result.format = "uri";
      else if (c.format === "datetime")
        result.format = "date-time";
      else if (c.format === "regex" && c.pattern instanceof RegExp)
        result.pattern = c.pattern.source;
    }
  }
  return result;
}
function convertV4Number(def) {
  const result = { type: "number" };
  for (const check of def.checks ?? []) {
    const c = unwrapV4CheckDef(check);
    if (!c)
      continue;
    if (c.check === "number_format" && (c.format === "safeint" || c.format === "int32" || c.format === "uint32")) {
      result.type = "integer";
    } else if (c.check === "greater_than" && typeof c.value === "number") {
      if (c.inclusive === false)
        result.exclusiveMinimum = c.value;
      else
        result.minimum = c.value;
    } else if (c.check === "less_than" && typeof c.value === "number") {
      if (c.inclusive === false)
        result.exclusiveMaximum = c.value;
      else
        result.maximum = c.value;
    } else if (c.check === "multiple_of" && typeof c.value === "number") {
      result.multipleOf = c.value;
    }
  }
  return result;
}
function convertV4Array(def) {
  const result = {
    type: "array",
    items: convertNode(def.element)
  };
  for (const check of def.checks ?? []) {
    const c = unwrapV4CheckDef(check);
    if (!c)
      continue;
    if (c.check === "min_length" && typeof c.minimum === "number")
      result.minItems = c.minimum;
    else if (c.check === "max_length" && typeof c.maximum === "number")
      result.maxItems = c.maximum;
    else if (c.check === "length_equals" && typeof c.length === "number") {
      result.minItems = c.length;
      result.maxItems = c.length;
    }
  }
  return result;
}
function convertV4Node(def) {
  switch (def.type) {
    case "string":
      return convertV4String(def);
    case "number":
      return convertV4Number(def);
    case "boolean":
      return { type: "boolean" };
    case "null":
      return { type: "null" };
    case "literal": {
      const vals = Array.isArray(def.values) ? def.values : [];
      return vals.length === 1 ? { const: vals[0] } : { enum: [...vals] };
    }
    case "enum": {
      const entries = def.entries ?? {};
      const vals = Object.values(entries);
      const allStrings = vals.every((v) => typeof v === "string");
      return allStrings ? { type: "string", enum: vals } : { enum: vals };
    }
    case "array":
      return convertV4Array(def);
    case "object": {
      const shape = def.shape ?? {};
      const properties = {};
      const required = [];
      for (const [key, fieldSchema] of Object.entries(shape)) {
        properties[key] = convertNode(fieldSchema);
        if (!isOptionalSchema(fieldSchema)) {
          required.push(key);
        }
      }
      const catchallType = def.catchall?.type ?? def.catchall?._zod?.def?.type;
      return {
        type: "object",
        properties,
        ...required.length > 0 ? { required } : {},
        ...catchallType === "never" ? { additionalProperties: false } : {}
      };
    }
    case "record":
      return {
        type: "object",
        additionalProperties: convertNode(def.valueType)
      };
    case "optional":
    case "readonly":
      return convertNode(def.innerType);
    case "default":
    case "prefault": {
      const inner = convertNode(def.innerType);
      const defaultVal = typeof def.defaultValue === "function" ? def.defaultValue() : def.defaultValue;
      return defaultVal !== undefined ? { ...inner, default: defaultVal } : inner;
    }
    case "nullable": {
      const inner = convertNode(def.innerType);
      if (typeof inner.type === "string") {
        return { ...inner, type: [inner.type, "null"] };
      }
      return { anyOf: [inner, { type: "null" }] };
    }
    case "union":
      return {
        anyOf: Array.isArray(def.options) ? def.options.map((option) => convertNode(option)) : []
      };
    case "pipe":
      return convertNode(def.in);
    case "any":
    case "unknown":
    default:
      return {};
  }
}
function convertV3Node(def) {
  switch (def.typeName) {
    case "ZodString":
      return convertV3StringChecks(def.checks);
    case "ZodNumber":
      return convertV3NumberChecks(def.checks);
    case "ZodBoolean":
      return { type: "boolean" };
    case "ZodNull":
      return { type: "null" };
    case "ZodLiteral":
      return { const: def.value };
    case "ZodEnum":
      return {
        type: "string",
        enum: Array.isArray(def.values) ? [...def.values] : []
      };
    case "ZodNativeEnum": {
      const enumObj = def.values;
      const vals = enumObj ? Object.entries(enumObj).filter(([key]) => Number.isNaN(Number(key))).map(([, val]) => val) : [];
      return { enum: vals };
    }
    case "ZodArray": {
      const result = {
        type: "array",
        items: convertNode(def.type)
      };
      if (def.exactLength && typeof def.exactLength.value === "number") {
        result.minItems = def.exactLength.value;
        result.maxItems = def.exactLength.value;
      } else {
        if (def.minLength && typeof def.minLength.value === "number") {
          result.minItems = def.minLength.value;
        }
        if (def.maxLength && typeof def.maxLength.value === "number") {
          result.maxItems = def.maxLength.value;
        }
      }
      return result;
    }
    case "ZodObject": {
      const rawShape = typeof def.shape === "function" ? def.shape() : def.shape ?? {};
      const properties = {};
      const required = [];
      for (const [key, fieldSchema] of Object.entries(rawShape)) {
        properties[key] = convertNode(fieldSchema);
        if (!isOptionalSchema(fieldSchema)) {
          required.push(key);
        }
      }
      return {
        type: "object",
        properties,
        ...required.length > 0 ? { required } : {},
        ...def.unknownKeys === "strict" ? { additionalProperties: false } : {}
      };
    }
    case "ZodRecord":
      return {
        type: "object",
        additionalProperties: convertNode(def.valueType)
      };
    case "ZodOptional":
    case "ZodReadonly":
      return convertNode(def.innerType);
    case "ZodDefault": {
      const inner = convertNode(def.innerType);
      const defaultVal = typeof def.defaultValue === "function" ? def.defaultValue() : undefined;
      return defaultVal !== undefined ? { ...inner, default: defaultVal } : inner;
    }
    case "ZodNullable": {
      const inner = convertNode(def.innerType);
      if (typeof inner.type === "string") {
        return { ...inner, type: [inner.type, "null"] };
      }
      return { anyOf: [inner, { type: "null" }] };
    }
    case "ZodUnion":
    case "ZodDiscriminatedUnion":
      return {
        anyOf: Array.isArray(def.options) ? def.options.map((option) => convertNode(option)) : []
      };
    case "ZodEffects":
      return convertNode(def.schema);
    case "ZodAny":
    case "ZodUnknown":
    default:
      return {};
  }
}
function convertNode(schema) {
  if (!schema || typeof schema !== "object") {
    return {};
  }
  if (typeof schema.toJSONSchema === "function") {
    try {
      const raw = schema.toJSONSchema({ io: "input", unrepresentable: "any" });
      if (raw && typeof raw === "object" && !Array.isArray(raw)) {
        const { $schema: _ignored, ...rest } = raw;
        return rest;
      }
    } catch {}
  }
  const v4 = getV4Def(schema);
  if (v4) {
    return applyDescription(convertV4Node(v4), schema);
  }
  const v3 = getV3Def(schema);
  if (v3) {
    return applyDescription(convertV3Node(v3), schema);
  }
  return {};
}
function zodToMcpInputSchema(schema) {
  const converted = convertNode(schema);
  if (converted.type === "object") {
    return converted;
  }
  return { type: "object", properties: {}, ...converted };
}

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/typedMcpServer.ts
class McpToolError extends Error {
  code;
  retryable;
  details;
  constructor(code, message, options = {}) {
    super(message, options.cause !== undefined ? { cause: options.cause } : undefined);
    this.name = "McpToolError";
    this.code = code;
    this.retryable = options.retryable;
    this.details = options.details;
  }
}
function defineMcpTool(definition) {
  const name = definition.name.trim();
  if (!name) {
    throw new TypeError("MCP tool name must be a non-empty string");
  }
  return {
    ...definition,
    name,
    visibility: definition.visibility ?? "model"
  };
}
function createTextToolResult(text, options = {}) {
  return {
    content: [{ type: "text", text }],
    ...options.isError ? { isError: true } : {},
    ...options._meta ? { _meta: options._meta } : {}
  };
}
function createJsonToolResult(value, options = {}) {
  return createTextToolResult(JSON.stringify(value), options);
}
function readMetaRecord(params) {
  if (!params || typeof params !== "object" || Array.isArray(params))
    return;
  const meta = params._meta;
  if (!meta || typeof meta !== "object" || Array.isArray(meta))
    return;
  return meta;
}
function defaultFormatError(error) {
  if (error instanceof McpToolError) {
    return createJsonToolResult({
      code: error.code,
      message: error.message,
      ...error.retryable !== undefined ? { retryable: error.retryable } : {},
      ...error.details !== undefined ? { details: error.details } : {}
    }, { isError: true });
  }
  return createJsonToolResult({
    code: "internal_error",
    message: "Tool execution failed"
  }, { isError: true });
}
function formatValidationIssue(error) {
  if (error && typeof error === "object" && "issues" in error && Array.isArray(error.issues)) {
    const first = error.issues[0];
    if (first) {
      const pathStr = Array.isArray(first.path) && first.path.length > 0 ? `${first.path.join(".")}: ` : "";
      const msg = typeof first.message === "string" ? first.message : "invalid value";
      return `${pathStr}${msg}`;
    }
  }
  return "Invalid tool arguments";
}
function createTypedMcpServer(options) {
  const toolMap = new Map;
  for (const tool of options.tools) {
    if (toolMap.has(tool.name)) {
      throw new Error(`Duplicate MCP tool registration: ${tool.name}`);
    }
    toolMap.set(tool.name, tool);
  }
  const listedTools = options.tools.filter((tool) => options.includeHostToolsInList || (tool.visibility ?? "model") === "model").map((tool) => ({
    name: tool.name,
    description: tool.description,
    inputSchema: tool.jsonSchema ?? zodToMcpInputSchema(tool.inputSchema),
    ...tool.annotations ? { annotations: tool.annotations } : {}
  }));
  const middlewares = options.middleware ?? [];
  const formatError = options.formatError ?? ((err) => defaultFormatError(err));
  async function invokeTool(params, requestId = null) {
    if (!params || typeof params !== "object" || Array.isArray(params)) {
      return {
        result: defaultFormatError(new McpToolError("invalid_arguments", "Tool call params must be an object"))
      };
    }
    const record = params;
    const toolName = typeof record.name === "string" ? record.name.trim() : "";
    if (!toolName) {
      return {
        result: defaultFormatError(new McpToolError("invalid_arguments", "Tool name must be a non-empty string"))
      };
    }
    const tool = toolMap.get(toolName);
    if (!tool) {
      return { rpcError: { code: -32602, message: `unknown tool: ${toolName}` } };
    }
    const meta = readMetaRecord(params);
    const ctx = {
      requestId,
      toolName,
      rawParams: params,
      invocation: addonInvocationContextFromToolCall(params),
      evalContext: addonEvalContextFromToolCall(params),
      interactionContext: readAddonInteractionContext(meta),
      oauthAccounts: addonDeviceOAuthAccountsFromToolCall(params)
    };
    const rawArgs = record.arguments === undefined ? {} : record.arguments;
    const parsed = tool.inputSchema.safeParse(rawArgs);
    if (!parsed.success) {
      const validationError = "error" in parsed ? parsed.error : undefined;
      return {
        result: formatError(new McpToolError("invalid_arguments", formatValidationIssue(validationError)), ctx)
      };
    }
    let index = -1;
    const dispatch = async (cursor) => {
      if (cursor <= index) {
        throw new Error("MCP middleware called next() multiple times");
      }
      index = cursor;
      const current = middlewares[cursor];
      if (!current) {
        return await tool.handler(parsed.data, ctx);
      }
      return await current(ctx, () => dispatch(cursor + 1));
    };
    try {
      const result = await dispatch(0);
      return { result };
    } catch (error) {
      return { result: formatError(error, ctx) };
    }
  }
  const base = createMcpServer({
    serverInfo: options.serverInfo,
    protocolVersion: options.protocolVersion,
    capabilities: options.capabilities,
    connectionLifecycle: options.connectionLifecycle,
    listTools: () => listedTools,
    callTool: async (id, params, io) => {
      const outcome = await invokeTool(params, id);
      if (outcome.rpcError) {
        io.fail(id, outcome.rpcError.code, outcome.rpcError.message);
        return;
      }
      io.respond(id, outcome.result ?? createTextToolResult(""));
    },
    onShutdown: options.onShutdown
  });
  return {
    ...base,
    getListedTools: () => listedTools.map((item) => ({ ...item })),
    invokeTool
  };
}
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/workspaceFiles.ts
import crypto from "node:crypto";
import fs from "node:fs";
import fsPromises from "node:fs/promises";
import path from "node:path";

class WorkspaceFileError extends Error {
  code;
  constructor(code, message) {
    super(message);
    this.code = code;
    this.name = "WorkspaceFileError";
  }
}
function isAbsoluteCrossPlatform(rawPath) {
  if (path.isAbsolute(rawPath))
    return true;
  return /^[A-Za-z]:[\\/]/.test(rawPath);
}
function resolveRealPathOrNearestAncestor(targetPath) {
  const normalized = path.resolve(targetPath);
  if (fs.existsSync(normalized)) {
    return fs.realpathSync(normalized);
  }
  const missingSegments = [];
  let current = normalized;
  while (!fs.existsSync(current)) {
    const parent = path.dirname(current);
    if (parent === current) {
      return normalized;
    }
    missingSegments.unshift(path.basename(current));
    current = parent;
  }
  const realBase = fs.realpathSync(current);
  return path.join(realBase, ...missingSegments);
}
function isWithinRoot(realTarget, realRoot) {
  const relative = path.relative(realRoot, realTarget);
  return relative === "" || !relative.startsWith("..") && !path.isAbsolute(relative);
}
function resolveWorkspaceFilePath(rawPath, options = {}) {
  const trimmed = typeof rawPath === "string" ? rawPath.trim() : "";
  if (!trimmed || trimmed.includes("\x00") || !isAbsoluteCrossPlatform(trimmed)) {
    throw new WorkspaceFileError("invalid_path", "File path must be a non-empty absolute path");
  }
  const normalized = path.resolve(trimmed);
  if (options.mustExist && !fs.existsSync(normalized)) {
    throw new WorkspaceFileError("not_found", `File does not exist: ${normalized}`);
  }
  const realTarget = resolveRealPathOrNearestAncestor(normalized);
  if (options.allowAnyPath !== true) {
    const validRoots = (options.allowedRoots ?? []).map((root) => root.trim()).filter(Boolean).map((root) => resolveRealPathOrNearestAncestor(root));
    if (validRoots.length === 0) {
      throw new WorkspaceFileError("missing_allowed_root", "No trusted workspace root is available for file access");
    }
    if (!validRoots.some((root) => isWithinRoot(realTarget, root))) {
      throw new WorkspaceFileError("path_outside_root", "File path is outside the allowed workspace directories");
    }
  }
  return realTarget;
}
async function openBoundedReadStream(rawPath, options) {
  if (!Number.isInteger(options.maxBytes) || options.maxBytes <= 0) {
    throw new TypeError("maxBytes must be a positive integer");
  }
  const resolved = resolveWorkspaceFilePath(rawPath, {
    allowedRoots: options.allowedRoots,
    allowAnyPath: options.allowAnyPath,
    mustExist: true
  });
  const handle = await fsPromises.open(resolved, "r");
  let closed = false;
  const close = async () => {
    if (closed)
      return;
    closed = true;
    await handle.close().catch(() => {
      return;
    });
  };
  try {
    const stat = await handle.stat();
    if (!stat.isFile()) {
      await close();
      throw new WorkspaceFileError("not_regular_file", "Target path is not a regular file");
    }
    if (stat.size > options.maxBytes) {
      await close();
      throw new WorkspaceFileError("file_too_large", `File size (${stat.size} bytes) exceeds limit (${options.maxBytes} bytes)`);
    }
    const nodeStream = handle.createReadStream({ autoClose: false });
    let bytesRead = 0;
    const stream = new ReadableStream({
      start(controller) {
        nodeStream.on("data", (chunk) => {
          const bytes = typeof chunk === "string" ? new TextEncoder().encode(chunk) : new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength);
          bytesRead += bytes.byteLength;
          if (bytesRead > options.maxBytes) {
            nodeStream.destroy();
            close();
            controller.error(new WorkspaceFileError("file_too_large", `File size (${bytesRead} bytes) exceeds limit (${options.maxBytes} bytes)`));
            return;
          }
          controller.enqueue(bytes);
          if (controller.desiredSize !== null && controller.desiredSize <= 0) {
            nodeStream.pause();
          }
        });
        nodeStream.on("end", () => {
          close();
          controller.close();
        });
        nodeStream.on("error", (error) => {
          close();
          controller.error(error);
        });
      },
      pull() {
        nodeStream.resume();
      },
      async cancel() {
        nodeStream.destroy();
        await close();
      }
    });
    return {
      path: resolved,
      size: stat.size,
      stream,
      close
    };
  } catch (error) {
    await close();
    throw error;
  }
}
function isReadableStream(value) {
  return typeof value === "object" && value !== null && typeof value.getReader === "function";
}
async function writeFileAtomically(rawPath, source, options) {
  if (!Number.isInteger(options.maxBytes) || options.maxBytes <= 0) {
    throw new TypeError("maxBytes must be a positive integer");
  }
  const resolved = resolveWorkspaceFilePath(rawPath, {
    allowedRoots: options.allowedRoots,
    allowAnyPath: options.allowAnyPath,
    mustExist: false
  });
  const dir = path.dirname(resolved);
  if (options.mkdir !== false) {
    await fsPromises.mkdir(dir, { recursive: true });
  }
  const verifiedTarget = resolveWorkspaceFilePath(resolved, {
    allowedRoots: options.allowedRoots,
    allowAnyPath: options.allowAnyPath,
    mustExist: false
  });
  const tempPath = path.join(path.dirname(verifiedTarget), `.${path.basename(verifiedTarget)}.${crypto.randomBytes(6).toString("hex")}.tmp`);
  let handle;
  let bytesWritten = 0;
  try {
    handle = await fsPromises.open(tempPath, "wx", 384);
    if (source instanceof Uint8Array) {
      if (source.byteLength > options.maxBytes) {
        throw new WorkspaceFileError("file_too_large", `Payload size (${source.byteLength} bytes) exceeds limit (${options.maxBytes} bytes)`);
      }
      await handle.writeFile(source);
      bytesWritten = source.byteLength;
    } else if (isReadableStream(source)) {
      const reader = source.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done)
            break;
          if (!value || value.byteLength === 0)
            continue;
          bytesWritten += value.byteLength;
          if (bytesWritten > options.maxBytes) {
            await reader.cancel().catch(() => {
              return;
            });
            throw new WorkspaceFileError("file_too_large", `Stream exceeded maximum size of ${options.maxBytes} bytes`);
          }
          await handle.write(value);
        }
      } finally {
        reader.releaseLock();
      }
    } else {
      for await (const chunk of source) {
        if (!chunk || chunk.byteLength === 0)
          continue;
        bytesWritten += chunk.byteLength;
        if (bytesWritten > options.maxBytes) {
          throw new WorkspaceFileError("file_too_large", `Stream exceeded maximum size of ${options.maxBytes} bytes`);
        }
        await handle.write(chunk);
      }
    }
    await handle.sync().catch(() => {
      return;
    });
    await handle.close();
    handle = undefined;
    await fsPromises.rename(tempPath, verifiedTarget);
    return { path: verifiedTarget, bytesWritten };
  } catch (error) {
    if (handle) {
      await handle.close().catch(() => {
        return;
      });
    }
    await fsPromises.rm(tempPath, { force: true }).catch(() => {
      return;
    });
    throw error;
  }
}
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/workspaceRoot.ts
import fs2 from "node:fs";
import path2 from "node:path";
var DEVICE_MCP_ENV_MARKERS = [
  "MANUS_ADDON_DATA_DIRECTORY",
  "MANUS_ADDON_TOOLS_DIRECTORY",
  "MANUS_ADDON_PACKAGE_ROOT"
];
function isFilesystemRoot(resolvedPath) {
  return path2.parse(resolvedPath).root === resolvedPath;
}
function hasDeviceEnvMarkers(env) {
  return DEVICE_MCP_ENV_MARKERS.some((key) => {
    const val = env[key];
    return typeof val === "string" && val.trim().length > 0;
  });
}
function normalizeAndValidateRoot(rawRoot, options) {
  let resolved;
  try {
    resolved = resolveWorkspaceFilePath(rawRoot, {
      allowedRoots: [rawRoot],
      mustExist: options.mustExist
    });
  } catch (error) {
    if (error instanceof WorkspaceFileError) {
      throw new McpToolError(error.code, error.message, { retryable: false, cause: error });
    }
    throw error;
  }
  if (options.allowFilesystemRoot !== true && isFilesystemRoot(resolved)) {
    throw new McpToolError("invalid_path", "Filesystem root cannot be used as a workspace root", {
      retryable: false
    });
  }
  if (fs2.existsSync(resolved)) {
    const stat = fs2.statSync(resolved);
    if (!stat.isDirectory()) {
      throw new McpToolError("invalid_path", "Workspace root path must be a directory", {
        retryable: false
      });
    }
  }
  return resolved;
}
function dedupeRoots(roots) {
  const seen = new Set;
  const unique = [];
  for (const root of roots) {
    if (!seen.has(root)) {
      seen.add(root);
      unique.push(root);
    }
  }
  return unique;
}
function detectWorkspaceExecutionMode(options = {}) {
  if (options.mode === "device_mcp" || options.mode === "runtime_mcp") {
    return options.mode;
  }
  const env = options.env ?? process.env;
  if (hasDeviceEnvMarkers(env)) {
    return "device_mcp";
  }
  return "runtime_mcp";
}
function resolveWorkspaceRoot(options = {}) {
  const mode = detectWorkspaceExecutionMode(options);
  const validateOpts = {
    mustExist: options.mustExist,
    allowFilesystemRoot: options.allowFilesystemRoot
  };
  if (mode === "device_mcp") {
    const rawWorkingDir = options.invocation?.workingDirectory?.trim();
    if (!rawWorkingDir) {
      throw new McpToolError("missing_workspace_root", "Trusted invocationContext.workingDirectory is required in device_mcp mode", { retryable: false });
    }
    const workspaceRoot = normalizeAndValidateRoot(rawWorkingDir, validateOpts);
    return {
      mode: "device_mcp",
      workspaceRoot,
      allowedRoots: [workspaceRoot]
    };
  }
  const env = options.env ?? process.env;
  let configuredPrimary = options.runtimeWorkspaceRoot?.trim() || "";
  if (!configuredPrimary && options.runtimeWorkspaceEnvVars) {
    for (const envName of options.runtimeWorkspaceEnvVars) {
      const candidate = env[envName]?.trim();
      if (candidate) {
        configuredPrimary = candidate;
        break;
      }
    }
  }
  const normalizedConfiguredAllowed = (options.runtimeAllowedRoots ?? []).map((root) => root.trim()).filter(Boolean).map((root) => normalizeAndValidateRoot(root, { allowFilesystemRoot: options.allowFilesystemRoot }));
  const normalizedPrimary = configuredPrimary ? normalizeAndValidateRoot(configuredPrimary, validateOpts) : undefined;
  const configuredRoots = dedupeRoots([
    ...normalizedPrimary ? [normalizedPrimary] : [],
    ...normalizedConfiguredAllowed
  ]);
  const invocationDir = options.invocation?.workingDirectory?.trim();
  if (options.mode !== "runtime_mcp" && options.invocation !== undefined && !invocationDir) {
    throw new McpToolError("missing_workspace_root", "Trusted invocationContext.workingDirectory is required when invocationContext is present in auto mode", { retryable: false });
  }
  if (invocationDir) {
    const resolvedInvocation = normalizeAndValidateRoot(invocationDir, validateOpts);
    if (configuredRoots.length > 0) {
      try {
        resolveWorkspaceFilePath(resolvedInvocation, {
          allowedRoots: configuredRoots,
          mustExist: options.mustExist
        });
      } catch (error) {
        if (error instanceof WorkspaceFileError) {
          throw new McpToolError(error.code, error.message, { retryable: false, cause: error });
        }
        throw error;
      }
      return {
        mode: "runtime_mcp",
        workspaceRoot: resolvedInvocation,
        allowedRoots: dedupeRoots([resolvedInvocation, ...configuredRoots])
      };
    }
    return {
      mode: "runtime_mcp",
      workspaceRoot: resolvedInvocation,
      allowedRoots: [resolvedInvocation]
    };
  }
  const workspaceRoot = normalizedPrimary ?? normalizedConfiguredAllowed[0];
  if (!workspaceRoot) {
    throw new McpToolError("missing_workspace_root", "Explicit runtimeWorkspaceRoot or runtimeAllowedRoots is required in runtime_mcp mode", { retryable: false });
  }
  if (options.mustExist && !fs2.existsSync(workspaceRoot)) {
    throw new McpToolError("not_found", `Workspace root does not exist: ${workspaceRoot}`, {
      retryable: false
    });
  }
  return {
    mode: "runtime_mcp",
    workspaceRoot,
    allowedRoots: dedupeRoots([workspaceRoot, ...configuredRoots])
  };
}
function resolvePathWithinWorkspace(rawPath, workspace, options = {}) {
  const allowedRoots = typeof workspace === "string" ? [workspace] : Array.isArray(workspace) ? workspace : workspace.allowedRoots;
  try {
    return resolveWorkspaceFilePath(rawPath, {
      allowedRoots,
      mustExist: options.mustExist
    });
  } catch (error) {
    if (error instanceof WorkspaceFileError) {
      throw new McpToolError(error.code, error.message, { retryable: false, cause: error });
    }
    throw error;
  }
}
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/backend/runtime-auth.ts
import crypto2 from "node:crypto";
var SUBJECT_TOKEN_META_KEY = "ai.manus/subjectToken";
var runtimeSessionRefreshMarginMs = 60000;
var maxCachedSessions = 8;
function subjectTokenFromToolCall(params) {
  if (!params || typeof params !== "object" || Array.isArray(params)) {
    return "";
  }
  const meta = params._meta;
  if (!meta || typeof meta !== "object" || Array.isArray(meta)) {
    return "";
  }
  const token = meta[SUBJECT_TOKEN_META_KEY];
  return typeof token === "string" ? token.trim() : "";
}
function subjectCacheKey(subjectToken) {
  return crypto2.createHash("sha256").update(subjectToken).digest("base64url");
}
function canOpenRuntimeConnection(credential, now = Date.now()) {
  return credential.expiresAtMs - now > runtimeSessionRefreshMarginMs;
}

class RuntimeSessionCache {
  bootstrap;
  sessions = new Map;
  inFlight = new Map;
  constructor(bootstrap) {
    this.bootstrap = bootstrap;
  }
  async get(subjectToken) {
    const token = subjectToken.trim();
    if (!token) {
      throw new Error("missing_subject_token");
    }
    const cacheKey = subjectCacheKey(token);
    const cached = this.sessions.get(cacheKey);
    if (cached && canOpenRuntimeConnection(cached)) {
      return cached;
    }
    const pending = this.inFlight.get(cacheKey);
    if (pending) {
      return pending;
    }
    const request = this.bootstrap(token).then((session) => {
      if (!session.token || !Number.isFinite(session.expiresAtMs) || session.expiresAtMs <= Date.now()) {
        throw new Error("invalid_runtime_session");
      }
      const credential = { cacheKey, ...session };
      this.sessions.set(cacheKey, credential);
      this.prune();
      return credential;
    }).finally(() => this.inFlight.delete(cacheKey));
    this.inFlight.set(cacheKey, request);
    return request;
  }
  invalidate(credential) {
    if (credential && this.sessions.get(credential.cacheKey)?.token === credential.token) {
      this.sessions.delete(credential.cacheKey);
    }
  }
  prune() {
    const now = Date.now();
    for (const [key, credential] of this.sessions) {
      if (credential.expiresAtMs <= now) {
        this.sessions.delete(key);
      }
    }
    while (this.sessions.size > maxCachedSessions) {
      const oldest = this.sessions.keys().next().value;
      if (typeof oldest !== "string")
        break;
      this.sessions.delete(oldest);
    }
  }
}
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/backend/addonServerClient.ts
import { AsyncLocalStorage } from "node:async_hooks";

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/backend/presignedTransfer.ts
import { once } from "node:events";
import http from "node:http";
import https from "node:https";

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/backend/safeUrl.ts
import dns from "node:dns";
import net from "node:net";
var MAX_UNTRUSTED_URL_LENGTH = 2000;
var DEFAULT_UNTRUSTED_MAX_RESPONSE_BYTES = 2 * 1024 * 1024;
var REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);
var SENSITIVE_REDIRECT_HEADERS = new Set(["authorization", "cookie", "proxy-authorization"]);
var ALWAYS_BLOCKED_INTERNAL_DOMAINS = ["localhost", "internal", "local", "svc"];
var BLOCKED_COMPANY_DOMAINS = [
  "manus.im",
  "manus.ai",
  "butterfly-effect.dev",
  "manus.dog",
  "cue.im",
  "monica.im",
  "monica.cn",
  "manus-tunnel.ai",
  "microvm.site",
  "orkv10000036.app"
];
var BLOCKED_IPV4 = new net.BlockList;
var BLOCKED_IPV6 = new net.BlockList;
for (const [address, prefix] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.88.99.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 4],
  ["240.0.0.0", 4]
]) {
  BLOCKED_IPV4.addSubnet(address, prefix, "ipv4");
}
for (const [address, prefix] of [
  ["::", 96],
  ["::ffff:0:0", 96],
  ["64:ff9b::", 96],
  ["64:ff9b:1::", 48],
  ["100::", 64],
  ["2001::", 23],
  ["2001:db8::", 32],
  ["2002::", 16],
  ["3fff::", 20],
  ["5f00::", 16],
  ["fc00::", 7],
  ["fe80::", 10],
  ["fec0::", 10],
  ["ff00::", 8]
]) {
  BLOCKED_IPV6.addSubnet(address, prefix, "ipv6");
}
function isRemoteHttpUrl(value) {
  return /^https?:\/\//i.test(value.trim());
}
function isPublicIpAddress(address) {
  const normalized = address.trim().replace(/^\[|\]$/g, "");
  const family = net.isIP(normalized);
  if (family === 4)
    return !BLOCKED_IPV4.check(normalized, "ipv4");
  if (family === 6)
    return !BLOCKED_IPV6.check(normalized, "ipv6");
  return false;
}
function normalizeHost(hostname) {
  return hostname.trim().toLowerCase().replace(/^\[|\]$/g, "").replace(/\.+$/, "");
}
function matchesDomainList(host, domains) {
  return domains.some((domain) => host === domain || host.endsWith(`.${domain}`));
}
function isBlockedInternalOrCompanyHost(hostname, options = {}) {
  const host = normalizeHost(hostname);
  if (!host)
    return true;
  if (net.isIP(host) !== 0) {
    return !isPublicIpAddress(host);
  }
  if (!host.includes(".") || matchesDomainList(host, ALWAYS_BLOCKED_INTERNAL_DOMAINS)) {
    return true;
  }
  if (!options.allowCompanyDomains && matchesDomainList(host, BLOCKED_COMPANY_DOMAINS)) {
    const allowedSet = new Set((options.allowedCompanyHosts ?? []).map(normalizeHost));
    if (!allowedSet.has(host)) {
      return true;
    }
  }
  return false;
}
function validateUntrustedHttpsUrlSyntax(rawUrl, options = {}) {
  const label = options.label?.trim() || "Remote URL";
  const trimmed = rawUrl.trim();
  const maxLength = options.maxLength ?? MAX_UNTRUSTED_URL_LENGTH;
  if (!trimmed) {
    throw new McpToolError("invalid_arguments", `${label} is required`);
  }
  if (trimmed.length > maxLength) {
    throw new McpToolError("invalid_arguments", `${label} exceeds maximum length of ${maxLength} characters`);
  }
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new McpToolError("invalid_arguments", `${label} is not a valid URL`);
  }
  if (parsed.protocol !== "https:") {
    throw new McpToolError("invalid_arguments", `${label} must use https://`);
  }
  if (parsed.username || parsed.password) {
    throw new McpToolError("invalid_arguments", `${label} must not contain embedded credentials`);
  }
  if (isBlockedInternalOrCompanyHost(parsed.hostname, options)) {
    throw new McpToolError("invalid_arguments", `${label} must target a public external HTTPS host`);
  }
  return parsed;
}
function createSsrfBlockedError() {
  return new McpToolError("ssrf_blocked", "Refusing to connect to non-public or disallowed host");
}
function createPublicOnlyLookup(options = {}) {
  const resolver = options.resolver ?? dns.lookup;
  return (hostname, lookupOptions, callback) => {
    const normalized = normalizeHost(hostname);
    if (isBlockedInternalOrCompanyHost(normalized, options)) {
      callback(createSsrfBlockedError(), "", 0);
      return;
    }
    if (net.isIP(normalized) !== 0) {
      const family = net.isIP(normalized);
      if (lookupOptions?.all) {
        callback(null, [
          { address: normalized, family }
        ]);
        return;
      }
      callback(null, normalized, family);
      return;
    }
    resolver(normalized, { ...lookupOptions, all: true }, (error, addresses) => {
      if (error) {
        callback(error, "", 0);
        return;
      }
      const list = Array.isArray(addresses) ? addresses : [];
      const first = list[0];
      if (!first || list.some((item) => !isPublicIpAddress(item.address))) {
        callback(createSsrfBlockedError(), "", 0);
        return;
      }
      if (lookupOptions?.all) {
        callback(null, list);
        return;
      }
      callback(null, first.address, first.family);
    });
  };
}

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/backend/presignedTransfer.ts
var DEFAULT_PRESIGNED_URL_MAX_LENGTH = 8192;
var DEFAULT_PRESIGNED_IDLE_TIMEOUT_MS = 60000;
function isLoopbackHost(hostname) {
  const normalized = hostname.trim().toLowerCase().replace(/^\[|\]$/g, "");
  return normalized === "localhost" || normalized === "127.0.0.1" || normalized === "::1";
}
function resolveTransferTarget(rawUrl, label, options) {
  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error("invalid_transfer_url");
  }
  if (options.allowLoopbackHttp === true && parsed.protocol === "http:" && isLoopbackHost(parsed.hostname)) {
    if (parsed.username || parsed.password) {
      throw new Error(`ssrf_blocked: ${label} must not contain embedded credentials`);
    }
    return { url: parsed, isLoopbackHttp: true };
  }
  if (parsed.protocol !== "https:") {
    throw new Error("transfer_url_must_be_https");
  }
  try {
    const validated = validateUntrustedHttpsUrlSyntax(rawUrl, {
      label,
      maxLength: options.maxUrlLength ?? DEFAULT_PRESIGNED_URL_MAX_LENGTH,
      allowCompanyDomains: options.allowCompanyDomains,
      allowedCompanyHosts: options.allowedCompanyHosts
    });
    return { url: validated, isLoopbackHttp: false };
  } catch (error) {
    const message = error instanceof Error ? error.message : "disallowed transfer URL";
    throw new Error(`ssrf_blocked: ${message}`);
  }
}
function headerToSingleString(raw) {
  if (typeof raw === "string")
    return raw;
  if (Array.isArray(raw) && raw.length > 0 && typeof raw[0] === "string")
    return raw[0];
  return null;
}
function createTransferWatchdog(options) {
  const controller = new AbortController;
  const idleMs = options.idleTimeoutMs ?? DEFAULT_PRESIGNED_IDLE_TIMEOUT_MS;
  const totalMs = options.timeoutMs;
  let abortedBy;
  let idleTimer;
  let totalTimer;
  const trigger = (kind) => {
    if (controller.signal.aborted)
      return;
    abortedBy = kind;
    if (idleTimer) {
      clearTimeout(idleTimer);
      idleTimer = undefined;
    }
    if (totalTimer) {
      clearTimeout(totalTimer);
      totalTimer = undefined;
    }
    controller.abort();
  };
  const onCallerAbort = () => trigger("caller");
  if (options.callerSignal) {
    if (options.callerSignal.aborted) {
      trigger("caller");
    } else {
      options.callerSignal.addEventListener("abort", onCallerAbort, { once: true });
    }
  }
  const touch = () => {
    if (controller.signal.aborted || !Number.isFinite(idleMs) || idleMs <= 0)
      return;
    if (idleTimer)
      clearTimeout(idleTimer);
    idleTimer = setTimeout(() => trigger("idle"), idleMs);
    idleTimer.unref?.();
  };
  if (!controller.signal.aborted) {
    touch();
    if (totalMs !== undefined && Number.isFinite(totalMs) && totalMs > 0) {
      totalTimer = setTimeout(() => trigger("total"), totalMs);
      totalTimer.unref?.();
    }
  }
  return {
    signal: controller.signal,
    touch,
    createAbortError: () => {
      if (abortedBy === "caller" || options.callerSignal?.aborted) {
        if (options.callerSignal?.reason instanceof Error)
          return options.callerSignal.reason;
        const err = new Error("The operation was aborted.");
        err.name = "AbortError";
        return err;
      }
      const err = new Error(abortedBy === "idle" ? `The transfer stalled without progress for ${idleMs}ms.` : "The operation timed out.");
      err.name = "TimeoutError";
      return err;
    },
    dispose: () => {
      if (idleTimer) {
        clearTimeout(idleTimer);
        idleTimer = undefined;
      }
      if (totalTimer) {
        clearTimeout(totalTimer);
        totalTimer = undefined;
      }
      options.callerSignal?.removeEventListener("abort", onCallerAbort);
    }
  };
}
async function* trackStreamProgress(source, touch) {
  for await (const chunk of source) {
    if (chunk && chunk.byteLength > 0) {
      touch();
    }
    yield chunk;
  }
}
function wrapTransferLookupError(error) {
  if (error instanceof Error && "code" in error && error.code === "ssrf_blocked") {
    return new Error(`ssrf_blocked: ${error.message}`);
  }
  return error;
}
async function pumpWebStreamToClientRequest(stream, req, signal, onProgress) {
  const reader = stream.getReader();
  try {
    while (true) {
      if (signal.aborted || req.destroyed)
        return;
      const { done, value } = await reader.read();
      if (done)
        break;
      if (!value || value.byteLength === 0)
        continue;
      if (signal.aborted || req.destroyed)
        return;
      onProgress();
      const canContinue = req.write(value);
      if (!canContinue) {
        await new Promise((resolve) => {
          const cleanup = () => {
            req.off("drain", onDone);
            req.off("close", onDone);
            req.off("error", onDone);
            signal.removeEventListener("abort", onDone);
          };
          const onDone = () => {
            cleanup();
            resolve();
          };
          req.once("drain", onDone);
          req.once("close", onDone);
          req.once("error", onDone);
          signal.addEventListener("abort", onDone, { once: true });
        });
        onProgress();
      }
    }
    if (!signal.aborted && !req.destroyed) {
      onProgress();
      req.end();
    }
  } finally {
    await reader.cancel().catch(() => {
      return;
    });
    reader.releaseLock();
  }
}
async function uploadFileToPresignedUrl(presignedUrl, filePath, options) {
  const target = resolveTransferTarget(presignedUrl, "Presigned upload URL", options);
  const rootPolicy = options.allowAnyPath ? { allowAnyPath: true, allowedRoots: options.allowedRoots } : { allowedRoots: options.allowedRoots };
  const opened = await openBoundedReadStream(filePath, {
    ...rootPolicy,
    maxBytes: options.maxBytes
  });
  const headers = {};
  let hasContentLength = false;
  if (options.headers) {
    for (const [key, value] of Object.entries(options.headers)) {
      const lower = key.toLowerCase();
      if (lower === "authorization") {
        await opened.close();
        throw new Error("presigned_upload_forbids_authorization_header");
      }
      if (lower === "host") {
        continue;
      }
      if (lower === "content-length") {
        hasContentLength = true;
      }
      headers[key] = value;
    }
  }
  if (!hasContentLength) {
    headers["content-length"] = String(opened.size);
  }
  const watchdog = createTransferWatchdog({
    idleTimeoutMs: options.idleTimeoutMs,
    timeoutMs: options.timeoutMs,
    callerSignal: options.signal
  });
  const { signal } = watchdog;
  const method = options.method ?? "PUT";
  try {
    const response = await new Promise((resolve, reject) => {
      if (signal.aborted) {
        reject(watchdog.createAbortError());
        return;
      }
      let settled = false;
      const settleError = (error) => {
        if (settled)
          return;
        settled = true;
        signal.removeEventListener("abort", onAbort);
        reject(error);
      };
      const settleOk = (value) => {
        if (settled)
          return;
        settled = true;
        signal.removeEventListener("abort", onAbort);
        resolve(value);
      };
      const onResponse = (res) => {
        watchdog.touch();
        const status = res.statusCode ?? 0;
        if (status >= 300 && status < 400) {
          res.destroy();
          settleError(new Error("presigned_upload_redirect_forbidden"));
          return;
        }
        const etag = headerToSingleString(res.headers.etag);
        res.resume();
        if (status < 200 || status >= 300) {
          res.destroy();
          settleError(new Error(`presigned_upload_http_${status}`));
          return;
        }
        res.once("end", () => settleOk({ status, etag }));
        res.once("error", (err) => settleError(err));
      };
      let req;
      if (target.isLoopbackHttp) {
        const httpReqImpl = options.httpRequestImpl ?? http.request;
        req = httpReqImpl(target.url, { method, headers }, onResponse);
      } else {
        const lookup = createPublicOnlyLookup({
          allowCompanyDomains: options.allowCompanyDomains,
          allowedCompanyHosts: options.allowedCompanyHosts,
          resolver: options.resolver
        });
        const httpsReqImpl = options.httpsRequestImpl ?? https.request;
        req = httpsReqImpl(target.url, {
          method,
          headers,
          lookup,
          rejectUnauthorized: true
        }, onResponse);
      }
      const onAbort = () => {
        req.destroy();
        settleError(watchdog.createAbortError());
      };
      signal.addEventListener("abort", onAbort, { once: true });
      req.on("error", (err) => settleError(wrapTransferLookupError(err)));
      pumpWebStreamToClientRequest(opened.stream, req, signal, watchdog.touch).catch((err) => {
        req.destroy();
        settleError(err);
      });
    });
    return { path: opened.path, bytesUploaded: opened.size, etag: response.etag };
  } finally {
    watchdog.dispose();
    await opened.close();
  }
}
async function downloadFileFromPresignedUrl(sourceUrl, destPath, options) {
  const target = resolveTransferTarget(sourceUrl, "Presigned download URL", options);
  const watchdog = createTransferWatchdog({
    idleTimeoutMs: options.idleTimeoutMs,
    timeoutMs: options.timeoutMs,
    callerSignal: options.signal
  });
  const { signal } = watchdog;
  const rootPolicy = options.allowAnyPath ? { allowAnyPath: true, allowedRoots: options.allowedRoots } : { allowedRoots: options.allowedRoots };
  let res;
  try {
    res = await new Promise((resolve, reject) => {
      if (signal.aborted) {
        reject(watchdog.createAbortError());
        return;
      }
      let settled = false;
      const settleError = (error) => {
        if (settled)
          return;
        settled = true;
        signal.removeEventListener("abort", onAbort);
        reject(error);
      };
      const onResponse = (incoming) => {
        watchdog.touch();
        if (settled) {
          incoming.destroy();
          return;
        }
        settled = true;
        signal.removeEventListener("abort", onAbort);
        resolve(incoming);
      };
      let req;
      if (target.isLoopbackHttp) {
        const httpReqImpl = options.httpRequestImpl ?? http.request;
        req = httpReqImpl(target.url, { method: "GET" }, onResponse);
      } else {
        const lookup = createPublicOnlyLookup({
          allowCompanyDomains: options.allowCompanyDomains,
          allowedCompanyHosts: options.allowedCompanyHosts,
          resolver: options.resolver
        });
        const httpsReqImpl = options.httpsRequestImpl ?? https.request;
        req = httpsReqImpl(target.url, {
          method: "GET",
          lookup,
          rejectUnauthorized: true
        }, onResponse);
      }
      const onAbort = () => {
        req.destroy();
        settleError(watchdog.createAbortError());
      };
      signal.addEventListener("abort", onAbort, { once: true });
      req.on("error", (err) => settleError(wrapTransferLookupError(err)));
      req.end();
    });
  } catch (error) {
    watchdog.dispose();
    throw error;
  }
  const onBodyAbort = () => {
    res.destroy(watchdog.createAbortError());
  };
  signal.addEventListener("abort", onBodyAbort, { once: true });
  try {
    const status = res.statusCode ?? 0;
    if (status >= 300 && status < 400) {
      res.destroy();
      throw new Error("file_download_redirect_forbidden");
    }
    if (status === 206) {
      res.destroy();
      throw new Error("file_download_partial_content_forbidden");
    }
    if (status !== 200) {
      res.destroy();
      throw new Error(`file_download_http_${status}`);
    }
    const contentLengthHeader = headerToSingleString(res.headers["content-length"]);
    if (contentLengthHeader) {
      const declared = Number(contentLengthHeader);
      if (Number.isFinite(declared) && declared > options.maxBytes) {
        res.destroy();
        throw new Error(`file_download_exceeds_max_bytes: ${declared} > ${options.maxBytes}`);
      }
    }
    const contentType = headerToSingleString(res.headers["content-type"]);
    if (options.onResponseHeaders) {
      options.onResponseHeaders({ status, contentType });
    }
    const written = await writeFileAtomically(destPath, trackStreamProgress(res, watchdog.touch), {
      ...rootPolicy,
      maxBytes: options.maxBytes,
      mkdir: options.mkdir
    });
    return { ...written, contentType };
  } catch (error) {
    if (!res.destroyed) {
      res.destroy();
    }
    throw error;
  } finally {
    signal.removeEventListener("abort", onBodyAbort);
    watchdog.dispose();
    if (!res.complete && !res.destroyed) {
      res.destroy();
      await once(res, "close").catch(() => {
        return;
      });
    }
  }
}

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/backend/addonServerClient.ts
function isLoopbackHost2(hostname) {
  const normalized = hostname.toLowerCase();
  return normalized === "localhost" || normalized === "127.0.0.1" || normalized === "::1" || normalized === "[::1]";
}
function assertSameOriginDownloadUrl(rawUrl, allowLoopbackHttp) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error("invalid_transfer_url");
  }
  if (parsed.protocol === "https:") {
    return parsed;
  }
  if (allowLoopbackHttp && parsed.protocol === "http:" && isLoopbackHost2(parsed.hostname)) {
    return parsed;
  }
  throw new Error("transfer_url_must_be_https");
}
function isReplayableBody(body) {
  if (body == null)
    return true;
  if (typeof body === "string")
    return true;
  if (body instanceof URLSearchParams)
    return true;
  if (body instanceof Uint8Array || body instanceof ArrayBuffer || ArrayBuffer.isView(body))
    return true;
  if (typeof Blob !== "undefined" && body instanceof Blob)
    return true;
  return false;
}

class AddonServerClient {
  endpoint;
  endpointOrigin;
  bootstrapTimeoutMs;
  writeTimeoutMs;
  readTimeoutMs;
  authContext = new AsyncLocalStorage;
  runtimeSessions;
  lastKnownAddonVersion;
  constructor(options) {
    this.endpoint = options.endpoint.replace(/\/$/, "");
    this.endpointOrigin = new URL(this.endpoint).origin;
    this.bootstrapTimeoutMs = options.bootstrapTimeoutMs ?? options.requestTimeoutMs ?? 5000;
    this.writeTimeoutMs = options.writeTimeoutMs ?? options.requestTimeoutMs ?? 15000;
    this.readTimeoutMs = options.readTimeoutMs ?? options.requestTimeoutMs ?? 5000;
    this.runtimeSessions = new RuntimeSessionCache((subjectToken) => this.bootstrap(subjectToken));
  }
  async runWithSubjectToken(subjectToken, task) {
    const token = String(subjectToken ?? "").trim();
    if (!token)
      throw new Error("missing_subject_token");
    const credential = await this.runtimeSessions.get(token);
    return this.authContext.run({ subjectToken: token, credential }, task);
  }
  currentCredential() {
    const state = this.authContext.getStore();
    if (!state)
      throw new Error("missing_subject_token");
    return state.credential;
  }
  addonVersion() {
    return this.lastKnownAddonVersion;
  }
  canReconnect(credential) {
    return canOpenRuntimeConnection(credential);
  }
  invalidateCredential(credential) {
    this.runtimeSessions.invalidate(credential);
  }
  onWriteConflictResponse(_pathname, _body) {}
  async bootstrap(subjectToken) {
    const controller = new AbortController;
    const timeout = setTimeout(() => controller.abort(), this.bootstrapTimeoutMs);
    try {
      const response = await fetch(`${this.endpoint}/api/v1/runtime/bootstrap`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${subjectToken}`
        },
        body: JSON.stringify({}),
        signal: controller.signal
      });
      if (!response.ok) {
        const details = await response.text().catch(() => "");
        throw new Error(`runtime_bootstrap_http_${response.status}${details ? `: ${details}` : ""}`);
      }
      const payload = await response.json().catch(() => {
        return;
      });
      const token = String(payload?.token ?? "");
      const expiresInSeconds = Number(payload?.expires_in_seconds ?? payload?.expiresInSeconds ?? 0);
      if (!token) {
        throw new Error("runtime_bootstrap_missing_session");
      }
      const addonVersion = payload?.addon_version ?? payload?.addonVersion;
      if (typeof addonVersion === "string" && addonVersion) {
        this.lastKnownAddonVersion = addonVersion;
      }
      return {
        token,
        expiresAtMs: Date.now() + (expiresInSeconds > 0 ? expiresInSeconds : 300) * 1000
      };
    } catch (error) {
      throw new Error(`runtime_bootstrap_failed: ${error instanceof Error ? error.message : error}`);
    } finally {
      clearTimeout(timeout);
    }
  }
  authHeaders(credential = this.currentCredential()) {
    return { authorization: `Bearer ${credential.token}` };
  }
  async refreshCredentialAfterUnauthorized(rejectedCredential) {
    const state = this.authContext.getStore();
    if (!state)
      throw new Error("missing_subject_token");
    if (state.credential.token !== rejectedCredential.token) {
      return state.credential;
    }
    this.runtimeSessions.invalidate(rejectedCredential);
    const refreshed = await this.runtimeSessions.get(state.subjectToken);
    if (state.credential.token === rejectedCredential.token) {
      state.credential = refreshed;
    }
    return state.credential;
  }
  async post(pathname, body, requestTimeoutMs = this.writeTimeoutMs) {
    for (let attempt = 0;attempt < 2; attempt += 1) {
      const controller = new AbortController;
      const timeout = setTimeout(() => controller.abort(), requestTimeoutMs);
      const credential = this.currentCredential();
      try {
        const response = await fetch(`${this.endpoint}${pathname}`, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            ...this.authHeaders(credential)
          },
          body: JSON.stringify(body ?? {}),
          signal: controller.signal
        });
        if (!response.ok) {
          if (response.status === 401 && attempt === 0) {
            await response.body?.cancel().catch(() => {
              return;
            });
            await this.refreshCredentialAfterUnauthorized(credential);
            continue;
          }
          if (response.status === 401) {
            this.runtimeSessions.invalidate(credential);
          }
          const details = await response.text().catch(() => "");
          if (response.status === 409) {
            this.onWriteConflictResponse(pathname, body);
          }
          throw new Error(`Addon Server returned HTTP ${response.status}${details ? `: ${details}` : ""}`);
        }
        return await response.json();
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          throw new Error(`Addon Server request timed out: POST ${pathname}`);
        }
        throw error;
      } finally {
        clearTimeout(timeout);
      }
    }
    throw new Error("Addon Server request retry exhausted");
  }
  async get(pathname) {
    for (let attempt = 0;attempt < 2; attempt += 1) {
      const controller = new AbortController;
      const timeout = setTimeout(() => controller.abort(), this.readTimeoutMs);
      const credential = this.currentCredential();
      try {
        const response = await fetch(`${this.endpoint}${pathname}`, {
          method: "GET",
          headers: this.authHeaders(credential),
          signal: controller.signal
        });
        if (!response.ok) {
          if (response.status === 401 && attempt === 0) {
            await response.body?.cancel().catch(() => {
              return;
            });
            await this.refreshCredentialAfterUnauthorized(credential);
            continue;
          }
          if (response.status === 401) {
            this.runtimeSessions.invalidate(credential);
          }
          const details = await response.text().catch(() => "");
          throw new Error(`Addon Server returned HTTP ${response.status}${details ? `: ${details}` : ""}`);
        }
        return await response.json();
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          throw new Error(`Addon Server request timed out: GET ${pathname}`);
        }
        throw error;
      } finally {
        clearTimeout(timeout);
      }
    }
    throw new Error("Addon Server request retry exhausted");
  }
  createAuthenticatedFetch(options = {}) {
    const timeoutMs = options.timeoutMs === null ? null : options.timeoutMs ?? this.writeTimeoutMs;
    const redirect = options.redirect ?? "error";
    return async (input, init) => {
      const rawUrl = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
      let resolvedUrl;
      try {
        resolvedUrl = new URL(rawUrl, `${this.endpoint}/`);
      } catch {
        throw new Error("authenticated_fetch_invalid_url");
      }
      if (resolvedUrl.origin !== this.endpointOrigin) {
        throw new Error("authenticated_fetch_origin_mismatch");
      }
      let retryRequestClone;
      let canRetryBody;
      if (input instanceof Request) {
        if (init?.body !== undefined) {
          canRetryBody = isReplayableBody(init.body);
        } else if (input.body === null) {
          canRetryBody = true;
        } else {
          try {
            retryRequestClone = input.clone();
            canRetryBody = true;
          } catch {
            canRetryBody = false;
          }
        }
      } else {
        canRetryBody = isReplayableBody(init?.body);
      }
      for (let attempt = 0;attempt < 2; attempt += 1) {
        const credential = this.currentCredential();
        const headers = new Headers(input instanceof Request ? input.headers : undefined);
        if (init?.headers) {
          new Headers(init.headers).forEach((value, key) => {
            headers.set(key, value);
          });
        }
        headers.set("authorization", `Bearer ${credential.token}`);
        const timeoutSignal = timeoutMs !== null ? AbortSignal.timeout(timeoutMs) : undefined;
        const callerSignal = init?.signal ?? (input instanceof Request ? input.signal : undefined);
        const signal = callerSignal && timeoutSignal ? AbortSignal.any([callerSignal, timeoutSignal]) : callerSignal ?? timeoutSignal;
        let response;
        if (input instanceof Request) {
          const sourceRequest = attempt === 0 ? input : retryRequestClone ?? input;
          const outbound = new Request(sourceRequest, {
            ...init,
            headers,
            redirect,
            ...signal ? { signal } : {}
          });
          response = await fetch(outbound);
        } else {
          const requestInit = {
            ...init,
            headers,
            redirect,
            ...signal ? { signal } : {}
          };
          response = await fetch(resolvedUrl, requestInit);
        }
        if (response.status === 401 && attempt === 0 && canRetryBody) {
          await response.body?.cancel().catch(() => {
            return;
          });
          await this.refreshCredentialAfterUnauthorized(credential);
          continue;
        }
        if (response.status === 401) {
          this.runtimeSessions.invalidate(credential);
        }
        if (retryRequestClone && attempt === 0) {
          retryRequestClone.body?.cancel().catch(() => {
            return;
          });
        }
        return response;
      }
      throw new Error("Addon Server request retry exhausted");
    };
  }
  async uploadFileToPresignedUrl(presignedUrl, filePath, options) {
    return await uploadFileToPresignedUrl(presignedUrl, filePath, options);
  }
  async downloadFileToPath(sourceUrl, destPath, options) {
    let parsedOrigin;
    try {
      parsedOrigin = new URL(sourceUrl.trim()).origin;
    } catch {
      parsedOrigin = undefined;
    }
    if (parsedOrigin !== this.endpointOrigin) {
      return await downloadFileFromPresignedUrl(sourceUrl, destPath, options);
    }
    const targetUrl = assertSameOriginDownloadUrl(sourceUrl, options.allowLoopbackHttp === true);
    const watchdog = createTransferWatchdog({
      idleTimeoutMs: options.idleTimeoutMs,
      timeoutMs: options.timeoutMs,
      callerSignal: options.signal
    });
    try {
      for (let attempt = 0;attempt < 2; attempt += 1) {
        const credential = this.currentCredential();
        let response;
        try {
          response = await fetch(targetUrl, {
            method: "GET",
            headers: this.authHeaders(credential),
            redirect: "error",
            signal: watchdog.signal
          });
        } catch (error) {
          if (watchdog.signal.aborted) {
            throw watchdog.createAbortError();
          }
          throw error;
        }
        watchdog.touch();
        if (response.status === 206) {
          await response.body?.cancel().catch(() => {
            return;
          });
          throw new Error("file_download_partial_content_forbidden");
        }
        if (response.status !== 200) {
          if (response.status === 401 && attempt === 0) {
            await response.body?.cancel().catch(() => {
              return;
            });
            await this.refreshCredentialAfterUnauthorized(credential);
            continue;
          }
          if (response.status === 401) {
            this.runtimeSessions.invalidate(credential);
          }
          await response.body?.cancel().catch(() => {
            return;
          });
          throw new Error(`file_download_http_${response.status}`);
        }
        const contentLengthHeader = response.headers.get("content-length");
        if (contentLengthHeader) {
          const declared = Number(contentLengthHeader);
          if (Number.isFinite(declared) && declared > options.maxBytes) {
            await response.body?.cancel().catch(() => {
              return;
            });
            throw new Error(`file_download_exceeds_max_bytes: ${declared} > ${options.maxBytes}`);
          }
        }
        const contentType = response.headers.get("content-type");
        if (options.onResponseHeaders) {
          try {
            options.onResponseHeaders({ status: response.status, contentType });
          } catch (error) {
            await response.body?.cancel().catch(() => {
              return;
            });
            throw error;
          }
        }
        const rootPolicy = options.allowAnyPath ? { allowAnyPath: true, allowedRoots: options.allowedRoots } : { allowedRoots: options.allowedRoots };
        if (!response.body) {
          const empty = await writeFileAtomically(destPath, new Uint8Array, {
            ...rootPolicy,
            maxBytes: options.maxBytes,
            mkdir: options.mkdir
          });
          return { ...empty, contentType: response.headers.get("content-type") };
        }
        const bodyReader = response.body.getReader();
        const progressStream = {
          async* [Symbol.asyncIterator]() {
            try {
              while (true) {
                let chunk;
                try {
                  chunk = await bodyReader.read();
                } catch (error) {
                  if (watchdog.signal.aborted) {
                    throw watchdog.createAbortError();
                  }
                  throw error;
                }
                const { done, value } = chunk;
                if (done)
                  break;
                if (value && value.byteLength > 0)
                  watchdog.touch();
                yield value;
              }
            } finally {
              await bodyReader.cancel().catch(() => {
                return;
              });
              bodyReader.releaseLock();
            }
          }
        };
        const written = await writeFileAtomically(destPath, progressStream, {
          ...rootPolicy,
          maxBytes: options.maxBytes,
          mkdir: options.mkdir
        });
        return { ...written, contentType: response.headers.get("content-type") };
      }
      throw new Error("file_download_retry_exhausted");
    } finally {
      watchdog.dispose();
    }
  }
}
function withSubjectTokenMiddleware(client, options = {}) {
  return async (ctx, next) => {
    const token = subjectTokenFromToolCall(ctx.rawParams);
    const required = options.requireAuth ? options.requireAuth(ctx.toolName) : true;
    if (!token) {
      if (required) {
        throw new McpToolError("missing_subject_token", "Tool call requires a valid Host Subject Token");
      }
      return await next();
    }
    return await client.runWithSubjectToken(token, next);
  };
}
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/backend/fileTransfer.ts
import crypto3 from "node:crypto";
import path3 from "node:path";
var DEFAULT_FILE_TRANSFER_MAX_BYTES = 5 * 1024 * 1024 * 1024;
var DEFAULT_SYNC_UPLOAD_BUDGET_MS = 240000;
var DEFAULT_SYNC_DOWNLOAD_BUDGET_MS = 240000;
var DEFAULT_DOWNLOAD_MAX_ATTEMPTS = 3;
var DEFAULT_RETRY_BASE_DELAY_MS = 1000;
var DEFAULT_MAX_BACKOFF_MS = 15000;
var MCP_FILE_TRANSFER_ERROR_CODES = {
  INVALID_PATH: "invalid_path",
  MISSING_ALLOWED_ROOT: "missing_allowed_root",
  PATH_OUTSIDE_ROOT: "path_outside_root",
  NOT_FOUND: "not_found",
  NOT_REGULAR_FILE: "not_regular_file",
  FILE_TOO_LARGE: "file_too_large",
  UNSUPPORTED_FILE_TYPE: "unsupported_file_type",
  INVALID_TRANSFER_TICKET: "invalid_transfer_ticket",
  UPLOAD_TIMEOUT: "upload_timeout",
  DOWNLOAD_TIMEOUT: "download_timeout",
  TRANSFER_CANCELLED: "transfer_cancelled",
  PARTIAL_CONTENT_FORBIDDEN: "partial_content_forbidden",
  TRANSFER_URL_BLOCKED: "transfer_url_blocked",
  TRANSFER_HTTP_ERROR: "transfer_http_error",
  MISSING_DOWNLOAD_ARTIFACT: "missing_download_artifact",
  TRANSFER_FAILED: "transfer_failed"
};
var DEFAULT_CONTENT_TYPE_BY_EXTENSION = {
  ".json": "application/json",
  ".txt": "text/plain",
  ".md": "text/markdown",
  ".csv": "text/csv",
  ".pdf": "application/pdf",
  ".zip": "application/zip",
  ".gz": "application/gzip",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".mov": "video/quicktime",
  ".webm": "video/webm",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".m4a": "audio/mp4",
  ".aac": "audio/aac",
  ".ogg": "audio/ogg",
  ".flac": "audio/flac"
};
function normalizeExtension(ext) {
  const trimmed = ext.trim().toLowerCase();
  if (!trimmed)
    return "";
  return trimmed.startsWith(".") ? trimmed : `.${trimmed}`;
}
function normalizeMimeType(mime) {
  const base = mime.split(";", 1)[0]?.trim().toLowerCase() ?? "";
  return base;
}
function inferContentType(filePath, overrides) {
  const ext = path3.extname(filePath).toLowerCase();
  if (!ext)
    return "application/octet-stream";
  if (overrides) {
    for (const [rawKey, value] of Object.entries(overrides)) {
      if (normalizeExtension(rawKey) === ext) {
        return value;
      }
    }
  }
  return DEFAULT_CONTENT_TYPE_BY_EXTENSION[ext] ?? "application/octet-stream";
}
function assertAllowedFileType(filePath, contentType, allowlist) {
  if (!allowlist)
    return;
  if (allowlist.allowedExtensions && allowlist.allowedExtensions.length > 0) {
    const allowedExts = new Set(allowlist.allowedExtensions.map(normalizeExtension).filter(Boolean));
    const actualExt = path3.extname(filePath).toLowerCase();
    if (!actualExt || !allowedExts.has(actualExt)) {
      throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.UNSUPPORTED_FILE_TYPE, `File extension "${actualExt || "(none)"}" is not allowed`, { retryable: false });
    }
  }
  if (allowlist.allowedContentTypes && allowlist.allowedContentTypes.length > 0) {
    const allowedMimes = new Set(allowlist.allowedContentTypes.map(normalizeMimeType).filter(Boolean));
    const actualMime = normalizeMimeType(contentType);
    if (!actualMime || !allowedMimes.has(actualMime)) {
      throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.UNSUPPORTED_FILE_TYPE, `Content-Type "${actualMime || "(empty)"}" is not allowed`, { retryable: false });
    }
  }
}
async function computeBoundedFileSha256(filePath, options) {
  let opened;
  try {
    opened = await openBoundedReadStream(filePath, options);
  } catch (error) {
    if (error instanceof WorkspaceFileError) {
      throw new McpToolError(error.code, error.message, { retryable: false, cause: error });
    }
    throw error;
  }
  const hash = crypto3.createHash("sha256");
  try {
    for await (const chunk of opened.stream) {
      hash.update(chunk);
    }
    return {
      resolvedPath: opened.path,
      sizeBytes: opened.size,
      sha256: hash.digest("hex")
    };
  } catch (error) {
    if (error instanceof WorkspaceFileError) {
      throw new McpToolError(error.code, error.message, { retryable: false, cause: error });
    }
    throw error;
  } finally {
    await opened.close();
  }
}
function parseHttpStatusFromMessage(message) {
  const match = /(?:file_download_http_|presigned_upload_http_|Addon Server returned HTTP )(\d{3})\b/.exec(message);
  if (!match?.[1])
    return;
  const status = Number(match[1]);
  return Number.isInteger(status) ? status : undefined;
}
function isRetryableHttpStatus(status) {
  return status === 408 || status === 429 || status >= 500;
}
function isRetryableFileTransferError(error) {
  if (error instanceof McpToolError) {
    return error.retryable === true;
  }
  if (error instanceof WorkspaceFileError) {
    return false;
  }
  if (!(error instanceof Error)) {
    return false;
  }
  if (error.name === "TimeoutError") {
    return true;
  }
  if (error.name === "AbortError") {
    return false;
  }
  const message = error.message;
  if (message === "file_download_partial_content_forbidden" || message === "file_download_redirect_forbidden" || message === "presigned_upload_redirect_forbidden" || message === "presigned_upload_forbids_authorization_header" || message === "invalid_transfer_url" || message === "transfer_url_must_be_https" || message.startsWith("ssrf_blocked:") || message.startsWith("file_download_exceeds_max_bytes:") || message === "missing_subject_token") {
    return false;
  }
  const status = parseHttpStatusFromMessage(message);
  if (status !== undefined) {
    return isRetryableHttpStatus(status);
  }
  return true;
}
function classifyFileTransferError(error, phase) {
  if (error instanceof McpToolError) {
    return error;
  }
  if (error instanceof WorkspaceFileError) {
    return new McpToolError(error.code, error.message, { retryable: false, cause: error });
  }
  if (error instanceof Error) {
    if (error.name === "TimeoutError") {
      return new McpToolError(phase === "upload" ? MCP_FILE_TRANSFER_ERROR_CODES.UPLOAD_TIMEOUT : MCP_FILE_TRANSFER_ERROR_CODES.DOWNLOAD_TIMEOUT, phase === "upload" ? "File upload timed out before completion" : "File download timed out before completion", { retryable: true, cause: error });
    }
    if (error.name === "AbortError") {
      return new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.TRANSFER_CANCELLED, phase === "upload" ? "File upload was cancelled" : "File download was cancelled", { retryable: false, cause: error });
    }
    const message = error.message;
    if (message === "file_download_partial_content_forbidden") {
      return new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.PARTIAL_CONTENT_FORBIDDEN, "Download rejected unexpected 206 Partial Content response", { retryable: false, cause: error });
    }
    if (message.startsWith("file_download_exceeds_max_bytes:")) {
      return new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.FILE_TOO_LARGE, "Downloaded file exceeds maximum allowed size", { retryable: false, cause: error });
    }
    if (message === "file_download_redirect_forbidden" || message === "presigned_upload_redirect_forbidden" || message === "presigned_upload_forbids_authorization_header" || message === "invalid_transfer_url" || message === "transfer_url_must_be_https" || message.startsWith("ssrf_blocked:")) {
      return new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.TRANSFER_URL_BLOCKED, `Transfer URL was rejected by security policy (${message.split(":", 1)[0]})`, { retryable: false, cause: error });
    }
    const status = parseHttpStatusFromMessage(message);
    if (status !== undefined) {
      return new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.TRANSFER_HTTP_ERROR, `File ${phase} failed with HTTP ${status}`, { retryable: isRetryableHttpStatus(status), details: { status }, cause: error });
    }
    return new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.TRANSFER_FAILED, `File ${phase} failed: ${message}`, { retryable: isRetryableFileTransferError(error), cause: error });
  }
  return new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.TRANSFER_FAILED, `File ${phase} failed`, { retryable: false, cause: error });
}
function sleepWithSignal(ms, signal) {
  if (ms <= 0 || signal?.aborted)
    return Promise.resolve();
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    timer.unref?.();
    const onAbort = () => {
      clearTimeout(timer);
      resolve();
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

class McpFileTransferClient {
  options;
  maxTransferBytes;
  downloadMaxAttempts;
  retryBaseDelayMs;
  maxBackoffMs;
  idleTimeoutMs;
  syncUploadBudgetMs;
  syncDownloadBudgetMs;
  allowLoopbackHttp;
  isRetryableError;
  constructor(options = {}) {
    this.options = options;
    this.maxTransferBytes = options.maxTransferBytes ?? DEFAULT_FILE_TRANSFER_MAX_BYTES;
    this.downloadMaxAttempts = Math.max(1, options.downloadMaxAttempts ?? DEFAULT_DOWNLOAD_MAX_ATTEMPTS);
    this.retryBaseDelayMs = options.retryBaseDelayMs ?? DEFAULT_RETRY_BASE_DELAY_MS;
    this.maxBackoffMs = options.maxBackoffMs ?? DEFAULT_MAX_BACKOFF_MS;
    this.idleTimeoutMs = options.idleTimeoutMs;
    this.syncUploadBudgetMs = options.syncUploadBudgetMs ?? DEFAULT_SYNC_UPLOAD_BUDGET_MS;
    this.syncDownloadBudgetMs = options.syncDownloadBudgetMs ?? DEFAULT_SYNC_DOWNLOAD_BUDGET_MS;
    this.allowLoopbackHttp = options.allowLoopbackHttp === true;
    this.isRetryableError = options.isRetryableError ?? isRetryableFileTransferError;
  }
  createUploadDeadline(now = Date.now()) {
    return now + this.syncUploadBudgetMs;
  }
  assertUploadBudget(deadlineAt) {
    const remainingMs = deadlineAt - Date.now();
    if (remainingMs <= 0) {
      throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.UPLOAD_TIMEOUT, "Synchronous file upload exceeded time budget", { retryable: true });
    }
    return remainingMs;
  }
  async uploadLocalFile(input) {
    return this.uploadLocalFileInternal(input);
  }
  async uploadLocalFileInternal(input, precomputed) {
    if (input.signal?.aborted) {
      throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.TRANSFER_CANCELLED, "File upload was cancelled", {
        retryable: false
      });
    }
    const requestUploadTicket = input.requestUploadTicket ?? this.options.requestUploadTicket;
    if (!requestUploadTicket) {
      throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.INVALID_TRANSFER_TICKET, "No requestUploadTicket callback was configured for file upload", { retryable: false });
    }
    const effectiveDeadlineAt = input.deadlineAt ?? this.createUploadDeadline();
    this.assertUploadBudget(effectiveDeadlineAt);
    const limit = input.maxBytes ?? this.maxTransferBytes;
    const allowlist = input.allowlist ?? this.options.uploadAllowlist;
    let resolvedPath;
    let sizeBytes;
    let sha256;
    let contentType;
    if (precomputed) {
      resolvedPath = precomputed.digest.resolvedPath;
      sizeBytes = precomputed.digest.sizeBytes;
      sha256 = precomputed.digest.sha256;
      contentType = precomputed.contentType;
    } else {
      let preResolvedPath;
      try {
        preResolvedPath = resolveWorkspaceFilePath(input.filePath, {
          allowedRoots: input.allowedRoots,
          mustExist: true
        });
      } catch (error) {
        throw classifyFileTransferError(error, "upload");
      }
      contentType = input.contentType?.trim() || inferContentType(preResolvedPath, this.options.contentTypeByExtension);
      assertAllowedFileType(preResolvedPath, contentType, allowlist);
      const digest = await computeBoundedFileSha256(preResolvedPath, {
        allowedRoots: input.allowedRoots,
        maxBytes: limit
      });
      resolvedPath = digest.resolvedPath;
      sizeBytes = digest.sizeBytes;
      sha256 = digest.sha256;
    }
    if (input.signal?.aborted) {
      throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.TRANSFER_CANCELLED, "File upload was cancelled", {
        retryable: false
      });
    }
    this.assertUploadBudget(effectiveDeadlineAt);
    const ticket = await requestUploadTicket({
      filePath: resolvedPath,
      filename: path3.basename(resolvedPath),
      contentType,
      sizeBytes,
      sha256
    });
    const objectKey = ticket?.objectKey?.trim() ?? "";
    const uploadUrl = ticket?.uploadUrl?.trim() ?? "";
    if (!objectKey || !uploadUrl) {
      throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.INVALID_TRANSFER_TICKET, "Upload ticket callback returned incomplete objectKey or uploadUrl", { retryable: false });
    }
    const remainingMs = this.assertUploadBudget(effectiveDeadlineAt);
    const uploadOpts = {
      allowedRoots: input.allowedRoots,
      maxBytes: limit,
      timeoutMs: remainingMs,
      ...this.idleTimeoutMs !== undefined ? { idleTimeoutMs: this.idleTimeoutMs } : {},
      ...input.signal ? { signal: input.signal } : {},
      ...ticket.requiredHeaders ? { headers: ticket.requiredHeaders } : {},
      allowLoopbackHttp: this.allowLoopbackHttp,
      ...this.options.hostPolicy,
      ...this.options.httpsRequestImpl ? { httpsRequestImpl: this.options.httpsRequestImpl } : {},
      ...this.options.httpRequestImpl ? { httpRequestImpl: this.options.httpRequestImpl } : {}
    };
    try {
      const uploaded = this.options.serverClient ? await this.options.serverClient.uploadFileToPresignedUrl(uploadUrl, resolvedPath, uploadOpts) : await uploadFileToPresignedUrl(uploadUrl, resolvedPath, uploadOpts);
      return {
        objectKey,
        path: uploaded.path,
        sizeBytes: uploaded.bytesUploaded,
        sha256,
        contentType,
        etag: uploaded.etag
      };
    } catch (error) {
      if (input.signal?.aborted) {
        throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.TRANSFER_CANCELLED, "File upload was cancelled", {
          retryable: false,
          cause: error
        });
      }
      if (error instanceof Error && error.name === "TimeoutError" || Date.now() >= effectiveDeadlineAt) {
        throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.UPLOAD_TIMEOUT, "Synchronous file upload exceeded time budget", { retryable: true, cause: error });
      }
      throw classifyFileTransferError(error, "upload");
    }
  }
  async uploadDeduplicatedFiles(input) {
    if (input.signal?.aborted) {
      throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.TRANSFER_CANCELLED, "File upload was cancelled", {
        retryable: false
      });
    }
    const cache = input.cache ?? new Map;
    const effectiveDeadlineAt = input.deadlineAt ?? this.createUploadDeadline();
    const limit = input.maxBytes ?? this.maxTransferBytes;
    const allowlist = input.allowlist ?? this.options.uploadAllowlist;
    const objectKeys = [];
    for (const filePath of input.filePaths) {
      if (input.signal?.aborted) {
        throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.TRANSFER_CANCELLED, "File upload was cancelled", {
          retryable: false
        });
      }
      this.assertUploadBudget(effectiveDeadlineAt);
      let preResolved;
      try {
        preResolved = resolveWorkspaceFilePath(filePath, {
          allowedRoots: input.allowedRoots,
          mustExist: true
        });
      } catch (error) {
        throw classifyFileTransferError(error, "upload");
      }
      const contentType = inferContentType(preResolved, this.options.contentTypeByExtension);
      assertAllowedFileType(preResolved, contentType, allowlist);
      const digest = await computeBoundedFileSha256(preResolved, {
        allowedRoots: input.allowedRoots,
        maxBytes: limit
      });
      const cacheKey = `${digest.resolvedPath}\x00${digest.sizeBytes}\x00${digest.sha256}\x00${contentType}`;
      let key = cache.get(cacheKey);
      if (!key) {
        const uploaded = await this.uploadLocalFileInternal({
          filePath: digest.resolvedPath,
          allowedRoots: input.allowedRoots,
          maxBytes: limit,
          contentType,
          allowlist,
          deadlineAt: effectiveDeadlineAt,
          signal: input.signal,
          requestUploadTicket: input.requestUploadTicket
        }, { digest, contentType });
        key = uploaded.objectKey;
        cache.set(cacheKey, key);
      }
      objectKeys.push(key);
    }
    return objectKeys;
  }
  async downloadFileWithRetry(input) {
    const maxAttempts = Math.max(1, input.maxAttempts ?? this.downloadMaxAttempts);
    const maxBytes = input.maxBytes ?? this.maxTransferBytes;
    if (input.allowlist?.allowedExtensions && input.allowlist.allowedExtensions.length > 0) {
      assertAllowedFileType(input.outputPath, "", { allowedExtensions: input.allowlist.allowedExtensions });
    }
    let resolvedUrl = input.downloadUrl?.trim() ?? "";
    if (!resolvedUrl && input.ref !== undefined) {
      const requestDownloadTicket = input.requestDownloadTicket ?? this.options.requestDownloadTicket;
      if (!requestDownloadTicket) {
        throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.INVALID_TRANSFER_TICKET, "No requestDownloadTicket callback was configured for file download", { retryable: false });
      }
      const ticket = await requestDownloadTicket(input.ref);
      resolvedUrl = ticket?.downloadUrl?.trim() ?? "";
    }
    if (!resolvedUrl) {
      throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.MISSING_DOWNLOAD_ARTIFACT, "Download URL is missing", { retryable: false });
    }
    let lastError;
    for (let attempt = 1;attempt <= maxAttempts; attempt += 1) {
      if (input.signal?.aborted)
        return;
      if (input.deadlineAt !== undefined && Date.now() >= input.deadlineAt) {
        throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.DOWNLOAD_TIMEOUT, "Synchronous file download exceeded time budget", { retryable: true });
      }
      try {
        const remainingMs = input.deadlineAt !== undefined ? Math.max(1, input.deadlineAt - Date.now()) : undefined;
        const downloadOpts = {
          allowedRoots: input.allowedRoots,
          maxBytes,
          ...remainingMs !== undefined ? { timeoutMs: remainingMs } : {},
          ...this.idleTimeoutMs !== undefined ? { idleTimeoutMs: this.idleTimeoutMs } : {},
          ...input.signal ? { signal: input.signal } : {},
          mkdir: input.mkdir ?? true,
          ...input.allowlist?.allowedContentTypes && input.allowlist.allowedContentTypes.length > 0 ? {
            onResponseHeaders: ({ contentType }) => {
              assertAllowedFileType(input.outputPath, contentType ?? "", {
                allowedContentTypes: input.allowlist?.allowedContentTypes
              });
            }
          } : {},
          allowLoopbackHttp: this.allowLoopbackHttp,
          ...this.options.hostPolicy,
          ...this.options.httpsRequestImpl ? { httpsRequestImpl: this.options.httpsRequestImpl } : {},
          ...this.options.httpRequestImpl ? { httpRequestImpl: this.options.httpRequestImpl } : {}
        };
        const downloaded = this.options.serverClient ? await this.options.serverClient.downloadFileToPath(resolvedUrl, input.outputPath, downloadOpts) : await downloadFileFromPresignedUrl(resolvedUrl, input.outputPath, downloadOpts);
        return downloaded;
      } catch (error) {
        lastError = error;
        if (input.signal?.aborted) {
          return;
        }
        if (input.deadlineAt !== undefined && Date.now() >= input.deadlineAt) {
          throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.DOWNLOAD_TIMEOUT, "Synchronous file download exceeded time budget", { retryable: true, cause: error });
        }
        if (!this.isRetryableError(error) || attempt >= maxAttempts) {
          throw classifyFileTransferError(error, "download");
        }
        let delayMs = Math.min(this.maxBackoffMs, this.retryBaseDelayMs * 2 ** (attempt - 1));
        if (input.deadlineAt !== undefined) {
          const left = input.deadlineAt - Date.now();
          if (left <= 0) {
            throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.DOWNLOAD_TIMEOUT, "Synchronous file download exceeded time budget", { retryable: true, cause: error });
          }
          delayMs = Math.min(delayMs, left);
        }
        await sleepWithSignal(delayMs, input.signal);
      }
    }
    throw classifyFileTransferError(lastError, "download");
  }
  async downloadBatchSynchronously(input) {
    const budgetMs = input.budgetMs ?? this.syncDownloadBudgetMs;
    const deadlineAt = Date.now() + budgetMs;
    const timeoutSignal = AbortSignal.timeout(budgetMs);
    const combinedSignal = input.signal ? AbortSignal.any([input.signal, timeoutSignal]) : timeoutSignal;
    const savedPaths = [];
    for (const item of input.items) {
      if (!item.outputPath?.trim()) {
        throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.INVALID_PATH, "Batch download item outputPath must be a non-empty path", { retryable: false });
      }
      const written = await this.downloadFileWithRetry({
        downloadUrl: item.downloadUrl,
        ref: item.ref,
        outputPath: item.outputPath,
        allowedRoots: input.allowedRoots,
        maxBytes: input.maxBytes,
        allowlist: input.allowlist,
        maxAttempts: input.maxAttempts,
        signal: combinedSignal,
        deadlineAt,
        requestDownloadTicket: input.requestDownloadTicket
      });
      if (!written) {
        if (input.signal?.aborted) {
          throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.TRANSFER_CANCELLED, "File download was cancelled", {
            retryable: false
          });
        }
        throw new McpToolError(MCP_FILE_TRANSFER_ERROR_CODES.DOWNLOAD_TIMEOUT, "Synchronous file download exceeded time budget", { retryable: true });
      }
      savedPaths.push(written.path);
    }
    return savedPaths;
  }
}
function createMcpFileTransferClient(options = {}) {
  return new McpFileTransferClient(options);
}
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/backend/hostCallClient.ts
var RUNTIME_HOST_CALL_URL_ENV = "MANUS_RUNTIME_HOST_CALL_URL";
var RUNTIME_HOST_CALL_AUTH_ENV = "MANUS_RUNTIME_HOST_CALL_AUTH";
var RUNTIME_HOST_CALL_AUTH_HEADER = "X-Manus-Host-Call-Auth";
var DEFAULT_HOST_CALL_TIMEOUT_MS = 45000;
var FENCING_REASONS = new Set(["stale_attempt", "job_killed", "job_paused"]);
var EXECUTOR_ERROR_CODE_BY_NUMBER = {
  0: "ERROR_CODE_UNSPECIFIED",
  1: "ERROR_CODE_INVALID_ARGUMENT",
  2: "ERROR_CODE_NOT_FOUND",
  3: "ERROR_CODE_PERMISSION_DENIED",
  4: "ERROR_CODE_UNSUPPORTED",
  5: "ERROR_CODE_CONFLICT",
  6: "ERROR_CODE_TIMEOUT",
  7: "ERROR_CODE_CANCELLED",
  8: "ERROR_CODE_HOST_UNAVAILABLE",
  9: "ERROR_CODE_RESOURCE_EXHAUSTED",
  10: "ERROR_CODE_COMMAND_LOST",
  11: "ERROR_CODE_INTERNAL"
};
var KNOWN_EXECUTOR_ERROR_CODES = new Set(Object.values(EXECUTOR_ERROR_CODE_BY_NUMBER));
var RETRYABLE_EXECUTOR_ERROR_CODES = new Set([
  "ERROR_CODE_TIMEOUT",
  "ERROR_CODE_HOST_UNAVAILABLE",
  "ERROR_CODE_INTERNAL"
]);
function normalizeHostCallErrorCode(raw) {
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (KNOWN_EXECUTOR_ERROR_CODES.has(trimmed)) {
      return trimmed;
    }
    const asNumber = Number(trimmed);
    if (Number.isInteger(asNumber) && asNumber in EXECUTOR_ERROR_CODE_BY_NUMBER) {
      return EXECUTOR_ERROR_CODE_BY_NUMBER[asNumber] ?? "ERROR_CODE_UNSPECIFIED";
    }
    return "ERROR_CODE_UNSPECIFIED";
  }
  if (typeof raw === "number" && Number.isInteger(raw)) {
    return EXECUTOR_ERROR_CODE_BY_NUMBER[raw] ?? "ERROR_CODE_UNSPECIFIED";
  }
  return "ERROR_CODE_UNSPECIFIED";
}

class HostCallFencingError extends Error {
  reason;
  code;
  constructor(reason, message, code = "ERROR_CODE_CONFLICT") {
    super(message || `HostCall fenced: ${reason}`);
    this.name = "HostCallFencingError";
    this.reason = reason;
    this.code = code;
  }
}

class HostCallError extends Error {
  code;
  httpStatus;
  retryable;
  details;
  constructor(message, options = {}) {
    super(message);
    this.name = "HostCallError";
    this.code = options.code ?? "ERROR_CODE_UNSPECIFIED";
    this.httpStatus = options.httpStatus;
    this.retryable = options.retryable === true;
    this.details = options.details;
  }
}
function isHostCallFencingError(error) {
  return error instanceof HostCallFencingError;
}
function isHostCallTransientError(error) {
  if (error instanceof HostCallFencingError)
    return false;
  if (error instanceof HostCallError)
    return error.retryable;
  return true;
}
function isLoopbackHost3(hostname) {
  const normalized = hostname.toLowerCase();
  return normalized === "localhost" || normalized === "127.0.0.1" || normalized === "::1" || normalized === "[::1]";
}
function assertLoopbackHostCallUrl(rawUrl) {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    throw new Error("missing_host_call_url");
  }
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error("invalid_host_call_url");
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("host_call_url_must_be_http_or_https");
  }
  if (!isLoopbackHost3(parsed.hostname)) {
    throw new Error("host_call_url_must_be_loopback");
  }
  return parsed.toString();
}
function decodeBase64JsonObject(raw) {
  if (typeof raw !== "string" || !raw.trim()) {
    return;
  }
  try {
    const decoded = Buffer.from(raw, "base64").toString("utf8");
    if (!decoded.trim())
      return;
    const parsed = JSON.parse(decoded);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed;
    }
    return;
  } catch {
    return;
  }
}

class HostCallPayloadError extends HostCallError {
  constructor(message) {
    super(message, { code: "ERROR_CODE_INVALID_ARGUMENT", retryable: false });
  }
}
function encodeJsonToBase64(value) {
  try {
    const json = typeof value === "string" ? value : JSON.stringify(value ?? {});
    return Buffer.from(json, "utf8").toString("base64");
  } catch {
    throw new HostCallPayloadError("HostCall job output must be JSON serializable");
  }
}
function parseOptionalInt(value) {
  if (typeof value === "number" && Number.isFinite(value))
    return value;
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    if (Number.isFinite(parsed))
      return parsed;
  }
  return;
}
function serializeFileValuesToProtoJson(artifacts) {
  if (!artifacts || artifacts.length === 0)
    return;
  return artifacts.map((item) => {
    if ("local" in item && item.local) {
      const local = {};
      if (item.local.hostId)
        local.hostId = item.local.hostId;
      if (item.local.rootId)
        local.rootId = item.local.rootId;
      if (item.local.relativePath)
        local.relativePath = item.local.relativePath;
      if (item.local.absolutePath)
        local.absolutePath = item.local.absolutePath;
      if (Object.keys(local).length === 0) {
        throw new HostCallPayloadError("HostCall local FileValue must specify at least one path field");
      }
      return { local };
    }
    if ("artifact" in item && item.artifact) {
      if (!item.artifact.artifactId?.trim()) {
        throw new HostCallPayloadError("HostCall artifact FileValue must specify artifactId");
      }
      const artifact = {
        artifactId: item.artifact.artifactId.trim()
      };
      if (item.artifact.name)
        artifact.name = item.artifact.name;
      if (item.artifact.mimeType)
        artifact.mimeType = item.artifact.mimeType;
      if (item.artifact.size !== undefined)
        artifact.size = String(item.artifact.size);
      if (item.artifact.sha256)
        artifact.sha256 = item.artifact.sha256;
      return { artifact };
    }
    throw new HostCallPayloadError("HostCall FileValue must specify either local or artifact");
  });
}
function createRuntimeHostCallClient(options) {
  const endpoint = assertLoopbackHostCallUrl(options.hostCallUrl);
  const authToken = options.hostCallAuth.trim();
  if (!authToken) {
    throw new Error("missing_host_call_auth");
  }
  const defaultTimeoutMs = options.timeoutMs ?? DEFAULT_HOST_CALL_TIMEOUT_MS;
  const fetchImpl = options.fetch ?? globalThis.fetch;
  async function call(ctx, method, payload = {}, callOptions) {
    const trimmedMethod = method.trim();
    if (!trimmedMethod) {
      throw new HostCallError("HostCall method must not be empty", {
        code: "ERROR_CODE_INVALID_ARGUMENT",
        retryable: false
      });
    }
    const timeoutMs = callOptions?.timeoutMs ?? defaultTimeoutMs;
    let response;
    try {
      const timeout = AbortSignal.timeout(timeoutMs);
      response = await fetchImpl(endpoint, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          [RUNTIME_HOST_CALL_AUTH_HEADER]: authToken
        },
        body: JSON.stringify({
          jobId: ctx.jobId,
          attempt: ctx.attempt,
          attemptToken: ctx.attemptToken,
          ...ctx.callKey ? { callKey: ctx.callKey } : {},
          ...ctx.requestHash ? { requestHash: ctx.requestHash } : {},
          [trimmedMethod]: payload
        }),
        redirect: "error",
        signal: callOptions?.signal ? AbortSignal.any([callOptions.signal, timeout]) : timeout
      });
    } catch (error) {
      throw new HostCallError(`HostCall network request failed: ${error instanceof Error ? error.message : String(error)}`, { code: "ERROR_CODE_HOST_UNAVAILABLE", retryable: true });
    }
    if (!response.ok) {
      const detailsText = await response.text().catch(() => "");
      const retryable = response.status === 429 || response.status >= 500;
      throw new HostCallError(`HostCall bridge returned HTTP ${response.status}${detailsText ? `: ${detailsText.slice(0, 200)}` : ""}`, { code: `HTTP_${response.status}`, httpStatus: response.status, retryable });
    }
    const resolved = await response.json().catch(() => {
      return;
    });
    if (!resolved || typeof resolved !== "object") {
      throw new HostCallError("HostCall bridge returned invalid JSON payload", {
        code: "ERROR_CODE_INTERNAL",
        retryable: true
      });
    }
    if (resolved.error) {
      const reason = resolved.error.details?.reason;
      const message = resolved.error.message || "HostCall rejected by host";
      const errorCode = normalizeHostCallErrorCode(resolved.error.code);
      if (reason && FENCING_REASONS.has(reason)) {
        throw new HostCallFencingError(reason, message, errorCode);
      }
      throw new HostCallError(message, {
        code: errorCode,
        retryable: RETRYABLE_EXECUTOR_ERROR_CODES.has(errorCode),
        details: resolved.error.details
      });
    }
    return resolved;
  }
  return {
    call,
    async jobGet(args) {
      const resolved = await call(args, "jobGet", {});
      const job = resolved.job;
      const jobId = String(job?.jobId ?? job?.job_id ?? "").trim();
      if (!job || !jobId) {
        throw new HostCallError("HostCall job_get response missing job payload", {
          code: "ERROR_CODE_INTERNAL",
          retryable: false
        });
      }
      const maxAgentCalls = parseOptionalInt(job.limits?.maxAgentCalls ?? job.limits?.max_agent_calls);
      const wallTimeoutMs = parseOptionalInt(job.limits?.wallTimeoutMs ?? job.limits?.wall_timeout_ms);
      const limits = maxAgentCalls !== undefined || wallTimeoutMs !== undefined ? {
        ...maxAgentCalls !== undefined ? { maxAgentCalls } : {},
        ...wallTimeoutMs !== undefined ? { wallTimeoutMs } : {}
      } : undefined;
      const attempt = parseOptionalInt(job.attempt);
      return {
        jobId,
        status: String(job.status ?? ""),
        ...attempt !== undefined ? { attempt } : {},
        ...limits ? { limits } : {},
        input: decodeBase64JsonObject(job.input)
      };
    },
    async jobProgress(args) {
      await call(args, "jobProgress", { message: args.message });
    },
    async jobComplete(args, signal) {
      const artifacts = serializeFileValuesToProtoJson(args.artifacts);
      await call(args, "jobComplete", {
        output: encodeJsonToBase64(args.output),
        ...artifacts ? { artifacts } : {}
      }, { signal });
    },
    async jobFail(args, signal) {
      const artifacts = serializeFileValuesToProtoJson(args.artifacts);
      const details = { ...args.details ?? {} };
      if (args.code) {
        details.error_code = args.code;
      }
      await call(args, "jobFail", {
        error: {
          code: args.errorCode ?? "ERROR_CODE_INTERNAL",
          message: args.message,
          ...Object.keys(details).length > 0 ? { details } : {}
        },
        ...artifacts ? { artifacts } : {}
      }, { signal });
    },
    async jobPause(args) {
      await call(args, "jobPause", {
        reason: args.reason,
        message: args.message
      });
    }
  };
}
function createRuntimeHostCallClientFromEnv(env = process.env, options = {}) {
  const hostCallUrl = env[RUNTIME_HOST_CALL_URL_ENV]?.trim() ?? "";
  const hostCallAuth = env[RUNTIME_HOST_CALL_AUTH_ENV]?.trim() ?? "";
  if (!hostCallUrl || !hostCallAuth) {
    throw new Error("missing_host_call_config");
  }
  return createRuntimeHostCallClient({
    hostCallUrl,
    hostCallAuth,
    timeoutMs: options.timeoutMs,
    fetch: options.fetch
  });
}
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+8a4f86e718dfe87e8a12b1d562d26f597db21763/node_modules/@manus/addon-kit/packages/addon-tools/src/backend/asyncTaskJobRunner.ts
var DEFAULT_ASYNC_TASK_POLL_INTERVAL_MS = 3000;
var DEFAULT_ASYNC_TASK_MAX_BACKOFF_MS = 15000;
var DEFAULT_ASYNC_TASK_MAX_TRANSIENT_OUTAGE_MS = 150000;
var DEFAULT_ASYNC_TASK_HEARTBEAT_INTERVAL_MS = 60000;
var MAX_TERMINAL_REPORT_ATTEMPTS = 10;
function createHostAsyncJobReporter(client) {
  return {
    async getJobInput(args) {
      const info = await client.jobGet(args);
      return info.input;
    },
    async reportProgress(args) {
      await client.jobProgress({
        jobId: args.jobId,
        attempt: args.attempt,
        attemptToken: args.attemptToken,
        message: args.stageLabel
      });
    },
    async completeJob(args, signal) {
      await client.jobComplete({
        jobId: args.jobId,
        attempt: args.attempt,
        attemptToken: args.attemptToken,
        output: args.output,
        artifacts: args.artifacts
      }, signal);
    },
    async failJob(args, signal) {
      await client.jobFail({
        jobId: args.jobId,
        attempt: args.attempt,
        attemptToken: args.attemptToken,
        code: args.code,
        message: args.message,
        errorCode: args.errorCode ?? (args.retryable ? "ERROR_CODE_HOST_UNAVAILABLE" : "ERROR_CODE_UNSPECIFIED"),
        details: {
          ...args.details,
          retryable: String(args.retryable)
        }
      }, signal);
    }
  };
}
function sleepWithSignal2(ms, signal) {
  if (signal.aborted)
    return Promise.resolve();
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      resolve();
    };
    signal.addEventListener("abort", onAbort, { once: true });
  });
}
function isTerminalHostRejection(error) {
  return isHostCallFencingError(error) || !isHostCallTransientError(error);
}

class AsyncTaskJobRunner {
  activeWorkers = new Map;
  options;
  defaultStageLabel;
  pollIntervalMs;
  maxBackoffMs;
  maxTransientOutageMs;
  heartbeatIntervalMs;
  constructor(options) {
    this.options = options;
    this.defaultStageLabel = options.defaultStageLabel?.trim() || "Working...";
    this.pollIntervalMs = options.pollIntervalMs ?? DEFAULT_ASYNC_TASK_POLL_INTERVAL_MS;
    this.maxBackoffMs = options.maxBackoffMs ?? DEFAULT_ASYNC_TASK_MAX_BACKOFF_MS;
    this.maxTransientOutageMs = options.maxTransientOutageMs ?? DEFAULT_ASYNC_TASK_MAX_TRANSIENT_OUTAGE_MS;
    this.heartbeatIntervalMs = options.heartbeatIntervalMs ?? DEFAULT_ASYNC_TASK_HEARTBEAT_INTERVAL_MS;
  }
  hasActiveWorker(jobId) {
    return this.activeWorkers.has(jobId);
  }
  async resume(args) {
    const { jobId, attempt, attemptToken } = args;
    this.activeWorkers.get(jobId)?.controller.abort();
    const controller = new AbortController;
    this.activeWorkers.set(jobId, { attempt, controller });
    let parsedInput;
    let upstreamTerminal = false;
    let lastHeartbeatAt = 0;
    let lastStageLabel = "";
    const reportStage = async (stageLabel, force = false) => {
      if (!this.options.reporter.reportProgress || controller.signal.aborted)
        return;
      const now = Date.now();
      const normalized = stageLabel.trim() || this.defaultStageLabel;
      if (!force && normalized === lastStageLabel && now - lastHeartbeatAt < this.heartbeatIntervalMs) {
        return;
      }
      try {
        await this.options.reporter.reportProgress({
          jobId,
          attempt,
          attemptToken,
          stageLabel: normalized
        });
        lastStageLabel = normalized;
        lastHeartbeatAt = now;
      } catch (error) {
        if (isTerminalHostRejection(error)) {
          controller.abort();
        }
      }
    };
    const runWithPeriodicHeartbeat = async (work) => {
      if (!this.options.reporter.reportProgress || this.heartbeatIntervalMs <= 0) {
        return await work();
      }
      const timer = setInterval(() => {
        if (controller.signal.aborted)
          return;
        reportStage(lastStageLabel || this.defaultStageLabel, true).catch(() => {
          return;
        });
      }, this.heartbeatIntervalMs);
      timer.unref?.();
      const onAbort = () => clearInterval(timer);
      controller.signal.addEventListener("abort", onAbort, { once: true });
      try {
        return await work();
      } finally {
        clearInterval(timer);
        controller.signal.removeEventListener("abort", onAbort);
      }
    };
    try {
      let rawInput;
      try {
        rawInput = await this.options.reporter.getJobInput?.({ jobId, attempt, attemptToken });
      } catch (error) {
        if (isTerminalHostRejection(error))
          return;
        return;
      }
      parsedInput = this.options.parseInput(rawInput);
      if (parsedInput === undefined) {
        await this.reportTerminal(controller.signal, {
          jobId,
          attempt,
          attemptToken,
          code: "missing_job_input",
          message: "Unable to recover persisted async task input for resume",
          retryable: false
        });
        return;
      }
      await this.runPollLoop(args, parsedInput, controller, reportStage, runWithPeriodicHeartbeat, () => {
        upstreamTerminal = true;
      });
    } catch (error) {
      if (controller.signal.aborted || isHostCallFencingError(error))
        return;
      const deterministic = this.options.classifyDeterministicError(error);
      if (!deterministic) {
        return;
      }
      if (parsedInput !== undefined && !upstreamTerminal && this.options.onDeterministicFailure) {
        await this.options.onDeterministicFailure(parsedInput, deterministic).catch(() => {
          return;
        });
      }
      try {
        await this.reportTerminal(controller.signal, {
          jobId,
          attempt,
          attemptToken,
          code: deterministic.code,
          message: deterministic.message,
          retryable: false,
          details: this.options.buildFailureDetails?.(parsedInput)
        });
      } catch (failErr) {
        if (isTerminalHostRejection(failErr))
          return;
      }
    } finally {
      if (this.activeWorkers.get(jobId)?.controller === controller) {
        this.activeWorkers.delete(jobId);
      }
    }
  }
  async reportTerminal(worker, args) {
    if (worker.aborted)
      return;
    let report = args;
    const deadline = new AbortController;
    const timer = setTimeout(() => deadline.abort(), DEFAULT_ASYNC_TASK_MAX_TRANSIENT_OUTAGE_MS);
    const signal = AbortSignal.any([worker, deadline.signal]);
    const stopped = new Promise((resolve) => signal.addEventListener("abort", () => resolve(), { once: true }));
    let attempts = 0;
    try {
      while (!signal.aborted && attempts < MAX_TERMINAL_REPORT_ATTEMPTS) {
        attempts += 1;
        try {
          const request = "output" in report ? this.options.reporter.completeJob(report, signal) : this.options.reporter.failJob(report, signal);
          await Promise.race([request, stopped]);
          if (!signal.aborted)
            return;
          break;
        } catch (error) {
          if (error instanceof HostCallPayloadError) {
            console.error("Async task terminal report rejected", {
              operation: "output" in report ? "complete" : "fail",
              reason: "invalid_argument"
            });
            if (attempts !== 1 || !("output" in report))
              return;
            report = {
              jobId: args.jobId,
              attempt: args.attempt,
              attemptToken: args.attemptToken,
              code: "invalid_job_output",
              message: "The job output could not be serialized.",
              retryable: false
            };
            attempts = 0;
            continue;
          }
          if (isTerminalHostRejection(error))
            return;
        }
        if (attempts === MAX_TERMINAL_REPORT_ATTEMPTS)
          break;
        await sleepWithSignal2(Math.min(this.maxBackoffMs, this.pollIntervalMs * 2 ** (attempts - 1)), signal);
      }
      if (!worker.aborted) {
        console.error("Async task terminal report exhausted", {
          operation: "output" in report ? "complete" : "fail",
          attempts,
          reason: deadline.signal.aborted ? "deadline" : "attempt_limit"
        });
      }
    } finally {
      clearTimeout(timer);
    }
  }
  async runPollLoop(args, input, controller, reportStage, runWithPeriodicHeartbeat, markUpstreamTerminal) {
    const { jobId, attempt, attemptToken } = args;
    let consecutiveTransientErrors = 0;
    let transientOutageStartedAt;
    while (!controller.signal.aborted) {
      let outcome;
      try {
        outcome = await this.options.poll(input, controller.signal);
        consecutiveTransientErrors = 0;
        transientOutageStartedAt = undefined;
      } catch (error) {
        if (controller.signal.aborted)
          return;
        if (this.options.classifyDeterministicError(error)) {
          throw error;
        }
        const now = Date.now();
        transientOutageStartedAt ??= now;
        if (now - transientOutageStartedAt >= this.maxTransientOutageMs) {
          return;
        }
        consecutiveTransientErrors += 1;
        const backoffMs = Math.min(this.maxBackoffMs, this.pollIntervalMs * 2 ** Math.min(consecutiveTransientErrors - 1, 4));
        await sleepWithSignal2(backoffMs, controller.signal);
        continue;
      }
      if (controller.signal.aborted)
        return;
      if (outcome.kind === "ready") {
        markUpstreamTerminal();
        const delivered = await runWithPeriodicHeartbeat(() => this.options.deliver(outcome.value, input, {
          signal: controller.signal,
          reportStage: (stage) => reportStage(stage)
        }));
        if (!delivered || controller.signal.aborted)
          return;
        await this.reportTerminal(controller.signal, {
          jobId,
          attempt,
          attemptToken,
          output: delivered.output,
          artifacts: delivered.artifacts
        });
        return;
      }
      if (outcome.kind === "failed") {
        markUpstreamTerminal();
        await this.reportTerminal(controller.signal, {
          jobId,
          attempt,
          attemptToken,
          code: outcome.code,
          message: outcome.message,
          retryable: outcome.retryable,
          errorCode: outcome.errorCode,
          details: outcome.details ?? this.options.buildFailureDetails?.(input)
        });
        return;
      }
      await reportStage(outcome.stageLabel || this.defaultStageLabel);
      if (controller.signal.aborted)
        return;
      await sleepWithSignal2(this.pollIntervalMs, controller.signal);
    }
  }
  stopWorker(args) {
    const worker = this.activeWorkers.get(args.jobId);
    if (!worker)
      return "absent";
    if (args.attempt !== undefined && args.attempt < worker.attempt)
      return "stale";
    this.activeWorkers.delete(args.jobId);
    worker.controller.abort();
    return "stopped";
  }
  async cancel(args) {
    if (this.stopWorker(args) === "stale")
      return false;
    if (args.pauseOnly) {
      return false;
    }
    if (!this.options.cancelUpstream) {
      return false;
    }
    return await this.options.cancelUpstream(args);
  }
}
function createAsyncTaskJobRunner(options) {
  return new AsyncTaskJobRunner(options);
}
// apps/mcp/src/config.ts
var DEFAULT_ADDON_ID = "manus-media";
function parseHostAddonServerEndpoint(rawEndpoint, options = {}) {
  const trimmed = rawEndpoint.trim();
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error("invalid_addon_server_endpoint");
  }
  const isLoopback = parsed.hostname === "127.0.0.1" || parsed.hostname === "localhost" || parsed.hostname === "[::1]";
  if (parsed.protocol !== "https:" && !(options.allowLoopbackHttp && parsed.protocol === "http:" && isLoopback)) {
    throw new Error("addon_server_endpoint_must_be_https");
  }
  return parsed.toString().replace(/\/+$/, "");
}
function resolveMcpRuntimeConfig(env = process.env, options = {}) {
  const addonId = env.ADDON_ID?.trim() || DEFAULT_ADDON_ID;
  const hostEndpoint = env.ADDON_SERVER_ENDPOINT?.trim();
  if (!hostEndpoint) {
    throw new Error("missing_addon_server_endpoint");
  }
  return {
    addonServerEndpoint: parseHostAddonServerEndpoint(hostEndpoint, options),
    addonId
  };
}

// apps/mcp/src/constants.ts
var MEDIA_MCP_SERVER_ID = "media";
var VIDEO_STUDIO_WIDGET_URI = "manus-widget://manus-media/media";
var VIDEO_GENERATION_CARD_WIDGET_ID = "video-generation-card";
var MEDIA_RESOURCE_URI_TEMPLATE = "manus-resource://manus-media/media";
var MEDIA_TASK_RESOURCE_URI_PREFIX = "manus-resource://manus-media/task/";
var MEDIA_TASK_ID_PATTERN = /^[A-Za-z0-9_-]{1,128}$/;
var VIDEO_APPROVAL_WIDGET_ID = "video-approval-card";
var VIDEO_APPROVAL_RESOURCE_PREFIX = "manus-resource://manus-media/video-approval/";
var MEDIA_CONSENT_WIDGET_ID = "media-consent-card";
var MEDIA_CONSENT_RESOURCE_PREFIX = "manus-resource://manus-media/media-use-consent/";
var VIDEO_QUOTA_WALL_WIDGET_ID = "video-quota-wall-card";
var VIDEO_QUOTA_WALL_RESOURCE_PREFIX = "manus-resource://manus-media/video-quota-wall/";
var VIDEO_QUOTA_WALL_REPLACE_KEY = "quota:video";
var VIDEO_QUEUE_STATUS_RESOURCE_PREFIX = "manus-resource://manus-media/video-queue-status/";
var VIDEO_QUEUE_STATUS_REPLACE_KEY = "queue:video";
var VIDEO_RESUME_TOOL = "_resume_video_task";
var VIDEO_CANCEL_TOOL = "_cancel_video_task";
var MEDIA_SYNC_WORKSPACE_TOOL = "_sync_media_workspace";
var MEDIA_SYNC_SUBDIR = "media";
var MEDIA_USE_CONSENT_NOTIFICATION_TAG = "media_use_consent";
var VIDEO_APPROVAL_RESOLVED_NOTIFICATION_TAG = "video_approval_resolved";
function buildMediaTaskResourceUri(taskId) {
  const trimmed = taskId.trim();
  if (!MEDIA_TASK_ID_PATTERN.test(trimmed)) {
    return MEDIA_RESOURCE_URI_TEMPLATE;
  }
  return `${MEDIA_TASK_RESOURCE_URI_PREFIX}${trimmed}`;
}
function buildVideoApprovalResourceUri(taskId) {
  return `${VIDEO_APPROVAL_RESOURCE_PREFIX}${taskId}`;
}
function buildMediaConsentResourceUri(consentId) {
  return `${MEDIA_CONSENT_RESOURCE_PREFIX}${consentId}`;
}
function buildVideoQuotaWallResourceUri(wallId) {
  return `${VIDEO_QUOTA_WALL_RESOURCE_PREFIX}${wallId}`;
}
function buildVideoQueueStatusResourceUri(rejectionId) {
  return `${VIDEO_QUEUE_STATUS_RESOURCE_PREFIX}${rejectionId}`;
}
var UPSCALE_VIDEO_MAX_SOURCE_BYTES = 64 * 1024 * 1024;
var REMOTE_VIDEO_VARIATION_MAX_SOURCE_BYTES = 200 * 1024 * 1024;
var DEFAULT_MEDIA_TRANSFER_MAX_BYTES = 5 * 1024 * 1024 * 1024;
var DEFAULT_MEDIA_DOWNLOAD_MAX_ATTEMPTS = 3;
var DEFAULT_SYNC_UPLOAD_BUDGET_MS2 = 240000;
var DEFAULT_HOST_TOOL_CALL_BUDGET_MS = 290000;
var DEFAULT_UPSCALE_SYNC_UPLOAD_BUDGET_MS = 180000;
var DEFAULT_UPSCALE_SYNC_SUBMIT_TIMEOUT_MS = 110000;
var DEFAULT_SYNC_DOWNLOAD_BUDGET_MS2 = 240000;
var DEFAULT_LIST_PROMPT_MAX_CHARS = 240;
var DEFAULT_UPSCALE_WALL_TIMEOUT_MS = 90 * 60 * 1000;
var MEDIA_SYNC_BUDGET_MS = 4200;
var MEDIA_SYNC_PREFLIGHT_BUDGET_MS = 4000;
var MEDIA_SYNC_MAX_CONCURRENCY = 2;
var MEDIA_SYNC_MAX_BATCH_GET_IDS = 20;
var MEDIA_SYNC_MAX_TIMEOUT_RETRIES = 2;
var MEDIA_SYNC_MAX_INLINE_FILE_BYTES = 50 * 1024 * 1024;
var MEDIA_SYNC_MAX_TURN_INLINE_BYTES = 100 * 1024 * 1024;
var MEDIA_SYNC_MIN_DISK_HEADROOM_BYTES = 256 * 1024 * 1024;
var MEDIA_SYNC_MAX_REMINDER_ITEMS = 10;
var MEDIA_SYNC_DELTA_LIMIT = 50;
// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/is-message.js
function isMessage(arg, schema) {
  const isMessage = arg !== null && typeof arg == "object" && "$typeName" in arg && typeof arg.$typeName == "string";
  if (!isMessage) {
    return false;
  }
  if (schema === undefined) {
    return true;
  }
  return schema.typeName === arg.$typeName;
}
// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/descriptors.js
var ScalarType;
(function(ScalarType) {
  ScalarType[ScalarType["DOUBLE"] = 1] = "DOUBLE";
  ScalarType[ScalarType["FLOAT"] = 2] = "FLOAT";
  ScalarType[ScalarType["INT64"] = 3] = "INT64";
  ScalarType[ScalarType["UINT64"] = 4] = "UINT64";
  ScalarType[ScalarType["INT32"] = 5] = "INT32";
  ScalarType[ScalarType["FIXED64"] = 6] = "FIXED64";
  ScalarType[ScalarType["FIXED32"] = 7] = "FIXED32";
  ScalarType[ScalarType["BOOL"] = 8] = "BOOL";
  ScalarType[ScalarType["STRING"] = 9] = "STRING";
  ScalarType[ScalarType["BYTES"] = 12] = "BYTES";
  ScalarType[ScalarType["UINT32"] = 13] = "UINT32";
  ScalarType[ScalarType["SFIXED32"] = 15] = "SFIXED32";
  ScalarType[ScalarType["SFIXED64"] = 16] = "SFIXED64";
  ScalarType[ScalarType["SINT32"] = 17] = "SINT32";
  ScalarType[ScalarType["SINT64"] = 18] = "SINT64";
})(ScalarType || (ScalarType = {}));

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/wire/varint.js
function varint64read() {
  const buf = this.buf;
  let pos = this.pos;
  let lo = 0;
  let hi = 0;
  for (let shift = 0;shift < 28; shift += 7) {
    const b = buf[pos++];
    lo |= (b & 127) << shift;
    if ((b & 128) == 0) {
      this.pos = pos;
      this.assertBounds();
      this.varint64Lo = lo;
      this.varint64Hi = hi;
      return;
    }
  }
  const middleByte = buf[pos++];
  lo |= (middleByte & 15) << 28;
  hi = (middleByte & 112) >> 4;
  if ((middleByte & 128) == 0) {
    this.pos = pos;
    this.assertBounds();
    this.varint64Lo = lo;
    this.varint64Hi = hi;
    return;
  }
  for (let shift = 3;shift <= 31; shift += 7) {
    const b = buf[pos++];
    hi |= (b & 127) << shift;
    if ((b & 128) == 0) {
      this.pos = pos;
      this.assertBounds();
      this.varint64Lo = lo;
      this.varint64Hi = hi;
      return;
    }
  }
  throw new Error("invalid varint");
}
var TWO_PWR_32_DBL = 4294967296;
function int64FromString(dec) {
  const minus = dec[0] === "-";
  if (minus) {
    dec = dec.slice(1);
  }
  const base = 1e6;
  let lowBits = 0;
  let highBits = 0;
  function add1e6digit(begin, end) {
    const digit1e6 = Number(dec.slice(begin, end));
    highBits *= base;
    lowBits = lowBits * base + digit1e6;
    if (lowBits >= TWO_PWR_32_DBL) {
      highBits = highBits + (lowBits / TWO_PWR_32_DBL | 0);
      lowBits = lowBits % TWO_PWR_32_DBL;
    }
  }
  add1e6digit(-24, -18);
  add1e6digit(-18, -12);
  add1e6digit(-12, -6);
  add1e6digit(-6);
  return minus ? negate(lowBits, highBits) : newBits(lowBits, highBits);
}
function int64ToString(lo, hi) {
  let bits = newBits(lo, hi);
  const negative = bits.hi & 2147483648;
  if (negative) {
    bits = negate(bits.lo, bits.hi);
  }
  const result = uInt64ToString(bits.lo, bits.hi);
  return negative ? "-" + result : result;
}
function uInt64ToString(lo, hi) {
  ({ lo, hi } = toUnsigned(lo, hi));
  if (hi <= 2097151) {
    return String(TWO_PWR_32_DBL * hi + lo);
  }
  const low = lo & 16777215;
  const mid = (lo >>> 24 | hi << 8) & 16777215;
  const high = hi >> 16 & 65535;
  let digitA = low + mid * 6777216 + high * 6710656;
  let digitB = mid + high * 8147497;
  let digitC = high * 2;
  const base = 1e7;
  if (digitA >= base) {
    digitB += Math.floor(digitA / base);
    digitA %= base;
  }
  if (digitB >= base) {
    digitC += Math.floor(digitB / base);
    digitB %= base;
  }
  return digitC.toString() + decimalFrom1e7WithLeadingZeros(digitB) + decimalFrom1e7WithLeadingZeros(digitA);
}
function toUnsigned(lo, hi) {
  return { lo: lo >>> 0, hi: hi >>> 0 };
}
function newBits(lo, hi) {
  return { lo: lo | 0, hi: hi | 0 };
}
function negate(lowBits, highBits) {
  highBits = ~highBits;
  if (lowBits) {
    lowBits = ~lowBits + 1;
  } else {
    highBits += 1;
  }
  return newBits(lowBits, highBits);
}
var decimalFrom1e7WithLeadingZeros = (digit1e7) => {
  const partial = String(digit1e7);
  return "0000000".slice(partial.length) + partial;
};
function varint32write(value, bytes) {
  if (value >>> 0 < 128) {
    bytes.push(value);
    return;
  }
  if (value >= 0) {
    while (value > 127) {
      bytes.push(value & 127 | 128);
      value = value >>> 7;
    }
    bytes.push(value);
  } else {
    for (let i = 0;i < 9; i++) {
      bytes.push(value & 127 | 128);
      value = value >> 7;
    }
    bytes.push(1);
  }
}
function varint32read() {
  let b = this.buf[this.pos++];
  if ((b & 128) === 0) {
    this.assertBounds();
    return b;
  }
  let result = b & 127;
  b = this.buf[this.pos++];
  result |= (b & 127) << 7;
  if ((b & 128) === 0) {
    this.assertBounds();
    return result;
  }
  b = this.buf[this.pos++];
  result |= (b & 127) << 14;
  if ((b & 128) === 0) {
    this.assertBounds();
    return result;
  }
  b = this.buf[this.pos++];
  result |= (b & 127) << 21;
  if ((b & 128) === 0) {
    this.assertBounds();
    return result;
  }
  b = this.buf[this.pos++];
  result |= (b & 15) << 28;
  for (let readBytes = 5;(b & 128) !== 0 && readBytes < 10; readBytes++)
    b = this.buf[this.pos++];
  if ((b & 128) !== 0)
    throw new Error("invalid varint");
  this.assertBounds();
  return result >>> 0;
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/proto-int64.js
var protoInt64 = /* @__PURE__ */ makeInt64Support();
function makeInt64Support() {
  const dv = new DataView(new ArrayBuffer(8));
  const ok = typeof BigInt === "function" && typeof dv.getBigInt64 === "function" && typeof dv.getBigUint64 === "function" && typeof dv.setBigInt64 === "function" && typeof dv.setBigUint64 === "function" && (!!globalThis.Deno || !!globalThis.Bun || typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1");
  if (ok) {
    const MIN = BigInt("-9223372036854775808");
    const MAX = BigInt("9223372036854775807");
    const UMIN = BigInt("0");
    const UMAX = BigInt("18446744073709551615");
    return {
      zero: BigInt(0),
      supported: true,
      parse(value) {
        const bi = typeof value == "bigint" ? value : BigInt(value);
        if (bi > MAX || bi < MIN) {
          throw new Error(`invalid int64: ${value}`);
        }
        return bi;
      },
      uParse(value) {
        const bi = typeof value == "bigint" ? value : BigInt(value);
        if (bi > UMAX || bi < UMIN) {
          throw new Error(`invalid uint64: ${value}`);
        }
        return bi;
      },
      enc(value) {
        dv.setBigInt64(0, this.parse(value), true);
        return {
          lo: dv.getInt32(0, true),
          hi: dv.getInt32(4, true)
        };
      },
      uEnc(value) {
        dv.setBigInt64(0, this.uParse(value), true);
        return {
          lo: dv.getInt32(0, true),
          hi: dv.getInt32(4, true)
        };
      },
      dec(lo, hi) {
        dv.setInt32(0, lo, true);
        dv.setInt32(4, hi, true);
        return dv.getBigInt64(0, true);
      },
      uDec(lo, hi) {
        dv.setInt32(0, lo, true);
        dv.setInt32(4, hi, true);
        return dv.getBigUint64(0, true);
      }
    };
  }
  return {
    zero: "0",
    supported: false,
    parse(value) {
      if (typeof value != "string") {
        value = value.toString();
      }
      assertInt64String(value);
      return value;
    },
    uParse(value) {
      if (typeof value != "string") {
        value = value.toString();
      }
      assertUInt64String(value);
      return value;
    },
    enc(value) {
      if (typeof value != "string") {
        value = value.toString();
      }
      assertInt64String(value);
      return int64FromString(value);
    },
    uEnc(value) {
      if (typeof value != "string") {
        value = value.toString();
      }
      assertUInt64String(value);
      return int64FromString(value);
    },
    dec(lo, hi) {
      return int64ToString(lo, hi);
    },
    uDec(lo, hi) {
      return uInt64ToString(lo, hi);
    }
  };
}
function assertInt64String(value) {
  if (!/^-?[0-9]+$/.test(value)) {
    throw new Error("invalid int64: " + value);
  }
}
function assertUInt64String(value) {
  if (!/^[0-9]+$/.test(value)) {
    throw new Error("invalid uint64: " + value);
  }
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/scalar.js
function scalarZeroValue(type, longAsString) {
  switch (type) {
    case ScalarType.STRING:
      return "";
    case ScalarType.BOOL:
      return false;
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      return 0;
    case ScalarType.INT64:
    case ScalarType.UINT64:
    case ScalarType.SFIXED64:
    case ScalarType.FIXED64:
    case ScalarType.SINT64:
      return longAsString ? "0" : protoInt64.zero;
    case ScalarType.BYTES:
      return new Uint8Array(0);
    default:
      return 0;
  }
}
function isScalarZeroValue(type, value) {
  switch (type) {
    case ScalarType.BOOL:
      return value === false;
    case ScalarType.STRING:
      return value === "";
    case ScalarType.BYTES:
      return value instanceof Uint8Array && !value.byteLength;
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      return Object.is(value, 0);
    default:
      return value == 0;
  }
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/unsafe.js
var IMPLICIT = 2;
var unsafeLocal = Symbol.for("reflect unsafe local");
function unsafeOneofCase(target, oneof) {
  const c = target[oneof.localName].case;
  if (c === undefined) {
    return c;
  }
  return oneof.fields.find((f) => f.localName === c);
}
function unsafeIsSet(target, field) {
  const name = field.localName;
  if (field.oneof) {
    return target[field.oneof.localName].case === name;
  }
  if (field.presence != IMPLICIT) {
    return target[name] !== undefined && Object.prototype.hasOwnProperty.call(target, name);
  }
  switch (field.fieldKind) {
    case "list":
      return target[name].length > 0;
    case "map":
      return Object.keys(target[name]).length > 0;
    case "scalar":
      return !isScalarZeroValue(field.scalar, target[name]);
    case "enum":
      return target[name] !== field.enum.values[0].number;
  }
  throw new Error("message field with implicit presence");
}
function unsafeIsSetExplicit(target, localName) {
  return Object.prototype.hasOwnProperty.call(target, localName) && target[localName] !== undefined;
}
function unsafeGet(target, field) {
  if (field.oneof) {
    const oneof = target[field.oneof.localName];
    if (oneof.case === field.localName) {
      return oneof.value;
    }
    return;
  }
  return target[field.localName];
}
function unsafeSet(target, field, value) {
  if (field.oneof) {
    target[field.oneof.localName] = {
      case: field.localName,
      value
    };
  } else {
    target[field.localName] = value;
  }
}
function setOwn(obj, key, value) {
  if (key === "__proto__") {
    Object.defineProperty(obj, "__proto__", {
      value,
      writable: true,
      enumerable: true,
      configurable: true
    });
  } else {
    obj[key] = value;
  }
}
function getOwn(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : undefined;
}
function unsafeClear(target, field) {
  const name = field.localName;
  if (field.oneof) {
    const oneofLocalName = field.oneof.localName;
    if (target[oneofLocalName].case === name) {
      target[oneofLocalName] = { case: undefined };
    }
  } else if (field.presence != IMPLICIT) {
    delete target[name];
  } else {
    switch (field.fieldKind) {
      case "map":
        target[name] = {};
        break;
      case "list":
        target[name] = [];
        break;
      case "enum":
        target[name] = field.enum.values[0].number;
        break;
      case "scalar":
        target[name] = scalarZeroValue(field.scalar, field.longAsString);
        break;
    }
  }
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/guard.js
function isObject(arg) {
  return arg !== null && typeof arg == "object" && !Array.isArray(arg);
}
function isReflectList(arg, field) {
  var _a, _b, _c, _d;
  if (isObject(arg) && unsafeLocal in arg && "add" in arg && "field" in arg && typeof arg.field == "function") {
    if (field !== undefined) {
      const a = field;
      const b = arg.field();
      return a.listKind == b.listKind && a.scalar === b.scalar && ((_a = a.message) === null || _a === undefined ? undefined : _a.typeName) === ((_b = b.message) === null || _b === undefined ? undefined : _b.typeName) && ((_c = a.enum) === null || _c === undefined ? undefined : _c.typeName) === ((_d = b.enum) === null || _d === undefined ? undefined : _d.typeName);
    }
    return true;
  }
  return false;
}
function isReflectMap(arg, field) {
  var _a, _b, _c, _d;
  if (isObject(arg) && unsafeLocal in arg && "has" in arg && "field" in arg && typeof arg.field == "function") {
    if (field !== undefined) {
      const a = field, b = arg.field();
      return a.mapKey === b.mapKey && a.mapKind == b.mapKind && a.scalar === b.scalar && ((_a = a.message) === null || _a === undefined ? undefined : _a.typeName) === ((_b = b.message) === null || _b === undefined ? undefined : _b.typeName) && ((_c = a.enum) === null || _c === undefined ? undefined : _c.typeName) === ((_d = b.enum) === null || _d === undefined ? undefined : _d.typeName);
    }
    return true;
  }
  return false;
}
function isReflectMessage(arg, messageDesc) {
  return isObject(arg) && unsafeLocal in arg && "desc" in arg && isObject(arg.desc) && arg.desc.kind === "message" && (messageDesc === undefined || arg.desc.typeName == messageDesc.typeName);
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/wkt/wrappers.js
function isWrapper(arg) {
  return isWrapperTypeName(arg.$typeName);
}
function isWrapperDesc(messageDesc) {
  const f = messageDesc.fields[0];
  return isWrapperTypeName(messageDesc.typeName) && f !== undefined && f.fieldKind == "scalar" && f.name == "value" && f.number == 1;
}
function hasCustomJsonRepresentation(desc) {
  switch (desc.typeName) {
    case "google.protobuf.Any":
    case "google.protobuf.Timestamp":
    case "google.protobuf.Duration":
    case "google.protobuf.FieldMask":
    case "google.protobuf.Struct":
    case "google.protobuf.Value":
    case "google.protobuf.ListValue":
      return true;
    default:
      return isWrapperDesc(desc);
  }
}
var wrapperTypeNames = /* @__PURE__ */ new Set([
  "google.protobuf.DoubleValue",
  "google.protobuf.FloatValue",
  "google.protobuf.Int64Value",
  "google.protobuf.UInt64Value",
  "google.protobuf.Int32Value",
  "google.protobuf.UInt32Value",
  "google.protobuf.BoolValue",
  "google.protobuf.StringValue",
  "google.protobuf.BytesValue"
]);
function isWrapperTypeName(name) {
  return wrapperTypeNames.has(name);
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/create.js
var EDITION_PROTO3 = 999;
var EDITION_PROTO2 = 998;
var IMPLICIT2 = 2;
function create(schema, init) {
  if (isMessage(init, schema)) {
    return init;
  }
  return compiledCreate(schema)(init);
}
var compiledCreates = new WeakMap;
function compiledCreate(desc) {
  let compiled = compiledCreates.get(desc);
  if (compiled === undefined) {
    compiled = compileCreate(desc);
    compiledCreates.set(desc, compiled);
  }
  return compiled;
}
var INIT_SINGULAR = 0;
var INIT_LIST = 1;
var INIT_MAP = 2;
var INIT_ONEOF = 3;
function compileCreate(desc) {
  const typeName = desc.typeName;
  const { properties, prototype } = compileInitMessage(desc);
  return (init) => {
    let message;
    if (prototype !== undefined) {
      message = Object.create(prototype);
      message.$typeName = typeName;
    } else {
      message = { $typeName: typeName };
    }
    for (let i = 0;i < properties.length; i++) {
      const property = properties[i];
      const name = property.name;
      const initValue = init === null || init === undefined ? undefined : init[name];
      switch (property.kind) {
        case INIT_SINGULAR:
          if (initValue != null) {
            message[name] = property.convert !== undefined ? property.convert(initValue) : initValue;
          } else if (property.constant !== undefined) {
            message[name] = property.constant;
          }
          break;
        case INIT_LIST:
          message[name] = property.convert !== undefined && Array.isArray(initValue) ? initValue.map(property.convert) : initValue !== null && initValue !== undefined ? initValue : [];
          break;
        case INIT_MAP:
          if (property.convert === undefined || !isObject(initValue)) {
            message[name] = initValue !== null && initValue !== undefined ? initValue : {};
          } else {
            const converted = {};
            const keys = Object.keys(initValue);
            for (let k = 0;k < keys.length; k++) {
              setOwn(converted, keys[k], property.convert(initValue[keys[k]]));
            }
            message[name] = converted;
          }
          break;
        case INIT_ONEOF: {
          const oneofValue = initValue;
          if ((oneofValue === null || oneofValue === undefined ? undefined : oneofValue.case) != null) {
            const convert = property.convert.get(oneofValue.case);
            if (convert !== undefined) {
              message[name] = {
                case: oneofValue.case,
                value: convert(oneofValue.value)
              };
              break;
            }
          }
          message[name] = { case: undefined };
          break;
        }
      }
    }
    return message;
  };
}
function compileInitMessage(desc) {
  var _a, _b;
  const properties = [];
  const prototype = {};
  const usePrototype = needsPrototypeChain(desc);
  for (const member of desc.members) {
    const name = member.localName;
    if (member.kind == "oneof") {
      properties.push({
        name,
        kind: INIT_ONEOF,
        constant: undefined,
        convert: compileConvertOneof(member)
      });
      continue;
    }
    switch (member.fieldKind) {
      case "message": {
        properties.push({
          name,
          kind: INIT_SINGULAR,
          constant: undefined,
          convert: compileConvertMessage(member)
        });
        break;
      }
      case "list": {
        properties.push({
          name,
          kind: INIT_LIST,
          constant: undefined,
          convert: member.listKind == "message" ? (_a = compileConvertMessage(member)) !== null && _a !== undefined ? _a : (value) => value : member.scalar == ScalarType.BYTES ? toU8Arr : undefined
        });
        break;
      }
      case "map": {
        properties.push({
          name,
          kind: INIT_MAP,
          constant: undefined,
          convert: member.mapKind == "message" ? (_b = compileConvertMessage(member)) !== null && _b !== undefined ? _b : (value) => value : member.scalar == ScalarType.BYTES ? toU8Arr : undefined
        });
        break;
      }
      default: {
        const zeroValue = createZeroValue(member);
        properties.push({
          name,
          kind: INIT_SINGULAR,
          constant: member.presence == IMPLICIT2 ? zeroValue : undefined,
          convert: member.fieldKind == "scalar" && member.scalar == ScalarType.BYTES ? toU8Arr : undefined
        });
        if (usePrototype) {
          prototype[name] = zeroValue;
        }
        break;
      }
    }
  }
  return {
    properties,
    prototype: usePrototype ? prototype : undefined
  };
}
function compileConvertOneof(oneof) {
  const converters = new Map;
  for (const field of oneof.fields) {
    let convert;
    if (field.fieldKind == "message") {
      convert = compileConvertMessage(field);
    } else if (field.fieldKind == "scalar" && field.scalar == ScalarType.BYTES) {
      convert = toU8Arr;
    }
    converters.set(field.localName, convert !== null && convert !== undefined ? convert : (value) => value);
  }
  return converters;
}
function compileConvertMessage(field) {
  if (field.fieldKind == "message" && !field.oneof && isWrapperDesc(field.message)) {
    return field.message.fields[0].scalar == ScalarType.BYTES ? toU8Arr : undefined;
  }
  if (field.message.typeName == "google.protobuf.Struct" && field.parent.typeName !== "google.protobuf.Value") {
    return;
  }
  const messageDesc = field.message;
  let compiled;
  return (value) => {
    if (!isObject(value) || isMessage(value, messageDesc)) {
      return value;
    }
    compiled !== null && compiled !== undefined || (compiled = compiledCreate(messageDesc));
    return compiled(value);
  };
}
function toU8Arr(value) {
  return Array.isArray(value) ? new Uint8Array(value) : value;
}
function needsPrototypeChain(desc) {
  switch (desc.file.edition) {
    case EDITION_PROTO3:
      return false;
    case EDITION_PROTO2:
      return true;
    default:
      return desc.fields.some((f) => f.presence != IMPLICIT2 && f.fieldKind != "message" && !f.oneof);
  }
}
function createZeroValue(field) {
  const defaultValue = field.getDefaultValue();
  if (defaultValue !== undefined) {
    return field.fieldKind == "scalar" && field.longAsString ? defaultValue.toString() : defaultValue;
  }
  return field.fieldKind == "scalar" ? scalarZeroValue(field.scalar, field.longAsString) : field.enum.values[0].number;
}
// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/error.js
var errorNames = [
  "FieldValueInvalidError",
  "FieldListRangeError",
  "ForeignFieldError"
];

class FieldError extends Error {
  constructor(fieldOrOneof, message, name = "FieldValueInvalidError") {
    super(message);
    this.name = name;
    this.field = () => fieldOrOneof;
  }
}
function isFieldError(arg) {
  return arg instanceof Error && errorNames.includes(arg.name) && "field" in arg && typeof arg.field == "function";
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/wire/text-encoding.js
var te;
function configureTextEncoding(textEncoding) {
  var _a;
  te = Object.assign(Object.assign({}, textEncoding), { encodeUtf8Into: (_a = textEncoding.encodeUtf8Into) !== null && _a !== undefined ? _a : emulateEncodeInto(textEncoding.encodeUtf8.bind(textEncoding)) });
}
function getTextEncoding() {
  if (!te) {
    const globals = globalThis;
    if (!globals.TextEncoder || !globals.TextDecoder) {
      throw new Error("encoding API missing: install TextEncoder and TextDecoder on globalThis");
    }
    const textEncoder = new globals.TextEncoder;
    const textDecoder = new globals.TextDecoder("utf-8", {
      ignoreBOM: true
    });
    let textDecoderStrict;
    const config = {
      encodeUtf8(text) {
        return textEncoder.encode(text);
      },
      decodeUtf8(bytes, strict) {
        if (strict) {
          if (!textDecoderStrict) {
            textDecoderStrict = new globals.TextDecoder("utf-8", {
              fatal: true,
              ignoreBOM: true
            });
          }
          return textDecoderStrict.decode(bytes);
        }
        return textDecoder.decode(bytes);
      },
      checkUtf8(text) {
        try {
          encodeURIComponent(text);
          return true;
        } catch (_) {
          return false;
        }
      }
    };
    if (textEncoder.encodeInto) {
      config.encodeUtf8Into = textEncoder.encodeInto.bind(textEncoder);
    }
    const nativeStringIsWellFormed = String.prototype.isWellFormed;
    if (nativeStringIsWellFormed) {
      config.checkUtf8 = (text) => {
        return nativeStringIsWellFormed.call(text);
      };
    }
    configureTextEncoding(config);
  }
  return te;
}
function emulateEncodeInto(encodeUtf8) {
  return (text, dest) => {
    const bytes = encodeUtf8(text);
    dest.set(bytes);
    return { written: bytes.byteLength };
  };
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/wire/binary-encoding.js
var WireType;
(function(WireType) {
  WireType[WireType["Varint"] = 0] = "Varint";
  WireType[WireType["Bit64"] = 1] = "Bit64";
  WireType[WireType["LengthDelimited"] = 2] = "LengthDelimited";
  WireType[WireType["StartGroup"] = 3] = "StartGroup";
  WireType[WireType["EndGroup"] = 4] = "EndGroup";
  WireType[WireType["Bit32"] = 5] = "Bit32";
})(WireType || (WireType = {}));
var UINT32_MAX = 4294967295;
var INT32_MAX = 2147483647;
var INT32_MIN = -2147483648;

class BinaryWriter {
  constructor(encodeUtf8) {
    this.stackPos = [];
    this.encodeUtf8Into = encodeUtf8 ? emulateEncodeInto(encodeUtf8) : getTextEncoding().encodeUtf8Into;
    this.buffer = EMPTY_BUFFER;
    this.viewCache = EMPTY_VIEW;
    this.pos = 0;
  }
  ensureCapacity(size) {
    const required = this.pos + size;
    if (required > this.buffer.length) {
      let newLen = this.buffer.length || INITIAL_SIZE;
      while (newLen < required)
        newLen *= 2;
      const newBuf = new Uint8Array(newLen);
      if (this.pos > 0)
        newBuf.set(this.buffer);
      this.buffer = newBuf;
    }
  }
  view() {
    const bytes = this.buffer;
    const view = this.viewCache;
    if (view.byteLength === bytes.byteLength)
      return view;
    const newView = new DataView(bytes.buffer);
    this.viewCache = newView;
    return newView;
  }
  finish() {
    const result = this.buffer.slice(0, this.pos);
    this.pos = 0;
    this.stackPos = [];
    return result;
  }
  fork() {
    this.stackPos.push(this.pos);
    this.ensureCapacity(DEFAULT_LEN_PREFIX_SIZE);
    this.buffer[this.pos++] = 0;
    return this;
  }
  join() {
    const forkPos = this.stackPos.pop();
    if (forkPos === undefined)
      throw new Error("invalid state, fork stack empty");
    const len = this.pos - forkPos - DEFAULT_LEN_PREFIX_SIZE;
    const lenPrefixSize = varint32Size(len);
    if (lenPrefixSize > DEFAULT_LEN_PREFIX_SIZE) {
      this.ensureCapacity(lenPrefixSize - DEFAULT_LEN_PREFIX_SIZE);
      this.buffer.copyWithin(forkPos + lenPrefixSize, forkPos + DEFAULT_LEN_PREFIX_SIZE, this.pos);
    }
    this.pos = forkPos;
    this.uint32(len);
    this.pos += len;
    return this;
  }
  tag(fieldNo, type) {
    return this.uint32((fieldNo << 3 | type) >>> 0);
  }
  raw(chunk) {
    this.ensureCapacity(chunk.length);
    this.buffer.set(chunk, this.pos);
    this.pos += chunk.length;
    return this;
  }
  uint32(value) {
    assertUInt32(value);
    this.ensureCapacity(5);
    if (value < 128) {
      this.buffer[this.pos++] = value;
      return this;
    }
    while (value > 127) {
      this.buffer[this.pos++] = value & 127 | 128;
      value >>>= 7;
    }
    this.buffer[this.pos++] = value;
    return this;
  }
  int32(value) {
    assertInt32(value);
    if (value >= 0) {
      return this.uint32(value);
    }
    this.ensureCapacity(10);
    for (let i = 0;i < 9; i++) {
      this.buffer[this.pos++] = value & 127 | 128;
      value >>= 7;
    }
    this.buffer[this.pos++] = 1;
    return this;
  }
  bool(value) {
    this.ensureCapacity(1);
    this.buffer[this.pos++] = value ? 1 : 0;
    return this;
  }
  bytes(value) {
    this.uint32(value.byteLength);
    return this.raw(value);
  }
  string(value) {
    if (typeof value !== "string") {
      value = String(value);
    }
    const len = value.length;
    if (len <= ASCII_MAX_LENGTH) {
      this.ensureCapacity(len + 1);
      const ascii = this.buffer;
      let pos = this.pos;
      ascii[pos++] = len;
      let i = 0;
      for (;i < len; i++) {
        const code = value.charCodeAt(i);
        if (code > 127)
          break;
        ascii[pos++] = code;
      }
      if (i == len) {
        this.pos = pos;
        return this;
      }
    }
    this.ensureCapacity(len * 3 + 5);
    const lenPrefixSizeGuess = varint32Size(len);
    const buf = this.buffer;
    const start = this.pos;
    const { written } = this.encodeUtf8Into(value, buf.subarray(start + lenPrefixSizeGuess));
    const lenPrefixSize = varint32Size(written);
    if (lenPrefixSize != lenPrefixSizeGuess) {
      buf.copyWithin(start + lenPrefixSize, start + lenPrefixSizeGuess, start + lenPrefixSizeGuess + written);
    }
    this.uint32(written);
    this.pos += written;
    return this;
  }
  float(value) {
    assertFloat32(value);
    this.ensureCapacity(4);
    this.view().setFloat32(this.pos, value, true);
    this.pos += 4;
    return this;
  }
  double(value) {
    this.ensureCapacity(8);
    this.view().setFloat64(this.pos, value, true);
    this.pos += 8;
    return this;
  }
  fixed32(value) {
    assertUInt32(value);
    this.ensureCapacity(4);
    this.view().setUint32(this.pos, value, true);
    this.pos += 4;
    return this;
  }
  sfixed32(value) {
    assertInt32(value);
    this.ensureCapacity(4);
    this.view().setInt32(this.pos, value, true);
    this.pos += 4;
    return this;
  }
  sint32(value) {
    assertInt32(value);
    return this.uint32((value << 1 ^ value >> 31) >>> 0);
  }
  sfixed64(value) {
    const tc = protoInt64.enc(value);
    this.ensureCapacity(8);
    const view = this.view();
    view.setInt32(this.pos, tc.lo, true);
    view.setInt32(this.pos + 4, tc.hi, true);
    this.pos += 8;
    return this;
  }
  fixed64(value) {
    const tc = protoInt64.uEnc(value);
    this.ensureCapacity(8);
    const view = this.view();
    view.setInt32(this.pos, tc.lo, true);
    view.setInt32(this.pos + 4, tc.hi, true);
    this.pos += 8;
    return this;
  }
  int64(value) {
    const tc = protoInt64.enc(value);
    return this.writeVarint64(tc.lo, tc.hi);
  }
  sint64(value) {
    const tc = protoInt64.enc(value), sign = tc.hi >> 31, lo = tc.lo << 1 ^ sign, hi = (tc.hi << 1 | tc.lo >>> 31) ^ sign;
    return this.writeVarint64(lo, hi);
  }
  uint64(value) {
    const tc = protoInt64.uEnc(value);
    return this.writeVarint64(tc.lo, tc.hi);
  }
  writeVarint64(lo, hi) {
    this.ensureCapacity(10);
    const buf = this.buffer;
    let pos = this.pos;
    for (let i = 0;i < 28; i = i + 7) {
      const shift = lo >>> i;
      const hasNext = !(shift >>> 7 == 0 && hi == 0);
      buf[pos++] = (hasNext ? shift | 128 : shift) & 255;
      if (!hasNext) {
        this.pos = pos;
        return this;
      }
    }
    const splitBits = lo >>> 28 & 15 | (hi & 7) << 4;
    const hasMoreBits = !(hi >> 3 == 0);
    buf[pos++] = (hasMoreBits ? splitBits | 128 : splitBits) & 255;
    if (!hasMoreBits) {
      this.pos = pos;
      return this;
    }
    for (let i = 3;i < 31; i = i + 7) {
      const shift = hi >>> i;
      const hasNext = !(shift >>> 7 == 0);
      buf[pos++] = (hasNext ? shift | 128 : shift) & 255;
      if (!hasNext) {
        this.pos = pos;
        return this;
      }
    }
    buf[pos++] = hi >>> 31 & 1;
    this.pos = pos;
    return this;
  }
}
var INITIAL_SIZE = 128;
var DEFAULT_LEN_PREFIX_SIZE = 1;
var EMPTY_BUFFER = new Uint8Array(0);
var EMPTY_VIEW = new DataView(EMPTY_BUFFER.buffer);
var ASCII_MAX_LENGTH = 32;
function varint32Size(value) {
  if (value < 128)
    return 1;
  if (value < 16384)
    return 2;
  if (value < 2097152)
    return 3;
  if (value < 268435456)
    return 4;
  return 5;
}

class BinaryReader {
  constructor(buf, decodeUtf8 = getTextEncoding().decodeUtf8) {
    this.decodeUtf8 = decodeUtf8;
    this.varint64Lo = 0;
    this.varint64Hi = 0;
    this.varint64 = varint64read;
    this.uint32 = varint32read;
    this.buf = buf;
    this.len = buf.length;
    this.pos = 0;
    this.view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  }
  tag() {
    const start = this.pos;
    const tag = this.uint32();
    const bytesRead = this.pos - start;
    if (bytesRead > 5 || bytesRead == 5 && this.buf[this.pos - 1] > 15) {
      throw new Error("illegal tag: varint overflows uint32");
    }
    const fieldNo = tag >>> 3;
    const wireType = tag & 7;
    if (fieldNo <= 0 || wireType > 5) {
      throw new Error("illegal tag: field no " + fieldNo + " wire type " + wireType);
    }
    return [fieldNo, wireType];
  }
  skip(wireType, fieldNo, recursionLimit = 100) {
    let start = this.pos;
    switch (wireType) {
      case WireType.Varint:
        while (this.buf[this.pos++] & 128) {}
        break;
      case WireType.Bit64:
        this.pos += 4;
      case WireType.Bit32:
        this.pos += 4;
        break;
      case WireType.LengthDelimited:
        let len = this.uint32();
        this.pos += len;
        break;
      case WireType.StartGroup:
        if (recursionLimit <= 0) {
          throw new Error("maximum recursion depth reached");
        }
        for (;; ) {
          const [fn, wt] = this.tag();
          if (wt === WireType.EndGroup) {
            if (fieldNo !== undefined && fn !== fieldNo) {
              throw new Error("invalid end group tag");
            }
            break;
          }
          this.skip(wt, fn, recursionLimit - 1);
        }
        break;
      default:
        throw new Error("cant skip wire type " + wireType);
    }
    this.assertBounds();
    return this.buf.subarray(start, this.pos);
  }
  assertBounds() {
    if (this.pos > this.len)
      throw new RangeError("premature EOF");
  }
  int32() {
    return this.uint32() | 0;
  }
  sint32() {
    let zze = this.uint32();
    return zze >>> 1 ^ -(zze & 1);
  }
  int64() {
    this.varint64();
    return protoInt64.dec(this.varint64Lo, this.varint64Hi);
  }
  uint64() {
    this.varint64();
    return protoInt64.uDec(this.varint64Lo, this.varint64Hi);
  }
  sint64() {
    this.varint64();
    let lo = this.varint64Lo;
    let hi = this.varint64Hi;
    let s = -(lo & 1);
    lo = (lo >>> 1 | (hi & 1) << 31) ^ s;
    hi = hi >>> 1 ^ s;
    return protoInt64.dec(lo, hi);
  }
  bool() {
    const b = this.buf[this.pos];
    if (b < 128) {
      this.pos++;
      return b !== 0;
    }
    this.varint64();
    return this.varint64Lo !== 0 || this.varint64Hi !== 0;
  }
  fixed32() {
    return this.view.getUint32((this.pos += 4) - 4, true);
  }
  sfixed32() {
    return this.view.getInt32((this.pos += 4) - 4, true);
  }
  fixed64() {
    return protoInt64.uDec(this.sfixed32(), this.sfixed32());
  }
  sfixed64() {
    return protoInt64.dec(this.sfixed32(), this.sfixed32());
  }
  float() {
    return this.view.getFloat32((this.pos += 4) - 4, true);
  }
  double() {
    return this.view.getFloat64((this.pos += 8) - 8, true);
  }
  bytes() {
    let len = this.uint32(), start = this.pos;
    this.pos += len;
    this.assertBounds();
    return this.buf.subarray(start, start + len);
  }
  string(strict) {
    const len = this.uint32();
    const start = this.pos;
    this.pos += len;
    this.assertBounds();
    const buf = this.buf;
    if (len <= ASCII_MAX_LENGTH) {
      const codes = new Array(len);
      for (let i = 0;i < len; i++) {
        const byte = buf[start + i];
        if (byte > 127) {
          return this.decodeUtf8(buf.subarray(start, this.pos), strict);
        }
        codes[i] = byte;
      }
      return String.fromCharCode.apply(String, codes);
    }
    return this.decodeUtf8(buf.subarray(start, this.pos), strict);
  }
}
function assertInt32(arg) {
  if (typeof arg == "string") {
    arg = Number(arg);
  } else if (typeof arg != "number") {
    throw new Error("invalid int32: " + typeof arg);
  }
  if (!Number.isInteger(arg) || arg > INT32_MAX || arg < INT32_MIN)
    throw new Error("invalid int32: " + arg);
}
function assertUInt32(arg) {
  if (typeof arg == "string") {
    arg = Number(arg);
  } else if (typeof arg != "number") {
    throw new Error("invalid uint32: " + typeof arg);
  }
  if (!Number.isInteger(arg) || arg > UINT32_MAX || arg < 0)
    throw new Error("invalid uint32: " + arg);
}
function assertFloat32(arg) {
  if (typeof arg == "string") {
    const o = arg;
    arg = Number(arg);
    if (Number.isNaN(arg) && o !== "NaN") {
      throw new Error("invalid float32: " + o);
    }
  } else if (typeof arg != "number") {
    throw new Error("invalid float32: " + typeof arg);
  }
  if (!Number.isFinite(Math.fround(arg)) && Number.isFinite(arg)) {
    throw new Error("invalid float32: " + arg);
  }
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/reflect-check.js
function checkField(field, value) {
  const check = field.fieldKind == "list" ? isReflectList(value, field) : field.fieldKind == "map" ? isReflectMap(value, field) : checkSingular(field, value);
  if (check === true) {
    return;
  }
  let reason;
  switch (field.fieldKind) {
    case "list":
      reason = `expected ${formatReflectList(field)}, got ${formatVal(value)}`;
      break;
    case "map":
      reason = `expected ${formatReflectMap(field)}, got ${formatVal(value)}`;
      break;
    default: {
      reason = reasonSingular(field, value, check);
    }
  }
  return new FieldError(field, reason);
}
function checkListItem(field, index, value) {
  const check = checkSingular(field, value);
  if (check !== true) {
    return new FieldError(field, `list item #${index + 1}: ${reasonSingular(field, value, check)}`);
  }
  return;
}
function checkMapEntry(field, key, value) {
  const checkKey = checkScalarValue(field.mapKey)(key);
  if (checkKey !== true) {
    return new FieldError(field, `invalid map key: ${reasonSingular({ scalar: field.mapKey }, key, checkKey)}`);
  }
  const checkVal = checkSingular(field, value);
  if (checkVal !== true) {
    return new FieldError(field, `map entry ${formatVal(key)}: ${reasonSingular(field, value, checkVal)}`);
  }
  return;
}
function checkSingular(field, value) {
  if (field.scalar !== undefined) {
    return checkScalarValue(field.scalar)(value);
  }
  if (field.enum !== undefined) {
    if (field.enum.open) {
      return checkScalarValue(ScalarType.INT32)(value);
    }
    return field.enum.values.some((v) => v.number === value);
  }
  return isReflectMessage(value, field.message);
}
function checkScalarValue(scalar) {
  switch (scalar) {
    case ScalarType.DOUBLE:
      return (value) => typeof value == "number";
    case ScalarType.FLOAT:
      return (value) => {
        if (typeof value != "number") {
          return false;
        }
        if (!Number.isFinite(Math.fround(value)) && Number.isFinite(value)) {
          return `${value.toFixed()} out of range`;
        }
        return true;
      };
    case ScalarType.INT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
      return (value) => {
        if (typeof value !== "number" || !Number.isInteger(value)) {
          return false;
        }
        if (value > INT32_MAX || value < INT32_MIN) {
          return `${value.toFixed()} out of range`;
        }
        return true;
      };
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
      return (value) => {
        if (typeof value !== "number" || !Number.isInteger(value)) {
          return false;
        }
        if (value > UINT32_MAX || value < 0) {
          return `${value.toFixed()} out of range`;
        }
        return true;
      };
    case ScalarType.BOOL:
      return (value) => typeof value == "boolean";
    case ScalarType.STRING:
      return (value) => {
        if (typeof value != "string") {
          return false;
        }
        return getTextEncoding().checkUtf8(value) || "invalid UTF8";
      };
    case ScalarType.BYTES:
      return (value) => value instanceof Uint8Array;
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return (value) => {
        if (typeof value == "bigint" || typeof value == "number" || typeof value == "string" && value.length > 0) {
          try {
            protoInt64.parse(value);
            return true;
          } catch (_) {
            return `${value} out of range`;
          }
        }
        return false;
      };
    case ScalarType.FIXED64:
    case ScalarType.UINT64:
      return (value) => {
        if (typeof value == "bigint" || typeof value == "number" || typeof value == "string" && value.length > 0) {
          try {
            protoInt64.uParse(value);
            return true;
          } catch (_) {
            return `${value} out of range`;
          }
        }
        return false;
      };
  }
}
function reasonSingular(field, val, details) {
  details = typeof details == "string" ? `: ${details}` : `, got ${formatVal(val)}`;
  if (field.scalar !== undefined) {
    return `expected ${scalarTypeDescription(field.scalar)}` + details;
  }
  if (field.enum !== undefined) {
    return `expected ${field.enum.toString()}` + details;
  }
  return `expected ${formatReflectMessage(field.message)}` + details;
}
function formatVal(val) {
  switch (typeof val) {
    case "object":
      if (val === null) {
        return "null";
      }
      if (val instanceof Uint8Array) {
        return `Uint8Array(${val.length})`;
      }
      if (Array.isArray(val)) {
        return `Array(${val.length})`;
      }
      if (isReflectList(val)) {
        return formatReflectList(val.field());
      }
      if (isReflectMap(val)) {
        return formatReflectMap(val.field());
      }
      if (isReflectMessage(val)) {
        return formatReflectMessage(val.desc);
      }
      if (isMessage(val)) {
        return `message ${val.$typeName}`;
      }
      return "object";
    case "string":
      return val.length > 30 ? "string" : `"${val.split('"').join("\\\"")}"`;
    case "boolean":
      return String(val);
    case "number":
      return String(val);
    case "bigint":
      return String(val) + "n";
    default:
      return typeof val;
  }
}
function formatReflectMessage(desc) {
  return `ReflectMessage (${desc.typeName})`;
}
function formatReflectList(field) {
  switch (field.listKind) {
    case "message":
      return `ReflectList (${field.message.toString()})`;
    case "enum":
      return `ReflectList (${field.enum.toString()})`;
    case "scalar":
      return `ReflectList (${ScalarType[field.scalar]})`;
  }
}
function formatReflectMap(field) {
  switch (field.mapKind) {
    case "message":
      return `ReflectMap (${ScalarType[field.mapKey]}, ${field.message.toString()})`;
    case "enum":
      return `ReflectMap (${ScalarType[field.mapKey]}, ${field.enum.toString()})`;
    case "scalar":
      return `ReflectMap (${ScalarType[field.mapKey]}, ${ScalarType[field.scalar]})`;
  }
}
function scalarTypeDescription(scalar) {
  switch (scalar) {
    case ScalarType.STRING:
      return "string";
    case ScalarType.BOOL:
      return "boolean";
    case ScalarType.INT64:
    case ScalarType.SINT64:
    case ScalarType.SFIXED64:
      return "bigint (int64)";
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
      return "bigint (uint64)";
    case ScalarType.BYTES:
      return "Uint8Array";
    case ScalarType.DOUBLE:
      return "number (float64)";
    case ScalarType.FLOAT:
      return "number (float32)";
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
      return "number (uint32)";
    case ScalarType.INT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
      return "number (int32)";
  }
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/message.js
var NULL_VALUE = 0;
function localMessageMapper(field) {
  if (usesJsonRepresentation(field)) {
    return {
      toMessage: (local) => wktStructToReflect(local),
      toLocal: (message) => wktStructToLocal(message)
    };
  }
  if (field.fieldKind == "message" && !field.oneof && isWrapperDesc(field.message)) {
    const wrapperDesc = field.message;
    const valueLocalName = wrapperDesc.fields[0].localName;
    return {
      toMessage: (local) => {
        const message = create(wrapperDesc);
        if (local !== undefined) {
          message[valueLocalName] = local;
        }
        return message;
      },
      toLocal: (message) => message[valueLocalName]
    };
  }
  const childDesc = field.message;
  return {
    toMessage: (local) => local === undefined ? create(childDesc) : local,
    toLocal: (message) => message
  };
}
function usesJsonRepresentation(field) {
  return field.message.typeName == "google.protobuf.Struct" && field.parent.typeName != "google.protobuf.Value";
}
function wktStructToReflect(json) {
  const struct = {
    $typeName: "google.protobuf.Struct",
    fields: {}
  };
  if (isObject(json)) {
    for (const k of Object.keys(json)) {
      setOwn(struct.fields, k, wktValueToReflect(json[k]));
    }
  }
  return struct;
}
function wktStructToLocal(val) {
  const json = {};
  for (const k of Object.keys(val.fields)) {
    setOwn(json, k, wktValueToLocal(val.fields[k]));
  }
  return json;
}
function wktValueToLocal(val) {
  switch (val.kind.case) {
    case "structValue":
      return wktStructToLocal(val.kind.value);
    case "listValue":
      return val.kind.value.values.map(wktValueToLocal);
    case "nullValue":
    case undefined:
      return null;
    default:
      return val.kind.value;
  }
}
function wktValueToReflect(json) {
  const value = {
    $typeName: "google.protobuf.Value",
    kind: { case: undefined }
  };
  switch (typeof json) {
    case "number":
      value.kind = { case: "numberValue", value: json };
      break;
    case "string":
      value.kind = { case: "stringValue", value: json };
      break;
    case "boolean":
      value.kind = { case: "boolValue", value: json };
      break;
    case "object":
      if (json === null) {
        value.kind = { case: "nullValue", value: NULL_VALUE };
      } else if (Array.isArray(json)) {
        const listValue = {
          $typeName: "google.protobuf.ListValue",
          values: []
        };
        if (Array.isArray(json)) {
          for (const e of json) {
            listValue.values.push(wktValueToReflect(e));
          }
        }
        value.kind = {
          case: "listValue",
          value: listValue
        };
      } else {
        value.kind = {
          case: "structValue",
          value: wktStructToReflect(json)
        };
      }
      break;
  }
  return value;
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/reflect.js
function reflect(messageDesc, message, check = true) {
  return new ReflectMessageImpl(messageDesc, message, check);
}
var messageSortedFields = new WeakMap;

class ReflectMessageImpl {
  get sortedFields() {
    const cached = messageSortedFields.get(this.desc);
    if (cached) {
      return cached;
    }
    const sortedFields = this.desc.fields.concat().sort((a, b) => a.number - b.number);
    messageSortedFields.set(this.desc, sortedFields);
    return sortedFields;
  }
  constructor(messageDesc, message, check = true) {
    this.lists = new Map;
    this.maps = new Map;
    this.check = check;
    this.desc = messageDesc;
    this.message = this[unsafeLocal] = message !== null && message !== undefined ? message : create(messageDesc);
    this.fields = messageDesc.fields;
    this.oneofs = messageDesc.oneofs;
    this.members = messageDesc.members;
  }
  findNumber(number) {
    if (!this._fieldsByNumber) {
      this._fieldsByNumber = new Map(this.desc.fields.map((f) => [f.number, f]));
    }
    return this._fieldsByNumber.get(number);
  }
  oneofCase(oneof) {
    assertOwn(this.message, oneof);
    return unsafeOneofCase(this.message, oneof);
  }
  isSet(field) {
    assertOwn(this.message, field);
    return unsafeIsSet(this.message, field);
  }
  clear(field) {
    assertOwn(this.message, field);
    unsafeClear(this.message, field);
  }
  get(field) {
    assertOwn(this.message, field);
    const value = unsafeGet(this.message, field);
    switch (field.fieldKind) {
      case "list":
        let list = this.lists.get(field);
        if (!list || list[unsafeLocal] !== value) {
          this.lists.set(field, list = new ReflectListImpl(field, value, this.check));
        }
        return list;
      case "map":
        let map = this.maps.get(field);
        if (!map || map[unsafeLocal] !== value) {
          this.maps.set(field, map = new ReflectMapImpl(field, value, this.check));
        }
        return map;
      case "message":
        return messageToReflect(field, value, this.check);
      case "scalar":
        return value === undefined ? scalarZeroValue(field.scalar, false) : longToReflect(field, value);
      case "enum":
        return value !== null && value !== undefined ? value : field.enum.values[0].number;
    }
  }
  set(field, value) {
    assertOwn(this.message, field);
    if (this.check) {
      const err = checkField(field, value);
      if (err) {
        throw err;
      }
    }
    let local;
    if (field.fieldKind == "message") {
      local = messageToLocal(field, value);
    } else if (isReflectMap(value) || isReflectList(value)) {
      local = value[unsafeLocal];
    } else {
      local = longToLocal(field, value);
    }
    unsafeSet(this.message, field, local);
  }
  getUnknown() {
    return this.message.$unknown;
  }
  setUnknown(value) {
    this.message.$unknown = value;
  }
}
function assertOwn(owner, member) {
  if (member.parent.typeName !== owner.$typeName) {
    throw new FieldError(member, `cannot use ${member.toString()} with message ${owner.$typeName}`, "ForeignFieldError");
  }
}
class ReflectListImpl {
  field() {
    return this._field;
  }
  get size() {
    return this._arr.length;
  }
  constructor(field, unsafeInput, check) {
    this._field = field;
    this._arr = this[unsafeLocal] = unsafeInput;
    this.check = check;
  }
  get(index) {
    const item = this._arr[index];
    return item === undefined ? undefined : listItemToReflect(this._field, item, this.check);
  }
  set(index, item) {
    if (index < 0 || index >= this._arr.length) {
      throw new FieldError(this._field, `list item #${index + 1}: out of range`);
    }
    if (this.check) {
      const err = checkListItem(this._field, index, item);
      if (err) {
        throw err;
      }
    }
    this._arr[index] = listItemToLocal(this._field, item);
  }
  add(item) {
    if (this.check) {
      const err = checkListItem(this._field, this._arr.length, item);
      if (err) {
        throw err;
      }
    }
    this._arr.push(listItemToLocal(this._field, item));
    return;
  }
  clear() {
    this._arr.splice(0, this._arr.length);
  }
  [Symbol.iterator]() {
    return this.values();
  }
  keys() {
    return this._arr.keys();
  }
  *values() {
    for (const item of this._arr) {
      yield listItemToReflect(this._field, item, this.check);
    }
  }
  *entries() {
    for (let i = 0;i < this._arr.length; i++) {
      yield [i, listItemToReflect(this._field, this._arr[i], this.check)];
    }
  }
}
class ReflectMapImpl {
  constructor(field, unsafeInput, check = true) {
    this.obj = this[unsafeLocal] = unsafeInput !== null && unsafeInput !== undefined ? unsafeInput : {};
    this.check = check;
    this._field = field;
  }
  field() {
    return this._field;
  }
  set(key, value) {
    if (this.check) {
      const err = checkMapEntry(this._field, key, value);
      if (err) {
        throw err;
      }
    }
    setOwn(this.obj, mapKeyToLocal(key), mapValueToLocal(this._field, value));
    return this;
  }
  delete(key) {
    const k = mapKeyToLocal(key);
    const has = Object.prototype.hasOwnProperty.call(this.obj, k);
    if (has) {
      delete this.obj[k];
    }
    return has;
  }
  clear() {
    for (const key of Object.keys(this.obj)) {
      delete this.obj[key];
    }
  }
  get(key) {
    let val = getOwn(this.obj, mapKeyToLocal(key));
    if (val !== undefined) {
      val = mapValueToReflect(this._field, val, this.check);
    }
    return val;
  }
  has(key) {
    return Object.prototype.hasOwnProperty.call(this.obj, mapKeyToLocal(key));
  }
  *keys() {
    for (const objKey of Object.keys(this.obj)) {
      yield mapKeyToReflect(objKey, this._field.mapKey);
    }
  }
  *entries() {
    for (const objEntry of Object.entries(this.obj)) {
      yield [
        mapKeyToReflect(objEntry[0], this._field.mapKey),
        mapValueToReflect(this._field, objEntry[1], this.check)
      ];
    }
  }
  [Symbol.iterator]() {
    return this.entries();
  }
  get size() {
    return Object.keys(this.obj).length;
  }
  *values() {
    for (const val of Object.values(this.obj)) {
      yield mapValueToReflect(this._field, val, this.check);
    }
  }
  forEach(callbackfn, thisArg) {
    for (const mapEntry of this.entries()) {
      callbackfn.call(thisArg, mapEntry[1], mapEntry[0], this);
    }
  }
}
function messageToLocal(field, value) {
  if (!isReflectMessage(value)) {
    return value;
  }
  if (isWrapper(value.message) && !field.oneof && field.fieldKind == "message") {
    return value.message.value;
  }
  if (value.desc.typeName == "google.protobuf.Struct" && field.parent.typeName != "google.protobuf.Value") {
    return wktStructToLocal(value.message);
  }
  return value.message;
}
function messageToReflect(field, value, check) {
  if (value !== undefined) {
    if (isWrapperDesc(field.message) && !field.oneof && field.fieldKind == "message") {
      value = {
        $typeName: field.message.typeName,
        value: longToReflect(field.message.fields[0], value)
      };
    } else if (field.message.typeName == "google.protobuf.Struct" && field.parent.typeName != "google.protobuf.Value" && isObject(value)) {
      value = wktStructToReflect(value);
    }
  }
  return new ReflectMessageImpl(field.message, value, check);
}
function listItemToLocal(field, value) {
  if (field.listKind == "message") {
    return messageToLocal(field, value);
  }
  return longToLocal(field, value);
}
function listItemToReflect(field, value, check) {
  if (field.listKind == "message") {
    return messageToReflect(field, value, check);
  }
  return longToReflect(field, value);
}
function mapValueToLocal(field, value) {
  if (field.mapKind == "message") {
    return messageToLocal(field, value);
  }
  return longToLocal(field, value);
}
function mapValueToReflect(field, value, check) {
  if (field.mapKind == "message") {
    return messageToReflect(field, value, check);
  }
  return value;
}
function mapKeyToLocal(key) {
  return typeof key == "string" || typeof key == "number" ? key : String(key);
}
function mapKeyToReflect(key, type) {
  switch (type) {
    case ScalarType.STRING:
      return key;
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32: {
      const n = Number.parseInt(key);
      if (Number.isFinite(n)) {
        return n;
      }
      break;
    }
    case ScalarType.BOOL:
      switch (key) {
        case "true":
          return true;
        case "false":
          return false;
      }
      break;
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
      try {
        return protoInt64.uParse(key);
      } catch (_a) {}
      break;
    default:
      try {
        return protoInt64.parse(key);
      } catch (_b) {}
      break;
  }
  return key;
}
function longToReflect(field, value) {
  switch (field.scalar) {
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      if ("longAsString" in field && field.longAsString && typeof value == "string") {
        value = protoInt64.parse(value);
      }
      break;
    case ScalarType.FIXED64:
    case ScalarType.UINT64:
      if ("longAsString" in field && field.longAsString && typeof value == "string") {
        value = protoInt64.uParse(value);
      }
      break;
  }
  return value;
}
function longToLocal(field, value) {
  switch (field.scalar) {
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      if ("longAsString" in field && field.longAsString) {
        value = String(value);
      } else if (typeof value == "string" || typeof value == "number") {
        value = protoInt64.parse(value);
      }
      break;
    case ScalarType.FIXED64:
    case ScalarType.UINT64:
      if ("longAsString" in field && field.longAsString) {
        value = String(value);
      } else if (typeof value == "string" || typeof value == "number") {
        value = protoInt64.uParse(value);
      }
      break;
  }
  return value;
}
// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/wire/base64-encoding.js
var nativeSetFromBase64 = Uint8Array.prototype.setFromBase64;
function base64Decode(base64Str) {
  const len = base64Str.length;
  let size = len - (len + 3 >> 2);
  if ((len & 3) == 0 && base64Str[len - 1] == "=") {
    size -= base64Str[len - 2] == "=" ? 2 : 1;
  }
  const bytes = new Uint8Array(size);
  let written = -1;
  if (nativeSetFromBase64) {
    try {
      const result = nativeSetFromBase64.call(bytes, base64Str);
      if (result.read == len) {
        written = result.written;
      }
    } catch (_a) {}
  }
  if (written < 0) {
    written = setFromBase64(bytes, base64Str);
  }
  return written == size ? bytes : bytes.subarray(0, written);
}
function setFromBase64(bytes, base64Str) {
  const table = getDecodeTable();
  let bytePos = 0, groupPos = 0, b, p = 0;
  for (let i = 0;i < base64Str.length; i++) {
    b = table[base64Str.charCodeAt(i)];
    if (b === undefined) {
      switch (base64Str[i]) {
        case "=":
          groupPos = 0;
        case `
`:
        case "\r":
        case "\t":
        case " ":
          continue;
        default:
          throw Error("invalid base64 string");
      }
    }
    switch (groupPos) {
      case 0:
        p = b;
        groupPos = 1;
        break;
      case 1:
        bytes[bytePos++] = p << 2 | (b & 48) >> 4;
        p = b;
        groupPos = 2;
        break;
      case 2:
        bytes[bytePos++] = (p & 15) << 4 | (b & 60) >> 2;
        p = b;
        groupPos = 3;
        break;
      case 3:
        bytes[bytePos++] = (p & 3) << 6 | b;
        groupPos = 0;
        break;
    }
  }
  if (groupPos == 1)
    throw Error("invalid base64 string");
  return bytePos;
}
var nativeToBase64 = Uint8Array.prototype.toBase64;
var toBase64OptionsMap = {
  std: { alphabet: "base64", omitPadding: false },
  std_raw: { alphabet: "base64", omitPadding: true },
  url: { alphabet: "base64url", omitPadding: true }
};
function base64Encode(bytes, encoding = "std") {
  if (nativeToBase64) {
    return nativeToBase64.call(bytes, toBase64OptionsMap[encoding]);
  }
  const table = getEncodeTable(encoding);
  const pad = encoding == "std";
  let base64 = "", groupPos = 0, b, p = 0;
  for (let i = 0;i < bytes.length; i++) {
    b = bytes[i];
    switch (groupPos) {
      case 0:
        base64 += table[b >> 2];
        p = (b & 3) << 4;
        groupPos = 1;
        break;
      case 1:
        base64 += table[p | b >> 4];
        p = (b & 15) << 2;
        groupPos = 2;
        break;
      case 2:
        base64 += table[p | b >> 6];
        base64 += table[b & 63];
        groupPos = 0;
        break;
    }
  }
  if (groupPos) {
    base64 += table[p];
    if (pad) {
      base64 += "=";
      if (groupPos == 1)
        base64 += "=";
    }
  }
  return base64;
}
var encodeTableStd;
var encodeTableUrl;
var decodeTable;
function getEncodeTable(encoding) {
  if (!encodeTableStd) {
    encodeTableStd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
    encodeTableUrl = encodeTableStd.slice(0, -2).concat("-", "_");
  }
  return encoding == "url" ? encodeTableUrl : encodeTableStd;
}
function getDecodeTable() {
  if (!decodeTable) {
    decodeTable = [];
    const encodeTable = getEncodeTable("std");
    for (let i = 0;i < encodeTable.length; i++)
      decodeTable[encodeTable[i].charCodeAt(0)] = i;
    decodeTable[45] = encodeTable.indexOf("+");
    decodeTable[95] = encodeTable.indexOf("/");
  }
  return decodeTable;
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/names.js
function protoCamelCase(snakeCase) {
  let capNext = false;
  const b = [];
  for (let i = 0;i < snakeCase.length; i++) {
    let c = snakeCase.charAt(i);
    switch (c) {
      case "_":
        capNext = true;
        break;
      case "0":
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        b.push(c);
        capNext = false;
        break;
      default:
        if (capNext) {
          capNext = false;
          c = c.toUpperCase();
        }
        b.push(c);
        break;
    }
  }
  return b.join("");
}
function protoSnakeCase(lowerCamelCase) {
  return lowerCamelCase.replace(/[A-Z]/g, (letter) => "_" + letter.toLowerCase());
}
var reservedObjectProperties = new Set([
  "constructor",
  "toString",
  "toJSON",
  "valueOf"
]);
function safeObjectProperty(name) {
  return reservedObjectProperties.has(name) ? name + "$" : name;
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/codegenv2/restore-json-names.js
function restoreJsonNames(message) {
  for (const f of message.field) {
    if (!unsafeIsSetExplicit(f, "jsonName")) {
      f.jsonName = protoCamelCase(f.name);
    }
  }
  message.nestedType.forEach(restoreJsonNames);
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/wire/text-format.js
function parseTextFormatEnumValue(descEnum, value) {
  const enumValue = descEnum.values.find((v) => v.name === value);
  if (!enumValue) {
    throw new Error(`cannot parse ${descEnum} default value: ${value}`);
  }
  return enumValue.number;
}
function parseTextFormatScalarValue(type, value) {
  switch (type) {
    case ScalarType.STRING:
      return value;
    case ScalarType.BYTES: {
      const u = unescapeBytesDefaultValue(value);
      if (u === false) {
        throw new Error(`cannot parse ${ScalarType[type]} default value: ${value}`);
      }
      return u;
    }
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return protoInt64.parse(value);
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
      return protoInt64.uParse(value);
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      switch (value) {
        case "inf":
          return Number.POSITIVE_INFINITY;
        case "-inf":
          return Number.NEGATIVE_INFINITY;
        case "nan":
          return Number.NaN;
        default:
          return parseFloat(value);
      }
    case ScalarType.BOOL:
      return value === "true";
    case ScalarType.INT32:
    case ScalarType.UINT32:
    case ScalarType.SINT32:
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
      return parseInt(value, 10);
  }
}
function unescapeBytesDefaultValue(str) {
  const b = [];
  const input = {
    tail: str,
    c: "",
    next() {
      if (this.tail.length == 0) {
        return false;
      }
      this.c = this.tail[0];
      this.tail = this.tail.substring(1);
      return true;
    },
    take(n) {
      if (this.tail.length >= n) {
        const r = this.tail.substring(0, n);
        this.tail = this.tail.substring(n);
        return r;
      }
      return false;
    }
  };
  while (input.next()) {
    switch (input.c) {
      case "\\":
        if (input.next()) {
          switch (input.c) {
            case "\\":
              b.push(input.c.charCodeAt(0));
              break;
            case "b":
              b.push(8);
              break;
            case "f":
              b.push(12);
              break;
            case "n":
              b.push(10);
              break;
            case "r":
              b.push(13);
              break;
            case "t":
              b.push(9);
              break;
            case "v":
              b.push(11);
              break;
            case "0":
            case "1":
            case "2":
            case "3":
            case "4":
            case "5":
            case "6":
            case "7": {
              const s = input.c;
              const t = input.take(2);
              if (t === false) {
                return false;
              }
              const n = parseInt(s + t, 8);
              if (Number.isNaN(n)) {
                return false;
              }
              b.push(n);
              break;
            }
            case "x": {
              const s = input.c;
              const t = input.take(2);
              if (t === false) {
                return false;
              }
              const n = parseInt(s + t, 16);
              if (Number.isNaN(n)) {
                return false;
              }
              b.push(n);
              break;
            }
            case "u": {
              const s = input.c;
              const t = input.take(4);
              if (t === false) {
                return false;
              }
              const n = parseInt(s + t, 16);
              if (Number.isNaN(n)) {
                return false;
              }
              const chunk = new Uint8Array(4);
              const view = new DataView(chunk.buffer);
              view.setInt32(0, n, true);
              b.push(chunk[0], chunk[1], chunk[2], chunk[3]);
              break;
            }
            case "U": {
              const s = input.c;
              const t = input.take(8);
              if (t === false) {
                return false;
              }
              const tc = protoInt64.uEnc(s + t);
              const chunk = new Uint8Array(8);
              const view = new DataView(chunk.buffer);
              view.setInt32(0, tc.lo, true);
              view.setInt32(4, tc.hi, true);
              b.push(chunk[0], chunk[1], chunk[2], chunk[3], chunk[4], chunk[5], chunk[6], chunk[7]);
              break;
            }
          }
        }
        break;
      default:
        b.push(input.c.charCodeAt(0));
    }
  }
  return new Uint8Array(b);
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/reflect/nested-types.js
function* nestedTypes(desc) {
  switch (desc.kind) {
    case "file":
      for (const message of desc.messages) {
        yield message;
        yield* nestedTypes(message);
      }
      yield* desc.enums;
      yield* desc.services;
      yield* desc.extensions;
      break;
    case "message":
      for (const message of desc.nestedMessages) {
        yield message;
        yield* nestedTypes(message);
      }
      yield* desc.nestedEnums;
      yield* desc.nestedExtensions;
      break;
  }
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/registry.js
function createEmbeddedFileRegistry(fileDescriptorProto, resolve) {
  return buildFileRegistry([fileDescriptorProto, resolve]);
}
function buildFileRegistry(args, check) {
  const registry = createBaseRegistry();
  if (!args.length) {
    return registry;
  }
  if ("$typeName" in args[0] && args[0].$typeName == "google.protobuf.FileDescriptorSet") {
    for (const file of args[0].file) {
      check === null || check === undefined || check(file);
      addFile(file, registry);
    }
    return registry;
  }
  if ("$typeName" in args[0]) {
    let recurseDeps = function(file) {
      const deps = [];
      for (const protoFileName of file.dependency) {
        if (registry.getFile(protoFileName) != null) {
          continue;
        }
        if (seen.has(protoFileName)) {
          continue;
        }
        const dep = resolve(protoFileName);
        if (!dep) {
          throw new Error(`Unable to resolve ${protoFileName}, imported by ${file.name}`);
        }
        if ("kind" in dep) {
          registry.addFile(dep, false, true);
        } else {
          seen.add(dep.name);
          deps.push(dep);
        }
      }
      return deps.concat(...deps.map(recurseDeps));
    };
    const input = args[0];
    const resolve = args[1];
    const seen = new Set;
    for (const file of [input, ...recurseDeps(input)].reverse()) {
      check === null || check === undefined || check(file);
      addFile(file, registry);
    }
  } else {
    for (const fileReg of args) {
      for (const file of fileReg.files) {
        registry.addFile(file);
      }
    }
  }
  return registry;
}
function createBaseRegistry() {
  const types = new Map;
  const extendees = new Map;
  const files = new Map;
  return {
    kind: "registry",
    types,
    extendees,
    [Symbol.iterator]() {
      return types.values();
    },
    get files() {
      return files.values();
    },
    addFile(file, skipTypes, withDeps) {
      files.set(file.proto.name, file);
      if (!skipTypes) {
        for (const type of nestedTypes(file)) {
          this.add(type);
        }
      }
      if (withDeps) {
        for (const f of file.dependencies) {
          this.addFile(f, skipTypes, withDeps);
        }
      }
    },
    add(desc) {
      if (desc.kind == "extension") {
        let numberToExt = extendees.get(desc.extendee.typeName);
        if (!numberToExt) {
          extendees.set(desc.extendee.typeName, numberToExt = new Map);
        }
        numberToExt.set(desc.number, desc);
      }
      types.set(desc.typeName, desc);
    },
    get(typeName) {
      return types.get(typeName);
    },
    getFile(fileName) {
      return files.get(fileName);
    },
    getMessage(typeName) {
      const t = types.get(typeName);
      return (t === null || t === undefined ? undefined : t.kind) == "message" ? t : undefined;
    },
    getEnum(typeName) {
      const t = types.get(typeName);
      return (t === null || t === undefined ? undefined : t.kind) == "enum" ? t : undefined;
    },
    getExtension(typeName) {
      const t = types.get(typeName);
      return (t === null || t === undefined ? undefined : t.kind) == "extension" ? t : undefined;
    },
    getExtensionFor(extendee, no) {
      var _a;
      return (_a = extendees.get(extendee.typeName)) === null || _a === undefined ? undefined : _a.get(no);
    },
    getService(typeName) {
      const t = types.get(typeName);
      return (t === null || t === undefined ? undefined : t.kind) == "service" ? t : undefined;
    }
  };
}
var EDITION_PROTO22 = 998;
var EDITION_PROTO32 = 999;
var EDITION_UNSTABLE = 9999;
var TYPE_STRING = 9;
var TYPE_GROUP = 10;
var TYPE_MESSAGE = 11;
var TYPE_BYTES = 12;
var TYPE_ENUM = 14;
var LABEL_REPEATED = 3;
var LABEL_REQUIRED = 2;
var JS_STRING = 1;
var IDEMPOTENCY_UNKNOWN = 0;
var EXPLICIT = 1;
var IMPLICIT3 = 2;
var LEGACY_REQUIRED = 3;
var PACKED = 1;
var DELIMITED = 2;
var OPEN = 1;
var VERIFY = 2;
var maximumEdition = 1002;
var featureDefaults = {
  998: {
    fieldPresence: 1,
    enumType: 2,
    repeatedFieldEncoding: 2,
    utf8Validation: 3,
    messageEncoding: 1,
    jsonFormat: 2,
    enforceNamingStyle: 2,
    defaultSymbolVisibility: 1,
    enforceProtoLimits: 1
  },
  999: {
    fieldPresence: 2,
    enumType: 1,
    repeatedFieldEncoding: 1,
    utf8Validation: 2,
    messageEncoding: 1,
    jsonFormat: 1,
    enforceNamingStyle: 2,
    defaultSymbolVisibility: 1,
    enforceProtoLimits: 1
  },
  1000: {
    fieldPresence: 1,
    enumType: 1,
    repeatedFieldEncoding: 1,
    utf8Validation: 2,
    messageEncoding: 1,
    jsonFormat: 1,
    enforceNamingStyle: 2,
    defaultSymbolVisibility: 1,
    enforceProtoLimits: 1
  },
  1001: {
    fieldPresence: 1,
    enumType: 1,
    repeatedFieldEncoding: 1,
    utf8Validation: 2,
    messageEncoding: 1,
    jsonFormat: 1,
    enforceNamingStyle: 1,
    defaultSymbolVisibility: 2,
    enforceProtoLimits: 1
  },
  1002: {
    fieldPresence: 1,
    enumType: 1,
    repeatedFieldEncoding: 1,
    utf8Validation: 2,
    messageEncoding: 1,
    jsonFormat: 1,
    enforceNamingStyle: 3,
    defaultSymbolVisibility: 4,
    enforceProtoLimits: 2
  }
};
function addFile(proto, reg) {
  var _a, _b;
  const file = {
    kind: "file",
    proto,
    deprecated: (_b = (_a = proto.options) === null || _a === undefined ? undefined : _a.deprecated) !== null && _b !== undefined ? _b : false,
    edition: getFileEdition(proto),
    name: proto.name.replace(/\.proto$/, ""),
    dependencies: findFileDependencies(proto, reg),
    enums: [],
    messages: [],
    extensions: [],
    services: [],
    toString() {
      return `file ${proto.name}`;
    }
  };
  const mapEntriesStore = new Map;
  const mapEntries = {
    get(typeName) {
      return mapEntriesStore.get(typeName);
    },
    add(desc) {
      var _a;
      assert(((_a = desc.proto.options) === null || _a === undefined ? undefined : _a.mapEntry) === true);
      mapEntriesStore.set(desc.typeName, desc);
    }
  };
  for (const enumProto of proto.enumType) {
    addEnum(enumProto, file, undefined, reg);
  }
  for (const messageProto of proto.messageType) {
    addMessage(messageProto, file, undefined, reg, mapEntries);
  }
  for (const serviceProto of proto.service) {
    addService(serviceProto, file, reg);
  }
  addExtensions(file, reg);
  for (const mapEntry of mapEntriesStore.values()) {
    addFields(mapEntry, reg, mapEntries);
  }
  for (const message of file.messages) {
    addFields(message, reg, mapEntries);
    addExtensions(message, reg);
  }
  reg.addFile(file, true);
}
function addExtensions(desc, reg) {
  switch (desc.kind) {
    case "file":
      for (const proto of desc.proto.extension) {
        const ext = newField(proto, desc, reg);
        desc.extensions.push(ext);
        reg.add(ext);
      }
      break;
    case "message":
      for (const proto of desc.proto.extension) {
        const ext = newField(proto, desc, reg);
        desc.nestedExtensions.push(ext);
        reg.add(ext);
      }
      for (const message of desc.nestedMessages) {
        addExtensions(message, reg);
      }
      break;
  }
}
function addFields(message, reg, mapEntries) {
  const allOneofs = message.proto.oneofDecl.map((proto) => newOneof(proto, message));
  const oneofsSeen = new Set;
  for (const proto of message.proto.field) {
    const oneof = findOneof(proto, allOneofs);
    const field = newField(proto, message, reg, oneof, mapEntries);
    message.fields.push(field);
    message.field[field.localName] = field;
    if (oneof === undefined) {
      message.members.push(field);
    } else {
      oneof.fields.push(field);
      if (!oneofsSeen.has(oneof)) {
        oneofsSeen.add(oneof);
        message.members.push(oneof);
      }
    }
  }
  for (const oneof of allOneofs.filter((o) => oneofsSeen.has(o))) {
    message.oneofs.push(oneof);
  }
  for (const child of message.nestedMessages) {
    addFields(child, reg, mapEntries);
  }
}
function addEnum(proto, file, parent, reg) {
  var _a, _b, _c, _d, _e, _f, _g;
  var _h, _j;
  const sharedPrefix = findEnumSharedPrefix(proto.name, proto.value);
  const desc = {
    kind: "enum",
    proto,
    deprecated: (_b = (_a = proto.options) === null || _a === undefined ? undefined : _a.deprecated) !== null && _b !== undefined ? _b : false,
    file,
    parent,
    open: true,
    name: proto.name,
    typeName: makeTypeName(proto, parent, file),
    value: {},
    values: [],
    sharedPrefix,
    toString() {
      return `enum ${this.typeName}`;
    }
  };
  desc.open = isEnumOpen(desc);
  reg.add(desc);
  for (const p of proto.value) {
    const name = p.name;
    const value = {
      kind: "enum_value",
      proto: p,
      deprecated: (_d = (_c = p.options) === null || _c === undefined ? undefined : _c.deprecated) !== null && _d !== undefined ? _d : false,
      parent: desc,
      name,
      localName: safeObjectProperty(sharedPrefix == undefined ? name : name.substring(sharedPrefix.length)),
      number: p.number,
      jsonName: (_e = findEnumValueJsonName(p)) !== null && _e !== undefined ? _e : name,
      toString() {
        return `enum value ${desc.typeName}.${name}`;
      }
    };
    desc.values.push(value);
    (_f = (_h = desc.value)[_j = p.number]) !== null && _f !== undefined || (_h[_j] = value);
  }
  ((_g = parent === null || parent === undefined ? undefined : parent.nestedEnums) !== null && _g !== undefined ? _g : file.enums).push(desc);
}
function addMessage(proto, file, parent, reg, mapEntries) {
  var _a, _b, _c, _d;
  const desc = {
    kind: "message",
    proto,
    deprecated: (_b = (_a = proto.options) === null || _a === undefined ? undefined : _a.deprecated) !== null && _b !== undefined ? _b : false,
    file,
    parent,
    name: proto.name,
    typeName: makeTypeName(proto, parent, file),
    fields: [],
    field: {},
    oneofs: [],
    members: [],
    nestedEnums: [],
    nestedMessages: [],
    nestedExtensions: [],
    toString() {
      return `message ${this.typeName}`;
    }
  };
  if (((_c = proto.options) === null || _c === undefined ? undefined : _c.mapEntry) === true) {
    mapEntries.add(desc);
  } else {
    ((_d = parent === null || parent === undefined ? undefined : parent.nestedMessages) !== null && _d !== undefined ? _d : file.messages).push(desc);
    reg.add(desc);
  }
  for (const enumProto of proto.enumType) {
    addEnum(enumProto, file, desc, reg);
  }
  for (const messageProto of proto.nestedType) {
    addMessage(messageProto, file, desc, reg, mapEntries);
  }
}
function addService(proto, file, reg) {
  var _a, _b;
  const desc = {
    kind: "service",
    proto,
    deprecated: (_b = (_a = proto.options) === null || _a === undefined ? undefined : _a.deprecated) !== null && _b !== undefined ? _b : false,
    file,
    name: proto.name,
    typeName: makeTypeName(proto, undefined, file),
    methods: [],
    method: {},
    toString() {
      return `service ${this.typeName}`;
    }
  };
  file.services.push(desc);
  reg.add(desc);
  for (const methodProto of proto.method) {
    const method = newMethod(methodProto, desc, reg);
    desc.methods.push(method);
    desc.method[method.localName] = method;
  }
}
function newMethod(proto, parent, reg) {
  var _a, _b, _c, _d;
  let methodKind;
  if (proto.clientStreaming && proto.serverStreaming) {
    methodKind = "bidi_streaming";
  } else if (proto.clientStreaming) {
    methodKind = "client_streaming";
  } else if (proto.serverStreaming) {
    methodKind = "server_streaming";
  } else {
    methodKind = "unary";
  }
  const input = reg.getMessage(trimLeadingDot(proto.inputType));
  const output = reg.getMessage(trimLeadingDot(proto.outputType));
  assert(input, `invalid MethodDescriptorProto: input_type ${proto.inputType} not found`);
  assert(output, `invalid MethodDescriptorProto: output_type ${proto.inputType} not found`);
  const name = proto.name;
  return {
    kind: "rpc",
    proto,
    deprecated: (_b = (_a = proto.options) === null || _a === undefined ? undefined : _a.deprecated) !== null && _b !== undefined ? _b : false,
    parent,
    name,
    localName: safeObjectProperty(name.length ? safeObjectProperty(name[0].toLowerCase() + name.substring(1)) : name),
    methodKind,
    input,
    output,
    idempotency: (_d = (_c = proto.options) === null || _c === undefined ? undefined : _c.idempotencyLevel) !== null && _d !== undefined ? _d : IDEMPOTENCY_UNKNOWN,
    toString() {
      return `rpc ${parent.typeName}.${name}`;
    }
  };
}
function newOneof(proto, parent) {
  return {
    kind: "oneof",
    proto,
    deprecated: false,
    parent,
    fields: [],
    name: proto.name,
    localName: safeObjectProperty(protoCamelCase(proto.name)),
    toString() {
      return `oneof ${parent.typeName}.${this.name}`;
    }
  };
}
function newField(proto, parentOrFile, reg, oneof, mapEntries) {
  var _a, _b, _c;
  const isExtension = mapEntries === undefined;
  const field = {
    kind: "field",
    proto,
    deprecated: (_b = (_a = proto.options) === null || _a === undefined ? undefined : _a.deprecated) !== null && _b !== undefined ? _b : false,
    name: proto.name,
    number: proto.number,
    scalar: undefined,
    message: undefined,
    enum: undefined,
    presence: getFieldPresence(proto, oneof, isExtension, parentOrFile),
    utf8Validation: isUtf8Validated(proto, parentOrFile),
    listKind: undefined,
    mapKind: undefined,
    mapKey: undefined,
    delimitedEncoding: undefined,
    packed: undefined,
    longAsString: false,
    getDefaultValue: undefined
  };
  let toStr;
  if (isExtension) {
    const file = parentOrFile.kind == "file" ? parentOrFile : parentOrFile.file;
    const parent = parentOrFile.kind == "file" ? undefined : parentOrFile;
    const typeName = makeTypeName(proto, parent, file);
    field.kind = "extension";
    field.file = file;
    field.parent = parent;
    field.oneof = undefined;
    field.typeName = typeName;
    field.jsonName = `[${typeName}]`;
    toStr = () => `extension ${typeName}`;
    const extendee = reg.getMessage(trimLeadingDot(proto.extendee));
    assert(extendee, `invalid FieldDescriptorProto: extendee ${proto.extendee} not found`);
    field.extendee = extendee;
  } else {
    const parent = parentOrFile;
    assert(parent.kind == "message");
    field.parent = parent;
    field.oneof = oneof;
    field.localName = oneof ? protoCamelCase(proto.name) : safeObjectProperty(protoCamelCase(proto.name));
    field.jsonName = proto.jsonName;
    toStr = () => `field ${parent.typeName}.${proto.name}`;
  }
  Object.defineProperty(field, "toString", {
    value: toStr,
    writable: true,
    enumerable: true,
    configurable: true
  });
  const label = proto.label;
  const type = proto.type;
  const jstype = (_c = proto.options) === null || _c === undefined ? undefined : _c.jstype;
  if (label === LABEL_REPEATED) {
    const mapEntry = type == TYPE_MESSAGE ? mapEntries === null || mapEntries === undefined ? undefined : mapEntries.get(trimLeadingDot(proto.typeName)) : undefined;
    if (mapEntry) {
      field.fieldKind = "map";
      const { key, value } = findMapEntryFields(mapEntry);
      field.mapKey = key.scalar;
      field.mapKind = value.fieldKind;
      field.message = value.message;
      field.delimitedEncoding = false;
      field.enum = value.enum;
      field.scalar = value.scalar;
      return field;
    }
    field.fieldKind = "list";
    switch (type) {
      case TYPE_MESSAGE:
      case TYPE_GROUP:
        field.listKind = "message";
        field.message = reg.getMessage(trimLeadingDot(proto.typeName));
        assert(field.message);
        field.delimitedEncoding = isDelimitedEncoding(proto, parentOrFile);
        break;
      case TYPE_ENUM:
        field.listKind = "enum";
        field.enum = reg.getEnum(trimLeadingDot(proto.typeName));
        assert(field.enum);
        break;
      default:
        field.listKind = "scalar";
        field.scalar = type;
        field.longAsString = jstype == JS_STRING;
        break;
    }
    field.packed = isPackedField(proto, parentOrFile);
    return field;
  }
  switch (type) {
    case TYPE_MESSAGE:
    case TYPE_GROUP:
      field.fieldKind = "message";
      field.message = reg.getMessage(trimLeadingDot(proto.typeName));
      assert(field.message, `invalid FieldDescriptorProto: type_name ${proto.typeName} not found`);
      field.delimitedEncoding = isDelimitedEncoding(proto, parentOrFile);
      field.getDefaultValue = () => {
        return;
      };
      break;
    case TYPE_ENUM: {
      const enumeration = reg.getEnum(trimLeadingDot(proto.typeName));
      assert(enumeration !== undefined, `invalid FieldDescriptorProto: type_name ${proto.typeName} not found`);
      field.fieldKind = "enum";
      field.enum = reg.getEnum(trimLeadingDot(proto.typeName));
      field.getDefaultValue = () => {
        return unsafeIsSetExplicit(proto, "defaultValue") ? parseTextFormatEnumValue(enumeration, proto.defaultValue) : undefined;
      };
      break;
    }
    default: {
      field.fieldKind = "scalar";
      field.scalar = type;
      field.longAsString = jstype == JS_STRING;
      field.getDefaultValue = () => {
        return unsafeIsSetExplicit(proto, "defaultValue") ? parseTextFormatScalarValue(type, proto.defaultValue) : undefined;
      };
      break;
    }
  }
  return field;
}
function getFileEdition(proto) {
  switch (proto.syntax) {
    case "":
    case "proto2":
      return EDITION_PROTO22;
    case "proto3":
      return EDITION_PROTO32;
    case "editions":
      if (proto.edition === EDITION_UNSTABLE) {
        return maximumEdition;
      }
      if (proto.edition in featureDefaults) {
        return proto.edition;
      }
      throw new Error(`${proto.name}: unsupported edition`);
    default:
      throw new Error(`${proto.name}: unsupported syntax "${proto.syntax}"`);
  }
}
function findFileDependencies(proto, reg) {
  return proto.dependency.map((wantName) => {
    const dep = reg.getFile(wantName);
    if (!dep) {
      throw new Error(`Cannot find ${wantName}, imported by ${proto.name}`);
    }
    return dep;
  });
}
function findEnumSharedPrefix(enumName, values) {
  const prefix = camelToSnakeCase(enumName) + "_";
  for (const value of values) {
    if (!value.name.toLowerCase().startsWith(prefix)) {
      return;
    }
    const shortName = value.name.substring(prefix.length);
    if (shortName.length == 0) {
      return;
    }
    if (/^\d/.test(shortName)) {
      return;
    }
  }
  return prefix;
}
function findEnumValueJsonName(proto) {
  var _a, _b;
  const extensionNumber = 998;
  const fieldNumber = 1;
  let jsonName;
  for (const uf of (_b = (_a = proto.options) === null || _a === undefined ? undefined : _a.$unknown) !== null && _b !== undefined ? _b : []) {
    if (uf.no !== extensionNumber || uf.wireType !== WireType.LengthDelimited) {
      continue;
    }
    const reader = new BinaryReader(new BinaryReader(uf.data).bytes());
    while (reader.pos < reader.len) {
      const [no, wireType] = reader.tag();
      if (no === fieldNumber && wireType === WireType.LengthDelimited) {
        jsonName = reader.string();
      } else {
        reader.skip(wireType, no);
      }
    }
  }
  return jsonName;
}
function camelToSnakeCase(camel) {
  return (camel.substring(0, 1) + camel.substring(1).replace(/[A-Z]/g, (c) => "_" + c)).toLowerCase();
}
function makeTypeName(proto, parent, file) {
  let typeName;
  if (parent) {
    typeName = `${parent.typeName}.${proto.name}`;
  } else if (file.proto.package.length > 0) {
    typeName = `${file.proto.package}.${proto.name}`;
  } else {
    typeName = `${proto.name}`;
  }
  return typeName;
}
function trimLeadingDot(typeName) {
  return typeName.startsWith(".") ? typeName.substring(1) : typeName;
}
function findOneof(proto, allOneofs) {
  if (!unsafeIsSetExplicit(proto, "oneofIndex")) {
    return;
  }
  if (proto.proto3Optional) {
    return;
  }
  const oneof = allOneofs[proto.oneofIndex];
  assert(oneof, `invalid FieldDescriptorProto: oneof #${proto.oneofIndex} for field #${proto.number} not found`);
  return oneof;
}
function getFieldPresence(proto, oneof, isExtension, parent) {
  if (proto.label == LABEL_REQUIRED) {
    return LEGACY_REQUIRED;
  }
  if (proto.label == LABEL_REPEATED) {
    return IMPLICIT3;
  }
  if (!!oneof || proto.proto3Optional) {
    return EXPLICIT;
  }
  if (isExtension) {
    return EXPLICIT;
  }
  const resolved = resolveFeature("fieldPresence", { proto, parent });
  if (resolved == IMPLICIT3 && (proto.type == TYPE_MESSAGE || proto.type == TYPE_GROUP)) {
    return EXPLICIT;
  }
  return resolved;
}
function isPackedField(proto, parent) {
  if (proto.label != LABEL_REPEATED) {
    return false;
  }
  switch (proto.type) {
    case TYPE_STRING:
    case TYPE_BYTES:
    case TYPE_GROUP:
    case TYPE_MESSAGE:
      return false;
  }
  const o = proto.options;
  if (o && unsafeIsSetExplicit(o, "packed")) {
    return o.packed;
  }
  return PACKED == resolveFeature("repeatedFieldEncoding", {
    proto,
    parent
  });
}
function findMapEntryFields(mapEntry) {
  const key = mapEntry.fields.find((f) => f.number === 1);
  const value = mapEntry.fields.find((f) => f.number === 2);
  assert(key && key.fieldKind == "scalar" && key.scalar != ScalarType.BYTES && key.scalar != ScalarType.FLOAT && key.scalar != ScalarType.DOUBLE && value && value.fieldKind != "list" && value.fieldKind != "map");
  return { key, value };
}
function isEnumOpen(desc) {
  var _a;
  return OPEN == resolveFeature("enumType", {
    proto: desc.proto,
    parent: (_a = desc.parent) !== null && _a !== undefined ? _a : desc.file
  });
}
function isDelimitedEncoding(proto, parent) {
  if (proto.type == TYPE_GROUP) {
    return true;
  }
  return DELIMITED == resolveFeature("messageEncoding", {
    proto,
    parent
  });
}
function isUtf8Validated(proto, parent) {
  return VERIFY == resolveFeature("utf8Validation", {
    proto,
    parent
  });
}
function resolveFeature(name, ref) {
  var _a, _b;
  const featureSet = (_a = ref.proto.options) === null || _a === undefined ? undefined : _a.features;
  if (featureSet) {
    const val = featureSet[name];
    if (val != 0) {
      return val;
    }
  }
  if ("kind" in ref) {
    if (ref.kind == "message") {
      return resolveFeature(name, (_b = ref.parent) !== null && _b !== undefined ? _b : ref.file);
    }
    const editionDefaults = featureDefaults[ref.edition];
    if (!editionDefaults) {
      throw new Error(`feature default for edition ${ref.edition} not found`);
    }
    return editionDefaults[name];
  }
  return resolveFeature(name, ref.parent);
}
function assert(condition, msg) {
  if (!condition) {
    throw new Error(msg);
  }
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/codegenv2/boot.js
function boot(boot) {
  const root = bootFileDescriptorProto(boot);
  root.messageType.forEach(restoreJsonNames);
  const reg = createEmbeddedFileRegistry(root, () => {
    return;
  });
  return reg.getFile(root.name);
}
function bootFileDescriptorProto(init) {
  const proto = Object.create({
    syntax: "",
    edition: 0
  });
  return Object.assign(proto, Object.assign(Object.assign({ $typeName: "google.protobuf.FileDescriptorProto", dependency: [], publicDependency: [], weakDependency: [], optionDependency: [], service: [], extension: [] }, init), { messageType: init.messageType.map(bootDescriptorProto), enumType: init.enumType.map(bootEnumDescriptorProto) }));
}
function bootDescriptorProto(init) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const proto = Object.create({
    visibility: 0
  });
  return Object.assign(proto, {
    $typeName: "google.protobuf.DescriptorProto",
    name: init.name,
    field: (_b = (_a = init.field) === null || _a === undefined ? undefined : _a.map(bootFieldDescriptorProto)) !== null && _b !== undefined ? _b : [],
    extension: [],
    nestedType: (_d = (_c = init.nestedType) === null || _c === undefined ? undefined : _c.map(bootDescriptorProto)) !== null && _d !== undefined ? _d : [],
    enumType: (_f = (_e = init.enumType) === null || _e === undefined ? undefined : _e.map(bootEnumDescriptorProto)) !== null && _f !== undefined ? _f : [],
    extensionRange: (_h = (_g = init.extensionRange) === null || _g === undefined ? undefined : _g.map((e) => Object.assign({ $typeName: "google.protobuf.DescriptorProto.ExtensionRange" }, e))) !== null && _h !== undefined ? _h : [],
    oneofDecl: [],
    reservedRange: [],
    reservedName: []
  });
}
function bootFieldDescriptorProto(init) {
  const proto = Object.create({
    label: 1,
    typeName: "",
    extendee: "",
    defaultValue: "",
    oneofIndex: 0,
    jsonName: "",
    proto3Optional: false
  });
  return Object.assign(proto, Object.assign(Object.assign({ $typeName: "google.protobuf.FieldDescriptorProto" }, init), { options: init.options ? bootFieldOptions(init.options) : undefined }));
}
function bootFieldOptions(init) {
  var _a, _b, _c;
  const proto = Object.create({
    ctype: 0,
    packed: false,
    jstype: 0,
    lazy: false,
    unverifiedLazy: false,
    deprecated: false,
    weak: false,
    debugRedact: false,
    retention: 0
  });
  return Object.assign(proto, Object.assign(Object.assign({ $typeName: "google.protobuf.FieldOptions" }, init), { targets: (_a = init.targets) !== null && _a !== undefined ? _a : [], editionDefaults: (_c = (_b = init.editionDefaults) === null || _b === undefined ? undefined : _b.map((e) => Object.assign({ $typeName: "google.protobuf.FieldOptions.EditionDefault" }, e))) !== null && _c !== undefined ? _c : [], uninterpretedOption: [] }));
}
function bootEnumDescriptorProto(init) {
  const proto = Object.create({
    visibility: 0
  });
  return Object.assign(proto, {
    $typeName: "google.protobuf.EnumDescriptorProto",
    name: init.name,
    reservedName: [],
    reservedRange: [],
    value: init.value.map((e) => Object.assign({ $typeName: "google.protobuf.EnumValueDescriptorProto" }, e))
  });
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/codegenv2/message.js
function messageDesc(file, path, ...paths) {
  return paths.reduce((acc, cur) => acc.nestedMessages[cur], file.messages[path]);
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/wkt/google/protobuf/descriptor_pb.js
var file_google_protobuf_descriptor = /* @__PURE__ */ boot({ name: "google/protobuf/descriptor.proto", package: "google.protobuf", messageType: [{ name: "FileDescriptorSet", field: [{ name: "file", number: 1, type: 11, label: 3, typeName: ".google.protobuf.FileDescriptorProto" }], extensionRange: [{ start: 536000000, end: 536000001 }] }, { name: "FileDescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "package", number: 2, type: 9, label: 1 }, { name: "dependency", number: 3, type: 9, label: 3 }, { name: "public_dependency", number: 10, type: 5, label: 3 }, { name: "weak_dependency", number: 11, type: 5, label: 3 }, { name: "option_dependency", number: 15, type: 9, label: 3 }, { name: "message_type", number: 4, type: 11, label: 3, typeName: ".google.protobuf.DescriptorProto" }, { name: "enum_type", number: 5, type: 11, label: 3, typeName: ".google.protobuf.EnumDescriptorProto" }, { name: "service", number: 6, type: 11, label: 3, typeName: ".google.protobuf.ServiceDescriptorProto" }, { name: "extension", number: 7, type: 11, label: 3, typeName: ".google.protobuf.FieldDescriptorProto" }, { name: "options", number: 8, type: 11, label: 1, typeName: ".google.protobuf.FileOptions" }, { name: "source_code_info", number: 9, type: 11, label: 1, typeName: ".google.protobuf.SourceCodeInfo" }, { name: "syntax", number: 12, type: 9, label: 1 }, { name: "edition", number: 14, type: 14, label: 1, typeName: ".google.protobuf.Edition" }] }, { name: "DescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "field", number: 2, type: 11, label: 3, typeName: ".google.protobuf.FieldDescriptorProto" }, { name: "extension", number: 6, type: 11, label: 3, typeName: ".google.protobuf.FieldDescriptorProto" }, { name: "nested_type", number: 3, type: 11, label: 3, typeName: ".google.protobuf.DescriptorProto" }, { name: "enum_type", number: 4, type: 11, label: 3, typeName: ".google.protobuf.EnumDescriptorProto" }, { name: "extension_range", number: 5, type: 11, label: 3, typeName: ".google.protobuf.DescriptorProto.ExtensionRange" }, { name: "oneof_decl", number: 8, type: 11, label: 3, typeName: ".google.protobuf.OneofDescriptorProto" }, { name: "options", number: 7, type: 11, label: 1, typeName: ".google.protobuf.MessageOptions" }, { name: "reserved_range", number: 9, type: 11, label: 3, typeName: ".google.protobuf.DescriptorProto.ReservedRange" }, { name: "reserved_name", number: 10, type: 9, label: 3 }, { name: "visibility", number: 11, type: 14, label: 1, typeName: ".google.protobuf.SymbolVisibility" }], nestedType: [{ name: "ExtensionRange", field: [{ name: "start", number: 1, type: 5, label: 1 }, { name: "end", number: 2, type: 5, label: 1 }, { name: "options", number: 3, type: 11, label: 1, typeName: ".google.protobuf.ExtensionRangeOptions" }] }, { name: "ReservedRange", field: [{ name: "start", number: 1, type: 5, label: 1 }, { name: "end", number: 2, type: 5, label: 1 }] }] }, { name: "ExtensionRangeOptions", field: [{ name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }, { name: "declaration", number: 2, type: 11, label: 3, typeName: ".google.protobuf.ExtensionRangeOptions.Declaration", options: { retention: 2 } }, { name: "features", number: 50, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "verification", number: 3, type: 14, label: 1, typeName: ".google.protobuf.ExtensionRangeOptions.VerificationState", defaultValue: "UNVERIFIED", options: { retention: 2 } }], nestedType: [{ name: "Declaration", field: [{ name: "number", number: 1, type: 5, label: 1 }, { name: "full_name", number: 2, type: 9, label: 1 }, { name: "type", number: 3, type: 9, label: 1 }, { name: "reserved", number: 5, type: 8, label: 1 }, { name: "repeated", number: 6, type: 8, label: 1 }] }], enumType: [{ name: "VerificationState", value: [{ name: "DECLARATION", number: 0 }, { name: "UNVERIFIED", number: 1 }] }], extensionRange: [{ start: 990, end: 999 }, { start: 1000, end: 536870912 }] }, { name: "FieldDescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "number", number: 3, type: 5, label: 1 }, { name: "label", number: 4, type: 14, label: 1, typeName: ".google.protobuf.FieldDescriptorProto.Label" }, { name: "type", number: 5, type: 14, label: 1, typeName: ".google.protobuf.FieldDescriptorProto.Type" }, { name: "type_name", number: 6, type: 9, label: 1 }, { name: "extendee", number: 2, type: 9, label: 1 }, { name: "default_value", number: 7, type: 9, label: 1 }, { name: "oneof_index", number: 9, type: 5, label: 1 }, { name: "json_name", number: 10, type: 9, label: 1 }, { name: "options", number: 8, type: 11, label: 1, typeName: ".google.protobuf.FieldOptions" }, { name: "proto3_optional", number: 17, type: 8, label: 1 }], enumType: [{ name: "Type", value: [{ name: "TYPE_DOUBLE", number: 1 }, { name: "TYPE_FLOAT", number: 2 }, { name: "TYPE_INT64", number: 3 }, { name: "TYPE_UINT64", number: 4 }, { name: "TYPE_INT32", number: 5 }, { name: "TYPE_FIXED64", number: 6 }, { name: "TYPE_FIXED32", number: 7 }, { name: "TYPE_BOOL", number: 8 }, { name: "TYPE_STRING", number: 9 }, { name: "TYPE_GROUP", number: 10 }, { name: "TYPE_MESSAGE", number: 11 }, { name: "TYPE_BYTES", number: 12 }, { name: "TYPE_UINT32", number: 13 }, { name: "TYPE_ENUM", number: 14 }, { name: "TYPE_SFIXED32", number: 15 }, { name: "TYPE_SFIXED64", number: 16 }, { name: "TYPE_SINT32", number: 17 }, { name: "TYPE_SINT64", number: 18 }] }, { name: "Label", value: [{ name: "LABEL_OPTIONAL", number: 1 }, { name: "LABEL_REPEATED", number: 3 }, { name: "LABEL_REQUIRED", number: 2 }] }] }, { name: "OneofDescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "options", number: 2, type: 11, label: 1, typeName: ".google.protobuf.OneofOptions" }] }, { name: "EnumDescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "value", number: 2, type: 11, label: 3, typeName: ".google.protobuf.EnumValueDescriptorProto" }, { name: "options", number: 3, type: 11, label: 1, typeName: ".google.protobuf.EnumOptions" }, { name: "reserved_range", number: 4, type: 11, label: 3, typeName: ".google.protobuf.EnumDescriptorProto.EnumReservedRange" }, { name: "reserved_name", number: 5, type: 9, label: 3 }, { name: "visibility", number: 6, type: 14, label: 1, typeName: ".google.protobuf.SymbolVisibility" }], nestedType: [{ name: "EnumReservedRange", field: [{ name: "start", number: 1, type: 5, label: 1 }, { name: "end", number: 2, type: 5, label: 1 }] }] }, { name: "EnumValueDescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "number", number: 2, type: 5, label: 1 }, { name: "options", number: 3, type: 11, label: 1, typeName: ".google.protobuf.EnumValueOptions" }] }, { name: "ServiceDescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "method", number: 2, type: 11, label: 3, typeName: ".google.protobuf.MethodDescriptorProto" }, { name: "options", number: 3, type: 11, label: 1, typeName: ".google.protobuf.ServiceOptions" }] }, { name: "MethodDescriptorProto", field: [{ name: "name", number: 1, type: 9, label: 1 }, { name: "input_type", number: 2, type: 9, label: 1 }, { name: "output_type", number: 3, type: 9, label: 1 }, { name: "options", number: 4, type: 11, label: 1, typeName: ".google.protobuf.MethodOptions" }, { name: "client_streaming", number: 5, type: 8, label: 1, defaultValue: "false" }, { name: "server_streaming", number: 6, type: 8, label: 1, defaultValue: "false" }] }, { name: "FileOptions", field: [{ name: "java_package", number: 1, type: 9, label: 1 }, { name: "java_outer_classname", number: 8, type: 9, label: 1 }, { name: "java_multiple_files", number: 10, type: 8, label: 1, defaultValue: "false", options: {} }, { name: "java_generate_equals_and_hash", number: 20, type: 8, label: 1, options: { deprecated: true } }, { name: "java_string_check_utf8", number: 27, type: 8, label: 1, defaultValue: "false" }, { name: "optimize_for", number: 9, type: 14, label: 1, typeName: ".google.protobuf.FileOptions.OptimizeMode", defaultValue: "SPEED" }, { name: "go_package", number: 11, type: 9, label: 1 }, { name: "cc_generic_services", number: 16, type: 8, label: 1, defaultValue: "false" }, { name: "java_generic_services", number: 17, type: 8, label: 1, defaultValue: "false" }, { name: "py_generic_services", number: 18, type: 8, label: 1, defaultValue: "false" }, { name: "deprecated", number: 23, type: 8, label: 1, defaultValue: "false" }, { name: "cc_enable_arenas", number: 31, type: 8, label: 1, defaultValue: "true", options: {} }, { name: "objc_class_prefix", number: 36, type: 9, label: 1 }, { name: "csharp_namespace", number: 37, type: 9, label: 1 }, { name: "swift_prefix", number: 39, type: 9, label: 1 }, { name: "php_class_prefix", number: 40, type: 9, label: 1 }, { name: "php_namespace", number: 41, type: 9, label: 1 }, { name: "php_metadata_namespace", number: 44, type: 9, label: 1 }, { name: "ruby_package", number: 45, type: 9, label: 1 }, { name: "features", number: 50, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], enumType: [{ name: "OptimizeMode", value: [{ name: "SPEED", number: 1 }, { name: "CODE_SIZE", number: 2 }, { name: "LITE_RUNTIME", number: 3 }] }], extensionRange: [{ start: 990, end: 999 }, { start: 1000, end: 536870912 }] }, { name: "MessageOptions", field: [{ name: "message_set_wire_format", number: 1, type: 8, label: 1, defaultValue: "false" }, { name: "no_standard_descriptor_accessor", number: 2, type: 8, label: 1, defaultValue: "false" }, { name: "deprecated", number: 3, type: 8, label: 1, defaultValue: "false" }, { name: "map_entry", number: 7, type: 8, label: 1 }, { name: "deprecated_legacy_json_field_conflicts", number: 11, type: 8, label: 1, options: { deprecated: true } }, { name: "features", number: 12, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], extensionRange: [{ start: 990, end: 999 }, { start: 1000, end: 536870912 }] }, { name: "FieldOptions", field: [{ name: "ctype", number: 1, type: 14, label: 1, typeName: ".google.protobuf.FieldOptions.CType", defaultValue: "STRING" }, { name: "packed", number: 2, type: 8, label: 1 }, { name: "jstype", number: 6, type: 14, label: 1, typeName: ".google.protobuf.FieldOptions.JSType", defaultValue: "JS_NORMAL" }, { name: "lazy", number: 5, type: 8, label: 1, defaultValue: "false" }, { name: "unverified_lazy", number: 15, type: 8, label: 1, defaultValue: "false" }, { name: "deprecated", number: 3, type: 8, label: 1, defaultValue: "false" }, { name: "weak", number: 10, type: 8, label: 1, defaultValue: "false", options: { deprecated: true } }, { name: "debug_redact", number: 16, type: 8, label: 1, defaultValue: "false" }, { name: "retention", number: 17, type: 14, label: 1, typeName: ".google.protobuf.FieldOptions.OptionRetention" }, { name: "targets", number: 19, type: 14, label: 3, typeName: ".google.protobuf.FieldOptions.OptionTargetType" }, { name: "edition_defaults", number: 20, type: 11, label: 3, typeName: ".google.protobuf.FieldOptions.EditionDefault" }, { name: "features", number: 21, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "feature_support", number: 22, type: 11, label: 1, typeName: ".google.protobuf.FieldOptions.FeatureSupport" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], nestedType: [{ name: "EditionDefault", field: [{ name: "edition", number: 3, type: 14, label: 1, typeName: ".google.protobuf.Edition" }, { name: "value", number: 2, type: 9, label: 1 }] }, { name: "FeatureSupport", field: [{ name: "edition_introduced", number: 1, type: 14, label: 1, typeName: ".google.protobuf.Edition" }, { name: "edition_deprecated", number: 2, type: 14, label: 1, typeName: ".google.protobuf.Edition" }, { name: "deprecation_warning", number: 3, type: 9, label: 1 }, { name: "edition_removed", number: 4, type: 14, label: 1, typeName: ".google.protobuf.Edition" }, { name: "removal_error", number: 5, type: 9, label: 1 }] }], enumType: [{ name: "CType", value: [{ name: "STRING", number: 0 }, { name: "CORD", number: 1 }, { name: "STRING_PIECE", number: 2 }] }, { name: "JSType", value: [{ name: "JS_NORMAL", number: 0 }, { name: "JS_STRING", number: 1 }, { name: "JS_NUMBER", number: 2 }] }, { name: "OptionRetention", value: [{ name: "RETENTION_UNKNOWN", number: 0 }, { name: "RETENTION_RUNTIME", number: 1 }, { name: "RETENTION_SOURCE", number: 2 }] }, { name: "OptionTargetType", value: [{ name: "TARGET_TYPE_UNKNOWN", number: 0 }, { name: "TARGET_TYPE_FILE", number: 1 }, { name: "TARGET_TYPE_EXTENSION_RANGE", number: 2 }, { name: "TARGET_TYPE_MESSAGE", number: 3 }, { name: "TARGET_TYPE_FIELD", number: 4 }, { name: "TARGET_TYPE_ONEOF", number: 5 }, { name: "TARGET_TYPE_ENUM", number: 6 }, { name: "TARGET_TYPE_ENUM_ENTRY", number: 7 }, { name: "TARGET_TYPE_SERVICE", number: 8 }, { name: "TARGET_TYPE_METHOD", number: 9 }] }], extensionRange: [{ start: 990, end: 999 }, { start: 1000, end: 536870912 }] }, { name: "OneofOptions", field: [{ name: "features", number: 1, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], extensionRange: [{ start: 990, end: 999 }, { start: 1000, end: 536870912 }] }, { name: "EnumOptions", field: [{ name: "allow_alias", number: 2, type: 8, label: 1 }, { name: "deprecated", number: 3, type: 8, label: 1, defaultValue: "false" }, { name: "deprecated_legacy_json_field_conflicts", number: 6, type: 8, label: 1, options: { deprecated: true } }, { name: "features", number: 7, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], extensionRange: [{ start: 990, end: 999 }, { start: 1000, end: 536870912 }] }, { name: "EnumValueOptions", field: [{ name: "deprecated", number: 1, type: 8, label: 1, defaultValue: "false" }, { name: "features", number: 2, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "debug_redact", number: 3, type: 8, label: 1, defaultValue: "false" }, { name: "feature_support", number: 4, type: 11, label: 1, typeName: ".google.protobuf.FieldOptions.FeatureSupport" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], extensionRange: [{ start: 990, end: 999 }, { start: 1000, end: 536870912 }] }, { name: "ServiceOptions", field: [{ name: "features", number: 34, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "deprecated", number: 33, type: 8, label: 1, defaultValue: "false" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], extensionRange: [{ start: 990, end: 999 }, { start: 1000, end: 536870912 }] }, { name: "MethodOptions", field: [{ name: "deprecated", number: 33, type: 8, label: 1, defaultValue: "false" }, { name: "idempotency_level", number: 34, type: 14, label: 1, typeName: ".google.protobuf.MethodOptions.IdempotencyLevel", defaultValue: "IDEMPOTENCY_UNKNOWN" }, { name: "features", number: 35, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "uninterpreted_option", number: 999, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption" }], enumType: [{ name: "IdempotencyLevel", value: [{ name: "IDEMPOTENCY_UNKNOWN", number: 0 }, { name: "NO_SIDE_EFFECTS", number: 1 }, { name: "IDEMPOTENT", number: 2 }] }], extensionRange: [{ start: 990, end: 999 }, { start: 1000, end: 536870912 }] }, { name: "UninterpretedOption", field: [{ name: "name", number: 2, type: 11, label: 3, typeName: ".google.protobuf.UninterpretedOption.NamePart" }, { name: "identifier_value", number: 3, type: 9, label: 1 }, { name: "positive_int_value", number: 4, type: 4, label: 1 }, { name: "negative_int_value", number: 5, type: 3, label: 1 }, { name: "double_value", number: 6, type: 1, label: 1 }, { name: "string_value", number: 7, type: 12, label: 1 }, { name: "aggregate_value", number: 8, type: 9, label: 1 }], nestedType: [{ name: "NamePart", field: [{ name: "name_part", number: 1, type: 9, label: 2 }, { name: "is_extension", number: 2, type: 8, label: 2 }] }] }, { name: "FeatureSet", field: [{ name: "field_presence", number: 1, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.FieldPresence", options: { retention: 1, targets: [4, 1], editionDefaults: [{ value: "EXPLICIT", edition: 900 }, { value: "IMPLICIT", edition: 999 }, { value: "EXPLICIT", edition: 1000 }] } }, { name: "enum_type", number: 2, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.EnumType", options: { retention: 1, targets: [6, 1], editionDefaults: [{ value: "CLOSED", edition: 900 }, { value: "OPEN", edition: 999 }] } }, { name: "repeated_field_encoding", number: 3, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.RepeatedFieldEncoding", options: { retention: 1, targets: [4, 1], editionDefaults: [{ value: "EXPANDED", edition: 900 }, { value: "PACKED", edition: 999 }] } }, { name: "utf8_validation", number: 4, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.Utf8Validation", options: { retention: 1, targets: [4, 1], editionDefaults: [{ value: "NONE", edition: 900 }, { value: "VERIFY", edition: 999 }] } }, { name: "message_encoding", number: 5, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.MessageEncoding", options: { retention: 1, targets: [4, 1], editionDefaults: [{ value: "LENGTH_PREFIXED", edition: 900 }] } }, { name: "json_format", number: 6, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.JsonFormat", options: { retention: 1, targets: [3, 6, 1], editionDefaults: [{ value: "LEGACY_BEST_EFFORT", edition: 900 }, { value: "ALLOW", edition: 999 }] } }, { name: "enforce_naming_style", number: 7, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.EnforceNamingStyle", options: { retention: 2, targets: [1, 2, 3, 4, 5, 6, 7, 8, 9], editionDefaults: [{ value: "STYLE_LEGACY", edition: 900 }, { value: "STYLE2024", edition: 1001 }, { value: "STYLE2026", edition: 1002 }] } }, { name: "default_symbol_visibility", number: 8, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.VisibilityFeature.DefaultSymbolVisibility", options: { retention: 2, targets: [1], editionDefaults: [{ value: "EXPORT_ALL", edition: 900 }, { value: "EXPORT_TOP_LEVEL", edition: 1001 }, { value: "STRICT", edition: 1002 }] } }, { name: "enforce_proto_limits", number: 9, type: 14, label: 1, typeName: ".google.protobuf.FeatureSet.ProtoLimitsFeature.EnforceProtoLimits", options: { retention: 2, targets: [6, 3, 4, 5], editionDefaults: [{ value: "LEGACY_NO_EXPLICIT_LIMITS", edition: 900 }, { value: "PROTO_LIMITS2026", edition: 1002 }] } }], nestedType: [{ name: "VisibilityFeature", enumType: [{ name: "DefaultSymbolVisibility", value: [{ name: "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN", number: 0 }, { name: "EXPORT_ALL", number: 1 }, { name: "EXPORT_TOP_LEVEL", number: 2 }, { name: "LOCAL_ALL", number: 3 }, { name: "STRICT", number: 4 }] }] }, { name: "ProtoLimitsFeature", enumType: [{ name: "EnforceProtoLimits", value: [{ name: "PROTO_LIMITS_UNKNOWN", number: 0 }, { name: "LEGACY_NO_EXPLICIT_LIMITS", number: 1 }, { name: "PROTO_LIMITS2026", number: 2 }] }] }], enumType: [{ name: "FieldPresence", value: [{ name: "FIELD_PRESENCE_UNKNOWN", number: 0 }, { name: "EXPLICIT", number: 1 }, { name: "IMPLICIT", number: 2 }, { name: "LEGACY_REQUIRED", number: 3 }] }, { name: "EnumType", value: [{ name: "ENUM_TYPE_UNKNOWN", number: 0 }, { name: "OPEN", number: 1 }, { name: "CLOSED", number: 2 }] }, { name: "RepeatedFieldEncoding", value: [{ name: "REPEATED_FIELD_ENCODING_UNKNOWN", number: 0 }, { name: "PACKED", number: 1 }, { name: "EXPANDED", number: 2 }] }, { name: "Utf8Validation", value: [{ name: "UTF8_VALIDATION_UNKNOWN", number: 0 }, { name: "VERIFY", number: 2 }, { name: "NONE", number: 3 }] }, { name: "MessageEncoding", value: [{ name: "MESSAGE_ENCODING_UNKNOWN", number: 0 }, { name: "LENGTH_PREFIXED", number: 1 }, { name: "DELIMITED", number: 2 }] }, { name: "JsonFormat", value: [{ name: "JSON_FORMAT_UNKNOWN", number: 0 }, { name: "ALLOW", number: 1 }, { name: "LEGACY_BEST_EFFORT", number: 2 }] }, { name: "EnforceNamingStyle", value: [{ name: "ENFORCE_NAMING_STYLE_UNKNOWN", number: 0 }, { name: "STYLE2024", number: 1 }, { name: "STYLE_LEGACY", number: 2 }, { name: "STYLE2026", number: 3 }] }], extensionRange: [{ start: 1000, end: 9995 }, { start: 9995, end: 1e4 }, { start: 1e4, end: 10001 }] }, { name: "FeatureSetDefaults", field: [{ name: "defaults", number: 1, type: 11, label: 3, typeName: ".google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault" }, { name: "minimum_edition", number: 4, type: 14, label: 1, typeName: ".google.protobuf.Edition" }, { name: "maximum_edition", number: 5, type: 14, label: 1, typeName: ".google.protobuf.Edition" }], nestedType: [{ name: "FeatureSetEditionDefault", field: [{ name: "edition", number: 3, type: 14, label: 1, typeName: ".google.protobuf.Edition" }, { name: "overridable_features", number: 4, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }, { name: "fixed_features", number: 5, type: 11, label: 1, typeName: ".google.protobuf.FeatureSet" }] }] }, { name: "SourceCodeInfo", field: [{ name: "location", number: 1, type: 11, label: 3, typeName: ".google.protobuf.SourceCodeInfo.Location" }], nestedType: [{ name: "Location", field: [{ name: "path", number: 1, type: 5, label: 3, options: { packed: true } }, { name: "span", number: 2, type: 5, label: 3, options: { packed: true } }, { name: "leading_comments", number: 3, type: 9, label: 1 }, { name: "trailing_comments", number: 4, type: 9, label: 1 }, { name: "leading_detached_comments", number: 6, type: 9, label: 3 }] }], extensionRange: [{ start: 536000000, end: 536000001 }] }, { name: "GeneratedCodeInfo", field: [{ name: "annotation", number: 1, type: 11, label: 3, typeName: ".google.protobuf.GeneratedCodeInfo.Annotation" }], nestedType: [{ name: "Annotation", field: [{ name: "path", number: 1, type: 5, label: 3, options: { packed: true } }, { name: "source_file", number: 2, type: 9, label: 1 }, { name: "begin", number: 3, type: 5, label: 1 }, { name: "end", number: 4, type: 5, label: 1 }, { name: "semantic", number: 5, type: 14, label: 1, typeName: ".google.protobuf.GeneratedCodeInfo.Annotation.Semantic" }], enumType: [{ name: "Semantic", value: [{ name: "NONE", number: 0 }, { name: "SET", number: 1 }, { name: "ALIAS", number: 2 }] }] }] }], enumType: [{ name: "Edition", value: [{ name: "EDITION_UNKNOWN", number: 0 }, { name: "EDITION_LEGACY", number: 900 }, { name: "EDITION_PROTO2", number: 998 }, { name: "EDITION_PROTO3", number: 999 }, { name: "EDITION_2023", number: 1000 }, { name: "EDITION_2024", number: 1001 }, { name: "EDITION_2026", number: 1002 }, { name: "EDITION_UNSTABLE", number: 9999 }, { name: "EDITION_1_TEST_ONLY", number: 1 }, { name: "EDITION_2_TEST_ONLY", number: 2 }, { name: "EDITION_99997_TEST_ONLY", number: 99997 }, { name: "EDITION_99998_TEST_ONLY", number: 99998 }, { name: "EDITION_99999_TEST_ONLY", number: 99999 }, { name: "EDITION_MAX", number: 2147483647 }] }, { name: "SymbolVisibility", value: [{ name: "VISIBILITY_UNSET", number: 0 }, { name: "VISIBILITY_LOCAL", number: 1 }, { name: "VISIBILITY_EXPORT", number: 2 }] }] });
var FileDescriptorProtoSchema = /* @__PURE__ */ messageDesc(file_google_protobuf_descriptor, 1);
var ExtensionRangeOptions_VerificationState;
(function(ExtensionRangeOptions_VerificationState) {
  ExtensionRangeOptions_VerificationState[ExtensionRangeOptions_VerificationState["DECLARATION"] = 0] = "DECLARATION";
  ExtensionRangeOptions_VerificationState[ExtensionRangeOptions_VerificationState["UNVERIFIED"] = 1] = "UNVERIFIED";
})(ExtensionRangeOptions_VerificationState || (ExtensionRangeOptions_VerificationState = {}));
var FieldDescriptorProto_Type;
(function(FieldDescriptorProto_Type) {
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["DOUBLE"] = 1] = "DOUBLE";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["FLOAT"] = 2] = "FLOAT";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["INT64"] = 3] = "INT64";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["UINT64"] = 4] = "UINT64";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["INT32"] = 5] = "INT32";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["FIXED64"] = 6] = "FIXED64";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["FIXED32"] = 7] = "FIXED32";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["BOOL"] = 8] = "BOOL";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["STRING"] = 9] = "STRING";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["GROUP"] = 10] = "GROUP";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["MESSAGE"] = 11] = "MESSAGE";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["BYTES"] = 12] = "BYTES";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["UINT32"] = 13] = "UINT32";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["ENUM"] = 14] = "ENUM";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["SFIXED32"] = 15] = "SFIXED32";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["SFIXED64"] = 16] = "SFIXED64";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["SINT32"] = 17] = "SINT32";
  FieldDescriptorProto_Type[FieldDescriptorProto_Type["SINT64"] = 18] = "SINT64";
})(FieldDescriptorProto_Type || (FieldDescriptorProto_Type = {}));
var FieldDescriptorProto_Label;
(function(FieldDescriptorProto_Label) {
  FieldDescriptorProto_Label[FieldDescriptorProto_Label["OPTIONAL"] = 1] = "OPTIONAL";
  FieldDescriptorProto_Label[FieldDescriptorProto_Label["REPEATED"] = 3] = "REPEATED";
  FieldDescriptorProto_Label[FieldDescriptorProto_Label["REQUIRED"] = 2] = "REQUIRED";
})(FieldDescriptorProto_Label || (FieldDescriptorProto_Label = {}));
var FileOptions_OptimizeMode;
(function(FileOptions_OptimizeMode) {
  FileOptions_OptimizeMode[FileOptions_OptimizeMode["SPEED"] = 1] = "SPEED";
  FileOptions_OptimizeMode[FileOptions_OptimizeMode["CODE_SIZE"] = 2] = "CODE_SIZE";
  FileOptions_OptimizeMode[FileOptions_OptimizeMode["LITE_RUNTIME"] = 3] = "LITE_RUNTIME";
})(FileOptions_OptimizeMode || (FileOptions_OptimizeMode = {}));
var FieldOptions_CType;
(function(FieldOptions_CType) {
  FieldOptions_CType[FieldOptions_CType["STRING"] = 0] = "STRING";
  FieldOptions_CType[FieldOptions_CType["CORD"] = 1] = "CORD";
  FieldOptions_CType[FieldOptions_CType["STRING_PIECE"] = 2] = "STRING_PIECE";
})(FieldOptions_CType || (FieldOptions_CType = {}));
var FieldOptions_JSType;
(function(FieldOptions_JSType) {
  FieldOptions_JSType[FieldOptions_JSType["JS_NORMAL"] = 0] = "JS_NORMAL";
  FieldOptions_JSType[FieldOptions_JSType["JS_STRING"] = 1] = "JS_STRING";
  FieldOptions_JSType[FieldOptions_JSType["JS_NUMBER"] = 2] = "JS_NUMBER";
})(FieldOptions_JSType || (FieldOptions_JSType = {}));
var FieldOptions_OptionRetention;
(function(FieldOptions_OptionRetention) {
  FieldOptions_OptionRetention[FieldOptions_OptionRetention["RETENTION_UNKNOWN"] = 0] = "RETENTION_UNKNOWN";
  FieldOptions_OptionRetention[FieldOptions_OptionRetention["RETENTION_RUNTIME"] = 1] = "RETENTION_RUNTIME";
  FieldOptions_OptionRetention[FieldOptions_OptionRetention["RETENTION_SOURCE"] = 2] = "RETENTION_SOURCE";
})(FieldOptions_OptionRetention || (FieldOptions_OptionRetention = {}));
var FieldOptions_OptionTargetType;
(function(FieldOptions_OptionTargetType) {
  FieldOptions_OptionTargetType[FieldOptions_OptionTargetType["TARGET_TYPE_UNKNOWN"] = 0] = "TARGET_TYPE_UNKNOWN";
  FieldOptions_OptionTargetType[FieldOptions_OptionTargetType["TARGET_TYPE_FILE"] = 1] = "TARGET_TYPE_FILE";
  FieldOptions_OptionTargetType[FieldOptions_OptionTargetType["TARGET_TYPE_EXTENSION_RANGE"] = 2] = "TARGET_TYPE_EXTENSION_RANGE";
  FieldOptions_OptionTargetType[FieldOptions_OptionTargetType["TARGET_TYPE_MESSAGE"] = 3] = "TARGET_TYPE_MESSAGE";
  FieldOptions_OptionTargetType[FieldOptions_OptionTargetType["TARGET_TYPE_FIELD"] = 4] = "TARGET_TYPE_FIELD";
  FieldOptions_OptionTargetType[FieldOptions_OptionTargetType["TARGET_TYPE_ONEOF"] = 5] = "TARGET_TYPE_ONEOF";
  FieldOptions_OptionTargetType[FieldOptions_OptionTargetType["TARGET_TYPE_ENUM"] = 6] = "TARGET_TYPE_ENUM";
  FieldOptions_OptionTargetType[FieldOptions_OptionTargetType["TARGET_TYPE_ENUM_ENTRY"] = 7] = "TARGET_TYPE_ENUM_ENTRY";
  FieldOptions_OptionTargetType[FieldOptions_OptionTargetType["TARGET_TYPE_SERVICE"] = 8] = "TARGET_TYPE_SERVICE";
  FieldOptions_OptionTargetType[FieldOptions_OptionTargetType["TARGET_TYPE_METHOD"] = 9] = "TARGET_TYPE_METHOD";
})(FieldOptions_OptionTargetType || (FieldOptions_OptionTargetType = {}));
var MethodOptions_IdempotencyLevel;
(function(MethodOptions_IdempotencyLevel) {
  MethodOptions_IdempotencyLevel[MethodOptions_IdempotencyLevel["IDEMPOTENCY_UNKNOWN"] = 0] = "IDEMPOTENCY_UNKNOWN";
  MethodOptions_IdempotencyLevel[MethodOptions_IdempotencyLevel["NO_SIDE_EFFECTS"] = 1] = "NO_SIDE_EFFECTS";
  MethodOptions_IdempotencyLevel[MethodOptions_IdempotencyLevel["IDEMPOTENT"] = 2] = "IDEMPOTENT";
})(MethodOptions_IdempotencyLevel || (MethodOptions_IdempotencyLevel = {}));
var FeatureSet_VisibilityFeature_DefaultSymbolVisibility;
(function(FeatureSet_VisibilityFeature_DefaultSymbolVisibility) {
  FeatureSet_VisibilityFeature_DefaultSymbolVisibility[FeatureSet_VisibilityFeature_DefaultSymbolVisibility["DEFAULT_SYMBOL_VISIBILITY_UNKNOWN"] = 0] = "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN";
  FeatureSet_VisibilityFeature_DefaultSymbolVisibility[FeatureSet_VisibilityFeature_DefaultSymbolVisibility["EXPORT_ALL"] = 1] = "EXPORT_ALL";
  FeatureSet_VisibilityFeature_DefaultSymbolVisibility[FeatureSet_VisibilityFeature_DefaultSymbolVisibility["EXPORT_TOP_LEVEL"] = 2] = "EXPORT_TOP_LEVEL";
  FeatureSet_VisibilityFeature_DefaultSymbolVisibility[FeatureSet_VisibilityFeature_DefaultSymbolVisibility["LOCAL_ALL"] = 3] = "LOCAL_ALL";
  FeatureSet_VisibilityFeature_DefaultSymbolVisibility[FeatureSet_VisibilityFeature_DefaultSymbolVisibility["STRICT"] = 4] = "STRICT";
})(FeatureSet_VisibilityFeature_DefaultSymbolVisibility || (FeatureSet_VisibilityFeature_DefaultSymbolVisibility = {}));
var FeatureSet_ProtoLimitsFeature_EnforceProtoLimits;
(function(FeatureSet_ProtoLimitsFeature_EnforceProtoLimits) {
  FeatureSet_ProtoLimitsFeature_EnforceProtoLimits[FeatureSet_ProtoLimitsFeature_EnforceProtoLimits["PROTO_LIMITS_UNKNOWN"] = 0] = "PROTO_LIMITS_UNKNOWN";
  FeatureSet_ProtoLimitsFeature_EnforceProtoLimits[FeatureSet_ProtoLimitsFeature_EnforceProtoLimits["LEGACY_NO_EXPLICIT_LIMITS"] = 1] = "LEGACY_NO_EXPLICIT_LIMITS";
  FeatureSet_ProtoLimitsFeature_EnforceProtoLimits[FeatureSet_ProtoLimitsFeature_EnforceProtoLimits["PROTO_LIMITS2026"] = 2] = "PROTO_LIMITS2026";
})(FeatureSet_ProtoLimitsFeature_EnforceProtoLimits || (FeatureSet_ProtoLimitsFeature_EnforceProtoLimits = {}));
var FeatureSet_FieldPresence;
(function(FeatureSet_FieldPresence) {
  FeatureSet_FieldPresence[FeatureSet_FieldPresence["FIELD_PRESENCE_UNKNOWN"] = 0] = "FIELD_PRESENCE_UNKNOWN";
  FeatureSet_FieldPresence[FeatureSet_FieldPresence["EXPLICIT"] = 1] = "EXPLICIT";
  FeatureSet_FieldPresence[FeatureSet_FieldPresence["IMPLICIT"] = 2] = "IMPLICIT";
  FeatureSet_FieldPresence[FeatureSet_FieldPresence["LEGACY_REQUIRED"] = 3] = "LEGACY_REQUIRED";
})(FeatureSet_FieldPresence || (FeatureSet_FieldPresence = {}));
var FeatureSet_EnumType;
(function(FeatureSet_EnumType) {
  FeatureSet_EnumType[FeatureSet_EnumType["ENUM_TYPE_UNKNOWN"] = 0] = "ENUM_TYPE_UNKNOWN";
  FeatureSet_EnumType[FeatureSet_EnumType["OPEN"] = 1] = "OPEN";
  FeatureSet_EnumType[FeatureSet_EnumType["CLOSED"] = 2] = "CLOSED";
})(FeatureSet_EnumType || (FeatureSet_EnumType = {}));
var FeatureSet_RepeatedFieldEncoding;
(function(FeatureSet_RepeatedFieldEncoding) {
  FeatureSet_RepeatedFieldEncoding[FeatureSet_RepeatedFieldEncoding["REPEATED_FIELD_ENCODING_UNKNOWN"] = 0] = "REPEATED_FIELD_ENCODING_UNKNOWN";
  FeatureSet_RepeatedFieldEncoding[FeatureSet_RepeatedFieldEncoding["PACKED"] = 1] = "PACKED";
  FeatureSet_RepeatedFieldEncoding[FeatureSet_RepeatedFieldEncoding["EXPANDED"] = 2] = "EXPANDED";
})(FeatureSet_RepeatedFieldEncoding || (FeatureSet_RepeatedFieldEncoding = {}));
var FeatureSet_Utf8Validation;
(function(FeatureSet_Utf8Validation) {
  FeatureSet_Utf8Validation[FeatureSet_Utf8Validation["UTF8_VALIDATION_UNKNOWN"] = 0] = "UTF8_VALIDATION_UNKNOWN";
  FeatureSet_Utf8Validation[FeatureSet_Utf8Validation["VERIFY"] = 2] = "VERIFY";
  FeatureSet_Utf8Validation[FeatureSet_Utf8Validation["NONE"] = 3] = "NONE";
})(FeatureSet_Utf8Validation || (FeatureSet_Utf8Validation = {}));
var FeatureSet_MessageEncoding;
(function(FeatureSet_MessageEncoding) {
  FeatureSet_MessageEncoding[FeatureSet_MessageEncoding["MESSAGE_ENCODING_UNKNOWN"] = 0] = "MESSAGE_ENCODING_UNKNOWN";
  FeatureSet_MessageEncoding[FeatureSet_MessageEncoding["LENGTH_PREFIXED"] = 1] = "LENGTH_PREFIXED";
  FeatureSet_MessageEncoding[FeatureSet_MessageEncoding["DELIMITED"] = 2] = "DELIMITED";
})(FeatureSet_MessageEncoding || (FeatureSet_MessageEncoding = {}));
var FeatureSet_JsonFormat;
(function(FeatureSet_JsonFormat) {
  FeatureSet_JsonFormat[FeatureSet_JsonFormat["JSON_FORMAT_UNKNOWN"] = 0] = "JSON_FORMAT_UNKNOWN";
  FeatureSet_JsonFormat[FeatureSet_JsonFormat["ALLOW"] = 1] = "ALLOW";
  FeatureSet_JsonFormat[FeatureSet_JsonFormat["LEGACY_BEST_EFFORT"] = 2] = "LEGACY_BEST_EFFORT";
})(FeatureSet_JsonFormat || (FeatureSet_JsonFormat = {}));
var FeatureSet_EnforceNamingStyle;
(function(FeatureSet_EnforceNamingStyle) {
  FeatureSet_EnforceNamingStyle[FeatureSet_EnforceNamingStyle["ENFORCE_NAMING_STYLE_UNKNOWN"] = 0] = "ENFORCE_NAMING_STYLE_UNKNOWN";
  FeatureSet_EnforceNamingStyle[FeatureSet_EnforceNamingStyle["STYLE2024"] = 1] = "STYLE2024";
  FeatureSet_EnforceNamingStyle[FeatureSet_EnforceNamingStyle["STYLE_LEGACY"] = 2] = "STYLE_LEGACY";
  FeatureSet_EnforceNamingStyle[FeatureSet_EnforceNamingStyle["STYLE2026"] = 3] = "STYLE2026";
})(FeatureSet_EnforceNamingStyle || (FeatureSet_EnforceNamingStyle = {}));
var GeneratedCodeInfo_Annotation_Semantic;
(function(GeneratedCodeInfo_Annotation_Semantic) {
  GeneratedCodeInfo_Annotation_Semantic[GeneratedCodeInfo_Annotation_Semantic["NONE"] = 0] = "NONE";
  GeneratedCodeInfo_Annotation_Semantic[GeneratedCodeInfo_Annotation_Semantic["SET"] = 1] = "SET";
  GeneratedCodeInfo_Annotation_Semantic[GeneratedCodeInfo_Annotation_Semantic["ALIAS"] = 2] = "ALIAS";
})(GeneratedCodeInfo_Annotation_Semantic || (GeneratedCodeInfo_Annotation_Semantic = {}));
var Edition;
(function(Edition) {
  Edition[Edition["EDITION_UNKNOWN"] = 0] = "EDITION_UNKNOWN";
  Edition[Edition["EDITION_LEGACY"] = 900] = "EDITION_LEGACY";
  Edition[Edition["EDITION_PROTO2"] = 998] = "EDITION_PROTO2";
  Edition[Edition["EDITION_PROTO3"] = 999] = "EDITION_PROTO3";
  Edition[Edition["EDITION_2023"] = 1000] = "EDITION_2023";
  Edition[Edition["EDITION_2024"] = 1001] = "EDITION_2024";
  Edition[Edition["EDITION_2026"] = 1002] = "EDITION_2026";
  Edition[Edition["EDITION_UNSTABLE"] = 9999] = "EDITION_UNSTABLE";
  Edition[Edition["EDITION_1_TEST_ONLY"] = 1] = "EDITION_1_TEST_ONLY";
  Edition[Edition["EDITION_2_TEST_ONLY"] = 2] = "EDITION_2_TEST_ONLY";
  Edition[Edition["EDITION_99997_TEST_ONLY"] = 99997] = "EDITION_99997_TEST_ONLY";
  Edition[Edition["EDITION_99998_TEST_ONLY"] = 99998] = "EDITION_99998_TEST_ONLY";
  Edition[Edition["EDITION_99999_TEST_ONLY"] = 99999] = "EDITION_99999_TEST_ONLY";
  Edition[Edition["EDITION_MAX"] = 2147483647] = "EDITION_MAX";
})(Edition || (Edition = {}));
var SymbolVisibility;
(function(SymbolVisibility) {
  SymbolVisibility[SymbolVisibility["VISIBILITY_UNSET"] = 0] = "VISIBILITY_UNSET";
  SymbolVisibility[SymbolVisibility["VISIBILITY_LOCAL"] = 1] = "VISIBILITY_LOCAL";
  SymbolVisibility[SymbolVisibility["VISIBILITY_EXPORT"] = 2] = "VISIBILITY_EXPORT";
})(SymbolVisibility || (SymbolVisibility = {}));

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/from-binary.js
function makeReadContext(options) {
  return Object.assign(Object.assign({ readUnknownFields: true, recursionLimit: 100 }, options), { depth: 0 });
}
function fromBinary(schema, bytes, options) {
  const message = create(schema);
  compiledReader(schema).read(message, new BinaryReader(bytes), makeReadContext(options), bytes.byteLength);
  return message;
}
var compiledReaders = new WeakMap;
function compiledReader(desc) {
  let compiled = compiledReaders.get(desc);
  if (compiled === undefined) {
    compiled = compileMessage(desc);
  }
  return compiled;
}
function compileMessage(desc) {
  const descString = String(desc);
  const fieldReaders = new Map;
  const compiled = {
    read: compileMessageReader(descString, fieldReaders),
    readGroup: compileGroupReader(descString, fieldReaders)
  };
  compiledReaders.set(desc, compiled);
  for (const field of desc.fields) {
    fieldReaders.set(field.number, compileFieldReader(field));
  }
  return compiled;
}
function compileMessageReader(descString, fieldReaders) {
  return (message, reader, ctx, length) => {
    var _a;
    if (++ctx.depth > ctx.recursionLimit) {
      throw new Error(`cannot decode ${descString} from binary: maximum recursion depth of ${ctx.recursionLimit} reached`);
    }
    const end = reader.pos + length;
    const unknownFields = (_a = message.$unknown) !== null && _a !== undefined ? _a : [];
    while (reader.pos < end) {
      const [fieldNo, wireType] = reader.tag();
      const fieldReader = fieldReaders.get(fieldNo);
      if (fieldReader === undefined) {
        const data = reader.skip(wireType, fieldNo, ctx.recursionLimit - ctx.depth);
        if (ctx.readUnknownFields) {
          unknownFields.push({ no: fieldNo, wireType, data });
        }
        continue;
      }
      fieldReader(message, reader, ctx, wireType);
    }
    if (unknownFields.length > 0) {
      message.$unknown = unknownFields;
    }
    ctx.depth--;
  };
}
function compileGroupReader(descString, fieldReaders) {
  return (message, reader, ctx, fieldNo) => {
    var _a;
    if (++ctx.depth > ctx.recursionLimit) {
      throw new Error(`cannot decode ${descString} from binary: maximum recursion depth of ${ctx.recursionLimit} reached`);
    }
    let recordFieldNo;
    let wireType;
    const unknownFields = (_a = message.$unknown) !== null && _a !== undefined ? _a : [];
    while (reader.pos < reader.len) {
      [recordFieldNo, wireType] = reader.tag();
      if (wireType == WireType.EndGroup) {
        break;
      }
      const fieldReader = fieldReaders.get(recordFieldNo);
      if (fieldReader === undefined) {
        const data = reader.skip(wireType, recordFieldNo, ctx.recursionLimit - ctx.depth);
        if (ctx.readUnknownFields) {
          unknownFields.push({ no: recordFieldNo, wireType, data });
        }
        continue;
      }
      fieldReader(message, reader, ctx, wireType);
    }
    if (wireType != WireType.EndGroup || recordFieldNo !== fieldNo) {
      throw new Error("invalid end group tag");
    }
    if (unknownFields.length > 0) {
      message.$unknown = unknownFields;
    }
    ctx.depth--;
  };
}
function readField(message, reader, field, wireType, ctx) {
  compileFieldReader(field)(message[unsafeLocal], reader, ctx, wireType);
}
function compileFieldReader(field) {
  switch (field.fieldKind) {
    case "scalar":
      return compileScalarFieldReader(field);
    case "enum":
      return compileEnumFieldReader(field);
    case "message":
      return compileMessageFieldReader(field);
    case "list":
      return compileListFieldReader(field);
    case "map":
      return compileMapFieldReader(field);
  }
}
function compileScalarFieldReader(field) {
  const readScalar = compileScalarReader(field.scalar, field.utf8Validation, field.longAsString);
  const localName = field.localName;
  if (field.oneof) {
    const oneofLocalName = field.oneof.localName;
    return (message, reader) => {
      message[oneofLocalName] = {
        case: localName,
        value: readScalar(reader)
      };
    };
  }
  return (message, reader) => {
    message[localName] = readScalar(reader);
  };
}
function compileEnumFieldReader(field) {
  var _a;
  const localName = field.localName;
  const oneofLocalName = (_a = field.oneof) === null || _a === undefined ? undefined : _a.localName;
  if (field.enum.open) {
    if (oneofLocalName !== undefined) {
      return (message, reader) => {
        message[oneofLocalName] = { case: localName, value: reader.int32() };
      };
    }
    return (message, reader) => {
      message[localName] = reader.int32();
    };
  }
  const values = field.enum.values;
  const fieldNo = field.number;
  return (message, reader, ctx, wireType) => {
    var _a;
    const val = reader.int32();
    if (values.some((v) => v.number === val)) {
      if (oneofLocalName !== undefined) {
        message[oneofLocalName] = { case: localName, value: val };
      } else {
        message[localName] = val;
      }
    } else if (ctx.readUnknownFields) {
      const bytes = [];
      varint32write(val, bytes);
      const unknownFields = (_a = message.$unknown) !== null && _a !== undefined ? _a : [];
      unknownFields.push({
        no: fieldNo,
        wireType,
        data: new Uint8Array(bytes)
      });
      message.$unknown = unknownFields;
    }
  };
}
function compileMessageFieldReader(field) {
  const localName = field.localName;
  const { toMessage, toLocal } = localMessageMapper(field);
  const readChild = compileChildReader(field);
  if (field.oneof) {
    const oneofLocalName = field.oneof.localName;
    return (message, reader, ctx) => {
      const oneof = message[oneofLocalName];
      const child = toMessage(oneof.case === localName ? oneof.value : undefined);
      readChild(child, reader, ctx);
      message[oneofLocalName] = { case: localName, value: toLocal(child) };
    };
  }
  return (message, reader, ctx) => {
    const child = toMessage(message[localName]);
    readChild(child, reader, ctx);
    message[localName] = toLocal(child);
  };
}
function compileChildReader(field) {
  const compiledChild = compiledReader(field.message);
  if (field.delimitedEncoding) {
    const fieldNo = field.number;
    return (child, reader, ctx) => compiledChild.readGroup(child, reader, ctx, fieldNo);
  }
  return (child, reader, ctx) => compiledChild.read(child, reader, ctx, reader.uint32());
}
function compileListFieldReader(field) {
  const localName = field.localName;
  if (field.listKind == "message") {
    const { toMessage, toLocal } = localMessageMapper(field);
    const readChild = compileChildReader(field);
    return (message, reader, ctx) => {
      const child = toMessage(undefined);
      readChild(child, reader, ctx);
      message[localName].push(toLocal(child));
    };
  }
  const scalarType = field.listKind == "enum" ? ScalarType.INT32 : field.scalar;
  const longAsString = field.listKind == "scalar" ? field.longAsString : false;
  const readScalar = compileScalarReader(scalarType, field.utf8Validation, longAsString);
  const packedPossible = scalarType != ScalarType.STRING && scalarType != ScalarType.BYTES;
  return (message, reader, ctx, wireType) => {
    const items = message[localName];
    if (wireType == WireType.LengthDelimited && packedPossible) {
      const end = reader.uint32() + reader.pos;
      while (reader.pos < end) {
        items.push(readScalar(reader));
      }
    } else {
      items.push(readScalar(reader));
    }
  };
}
function compileMapFieldReader(field) {
  const localName = field.localName;
  const readKey = compileScalarReader(field.mapKey, field.utf8Validation, false);
  const keyZero = scalarZeroValue(field.mapKey, false);
  let readValue;
  let valueDefault;
  switch (field.mapKind) {
    case "scalar": {
      const scalar = field.scalar;
      const readScalar = compileScalarReader(scalar, field.utf8Validation, false);
      readValue = (reader) => readScalar(reader);
      if (scalar == ScalarType.BYTES) {
        valueDefault = () => new Uint8Array(0);
      } else {
        const zero = scalarZeroValue(scalar, false);
        valueDefault = () => zero;
      }
      break;
    }
    case "enum": {
      const zero = field.enum.values[0].number;
      readValue = (reader) => reader.int32();
      valueDefault = () => zero;
      break;
    }
    case "message": {
      const { toMessage, toLocal } = localMessageMapper(field);
      const readChild = compiledReader(field.message).read;
      readValue = (reader, ctx, existing) => {
        const child = toMessage(existing);
        readChild(child, reader, ctx, reader.uint32());
        return toLocal(child);
      };
      valueDefault = () => toLocal(toMessage(undefined));
      break;
    }
  }
  return (message, reader, ctx) => {
    const record = message[localName];
    let key;
    let val;
    const len = reader.uint32();
    const end = reader.pos + len;
    while (reader.pos < end) {
      const [fieldNo, wireType] = reader.tag();
      switch (fieldNo) {
        case 1:
          key = readKey(reader);
          break;
        case 2:
          val = readValue(reader, ctx, val);
          break;
        default:
          reader.skip(wireType, fieldNo, ctx.recursionLimit - ctx.depth);
      }
    }
    if (key === undefined) {
      key = keyZero;
    }
    if (val === undefined) {
      val = valueDefault();
    }
    setOwn(record, key, val);
  };
}
function compileScalarReader(type, utf8Validation, longAsString) {
  switch (type) {
    case ScalarType.STRING:
      return (reader) => reader.string(utf8Validation);
    case ScalarType.BOOL:
      return (reader) => reader.bool();
    case ScalarType.DOUBLE:
      return (reader) => reader.double();
    case ScalarType.FLOAT:
      return (reader) => reader.float();
    case ScalarType.INT32:
      return (reader) => reader.int32();
    case ScalarType.INT64:
      if (longAsString) {
        return (reader) => String(reader.int64());
      }
      return (reader) => reader.int64();
    case ScalarType.UINT64:
      if (longAsString) {
        return (reader) => String(reader.uint64());
      }
      return (reader) => reader.uint64();
    case ScalarType.FIXED64:
      if (longAsString) {
        return (reader) => String(reader.fixed64());
      }
      return (reader) => reader.fixed64();
    case ScalarType.BYTES:
      return (reader) => reader.bytes();
    case ScalarType.FIXED32:
      return (reader) => reader.fixed32();
    case ScalarType.SFIXED32:
      return (reader) => reader.sfixed32();
    case ScalarType.SFIXED64:
      if (longAsString) {
        return (reader) => String(reader.sfixed64());
      }
      return (reader) => reader.sfixed64();
    case ScalarType.SINT64:
      if (longAsString) {
        return (reader) => String(reader.sint64());
      }
      return (reader) => reader.sint64();
    case ScalarType.UINT32:
      return (reader) => reader.uint32();
    case ScalarType.SINT32:
      return (reader) => reader.sint32();
  }
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/codegenv2/file.js
function fileDesc(b64, imports) {
  var _a;
  const root = fromBinary(FileDescriptorProtoSchema, base64Decode(b64));
  root.messageType.forEach(restoreJsonNames);
  root.dependency = (_a = imports === null || imports === undefined ? undefined : imports.map((f) => f.proto.name)) !== null && _a !== undefined ? _a : [];
  const reg = createEmbeddedFileRegistry(root, (protoFileName) => imports === null || imports === undefined ? undefined : imports.find((f) => f.proto.name === protoFileName));
  return reg.getFile(root.name);
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/wkt/google/protobuf/timestamp_pb.js
var file_google_protobuf_timestamp = /* @__PURE__ */ fileDesc("Ch9nb29nbGUvcHJvdG9idWYvdGltZXN0YW1wLnByb3RvEg9nb29nbGUucHJvdG9idWYiKwoJVGltZXN0YW1wEg8KB3NlY29uZHMYASABKAMSDQoFbmFub3MYAiABKAVChQEKE2NvbS5nb29nbGUucHJvdG9idWZCDlRpbWVzdGFtcFByb3RvUAFaMmdvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL3RpbWVzdGFtcHBi+AEBogIDR1BCqgIeR29vZ2xlLlByb3RvYnVmLldlbGxLbm93blR5cGVzYgZwcm90bzM");

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/wkt/google/protobuf/any_pb.js
var file_google_protobuf_any = /* @__PURE__ */ fileDesc("Chlnb29nbGUvcHJvdG9idWYvYW55LnByb3RvEg9nb29nbGUucHJvdG9idWYiJgoDQW55EhAKCHR5cGVfdXJsGAEgASgJEg0KBXZhbHVlGAIgASgMQnYKE2NvbS5nb29nbGUucHJvdG9idWZCCEFueVByb3RvUAFaLGdvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL2FueXBiogIDR1BCqgIeR29vZ2xlLlByb3RvYnVmLldlbGxLbm93blR5cGVzYgZwcm90bzM");
var AnySchema = /* @__PURE__ */ messageDesc(file_google_protobuf_any, 0);

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/to-binary.js
var IMPLICIT4 = 2;
var LEGACY_REQUIRED2 = 3;
var writeDefaults = {
  writeUnknownFields: true
};
function makeWriteOptions(options) {
  return options ? Object.assign(Object.assign({}, writeDefaults), options) : writeDefaults;
}
function toBinary(schema, message, options) {
  const writer = new BinaryWriter;
  compiledWriter(schema)(writer, makeWriteOptions(options), message);
  return writer.finish();
}
var compiledWriters = new WeakMap;
function compiledWriter(desc) {
  let compiled = compiledWriters.get(desc);
  if (compiled === undefined) {
    compiled = compileMessage2(desc);
  }
  return compiled;
}
function compileMessage2(desc) {
  const typeName = desc.typeName;
  const sortedFields = desc.fields.concat().sort((a, b) => a.number - b.number);
  const foreignField = sortedFields[0];
  const fieldWriters = [];
  const compiled = (writer, opts, message) => {
    if (message.$typeName !== typeName && foreignField !== undefined) {
      throw new FieldError(foreignField, `cannot use ${foreignField} with message ${message.$typeName}`, "ForeignFieldError");
    }
    for (let i = 0;i < fieldWriters.length; i++) {
      fieldWriters[i](writer, opts, message);
    }
    const unknown = message.$unknown;
    if (unknown !== undefined && opts.writeUnknownFields) {
      for (let i = 0;i < unknown.length; i++) {
        const { no, wireType, data } = unknown[i];
        writer.tag(no, wireType).raw(data);
      }
    }
  };
  compiledWriters.set(desc, compiled);
  for (const field of sortedFields) {
    fieldWriters.push(compileField(field));
  }
  return compiled;
}
function compileField(field) {
  switch (field.fieldKind) {
    case "message":
    case "scalar":
    case "enum":
      return compileSingularField(field);
    case "list":
      return compileListField(field);
    case "map":
      return compileMapField(field);
  }
}
function compileSingularField(field) {
  const writeValue = compileSingularValue(field);
  const localName = field.localName;
  if (field.oneof) {
    const oneofLocalName = field.oneof.localName;
    return (writer, opts, message) => {
      const oneof = message[oneofLocalName];
      if (oneof.case === localName) {
        writeValue(writer, opts, oneof.value);
      }
    };
  }
  if (field.presence != IMPLICIT4) {
    const requiredError = field.presence == LEGACY_REQUIRED2 ? `cannot encode ${field} to binary: required field not set` : undefined;
    return (writer, opts, message) => {
      const value = message[localName];
      if (value !== undefined && Object.prototype.hasOwnProperty.call(message, localName)) {
        writeValue(writer, opts, value);
      } else if (requiredError !== undefined) {
        throw new Error(requiredError);
      }
    };
  }
  if (field.fieldKind == "enum") {
    const zero = field.enum.values[0].number;
    return (writer, opts, message) => {
      const value = message[localName];
      if (value !== zero) {
        writeValue(writer, opts, value);
      }
    };
  }
  switch (field.scalar) {
    case ScalarType.BOOL:
      return (writer, opts, message) => {
        const value = message[localName];
        if (value !== false) {
          writeValue(writer, opts, value);
        }
      };
    case ScalarType.STRING:
      return (writer, opts, message) => {
        const value = message[localName];
        if (value !== "") {
          writeValue(writer, opts, value);
        }
      };
    case ScalarType.BYTES:
      return (writer, opts, message) => {
        const value = message[localName];
        if (!(value instanceof Uint8Array) || value.byteLength > 0) {
          writeValue(writer, opts, value);
        }
      };
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      return (writer, opts, message) => {
        const value = message[localName];
        if (!Object.is(value, 0)) {
          writeValue(writer, opts, value);
        }
      };
    default:
      return (writer, opts, message) => {
        const value = message[localName];
        if (value != 0) {
          writeValue(writer, opts, value);
        }
      };
  }
}
function compileSingularValue(field) {
  switch (field.fieldKind) {
    case "message": {
      const { toMessage } = localMessageMapper(field);
      const writeChild = compileChildWriter(field);
      return (writer, opts, value) => {
        writeChild(writer, opts, toMessage(value));
      };
    }
    case "scalar":
    case "enum": {
      const scalarType = field.fieldKind == "enum" ? ScalarType.INT32 : field.scalar;
      const fieldNo = field.number;
      const wireType = writeTypeOfScalar(scalarType);
      const writeScalar = compileScalarValue(scalarType, field.parent.typeName, field.name);
      return (writer, opts, value) => {
        writer.tag(fieldNo, wireType);
        writeScalar(writer, value);
      };
    }
  }
}
function compileListField(field) {
  const localName = field.localName;
  const fieldNo = field.number;
  switch (field.listKind) {
    case "message": {
      const { toMessage } = localMessageMapper(field);
      const writeChild = compileChildWriter(field);
      return (writer, opts, message) => {
        const items = message[localName];
        for (let i = 0;i < items.length; i++) {
          writeChild(writer, opts, toMessage(items[i]));
        }
      };
    }
    case "scalar":
    case "enum": {
      const scalarType = field.listKind == "enum" ? ScalarType.INT32 : field.scalar;
      const writeScalar = compileScalarValue(scalarType, field.parent.typeName, field.name);
      if (field.packed) {
        return (writer, opts, message) => {
          const items = message[localName];
          if (items.length == 0) {
            return;
          }
          writer.tag(fieldNo, WireType.LengthDelimited).fork();
          for (let i = 0;i < items.length; i++) {
            writeScalar(writer, items[i]);
          }
          writer.join();
        };
      }
      const wireType = writeTypeOfScalar(scalarType);
      return (writer, opts, message) => {
        const items = message[localName];
        for (let i = 0;i < items.length; i++) {
          writer.tag(fieldNo, wireType);
          writeScalar(writer, items[i]);
        }
      };
    }
  }
}
function compileMapField(field) {
  const localName = field.localName;
  const fieldNo = field.number;
  const writeKey = compileMapKey(field);
  if (field.mapKind == "message") {
    const { toMessage } = localMessageMapper(field);
    const writeMessage = compiledWriter(field.message);
    return (writer, opts, message) => {
      const record = message[localName];
      const keys = Object.keys(record);
      for (let i = 0;i < keys.length; i++) {
        const key = keys[i];
        writer.tag(fieldNo, WireType.LengthDelimited).fork();
        writeKey(writer, key);
        writer.tag(2, WireType.LengthDelimited).fork();
        writeMessage(writer, opts, toMessage(record[key]));
        writer.join();
        writer.join();
      }
    };
  }
  const scalarType = field.mapKind == "enum" ? ScalarType.INT32 : field.scalar;
  const valueWireType = writeTypeOfScalar(scalarType);
  const writeScalar = compileScalarValue(scalarType, field.parent.typeName, field.name);
  return (writer, opts, message) => {
    const record = message[localName];
    const keys = Object.keys(record);
    for (let i = 0;i < keys.length; i++) {
      const key = keys[i];
      writer.tag(fieldNo, WireType.LengthDelimited).fork();
      writeKey(writer, key);
      writer.tag(2, valueWireType);
      writeScalar(writer, record[key]);
      writer.join();
    }
  };
}
function compileMapKey(field) {
  const wireType = writeTypeOfScalar(field.mapKey);
  const writeScalar = compileScalarValue(field.mapKey, field.parent.typeName, field.name);
  const convertKey = compileMapKeyConverter(field.mapKey);
  return (writer, key) => {
    writer.tag(1, wireType);
    writeScalar(writer, convertKey(key));
  };
}
function compileMapKeyConverter(type) {
  switch (type) {
    case ScalarType.STRING:
      return (key) => key;
    case ScalarType.BOOL:
      return (key) => key === "true" ? true : key === "false" ? false : key;
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
      return (key) => {
        try {
          return protoInt64.uParse(key);
        } catch (_a) {
          return key;
        }
      };
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return (key) => {
        try {
          return protoInt64.parse(key);
        } catch (_a) {
          return key;
        }
      };
    default:
      return (key) => {
        const n = Number.parseInt(key);
        return Number.isFinite(n) ? n : key;
      };
  }
}
function compileScalarValue(type, messageName, fieldName) {
  const writeScalar = compileScalarWrite(type);
  return (writer, value) => {
    try {
      writeScalar(writer, value);
    } catch (e) {
      if (e instanceof Error) {
        throw new Error(`cannot encode field ${messageName}.${fieldName} to binary: ${e.message}`);
      }
      throw e;
    }
  };
}
function compileScalarWrite(type) {
  switch (type) {
    case ScalarType.STRING:
      return (writer, value) => writer.string(value);
    case ScalarType.BOOL:
      return (writer, value) => writer.bool(value);
    case ScalarType.DOUBLE:
      return (writer, value) => writer.double(value);
    case ScalarType.FLOAT:
      return (writer, value) => writer.float(value);
    case ScalarType.INT32:
      return (writer, value) => writer.int32(value);
    case ScalarType.INT64:
      return (writer, value) => writer.int64(value);
    case ScalarType.UINT64:
      return (writer, value) => writer.uint64(value);
    case ScalarType.FIXED64:
      return (writer, value) => writer.fixed64(value);
    case ScalarType.BYTES:
      return (writer, value) => writer.bytes(value);
    case ScalarType.FIXED32:
      return (writer, value) => writer.fixed32(value);
    case ScalarType.SFIXED32:
      return (writer, value) => writer.sfixed32(value);
    case ScalarType.SFIXED64:
      return (writer, value) => writer.sfixed64(value);
    case ScalarType.SINT64:
      return (writer, value) => writer.sint64(value);
    case ScalarType.UINT32:
      return (writer, value) => writer.uint32(value);
    case ScalarType.SINT32:
      return (writer, value) => writer.sint32(value);
  }
}
function writeField(writer, opts, msg, field) {
  compileField(field)(writer, opts, msg[unsafeLocal]);
}
function compileChildWriter(field) {
  const fieldNo = field.number;
  const writeMessage = compiledWriter(field.message);
  if (field.delimitedEncoding) {
    return (writer, opts, child) => {
      writer.tag(fieldNo, WireType.StartGroup);
      writeMessage(writer, opts, child);
      writer.tag(fieldNo, WireType.EndGroup);
    };
  }
  return (writer, opts, child) => {
    writer.tag(fieldNo, WireType.LengthDelimited).fork();
    writeMessage(writer, opts, child);
    writer.join();
  };
}
function writeTypeOfScalar(type) {
  switch (type) {
    case ScalarType.BYTES:
    case ScalarType.STRING:
      return WireType.LengthDelimited;
    case ScalarType.DOUBLE:
    case ScalarType.FIXED64:
    case ScalarType.SFIXED64:
      return WireType.Bit64;
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
    case ScalarType.FLOAT:
      return WireType.Bit32;
    default:
      return WireType.Varint;
  }
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/wkt/any.js
function anyPack(schema, message, into) {
  let ret = false;
  if (!into) {
    into = create(AnySchema);
    ret = true;
  }
  into.value = toBinary(schema, message);
  into.typeUrl = typeNameToUrl(message.$typeName);
  return ret ? into : undefined;
}
function anyIs(any, descOrTypeName) {
  if (any.typeUrl === "") {
    return false;
  }
  const want = typeof descOrTypeName == "string" ? descOrTypeName : descOrTypeName.typeName;
  const got = typeUrlToName(any.typeUrl);
  return want === got;
}
function anyUnpack(any, registryOrMessageDesc) {
  if (any.typeUrl === "") {
    return;
  }
  const desc = registryOrMessageDesc.kind == "message" ? registryOrMessageDesc : registryOrMessageDesc.getMessage(typeUrlToName(any.typeUrl));
  if (!desc || !anyIs(any, desc)) {
    return;
  }
  return fromBinary(desc, any.value);
}
function typeNameToUrl(name) {
  return `type.googleapis.com/${name}`;
}
function typeUrlToName(url) {
  const slash = url.lastIndexOf("/");
  const name = slash >= 0 ? url.substring(slash + 1) : url;
  if (!name.length) {
    throw new Error(`invalid type url: ${url}`);
  }
  return name;
}

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/wkt/google/protobuf/struct_pb.js
var file_google_protobuf_struct = /* @__PURE__ */ fileDesc("Chxnb29nbGUvcHJvdG9idWYvc3RydWN0LnByb3RvEg9nb29nbGUucHJvdG9idWYihAEKBlN0cnVjdBIzCgZmaWVsZHMYASADKAsyIy5nb29nbGUucHJvdG9idWYuU3RydWN0LkZpZWxkc0VudHJ5GkUKC0ZpZWxkc0VudHJ5EgsKA2tleRgBIAEoCRIlCgV2YWx1ZRgCIAEoCzIWLmdvb2dsZS5wcm90b2J1Zi5WYWx1ZToCOAEi6gEKBVZhbHVlEjAKCm51bGxfdmFsdWUYASABKA4yGi5nb29nbGUucHJvdG9idWYuTnVsbFZhbHVlSAASFgoMbnVtYmVyX3ZhbHVlGAIgASgBSAASFgoMc3RyaW5nX3ZhbHVlGAMgASgJSAASFAoKYm9vbF92YWx1ZRgEIAEoCEgAEi8KDHN0cnVjdF92YWx1ZRgFIAEoCzIXLmdvb2dsZS5wcm90b2J1Zi5TdHJ1Y3RIABIwCgpsaXN0X3ZhbHVlGAYgASgLMhouZ29vZ2xlLnByb3RvYnVmLkxpc3RWYWx1ZUgAQgYKBGtpbmQiMwoJTGlzdFZhbHVlEiYKBnZhbHVlcxgBIAMoCzIWLmdvb2dsZS5wcm90b2J1Zi5WYWx1ZSobCglOdWxsVmFsdWUSDgoKTlVMTF9WQUxVRRAAQn8KE2NvbS5nb29nbGUucHJvdG9idWZCC1N0cnVjdFByb3RvUAFaL2dvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL3N0cnVjdHBi+AEBogIDR1BCqgIeR29vZ2xlLlByb3RvYnVmLldlbGxLbm93blR5cGVzYgZwcm90bzM");
var StructSchema = /* @__PURE__ */ messageDesc(file_google_protobuf_struct, 0);
var ValueSchema = /* @__PURE__ */ messageDesc(file_google_protobuf_struct, 1);
var ListValueSchema = /* @__PURE__ */ messageDesc(file_google_protobuf_struct, 2);
var NullValue;
(function(NullValue) {
  NullValue[NullValue["NULL_VALUE"] = 0] = "NULL_VALUE";
})(NullValue || (NullValue = {}));

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/extensions.js
function getExtension(message, extension, options) {
  assertExtendee(extension, message);
  const ufs = filterUnknownFields(message.$unknown, extension);
  const [container, field, get] = createExtensionContainer(extension);
  const ctx = makeReadContext(options);
  for (const uf of ufs) {
    readField(container, new BinaryReader(uf.data), field, uf.wireType, ctx);
  }
  return get();
}
function setExtension(message, extension, value) {
  var _a;
  assertExtendee(extension, message);
  const ufs = ((_a = message.$unknown) !== null && _a !== undefined ? _a : []).filter((uf) => uf.no !== extension.number);
  const [container, field] = createExtensionContainer(extension, value);
  const writer = new BinaryWriter;
  writeField(writer, { writeUnknownFields: true }, container, field);
  const reader = new BinaryReader(writer.finish());
  while (reader.pos < reader.len) {
    const [no, wireType] = reader.tag();
    const data = reader.skip(wireType, no);
    ufs.push({ no, wireType, data });
  }
  message.$unknown = ufs;
}
function filterUnknownFields(unknownFields, extension) {
  if (unknownFields === undefined)
    return [];
  if (extension.fieldKind === "enum" || extension.fieldKind === "scalar") {
    for (let i = unknownFields.length - 1;i >= 0; --i) {
      if (unknownFields[i].no == extension.number) {
        return [unknownFields[i]];
      }
    }
    return [];
  }
  return unknownFields.filter((uf) => uf.no === extension.number);
}
function createExtensionContainer(extension, value) {
  const localName = extension.typeName;
  const field = Object.assign(Object.assign({}, extension), { kind: "field", parent: extension.extendee, localName });
  const desc = Object.assign(Object.assign({}, extension.extendee), { fields: [field], members: [field], oneofs: [] });
  const container = create(desc, value !== undefined ? { [localName]: value } : undefined);
  return [
    reflect(desc, container),
    field,
    () => {
      const value = container[localName];
      if (value === undefined) {
        const desc = extension.message;
        if (isWrapperDesc(desc)) {
          return scalarZeroValue(desc.fields[0].scalar, desc.fields[0].longAsString);
        }
        return create(desc);
      }
      return value;
    }
  ];
}
function assertExtendee(extension, message) {
  if (extension.extendee.typeName != message.$typeName) {
    throw new Error(`extension ${extension.typeName} can only be applied to message ${extension.extendee.typeName}`);
  }
}
// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/wkt/json.js
var timestampMsMin = /* @__PURE__ */ Date.parse("0001-01-01T00:00:00Z");
var timestampMsMax = /* @__PURE__ */ Date.parse("9999-12-31T23:59:59Z");
var durationSecondsMin = -315576000000;
var durationSecondsMax = 315576000000;

// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/to-json.js
var LEGACY_REQUIRED3 = 3;
var IMPLICIT5 = 2;
var jsonWriteDefaults = {
  alwaysEmitImplicit: false,
  enumAsInteger: false,
  useProtoFieldName: false
};
function makeWriteOptions2(options) {
  return options ? Object.assign(Object.assign({}, jsonWriteDefaults), options) : jsonWriteDefaults;
}
function toJson(schema, message, options) {
  return compiledWriter2(schema)(makeWriteOptions2(options), message);
}
function toJsonString(schema, message, options) {
  var _a;
  const jsonValue = toJson(schema, message, options);
  return JSON.stringify(jsonValue, null, (_a = options === null || options === undefined ? undefined : options.prettySpaces) !== null && _a !== undefined ? _a : 0);
}
var compiledWriters2 = new WeakMap;
function compiledWriter2(desc) {
  let compiled = compiledWriters2.get(desc);
  if (compiled === undefined) {
    compiled = compileMessage3(desc);
  }
  return compiled;
}
function compileMessage3(desc) {
  const typeName = desc.typeName;
  const writeWkt = compileWkt(desc);
  if (writeWkt !== undefined) {
    const foreignField = desc.fields[0];
    const compiledWriter = (opts, message) => {
      if (message.$typeName !== typeName && foreignField !== undefined) {
        throw new FieldError(foreignField, `cannot use ${foreignField} with message ${message.$typeName}`, "ForeignFieldError");
      }
      return writeWkt(opts, message);
    };
    compiledWriters2.set(desc, compiledWriter);
    return compiledWriter;
  }
  const sortedFields = desc.fields.concat().sort((a, b) => a.number - b.number);
  const foreignField = sortedFields[0];
  const fieldWriters = [];
  const compiledWriter = (opts, message) => {
    if (message.$typeName !== typeName && foreignField !== undefined) {
      throw new FieldError(foreignField, `cannot use ${foreignField} with message ${message.$typeName}`, "ForeignFieldError");
    }
    const json = {};
    for (let i = 0;i < fieldWriters.length; i++) {
      fieldWriters[i](opts, message, json);
    }
    if (opts.registry) {
      writeExtensions(json, opts, opts.registry, message, desc);
    }
    return json;
  };
  compiledWriters2.set(desc, compiledWriter);
  for (const field of sortedFields) {
    const writeField = compileField2(field);
    fieldWriters.push(field.jsonName === "__proto__" || field.name === "__proto__" ? writeOwnKeys(writeField) : writeField);
  }
  return compiledWriter;
}
function writeOwnKeys(writeField) {
  return (opts, message, json) => {
    const tmp = Object.create(null);
    writeField(opts, message, tmp);
    for (const key of Object.keys(tmp)) {
      setOwn(json, key, tmp[key]);
    }
  };
}
function compileWkt(desc) {
  if (!desc.typeName.startsWith("google.protobuf.")) {
    return;
  }
  switch (desc.typeName) {
    case "google.protobuf.Any":
      return (opts, message) => anyToJson(message, opts);
    case "google.protobuf.Timestamp":
      return (opts, message) => timestampToJson(message);
    case "google.protobuf.Duration":
      return (opts, message) => durationToJson(message);
    case "google.protobuf.FieldMask":
      return (opts, message) => fieldMaskToJson(message);
    case "google.protobuf.Struct":
      return (opts, message) => structToJson(message);
    case "google.protobuf.Value":
      return (opts, message) => valueToJson(message);
    case "google.protobuf.ListValue":
      return (opts, message) => listValueToJson(message);
    default:
      if (isWrapperDesc(desc)) {
        const valueField = desc.fields[0];
        const localName = valueField.localName;
        const zero = scalarZeroValue(valueField.scalar, false);
        const writeScalar = compileScalarValue2(valueField);
        return (opts, message) => {
          const value = message[localName];
          return writeScalar(opts, value === undefined ? zero : value);
        };
      }
      return;
  }
}
function compileField2(field) {
  switch (field.fieldKind) {
    case "scalar":
    case "enum":
    case "message":
      return compileSingularField2(field);
    case "list":
    case "map": {
      const writeValue = field.fieldKind == "list" ? compileListValue(field) : compileMapValue(field);
      const protoName = field.name;
      const jsonKey = field.jsonName;
      const localName = field.localName;
      return (opts, message, json) => {
        const value = writeValue(opts, message[localName]);
        if (value !== undefined) {
          json[opts.useProtoFieldName ? protoName : jsonKey] = value;
        }
      };
    }
  }
}
function compileSingularField2(field) {
  const writeValue = compileSingularValue2(field);
  const protoName = field.name;
  const jsonKey = field.jsonName;
  const localName = field.localName;
  if (field.oneof) {
    const oneofLocalName = field.oneof.localName;
    return (opts, message, json) => {
      const oneof = message[oneofLocalName];
      if (oneof.case === localName) {
        json[opts.useProtoFieldName ? protoName : jsonKey] = writeValue(opts, oneof.value);
      }
    };
  }
  if (field.presence != IMPLICIT5) {
    const requiredError = field.presence == LEGACY_REQUIRED3 ? `cannot encode ${field} to JSON: required field not set` : undefined;
    return (opts, message, json) => {
      const value = message[localName];
      if (value !== undefined && Object.prototype.hasOwnProperty.call(message, localName)) {
        json[opts.useProtoFieldName ? protoName : jsonKey] = writeValue(opts, value);
      } else if (requiredError !== undefined) {
        throw new Error(requiredError);
      }
    };
  }
  if (field.fieldKind == "enum") {
    const zero = field.enum.values[0].number;
    return (opts, message, json) => {
      const value = message[localName];
      if (value !== zero || opts.alwaysEmitImplicit) {
        json[opts.useProtoFieldName ? protoName : jsonKey] = writeValue(opts, value);
      }
    };
  }
  switch (field.scalar) {
    case ScalarType.BOOL:
      return (opts, message, json) => {
        const value = message[localName];
        if (value !== false || opts.alwaysEmitImplicit) {
          json[opts.useProtoFieldName ? protoName : jsonKey] = writeValue(opts, value);
        }
      };
    case ScalarType.STRING:
      return (opts, message, json) => {
        const value = message[localName];
        if (value !== "" || opts.alwaysEmitImplicit) {
          json[opts.useProtoFieldName ? protoName : jsonKey] = writeValue(opts, value);
        }
      };
    case ScalarType.BYTES:
      return (opts, message, json) => {
        const value = message[localName];
        if (!(value instanceof Uint8Array) || value.byteLength > 0 || opts.alwaysEmitImplicit) {
          json[opts.useProtoFieldName ? protoName : jsonKey] = writeValue(opts, value);
        }
      };
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      return (opts, message, json) => {
        const value = message[localName];
        if (!Object.is(value, 0) || opts.alwaysEmitImplicit) {
          json[opts.useProtoFieldName ? protoName : jsonKey] = writeValue(opts, value);
        }
      };
    default:
      return (opts, message, json) => {
        const value = message[localName];
        if (value != 0 || opts.alwaysEmitImplicit) {
          json[opts.useProtoFieldName ? protoName : jsonKey] = writeValue(opts, value);
        }
      };
  }
}
function compileFieldValue(field) {
  switch (field.fieldKind) {
    case "scalar":
    case "enum":
    case "message":
      return compileSingularValue2(field);
    case "list":
      return compileListValue(field);
    case "map":
      return compileMapValue(field);
  }
}
function compileSingularValue2(field) {
  switch (field.fieldKind) {
    case "scalar":
      return compileScalarValue2(field);
    case "enum":
      return compileEnumValue(field);
    case "message":
      return compileMessageValue(field);
  }
}
function compileMessageValue(field) {
  const { toMessage } = localMessageMapper(field);
  const writeMessage = compiledWriter2(field.message);
  return (opts, value) => writeMessage(opts, toMessage(value));
}
function compileListValue(field) {
  const writeItem = compileListItemValue(field);
  return (opts, value) => {
    const items = value;
    if (items.length == 0 && !opts.alwaysEmitImplicit) {
      return;
    }
    const jsonArray = [];
    for (let i = 0;i < items.length; i++) {
      jsonArray.push(writeItem(opts, items[i]));
    }
    return jsonArray;
  };
}
function compileListItemValue(field) {
  switch (field.listKind) {
    case "scalar":
      return compileScalarValue2(field);
    case "enum":
      return compileEnumValue(field);
    case "message":
      return compileMessageValue(field);
  }
}
function compileMapValue(field) {
  const writeMapValue = compileMapEntryValue(field);
  return (opts, value) => {
    const record = value;
    const keys = Object.keys(record);
    if (keys.length == 0 && !opts.alwaysEmitImplicit) {
      return;
    }
    const jsonObject = {};
    for (let i = 0;i < keys.length; i++) {
      const key = keys[i];
      setOwn(jsonObject, key, writeMapValue(opts, record[key]));
    }
    return jsonObject;
  };
}
function compileMapEntryValue(field) {
  switch (field.mapKind) {
    case "scalar":
      return compileScalarValue2(field);
    case "enum":
      return compileEnumValue(field);
    case "message":
      return compileMessageValue(field);
  }
}
function compileEnumValue(field) {
  const desc = field.enum;
  if (desc.typeName == "google.protobuf.NullValue") {
    return (opts, value) => {
      if (typeof value != "number") {
        throw errorEnumValue(desc, value);
      }
      return null;
    };
  }
  return (opts, value) => {
    var _a, _b;
    if (typeof value != "number") {
      throw errorEnumValue(desc, value);
    }
    if (opts.enumAsInteger) {
      return value;
    }
    return (_b = (_a = desc.value[value]) === null || _a === undefined ? undefined : _a.jsonName) !== null && _b !== undefined ? _b : value;
  };
}
function errorEnumValue(desc, value) {
  return new Error(`cannot encode ${desc} to JSON: expected number, got ${formatVal(value)}`);
}
function compileScalarValue2(field) {
  switch (field.scalar) {
    case ScalarType.INT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
      return (opts, value) => {
        if (typeof value != "number") {
          throw errorScalarValue(field, value);
        }
        return value;
      };
    case ScalarType.FLOAT:
    case ScalarType.DOUBLE:
      return (opts, value) => {
        if (typeof value != "number") {
          throw errorScalarValue(field, value);
        }
        if (Number.isNaN(value))
          return "NaN";
        if (value === Number.POSITIVE_INFINITY)
          return "Infinity";
        if (value === Number.NEGATIVE_INFINITY)
          return "-Infinity";
        return value;
      };
    case ScalarType.STRING:
      return (opts, value) => {
        if (typeof value != "string") {
          throw errorScalarValue(field, value);
        }
        return value;
      };
    case ScalarType.BOOL:
      return (opts, value) => {
        if (typeof value != "boolean") {
          throw errorScalarValue(field, value);
        }
        return value;
      };
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return (opts, value) => {
        if (typeof value == "bigint" || typeof value == "string" || typeof value == "number" && Number.isInteger(value)) {
          return value.toString();
        }
        throw errorScalarValue(field, value);
      };
    case ScalarType.BYTES:
      return (opts, value) => {
        if (value instanceof Uint8Array) {
          return base64Encode(value);
        }
        throw errorScalarValue(field, value);
      };
  }
}
function errorScalarValue(field, value) {
  var _a;
  return new Error(`cannot encode ${field} to JSON: ${(_a = checkField(field, value)) === null || _a === undefined ? undefined : _a.message}`);
}
function writeExtensions(json, opts, registry, message, desc) {
  const unknown = message.$unknown;
  if (unknown === undefined) {
    return;
  }
  const tagSeen = new Set;
  for (let i = 0;i < unknown.length; i++) {
    const { no } = unknown[i];
    if (!tagSeen.has(no)) {
      tagSeen.add(no);
      const extension = registry.getExtensionFor(desc, no);
      if (!extension) {
        continue;
      }
      const value = getExtension(message, extension);
      const [container, field] = createExtensionContainer(extension, value);
      const local = container[unsafeLocal];
      const jsonValue = compileFieldValue(field)(opts, local[field.localName]);
      if (jsonValue !== undefined) {
        json[extension.jsonName] = jsonValue;
      }
    }
  }
}
function anyToJson(val, opts) {
  if (val.typeUrl === "") {
    return {};
  }
  const { registry } = opts;
  let message;
  let desc;
  if (registry) {
    message = anyUnpack(val, registry);
    if (message) {
      desc = registry.getMessage(message.$typeName);
    }
  }
  if (!desc || !message) {
    throw new Error(`cannot encode message ${val.$typeName} to JSON: "${val.typeUrl}" is not in the type registry`);
  }
  const json = hasCustomJsonRepresentation(desc) ? {
    value: compiledWriter2(desc)(opts, message)
  } : compiledWriter2(desc)(opts, message);
  json["@type"] = val.typeUrl;
  return json;
}
function durationToJson(val) {
  const seconds = Number(val.seconds);
  const nanos = val.nanos;
  if (seconds > durationSecondsMax || seconds < durationSecondsMin) {
    throw new Error(`cannot encode message ${val.$typeName} to JSON: value out of range`);
  }
  if (seconds > 0 && nanos < 0 || seconds < 0 && nanos > 0) {
    throw new Error(`cannot encode message ${val.$typeName} to JSON: nanos sign must match seconds sign`);
  }
  let text = val.seconds.toString();
  if (nanos !== 0) {
    let nanosStr = Math.abs(nanos).toString();
    nanosStr = "0".repeat(9 - nanosStr.length) + nanosStr;
    if (nanosStr.substring(3) === "000000") {
      nanosStr = nanosStr.substring(0, 3);
    } else if (nanosStr.substring(6) === "000") {
      nanosStr = nanosStr.substring(0, 6);
    }
    text += "." + nanosStr;
    if (nanos < 0 && seconds == 0) {
      text = "-" + text;
    }
  }
  return text + "s";
}
function fieldMaskToJson(val) {
  return val.paths.map((p) => {
    if (protoSnakeCase(protoCamelCase(p)) !== p) {
      throw new Error(`cannot encode message ${val.$typeName} to JSON: lowerCamelCase of path name "${p}" is irreversible`);
    }
    return protoCamelCase(p);
  }).join(",");
}
function structToJson(val) {
  const json = {};
  const keys = Object.keys(val.fields);
  for (let i = 0;i < keys.length; i++) {
    const key = keys[i];
    setOwn(json, key, valueToJson(val.fields[key]));
  }
  return json;
}
function valueToJson(val) {
  switch (val.kind.case) {
    case "nullValue":
      return null;
    case "numberValue":
      if (!Number.isFinite(val.kind.value)) {
        throw new Error(`${val.$typeName} cannot be NaN or Infinity`);
      }
      return val.kind.value;
    case "boolValue":
      return val.kind.value;
    case "stringValue":
      return val.kind.value;
    case "structValue":
      return structToJson(val.kind.value);
    case "listValue":
      return listValueToJson(val.kind.value);
    default:
      throw new Error(`${val.$typeName} must have a value`);
  }
}
function listValueToJson(val) {
  return val.values.map(valueToJson);
}
function timestampToJson(val) {
  const ms = Number(val.seconds) * 1000;
  if (ms < timestampMsMin || ms > timestampMsMax) {
    throw new Error(`cannot encode message ${val.$typeName} to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
  }
  if (val.nanos < 0) {
    throw new Error(`cannot encode message ${val.$typeName} to JSON: nanos must not be negative`);
  }
  if (val.nanos > 999999999) {
    throw new Error(`cannot encode message ${val.$typeName} to JSON: nanos must not be greater than 999999999`);
  }
  let z = "Z";
  if (val.nanos > 0) {
    const nanosStr = (val.nanos + 1e9).toString().substring(1);
    if (nanosStr.substring(3) === "000000") {
      z = "." + nanosStr.substring(0, 3) + "Z";
    } else if (nanosStr.substring(6) === "000") {
      z = "." + nanosStr.substring(0, 6) + "Z";
    } else {
      z = "." + nanosStr + "Z";
    }
  }
  return new Date(ms).toISOString().replace(".000Z", z);
}
// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/from-json.js
var IMPLICIT6 = 2;
function makeReadContext2(options) {
  return Object.assign(Object.assign({ ignoreUnknownFields: false, recursionLimit: 100 }, options), { depth: 0 });
}
function fromJsonString(schema, json, options) {
  return fromJson(schema, parseJsonString(json, schema.typeName), options);
}
function fromJson(schema, json, options) {
  const message = create(schema);
  readMessage(schema, message, json, options);
  return message;
}
function readMessage(schema, message, json, options) {
  try {
    compiledReader2(schema)(message, json, makeReadContext2(options));
  } catch (e) {
    if (isFieldError(e)) {
      throw new Error(`cannot decode ${e.field()} from JSON: ${e.message}`, {
        cause: e
      });
    }
    throw e;
  }
}
var compiledReaders2 = new WeakMap;
function compiledReader2(desc) {
  let compiled = compiledReaders2.get(desc);
  if (compiled === undefined) {
    compiled = compileMessage4(desc);
  }
  return compiled;
}
function compileMessage4(desc) {
  const descString = String(desc);
  const readWkt = compileWkt2(desc);
  if (readWkt !== undefined) {
    const compiled = (message, json, ctx) => {
      if (++ctx.depth > ctx.recursionLimit) {
        throw new Error(`cannot decode ${descString} from JSON: maximum recursion depth of ${ctx.recursionLimit} reached`);
      }
      readWkt(message, json, ctx);
      ctx.depth--;
    };
    compiledReaders2.set(desc, compiled);
    return compiled;
  }
  const typeName = desc.typeName;
  const fieldsByJsonKey = new Map;
  const compiled = (message, json, ctx) => {
    var _a;
    if (++ctx.depth > ctx.recursionLimit) {
      throw new Error(`cannot decode ${descString} from JSON: maximum recursion depth of ${ctx.recursionLimit} reached`);
    }
    if (json == null || Array.isArray(json) || typeof json != "object") {
      throw new Error(`cannot decode ${descString} from JSON: ${formatVal(json)}`);
    }
    const oneofSeen = new Map;
    const fieldSeen = new Set;
    const jsonKeys = Object.keys(json);
    for (let i = 0;i < jsonKeys.length; i++) {
      const jsonKey = jsonKeys[i];
      const jsonValue = json[jsonKey];
      const entry = fieldsByJsonKey.get(jsonKey);
      if (entry !== undefined) {
        const field = entry.field;
        if (fieldSeen.has(field)) {
          throw new FieldError(field, "set multiple times");
        }
        fieldSeen.add(field);
        if (entry.oneofScalarNullSkip && jsonValue === null) {
          continue;
        }
        if (entry.oneof) {
          const seen = oneofSeen.get(entry.oneof);
          if (seen !== undefined) {
            throw new FieldError(entry.oneof, `oneof set multiple times by ${seen.name} and ${field.name}`);
          }
          oneofSeen.set(entry.oneof, field);
        }
        entry.read(message, jsonValue, ctx);
      } else {
        const extension = jsonKey.startsWith("[") && jsonKey.endsWith("]") ? (_a = ctx.registry) === null || _a === undefined ? undefined : _a.getExtension(jsonKey.substring(1, jsonKey.length - 1)) : undefined;
        if ((extension === null || extension === undefined ? undefined : extension.extendee.typeName) == typeName) {
          const [container, field, get] = createExtensionContainer(extension);
          compileFieldReader2(field)(container[unsafeLocal], jsonValue, ctx);
          setExtension(message, extension, get());
        }
        if (extension === undefined && !ctx.ignoreUnknownFields) {
          throw new Error(`cannot decode ${descString} from JSON: key "${jsonKey}" is unknown`);
        }
      }
    }
    ctx.depth--;
  };
  compiledReaders2.set(desc, compiled);
  for (const field of desc.fields) {
    const entry = {
      read: compileFieldReader2(field),
      field,
      oneof: field.oneof,
      oneofScalarNullSkip: field.oneof !== undefined && field.fieldKind == "scalar"
    };
    fieldsByJsonKey.set(field.name, entry).set(field.jsonName, entry);
  }
  return compiled;
}
function compileWkt2(desc) {
  if (!desc.typeName.startsWith("google.protobuf.")) {
    return;
  }
  switch (desc.typeName) {
    case "google.protobuf.Any":
      return (message, json, ctx) => anyFromJson(message, json, ctx);
    case "google.protobuf.Timestamp":
      return (message, json) => timestampFromJson(message, json);
    case "google.protobuf.Duration":
      return (message, json) => durationFromJson(message, json);
    case "google.protobuf.FieldMask":
      return (message, json) => fieldMaskFromJson(message, json);
    case "google.protobuf.Struct":
      return (message, json, ctx) => structFromJson(message, json, ctx);
    case "google.protobuf.Value":
      return (message, json, ctx) => valueFromJson(message, json, ctx);
    case "google.protobuf.ListValue":
      return (message, json, ctx) => listValueFromJson(message, json, ctx);
    default:
      if (isWrapperDesc(desc)) {
        const valueField = desc.fields[0];
        const localName = valueField.localName;
        const scalar = valueField.scalar;
        const longAsString = valueField.longAsString;
        const readScalar = compileScalarConverter(valueField);
        return (message, json) => {
          if (json === null) {
            message[localName] = scalarZeroValue(scalar, longAsString);
          } else {
            message[localName] = readScalar(json);
          }
        };
      }
      return;
  }
}
function compileFieldReader2(field) {
  switch (field.fieldKind) {
    case "scalar":
      return compileScalarFieldReader2(field);
    case "enum":
      return compileEnumFieldReader2(field);
    case "message":
      return compileMessageFieldReader2(field);
    case "list":
      return compileListFieldReader2(field);
    case "map":
      return compileMapFieldReader2(field);
  }
}
function compileScalarFieldReader2(field) {
  const readScalar = compileScalarConverter(field);
  const localName = field.localName;
  if (field.oneof) {
    const oneofLocalName = field.oneof.localName;
    return (message, json) => {
      message[oneofLocalName] = {
        case: localName,
        value: readScalar(json)
      };
    };
  }
  const clear = compileClear(field);
  return (message, json) => {
    if (json === null) {
      clear(message);
    } else {
      message[localName] = readScalar(json);
    }
  };
}
function compileClear(field) {
  const localName = field.localName;
  if (field.presence != IMPLICIT6) {
    return (message) => {
      delete message[localName];
    };
  }
  if (field.fieldKind == "enum") {
    const zero = field.enum.values[0].number;
    return (message) => {
      message[localName] = zero;
    };
  }
  const scalar = field.scalar;
  const longAsString = field.longAsString;
  return (message) => {
    message[localName] = scalarZeroValue(scalar, longAsString);
  };
}
function compileEnumFieldReader2(field) {
  const readEnumValue = compileEnumConverter(field.enum);
  const checkEnum = compileEnumCheck(field.enum);
  const localName = field.localName;
  const nullResets = field.enum.typeName != "google.protobuf.NullValue";
  if (field.oneof) {
    const oneofLocalName = field.oneof.localName;
    return (message, json, ctx) => {
      if (json === null && nullResets) {
        const oneof = message[oneofLocalName];
        if (oneof.case === localName) {
          message[oneofLocalName] = { case: undefined };
        }
        return;
      }
      const value = readEnumValue(json, ctx.ignoreUnknownFields);
      if (value === tokenIgnoredUnknownEnum) {
        return;
      }
      const check = checkEnum(value);
      if (check !== true) {
        throw new FieldError(field, reasonSingular(field, value, check));
      }
      message[oneofLocalName] = { case: localName, value };
    };
  }
  const clear = compileClear(field);
  return (message, json, ctx) => {
    if (json === null && nullResets) {
      clear(message);
      return;
    }
    const value = readEnumValue(json, ctx.ignoreUnknownFields);
    if (value === tokenIgnoredUnknownEnum) {
      return;
    }
    const check = checkEnum(value);
    if (check !== true) {
      throw new FieldError(field, reasonSingular(field, value, check));
    }
    message[localName] = value;
  };
}
function compileMessageFieldReader2(field) {
  const localName = field.localName;
  const { toMessage, toLocal } = localMessageMapper(field);
  const readChild = compiledReader2(field.message);
  const nullResets = field.message.typeName != "google.protobuf.Value";
  if (field.oneof) {
    const oneofLocalName = field.oneof.localName;
    return (message, json, ctx) => {
      const oneof = message[oneofLocalName];
      if (json === null && nullResets) {
        if (oneof.case === localName) {
          message[oneofLocalName] = { case: undefined };
        }
        return;
      }
      const child = toMessage(oneof.case === localName ? oneof.value : undefined);
      readChild(child, json, ctx);
      message[oneofLocalName] = { case: localName, value: toLocal(child) };
    };
  }
  return (message, json, ctx) => {
    if (json === null && nullResets) {
      delete message[localName];
      return;
    }
    const child = toMessage(message[localName]);
    readChild(child, json, ctx);
    message[localName] = toLocal(child);
  };
}
function compileListFieldReader2(field) {
  const localName = field.localName;
  const readItem = compileListItemReader(field);
  return (message, json, ctx) => {
    if (json === null) {
      return;
    }
    if (!Array.isArray(json)) {
      throw new FieldError(field, "expected Array, got " + formatVal(json));
    }
    const items = message[localName];
    for (let i = 0;i < json.length; i++) {
      const value = readItem(json[i], ctx, items.length);
      if (value !== tokenIgnoredUnknownEnum) {
        items.push(value);
      }
    }
  };
}
function compileListItemReader(field) {
  switch (field.listKind) {
    case "scalar": {
      const parseScalar = compileScalarParse(field);
      const checkValue = checkScalarValue(field.scalar);
      const toLocal = compileScalarToLocal(field);
      return (json, ctx, index) => {
        if (json === null) {
          throw new FieldError(field, "list item must not be null");
        }
        const value = parseScalar(json);
        const check = checkValue(value);
        if (check !== true) {
          throw new FieldError(field, `list item #${index + 1}: ${reasonSingular(field, value, check)}`);
        }
        return toLocal(value);
      };
    }
    case "enum": {
      const readEnumValue = compileEnumConverter(field.enum);
      const checkEnum = compileEnumCheck(field.enum);
      const nullResets = field.enum.typeName != "google.protobuf.NullValue";
      return (json, ctx, index) => {
        if (json === null && nullResets) {
          throw new FieldError(field, "list item must not be null");
        }
        const value = readEnumValue(json, ctx.ignoreUnknownFields);
        if (value === tokenIgnoredUnknownEnum) {
          return value;
        }
        const check = checkEnum(value);
        if (check !== true) {
          throw new FieldError(field, `list item #${index + 1}: ${reasonSingular(field, value, check)}`);
        }
        return value;
      };
    }
    case "message": {
      const { toMessage, toLocal } = localMessageMapper(field);
      const readChild = compiledReader2(field.message);
      const nullResets = field.message.typeName != "google.protobuf.Value";
      return (json, ctx) => {
        if (json === null && nullResets) {
          throw new FieldError(field, "list item must not be null");
        }
        const child = toMessage(undefined);
        readChild(child, json, ctx);
        return toLocal(child);
      };
    }
  }
}
function compileMapFieldReader2(field) {
  const localName = field.localName;
  const mapKey = field.mapKey;
  const parseMapKey = compileMapKeyParse(mapKey);
  const checkMapKey = checkScalarValue(mapKey);
  let parseValue;
  let checkValue;
  let toLocalValue = (value) => value;
  let nullResets = true;
  switch (field.mapKind) {
    case "scalar": {
      parseValue = compileScalarParse(field);
      checkValue = checkScalarValue(field.scalar);
      toLocalValue = compileScalarToLocal(field);
      break;
    }
    case "enum": {
      const readEnumValue = compileEnumConverter(field.enum);
      parseValue = (json, ctx) => readEnumValue(json, ctx.ignoreUnknownFields);
      checkValue = compileEnumCheck(field.enum);
      nullResets = field.enum.typeName != "google.protobuf.NullValue";
      break;
    }
    case "message": {
      const { toMessage, toLocal } = localMessageMapper(field);
      const readChild = compiledReader2(field.message);
      nullResets = field.message.typeName != "google.protobuf.Value";
      parseValue = (json, ctx) => {
        const child = toMessage(undefined);
        readChild(child, json, ctx);
        return toLocal(child);
      };
      break;
    }
  }
  return (message, json, ctx) => {
    if (json === null) {
      return;
    }
    if (typeof json != "object" || Array.isArray(json)) {
      throw new FieldError(field, "expected object, got " + formatVal(json));
    }
    const record = message[localName];
    const seen = new Set;
    const jsonMapKeys = Object.keys(json);
    for (let i = 0;i < jsonMapKeys.length; i++) {
      const jsonMapKey = jsonMapKeys[i];
      const jsonMapValue = json[jsonMapKey];
      const key = parseMapKey(jsonMapKey);
      if (seen.has(key)) {
        throw new FieldError(field, `duplicate map key "${jsonMapKey}"`);
      }
      seen.add(key);
      if (jsonMapValue === null && nullResets) {
        throw new FieldError(field, "map value must not be null");
      }
      const value = parseValue(jsonMapValue, ctx);
      if (value === tokenIgnoredUnknownEnum) {
        continue;
      }
      const checkKey = checkMapKey(key);
      if (checkKey !== true) {
        throw new FieldError(field, `invalid map key: ${reasonSingular({ scalar: mapKey }, key, checkKey)}`);
      }
      if (checkValue !== undefined) {
        const check = checkValue(value);
        if (check !== true) {
          throw new FieldError(field, `map entry ${formatVal(key)}: ${reasonSingular(field, value, check)}`);
        }
      }
      setOwn(record, key, toLocalValue(value));
    }
  };
}
var tokenIgnoredUnknownEnum = Symbol();
function compileEnumConverter(desc) {
  const zero = desc.values[0].number;
  const numbers = new Map;
  for (const value of desc.values) {
    numbers.set(value.jsonName, value.number);
  }
  for (const value of desc.values) {
    numbers.set(value.name, value.number);
  }
  return (json, ignoreUnknownFields) => {
    if (json === null) {
      return zero;
    }
    switch (typeof json) {
      case "number":
        if (Number.isInteger(json)) {
          return json;
        }
        break;
      case "string": {
        const number = numbers.get(json);
        if (number !== undefined) {
          return number;
        }
        if (ignoreUnknownFields) {
          return tokenIgnoredUnknownEnum;
        }
        break;
      }
    }
    throw new Error(`cannot decode ${desc} from JSON: ${formatVal(json)}`);
  };
}
function compileEnumCheck(desc) {
  if (desc.open) {
    return checkScalarValue(ScalarType.INT32);
  }
  const values = desc.values;
  return (value) => values.some((v) => v.number === value);
}
function compileScalarConverter(field) {
  const parseScalar = compileScalarParse(field);
  const checkValue = checkScalarValue(field.scalar);
  const toLocal = compileScalarToLocal(field);
  return (json) => {
    const value = parseScalar(json);
    const check = checkValue(value);
    if (check !== true) {
      throw new FieldError(field, reasonSingular(field, value, check));
    }
    return toLocal(value);
  };
}
function compileScalarParse(field) {
  switch (field.scalar) {
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      return (json) => {
        if (json === "NaN")
          return NaN;
        if (json === "Infinity")
          return Number.POSITIVE_INFINITY;
        if (json === "-Infinity")
          return Number.NEGATIVE_INFINITY;
        if (typeof json == "number") {
          if (Number.isNaN(json)) {
            throw new FieldError(field, "unexpected NaN number");
          }
          if (!Number.isFinite(json)) {
            throw new FieldError(field, "unexpected infinite number");
          }
          return json;
        }
        if (typeof json == "string") {
          if (json === "") {
            return json;
          }
          if (json.trim().length !== json.length) {
            return json;
          }
          const float = Number(json);
          if (!Number.isFinite(float)) {
            return json;
          }
          return float;
        }
        return json;
      };
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
    case ScalarType.UINT32:
      return int32FromJson;
    case ScalarType.BYTES:
      return (json) => {
        if (typeof json == "string") {
          if (json === "") {
            return new Uint8Array(0);
          }
          try {
            return base64Decode(json);
          } catch (e) {
            const message = e instanceof Error ? e.message : String(e);
            throw new FieldError(field, message);
          }
        }
        return json;
      };
    default:
      return (json) => json;
  }
}
function compileScalarToLocal(field) {
  const longAsString = field.fieldKind !== "map" && field.longAsString;
  switch (field.scalar) {
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      if (longAsString) {
        return (value) => String(value);
      }
      return (value) => typeof value == "string" || typeof value == "number" ? protoInt64.parse(value) : value;
    case ScalarType.FIXED64:
    case ScalarType.UINT64:
      if (longAsString) {
        return (value) => String(value);
      }
      return (value) => typeof value == "string" || typeof value == "number" ? protoInt64.uParse(value) : value;
    default:
      return (value) => value;
  }
}
function compileMapKeyParse(type) {
  switch (type) {
    case ScalarType.BOOL:
      return (jsonString) => {
        switch (jsonString) {
          case "true":
            return true;
          case "false":
            return false;
        }
        return jsonString;
      };
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
      return int32FromJson;
    case ScalarType.INT64:
    case ScalarType.SINT64:
    case ScalarType.SFIXED64:
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
      return (jsonString) => /^-?0+$/.test(jsonString) ? "0" : jsonString.replace(/^(-?)0+(?=\d)/, "$1");
    default:
      return (jsonString) => jsonString;
  }
}
function int32FromJson(json) {
  if (typeof json == "string") {
    if (json === "") {
      return json;
    }
    if (json.trim().length !== json.length) {
      return json;
    }
    const num = Number(json);
    if (Number.isNaN(num)) {
      return json;
    }
    return num;
  }
  return json;
}
function parseJsonString(jsonString, typeName) {
  let json;
  try {
    json = JSON.parse(jsonString);
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    throw new Error(`cannot decode message ${typeName} from JSON: ${message}`, { cause: e });
  }
  checkDuplicateKeys(jsonString, typeName);
  return json;
}
function checkDuplicateKeys(jsonString, typeName) {
  const stack = [];
  let expectKey = false;
  let i = 0;
  while (i < jsonString.length) {
    switch (jsonString[i]) {
      case "{":
        stack.push(new Set);
        expectKey = true;
        i++;
        break;
      case "[":
        stack.push(null);
        expectKey = false;
        i++;
        break;
      case "}":
      case "]":
        stack.pop();
        expectKey = false;
        i++;
        break;
      case ",":
        expectKey = stack[stack.length - 1] != null;
        i++;
        break;
      case ":":
        expectKey = false;
        i++;
        break;
      case '"': {
        const open = i++;
        let escaped = false;
        while (i < jsonString.length) {
          if (jsonString[i] == "\\") {
            escaped = true;
            i += 2;
            continue;
          }
          if (jsonString[i] == '"') {
            break;
          }
          i++;
        }
        const close = i++;
        const seen = stack[stack.length - 1];
        if (expectKey && seen) {
          const name = escaped ? JSON.parse(jsonString.substring(open, close + 1)) : jsonString.substring(open + 1, close);
          if (seen.has(name)) {
            throw new Error(`cannot decode message ${typeName} from JSON: duplicate object key "${name}"`);
          }
          seen.add(name);
        }
        expectKey = false;
        break;
      }
      default:
        i++;
        break;
    }
  }
}
function anyFromJson(any, json, ctx) {
  var _a;
  if (json === null || Array.isArray(json) || typeof json != "object") {
    throw new Error(`cannot decode message ${any.$typeName} from JSON: expected object but got ${formatVal(json)}`);
  }
  if (Object.keys(json).length == 0) {
    return;
  }
  const typeUrl = json["@type"];
  if (typeof typeUrl != "string" || typeUrl == "") {
    throw new Error(`cannot decode message ${any.$typeName} from JSON: "@type" is empty`);
  }
  const typeName = typeUrl.includes("/") ? typeUrl.substring(typeUrl.lastIndexOf("/") + 1) : typeUrl;
  if (!typeName.length) {
    throw new Error(`cannot decode message ${any.$typeName} from JSON: "@type" is invalid`);
  }
  const desc = (_a = ctx.registry) === null || _a === undefined ? undefined : _a.getMessage(typeName);
  if (!desc) {
    throw new Error(`cannot decode message ${any.$typeName} from JSON: ${typeUrl} is not in the type registry`);
  }
  const message = create(desc);
  if (hasCustomJsonRepresentation(desc) && Object.prototype.hasOwnProperty.call(json, "value")) {
    compiledReader2(desc)(message, json.value, ctx);
  } else {
    const copy = {};
    for (const key of Object.keys(json)) {
      if (key !== "@type") {
        setOwn(copy, key, json[key]);
      }
    }
    compiledReader2(desc)(message, copy, ctx);
  }
  anyPack(desc, message, any);
}
function timestampFromJson(timestamp, json) {
  if (typeof json !== "string") {
    throw new Error(`cannot decode message ${timestamp.$typeName} from JSON: ${formatVal(json)}`);
  }
  const matches = json.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:\.([0-9]{1,9}))?(?:Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
  if (!matches) {
    throw new Error(`cannot decode message ${timestamp.$typeName} from JSON: invalid RFC 3339 string`);
  }
  const ms = Date.parse(matches[1] + "-" + matches[2] + "-" + matches[3] + "T" + matches[4] + ":" + matches[5] + ":" + matches[6] + (matches[8] ? matches[8] : "Z"));
  if (Number.isNaN(ms)) {
    throw new Error(`cannot decode message ${timestamp.$typeName} from JSON: invalid RFC 3339 string`);
  }
  if (ms < timestampMsMin || ms > timestampMsMax) {
    throw new Error(`cannot decode message ${timestamp.$typeName} from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
  }
  timestamp.seconds = protoInt64.parse(ms / 1000);
  timestamp.nanos = 0;
  if (matches[7]) {
    timestamp.nanos = parseInt("1" + matches[7] + "0".repeat(9 - matches[7].length)) - 1e9;
  }
}
function durationFromJson(duration, json) {
  if (typeof json !== "string") {
    throw new Error(`cannot decode message ${duration.$typeName} from JSON: ${formatVal(json)}`);
  }
  const match = json.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
  if (match === null) {
    throw new Error(`cannot decode message ${duration.$typeName} from JSON: ${formatVal(json)}`);
  }
  const longSeconds = Number(match[1]);
  if (longSeconds > durationSecondsMax || longSeconds < durationSecondsMin) {
    throw new Error(`cannot decode message ${duration.$typeName} from JSON: ${formatVal(json)}`);
  }
  duration.seconds = protoInt64.parse(longSeconds);
  if (typeof match[2] !== "string") {
    return;
  }
  const nanosStr = match[2] + "0".repeat(9 - match[2].length);
  duration.nanos = parseInt(nanosStr);
  if (longSeconds < 0 || Object.is(longSeconds, -0)) {
    duration.nanos = -duration.nanos;
  }
}
function fieldMaskFromJson(fieldMask, json) {
  if (typeof json !== "string") {
    throw new Error(`cannot decode message ${fieldMask.$typeName} from JSON: ${formatVal(json)}`);
  }
  if (json === "") {
    return;
  }
  fieldMask.paths = json.split(",").map((path) => {
    if (path.includes("_")) {
      throw new Error(`cannot decode message ${fieldMask.$typeName} from JSON: path names must be lowerCamelCase`);
    }
    return protoSnakeCase(path);
  });
}
function structFromJson(struct, json, ctx) {
  if (typeof json != "object" || json == null || Array.isArray(json)) {
    throw new Error(`cannot decode message ${struct.$typeName} from JSON ${formatVal(json)}`);
  }
  const keys = Object.keys(json);
  for (let i = 0;i < keys.length; i++) {
    const key = keys[i];
    const parsedValue = create(ValueSchema);
    valueFromJson(parsedValue, json[key], ctx);
    setOwn(struct.fields, key, parsedValue);
  }
}
function valueFromJson(value, json, ctx) {
  if (++ctx.depth > ctx.recursionLimit) {
    throw new Error(`cannot decode ${value.$typeName} from JSON: maximum recursion depth of ${ctx.recursionLimit} reached`);
  }
  switch (typeof json) {
    case "number":
      value.kind = { case: "numberValue", value: json };
      break;
    case "string":
      value.kind = { case: "stringValue", value: json };
      break;
    case "boolean":
      value.kind = { case: "boolValue", value: json };
      break;
    case "object":
      if (json === null) {
        value.kind = { case: "nullValue", value: NullValue.NULL_VALUE };
      } else if (Array.isArray(json)) {
        const listValue = create(ListValueSchema);
        listValueFromJson(listValue, json, ctx);
        value.kind = { case: "listValue", value: listValue };
      } else {
        const struct = create(StructSchema);
        structFromJson(struct, json, ctx);
        value.kind = { case: "structValue", value: struct };
      }
      break;
    default:
      throw new Error(`cannot decode message ${value.$typeName} from JSON ${formatVal(json)}`);
  }
  ctx.depth--;
  return value;
}
function listValueFromJson(listValue, json, ctx) {
  if (!Array.isArray(json)) {
    throw new Error(`cannot decode message ${listValue.$typeName} from JSON ${formatVal(json)}`);
  }
  for (let i = 0;i < json.length; i++) {
    const value = create(ValueSchema);
    valueFromJson(value, json[i], ctx);
    listValue.values.push(value);
  }
}
// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/code.js
var Code;
(function(Code) {
  Code[Code["Canceled"] = 1] = "Canceled";
  Code[Code["Unknown"] = 2] = "Unknown";
  Code[Code["InvalidArgument"] = 3] = "InvalidArgument";
  Code[Code["DeadlineExceeded"] = 4] = "DeadlineExceeded";
  Code[Code["NotFound"] = 5] = "NotFound";
  Code[Code["AlreadyExists"] = 6] = "AlreadyExists";
  Code[Code["PermissionDenied"] = 7] = "PermissionDenied";
  Code[Code["ResourceExhausted"] = 8] = "ResourceExhausted";
  Code[Code["FailedPrecondition"] = 9] = "FailedPrecondition";
  Code[Code["Aborted"] = 10] = "Aborted";
  Code[Code["OutOfRange"] = 11] = "OutOfRange";
  Code[Code["Unimplemented"] = 12] = "Unimplemented";
  Code[Code["Internal"] = 13] = "Internal";
  Code[Code["Unavailable"] = 14] = "Unavailable";
  Code[Code["DataLoss"] = 15] = "DataLoss";
  Code[Code["Unauthenticated"] = 16] = "Unauthenticated";
})(Code || (Code = {}));

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol-connect/code-string.js
function codeToString(value) {
  const name = Code[value];
  if (typeof name != "string") {
    return value.toString();
  }
  return name[0].toLowerCase() + name.substring(1).replace(/[A-Z]/g, (c) => "_" + c.toLowerCase());
}
var stringToCode;
function codeFromString(value) {
  if (!stringToCode) {
    stringToCode = new Map;
    for (const value of Object.values(Code)) {
      if (typeof value == "string") {
        continue;
      }
      stringToCode.set(codeToString(value), value);
    }
  }
  return stringToCode.get(value);
}

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/connect-error.js
class ConnectError extends Error {
  constructor(message, code = Code.Unknown, metadata, outgoingDetails, cause) {
    super(createMessage(message, code));
    this.name = "ConnectError";
    this.isWireError = false;
    Object.setPrototypeOf(this, new.target.prototype);
    this.rawMessage = message;
    this.code = code;
    this.metadata = new Headers(metadata !== null && metadata !== undefined ? metadata : {});
    this.details = outgoingDetails !== null && outgoingDetails !== undefined ? outgoingDetails : [];
    this.cause = cause;
  }
  static from(reason, code = Code.Unknown) {
    if (reason instanceof ConnectError) {
      return reason;
    }
    if (reason instanceof Error) {
      if (reason.name == "AbortError" || reason.name == "TimeoutError") {
        return new ConnectError(reason.message, Code.Canceled);
      }
      return new ConnectError(reason.message, code, undefined, undefined, reason);
    }
    return new ConnectError(String(reason), code, undefined, undefined, reason);
  }
  static [Symbol.hasInstance](v) {
    if (!(v instanceof Error)) {
      return false;
    }
    if (Object.getPrototypeOf(v) === ConnectError.prototype) {
      return true;
    }
    return v.name === "ConnectError" && "code" in v && typeof v.code === "number" && "metadata" in v && "details" in v && Array.isArray(v.details) && "rawMessage" in v && typeof v.rawMessage == "string" && "cause" in v;
  }
  findDetails(typeOrRegistry) {
    const registry = typeOrRegistry.kind === "message" ? {
      getMessage: (typeName) => typeName === typeOrRegistry.typeName ? typeOrRegistry : undefined
    } : typeOrRegistry;
    const details = [];
    for (const data of this.details) {
      if ("desc" in data) {
        if (registry.getMessage(data.desc.typeName)) {
          details.push(create(data.desc, data.value));
        }
        continue;
      }
      const desc = registry.getMessage(data.type);
      if (desc) {
        try {
          details.push(fromBinary(desc, data.value));
        } catch (_) {}
      }
    }
    return details;
  }
}
function createMessage(message, code) {
  return message.length ? `[${codeToString(code)}] ${message}` : `[${codeToString(code)}]`;
}
// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/http-headers.js
function appendHeaders(...headers) {
  const h = new Headers;
  for (const e of headers) {
    e.forEach((value, key) => {
      h.append(key, value);
    });
  }
  return h;
}
// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/any-client.js
function makeAnyClient(service, createMethod) {
  const client = {};
  for (const desc of service.methods) {
    const method = createMethod(desc);
    if (method != null) {
      client[desc.localName] = method;
    }
  }
  return client;
}

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol/compression.js
var compressedFlag = 1;

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol/limit-io.js
function assertReadMaxBytes(readMaxBytes, bytesRead, totalSizeKnown = false) {
  if (bytesRead > readMaxBytes) {
    let message = `message size is larger than configured readMaxBytes ${readMaxBytes}`;
    if (totalSizeKnown) {
      message = `message size ${bytesRead} is larger than configured readMaxBytes ${readMaxBytes}`;
    }
    throw new ConnectError(message, Code.ResourceExhausted);
  }
}

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol/envelope.js
function createEnvelopeDecoder(readMaxBytes) {
  return new EnvelopeDecoderImpl(readMaxBytes);
}

class EnvelopeDecoderImpl {
  constructor(readMaxBytes) {
    this.readMaxBytes = readMaxBytes;
    this.header = new Uint8Array(5);
    this.headerView = new DataView(this.header.buffer);
    this.buf = [];
  }
  get byteLength() {
    return this.buf.reduce((a, b) => a + b.byteLength, 0);
  }
  decode(chunk) {
    this.buf.push(chunk);
    const envs = [];
    for (;; ) {
      let env = this.pop();
      if (!env) {
        break;
      }
      envs.push(env);
    }
    return envs;
  }
  pop() {
    if (!this.env) {
      this.env = this.head();
      if (!this.env) {
        return;
      }
    }
    if (this.cons(this.env.data)) {
      const env = this.env;
      this.env = undefined;
      return env;
    }
    return;
  }
  head() {
    if (!this.cons(this.header)) {
      return;
    }
    const flags = this.headerView.getUint8(0);
    const length = this.headerView.getUint32(1);
    assertReadMaxBytes(this.readMaxBytes, length, true);
    return {
      flags,
      data: new Uint8Array(length)
    };
  }
  cons(target) {
    const wantLength = target.byteLength;
    if (this.byteLength < wantLength) {
      return false;
    }
    let offset = 0;
    while (offset < wantLength) {
      const chunk = this.buf.shift();
      if (chunk.byteLength > wantLength - offset) {
        target.set(chunk.subarray(0, wantLength - offset), offset);
        this.buf.unshift(chunk.subarray(wantLength - offset));
        offset += wantLength - offset;
      } else {
        target.set(chunk, offset);
        offset += chunk.byteLength;
      }
    }
    return true;
  }
}
function createEnvelopeReadableStream(stream) {
  let reader;
  const buffer = createEnvelopeDecoder(4294967295);
  return new ReadableStream({
    start() {
      reader = stream.getReader();
    },
    async pull(controller) {
      let enqueuedOnce = false;
      while (!enqueuedOnce) {
        const result = await reader.read();
        if (result.done) {
          if (buffer.byteLength > 0) {
            controller.error(new ConnectError("protocol error: incomplete envelope", Code.Internal));
          }
          controller.close();
        } else {
          for (const env of buffer.decode(result.value)) {
            controller.enqueue(env);
            enqueuedOnce = true;
          }
        }
      }
    }
  });
}
function encodeEnvelope(flags, data) {
  const bytes = new Uint8Array(data.length + 5);
  bytes.set(data, 5);
  const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  v.setUint8(0, flags);
  v.setUint32(1, data.length);
  return bytes;
}

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol/async-iterable.js
var __asyncValues = function(o) {
  if (!Symbol.asyncIterator)
    throw new TypeError("Symbol.asyncIterator is not defined.");
  var m = o[Symbol.asyncIterator], i;
  return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
    return this;
  }, i);
  function verb(n) {
    i[n] = o[n] && function(v) {
      return new Promise(function(resolve, reject) {
        v = o[n](v), settle(resolve, reject, v.done, v.value);
      });
    };
  }
  function settle(resolve, reject, d, v) {
    Promise.resolve(v).then(function(v) {
      resolve({ value: v, done: d });
    }, reject);
  }
};
var __await = function(v) {
  return this instanceof __await ? (this.v = v, this) : new __await(v);
};
var __asyncGenerator = function(thisArg, _arguments, generator) {
  if (!Symbol.asyncIterator)
    throw new TypeError("Symbol.asyncIterator is not defined.");
  var g = generator.apply(thisArg, _arguments || []), i, q = [];
  return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
    return this;
  }, i;
  function awaitReturn(f) {
    return function(v) {
      return Promise.resolve(v).then(f, reject);
    };
  }
  function verb(n, f) {
    if (g[n]) {
      i[n] = function(v) {
        return new Promise(function(a, b) {
          q.push([n, v, a, b]) > 1 || resume(n, v);
        });
      };
      if (f)
        i[n] = f(i[n]);
    }
  }
  function resume(n, v) {
    try {
      step(g[n](v));
    } catch (e) {
      settle(q[0][3], e);
    }
  }
  function step(r) {
    r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
  }
  function fulfill(value) {
    resume("next", value);
  }
  function reject(value) {
    resume("throw", value);
  }
  function settle(f, v) {
    if (f(v), q.shift(), q.length)
      resume(q[0][0], q[0][1]);
  }
};
var __asyncDelegator = function(o) {
  var i, p;
  return i = {}, verb("next"), verb("throw", function(e) {
    throw e;
  }), verb("return"), i[Symbol.iterator] = function() {
    return this;
  }, i;
  function verb(n, f) {
    i[n] = o[n] ? function(v) {
      return (p = !p) ? { value: __await(o[n](v)), done: false } : f ? f(v) : v;
    } : f;
  }
};
function createAsyncIterable(items) {
  return __asyncGenerator(this, arguments, function* createAsyncIterable_1() {
    yield __await(yield* __asyncDelegator(__asyncValues(items)));
  });
}

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/promise-client.js
var __asyncValues2 = function(o) {
  if (!Symbol.asyncIterator)
    throw new TypeError("Symbol.asyncIterator is not defined.");
  var m = o[Symbol.asyncIterator], i;
  return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
    return this;
  }, i);
  function verb(n) {
    i[n] = o[n] && function(v) {
      return new Promise(function(resolve, reject) {
        v = o[n](v), settle(resolve, reject, v.done, v.value);
      });
    };
  }
  function settle(resolve, reject, d, v) {
    Promise.resolve(v).then(function(v) {
      resolve({ value: v, done: d });
    }, reject);
  }
};
var __await2 = function(v) {
  return this instanceof __await2 ? (this.v = v, this) : new __await2(v);
};
var __asyncDelegator2 = function(o) {
  var i, p;
  return i = {}, verb("next"), verb("throw", function(e) {
    throw e;
  }), verb("return"), i[Symbol.iterator] = function() {
    return this;
  }, i;
  function verb(n, f) {
    i[n] = o[n] ? function(v) {
      return (p = !p) ? { value: __await2(o[n](v)), done: false } : f ? f(v) : v;
    } : f;
  }
};
var __asyncGenerator2 = function(thisArg, _arguments, generator) {
  if (!Symbol.asyncIterator)
    throw new TypeError("Symbol.asyncIterator is not defined.");
  var g = generator.apply(thisArg, _arguments || []), i, q = [];
  return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
    return this;
  }, i;
  function awaitReturn(f) {
    return function(v) {
      return Promise.resolve(v).then(f, reject);
    };
  }
  function verb(n, f) {
    if (g[n]) {
      i[n] = function(v) {
        return new Promise(function(a, b) {
          q.push([n, v, a, b]) > 1 || resume(n, v);
        });
      };
      if (f)
        i[n] = f(i[n]);
    }
  }
  function resume(n, v) {
    try {
      step(g[n](v));
    } catch (e) {
      settle(q[0][3], e);
    }
  }
  function step(r) {
    r.value instanceof __await2 ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
  }
  function fulfill(value) {
    resume("next", value);
  }
  function reject(value) {
    resume("throw", value);
  }
  function settle(f, v) {
    if (f(v), q.shift(), q.length)
      resume(q[0][0], q[0][1]);
  }
};
function createClient(service, transport) {
  return makeAnyClient(service, (method) => {
    switch (method.methodKind) {
      case "unary":
        return createUnaryFn(transport, method);
      case "server_streaming":
        return createServerStreamingFn(transport, method);
      case "client_streaming":
        return createClientStreamingFn(transport, method);
      case "bidi_streaming":
        return createBiDiStreamingFn(transport, method);
      default:
        return null;
    }
  });
}
function createUnaryFn(transport, method) {
  return async (input, options) => {
    var _a, _b;
    const response = await transport.unary(method, options === null || options === undefined ? undefined : options.signal, options === null || options === undefined ? undefined : options.timeoutMs, options === null || options === undefined ? undefined : options.headers, input, options === null || options === undefined ? undefined : options.contextValues);
    (_a = options === null || options === undefined ? undefined : options.onHeader) === null || _a === undefined || _a.call(options, response.header);
    (_b = options === null || options === undefined ? undefined : options.onTrailer) === null || _b === undefined || _b.call(options, response.trailer);
    return response.message;
  };
}
function createServerStreamingFn(transport, method) {
  return (input, options) => handleStreamResponse(transport.stream(method, options === null || options === undefined ? undefined : options.signal, options === null || options === undefined ? undefined : options.timeoutMs, options === null || options === undefined ? undefined : options.headers, createAsyncIterable([input]), options === null || options === undefined ? undefined : options.contextValues), options);
}
function createClientStreamingFn(transport, method) {
  return async (request, options) => {
    var _a, e_1, _b, _c;
    var _d, _e;
    const response = await transport.stream(method, options === null || options === undefined ? undefined : options.signal, options === null || options === undefined ? undefined : options.timeoutMs, options === null || options === undefined ? undefined : options.headers, request, options === null || options === undefined ? undefined : options.contextValues);
    (_d = options === null || options === undefined ? undefined : options.onHeader) === null || _d === undefined || _d.call(options, response.header);
    let singleMessage;
    let count = 0;
    try {
      for (var _f = true, _g = __asyncValues2(response.message), _h;_h = await _g.next(), _a = _h.done, !_a; _f = true) {
        _c = _h.value;
        _f = false;
        const message = _c;
        singleMessage = message;
        count++;
      }
    } catch (e_1_1) {
      e_1 = { error: e_1_1 };
    } finally {
      try {
        if (!_f && !_a && (_b = _g.return))
          await _b.call(_g);
      } finally {
        if (e_1)
          throw e_1.error;
      }
    }
    if (!singleMessage) {
      throw new ConnectError("protocol error: missing response message", Code.Unimplemented);
    }
    if (count > 1) {
      throw new ConnectError("protocol error: received extra messages for client streaming method", Code.Unimplemented);
    }
    (_e = options === null || options === undefined ? undefined : options.onTrailer) === null || _e === undefined || _e.call(options, response.trailer);
    return singleMessage;
  };
}
function createBiDiStreamingFn(transport, method) {
  return (request, options) => handleStreamResponse(transport.stream(method, options === null || options === undefined ? undefined : options.signal, options === null || options === undefined ? undefined : options.timeoutMs, options === null || options === undefined ? undefined : options.headers, request, options === null || options === undefined ? undefined : options.contextValues), options);
}
function handleStreamResponse(stream, options) {
  return function() {
    return __asyncGenerator2(this, arguments, function* () {
      var _a, _b;
      const response = yield __await2(stream);
      (_a = options === null || options === undefined ? undefined : options.onHeader) === null || _a === undefined || _a.call(options, response.header);
      yield __await2(yield* __asyncDelegator2(__asyncValues2(response.message)));
      (_b = options === null || options === undefined ? undefined : options.onTrailer) === null || _b === undefined || _b.call(options, response.trailer);
    });
  }();
}
// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/context-values.js
function createContextValues() {
  return {
    get(key) {
      return key.id in this ? this[key.id] : key.defaultValue;
    },
    set(key, value) {
      this[key.id] = value;
      return this;
    },
    delete(key) {
      delete this[key.id];
      return this;
    }
  };
}
// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol/create-method-url.js
function createMethodUrl(baseUrl, method) {
  return baseUrl.toString().replace(/\/?$/, `/${method.parent.typeName}/${method.name}`);
}
// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/interceptor.js
function applyInterceptors(next, interceptors) {
  if (!interceptors) {
    return next;
  }
  for (const i of interceptors.concat().reverse()) {
    next = i(next);
  }
  return next;
}

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol/signals.js
function createLinkedAbortController(...signals) {
  const controller = new AbortController;
  const sa = signals.filter((s) => s !== undefined).concat(controller.signal);
  for (const signal of sa) {
    if (signal.aborted) {
      onAbort.apply(signal);
      break;
    }
    signal.addEventListener("abort", onAbort);
  }
  function onAbort() {
    if (!controller.signal.aborted) {
      controller.abort(getAbortSignalReason(this));
    }
    for (const signal of sa) {
      signal.removeEventListener("abort", onAbort);
    }
  }
  return controller;
}
function createDeadlineSignal(timeoutMs) {
  const controller = new AbortController;
  const listener = () => {
    controller.abort(new ConnectError("the operation timed out", Code.DeadlineExceeded));
  };
  const maxTimerMs = 2147483647;
  let timeoutId;
  if (timeoutMs !== undefined && timeoutMs <= maxTimerMs) {
    if (timeoutMs <= 0) {
      listener();
    } else {
      timeoutId = setTimeout(listener, timeoutMs);
    }
  }
  return {
    signal: controller.signal,
    cleanup: () => clearTimeout(timeoutId)
  };
}
function getAbortSignalReason(signal) {
  if (!signal.aborted) {
    return;
  }
  if (signal.reason !== undefined) {
    return signal.reason;
  }
  const e = new Error("This operation was aborted");
  e.name = "AbortError";
  return e;
}
function raceSignal(promise, signal, onAbort) {
  return new Promise((resolve, reject) => {
    const listener = () => resolve(onAbort());
    if (signal.aborted) {
      listener();
    } else {
      signal.addEventListener("abort", listener);
    }
    promise.finally(() => signal.removeEventListener("abort", listener)).then(resolve, reject);
  });
}

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol/normalize.js
function normalize(desc, message) {
  return create(desc, message);
}
function normalizeIterable(desc, input) {
  function transform(result) {
    if (result.done === true) {
      return result;
    }
    return {
      done: result.done,
      value: normalize(desc, result.value)
    };
  }
  return {
    [Symbol.asyncIterator]() {
      const it = input[Symbol.asyncIterator]();
      const res = {
        next: () => it.next().then(transform)
      };
      if (it.throw !== undefined) {
        res.throw = (e) => it.throw(e).then(transform);
      }
      if (it.return !== undefined) {
        res.return = (v) => it.return(v).then(transform);
      }
      return res;
    }
  };
}

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol/run-call.js
function runUnaryCall(opt) {
  const next = applyInterceptors(opt.next, opt.interceptors);
  const [signal, abort, done] = setupSignal(opt);
  const req = Object.assign(Object.assign({}, opt.req), { message: normalize(opt.req.method.input, opt.req.message), signal });
  return next(req).then((res) => {
    done();
    return res;
  }, abort);
}
function runStreamingCall(opt) {
  const [signal, abort, done] = setupSignal(opt);
  let doneCalled = false;
  const aborted = new Promise((resolve) => {
    if (signal.aborted) {
      resolve();
    } else {
      signal.addEventListener("abort", () => resolve());
    }
  });
  aborted.then(() => {
    var _a, _b;
    const it = opt.req.message[Symbol.asyncIterator]();
    if (!doneCalled) {
      const error = ConnectError.from(getAbortSignalReason(signal), Code.Canceled);
      (_a = it.throw) === null || _a === undefined || _a.call(it, error).catch(() => {});
    }
    (_b = it.return) === null || _b === undefined || _b.call(it).catch(() => {});
  });
  const next = applyInterceptors(async (req) => {
    const res = await opt.next(req);
    const it = res.message[Symbol.asyncIterator]();
    aborted.then(() => {
      var _a;
      return (_a = it.return) === null || _a === undefined ? undefined : _a.call(it).catch(() => {});
    });
    return Object.assign(Object.assign({}, res), {
      message: {
        [Symbol.asyncIterator]: () => ({
          next: async () => {
            const result = signal.aborted ? undefined : await raceSignal(it.next(), signal, () => {
              return;
            });
            if (result !== undefined) {
              return result;
            }
            return doneCalled ? { done: true, value: undefined } : abort(getAbortSignalReason(signal));
          }
        })
      }
    });
  }, opt.interceptors);
  const req = Object.assign(Object.assign({}, opt.req), { message: normalizeIterable(opt.req.method.input, opt.req.message), signal });
  return next(req).then((res) => {
    const it = res.message[Symbol.asyncIterator]();
    const drained = aborted.then(async () => {
      try {
        while ((await it.next()).done !== true) {}
      } catch (_a) {}
    });
    return Object.assign(Object.assign({}, res), { message: {
      [Symbol.asyncIterator]: () => ({
        async next() {
          if (signal.aborted) {
            await drained;
            return doneCalled ? { done: true, value: undefined } : abort(getAbortSignalReason(signal));
          }
          try {
            const result = await it.next();
            if (result.done === true) {
              doneCalled = true;
              done();
            }
            return result;
          } catch (e) {
            return abort(e);
          }
        },
        async return(value) {
          if (!signal.aborted) {
            doneCalled = true;
            done();
          }
          await drained;
          return { done: true, value };
        },
        async throw(reason) {
          if (doneCalled) {
            throw ConnectError.from(reason);
          }
          try {
            return await abort(reason);
          } finally {
            await drained;
          }
        }
      })
    } });
  }, abort);
}
function setupSignal(opt) {
  const { signal, cleanup } = createDeadlineSignal(opt.timeoutMs);
  const controller = createLinkedAbortController(opt.signal, signal);
  return [
    controller.signal,
    function abort(reason) {
      const e = controller.signal.aborted ? ConnectError.from(getAbortSignalReason(controller.signal), Code.Canceled) : ConnectError.from(reason);
      controller.abort(e);
      cleanup();
      return Promise.reject(e);
    },
    function done() {
      cleanup();
      controller.abort();
    }
  ];
}
// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol/serialization.js
function getJsonOptions(options) {
  var _a;
  const o = Object.assign({}, options);
  (_a = o.ignoreUnknownFields) !== null && _a !== undefined || (o.ignoreUnknownFields = true);
  return o;
}
function createClientMethodSerializers(method, useBinaryFormat, jsonOptions, binaryOptions) {
  const input = useBinaryFormat ? createBinarySerialization(method.input, binaryOptions) : createJsonSerialization(method.input, jsonOptions);
  const output = useBinaryFormat ? createBinarySerialization(method.output, binaryOptions) : createJsonSerialization(method.output, jsonOptions);
  return { parse: output.parse, serialize: input.serialize };
}
function createBinarySerialization(desc, options) {
  return {
    parse(data) {
      try {
        return fromBinary(desc, data, options);
      } catch (e) {
        const m = e instanceof Error ? e.message : String(e);
        throw new ConnectError(`parse binary: ${m}`, Code.Internal);
      }
    },
    serialize(data) {
      try {
        return toBinary(desc, data, options);
      } catch (e) {
        const m = e instanceof Error ? e.message : String(e);
        throw new ConnectError(`serialize binary: ${m}`, Code.Internal);
      }
    }
  };
}
function createJsonSerialization(desc, options) {
  var _a, _b;
  const textEncoder = (_a = options === null || options === undefined ? undefined : options.textEncoder) !== null && _a !== undefined ? _a : new TextEncoder;
  const textDecoder = (_b = options === null || options === undefined ? undefined : options.textDecoder) !== null && _b !== undefined ? _b : new TextDecoder;
  const o = getJsonOptions(options);
  return {
    parse(data) {
      try {
        const json = textDecoder.decode(data);
        return fromJsonString(desc, json, o);
      } catch (e) {
        throw ConnectError.from(e, Code.InvalidArgument);
      }
    },
    serialize(data) {
      try {
        const json = toJsonString(desc, data, o);
        return textEncoder.encode(json);
      } catch (e) {
        throw ConnectError.from(e, Code.Internal);
      }
    }
  };
}
// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol-connect/headers.js
var headerContentType = "Content-Type";
var headerUnaryContentLength = "Content-Length";
var headerUnaryEncoding = "Content-Encoding";
var headerUnaryAcceptEncoding = "Accept-Encoding";
var headerTimeout = "Connect-Timeout-Ms";
var headerProtocolVersion = "Connect-Protocol-Version";
var headerUserAgent = "User-Agent";

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol-connect/version.js
var protocolVersion = "1";

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol-connect/content-type.js
var contentTypeRegExp = /^application\/(connect\+)?(?:(json)(?:; ?charset=utf-?8)?|(proto))$/i;
var contentTypeUnaryProto = "application/proto";
var contentTypeUnaryJson = "application/json";
var contentTypeStreamProto = "application/connect+proto";
var contentTypeStreamJson = "application/connect+json";
function parseContentType(contentType) {
  const match = contentType === null || contentType === undefined ? undefined : contentType.match(contentTypeRegExp);
  if (!match) {
    return;
  }
  const stream = !!match[1];
  const binary = !!match[3];
  return { stream, binary };
}

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol-connect/request-header.js
function requestHeader(methodKind, useBinaryFormat, timeoutMs, userProvidedHeaders, setUserAgent) {
  const result = new Headers(userProvidedHeaders !== null && userProvidedHeaders !== undefined ? userProvidedHeaders : {});
  if (timeoutMs !== undefined) {
    result.set(headerTimeout, `${timeoutMs}`);
  }
  result.set(headerContentType, methodKind == "unary" ? useBinaryFormat ? contentTypeUnaryProto : contentTypeUnaryJson : useBinaryFormat ? contentTypeStreamProto : contentTypeStreamJson);
  result.set(headerProtocolVersion, protocolVersion);
  if (!result.has(headerUserAgent) && setUserAgent) {
    result.set(headerUserAgent, "connect-es/2.3.2");
  }
  return result;
}
// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol-connect/error-json.js
function errorFromJson(jsonValue, metadata, fallback) {
  var _a;
  if (metadata) {
    new Headers(metadata).forEach((value, key) => fallback.metadata.append(key, value));
  }
  if (typeof jsonValue !== "object" || jsonValue == null || Array.isArray(jsonValue)) {
    throw fallback;
  }
  let code = fallback.code;
  if ("code" in jsonValue && typeof jsonValue.code === "string") {
    code = (_a = codeFromString(jsonValue.code)) !== null && _a !== undefined ? _a : code;
  }
  const message = jsonValue.message;
  if (message != null && typeof message !== "string") {
    throw fallback;
  }
  const error = new ConnectError(message !== null && message !== undefined ? message : "", code, metadata);
  error.isWireError = true;
  if ("details" in jsonValue && Array.isArray(jsonValue.details)) {
    for (const detail of jsonValue.details) {
      if (detail === null || typeof detail != "object" || Array.isArray(detail) || typeof detail.type != "string" || typeof detail.value != "string") {
        throw fallback;
      }
      try {
        error.details.push({
          type: detail.type,
          value: base64Decode(detail.value),
          debug: detail.debug
        });
      } catch (e) {
        throw fallback;
      }
    }
  }
  return error;
}

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol-connect/end-stream.js
var endStreamFlag = 2;
function endStreamFromJson(data) {
  const parseErr = new ConnectError("invalid end stream", Code.Unknown);
  let jsonValue;
  try {
    jsonValue = JSON.parse(typeof data == "string" ? data : new TextDecoder().decode(data));
  } catch (e) {
    throw parseErr;
  }
  if (typeof jsonValue != "object" || jsonValue == null || Array.isArray(jsonValue)) {
    throw parseErr;
  }
  const metadata = new Headers;
  if ("metadata" in jsonValue) {
    if (typeof jsonValue.metadata != "object" || jsonValue.metadata == null || Array.isArray(jsonValue.metadata)) {
      throw parseErr;
    }
    for (const [key, values] of Object.entries(jsonValue.metadata)) {
      if (!Array.isArray(values) || values.some((value) => typeof value != "string")) {
        throw parseErr;
      }
      for (const value of values) {
        metadata.append(key, value);
      }
    }
  }
  const error = "error" in jsonValue && jsonValue.error != null ? errorFromJson(jsonValue.error, metadata, parseErr) : undefined;
  return { metadata, error };
}
// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol-connect/http-status.js
function codeFromHttpStatus(httpStatus) {
  switch (httpStatus) {
    case 400:
      return Code.Internal;
    case 401:
      return Code.Unauthenticated;
    case 403:
      return Code.PermissionDenied;
    case 404:
      return Code.Unimplemented;
    case 429:
      return Code.Unavailable;
    case 502:
      return Code.Unavailable;
    case 503:
      return Code.Unavailable;
    case 504:
      return Code.Unavailable;
    default:
      return Code.Unknown;
  }
}

// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol-connect/validate-response.js
function validateResponse(methodKind, useBinaryFormat, status, headers) {
  const mimeType = headers.get(headerContentType);
  const parsedType = parseContentType(mimeType);
  if (status !== 200) {
    const errorFromStatus = new ConnectError(`HTTP ${status}`, codeFromHttpStatus(status), headers);
    if (methodKind == "unary" && parsedType && !parsedType.binary) {
      return { isUnaryError: true, unaryError: errorFromStatus };
    }
    throw errorFromStatus;
  }
  const allowedContentType = {
    binary: useBinaryFormat,
    stream: methodKind !== "unary"
  };
  if ((parsedType === null || parsedType === undefined ? undefined : parsedType.binary) !== allowedContentType.binary || parsedType.stream !== allowedContentType.stream) {
    throw new ConnectError(`unsupported content type ${mimeType}`, parsedType === undefined ? Code.Unknown : Code.Internal, headers);
  }
  return { isUnaryError: false };
}
// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol-connect/trailer-mux.js
function trailerDemux(header) {
  const h = new Headers, t = new Headers;
  header.forEach((value, key) => {
    if (key.toLowerCase().startsWith("trailer-")) {
      t.append(key.substring(8), value);
    } else {
      h.append(key, value);
    }
  });
  return [h, t];
}
// node_modules/.pnpm/@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0/node_modules/@connectrpc/connect/dist/esm/protocol-connect/get-request.js
var contentTypePrefix = "application/";
function encodeMessageForUrl(message, useBase64) {
  if (useBase64) {
    return base64Encode(message, "url");
  }
  return encodeURIComponent(new TextDecoder().decode(message));
}
function transformConnectPostToGetRequest(request, message, useBase64) {
  let query = `?connect=v${protocolVersion}`;
  let compressionQuery = "";
  const compression = request.header.get(headerUnaryEncoding);
  if (compression !== null && compression !== "identity") {
    compressionQuery = "&compression=" + encodeURIComponent(compression);
    useBase64 = true;
  }
  if (useBase64) {
    query += "&base64=1";
  }
  query += compressionQuery;
  const contentType = request.header.get(headerContentType);
  if ((contentType === null || contentType === undefined ? undefined : contentType.indexOf(contentTypePrefix)) === 0) {
    query += "&encoding=" + encodeURIComponent(contentType.slice(contentTypePrefix.length));
  }
  query += "&message=" + encodeMessageForUrl(message, useBase64);
  const url = request.url + query;
  const header = new Headers(request.header);
  for (const h of [
    headerProtocolVersion,
    headerContentType,
    headerUnaryContentLength,
    headerUnaryEncoding,
    headerUnaryAcceptEncoding
  ]) {
    header.delete(h);
  }
  return Object.assign(Object.assign({}, request), {
    requestMethod: "GET",
    url,
    header
  });
}
// node_modules/.pnpm/@connectrpc+connect-web@2.3.2_@bufbuild+protobuf@2.17.0_@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0_/node_modules/@connectrpc/connect-web/dist/esm/assert-fetch-api.js
function assertFetchApi() {
  try {
    new Headers;
  } catch (_) {
    throw new Error("connect-web requires the fetch API. Are you running on an old version of Node.js?");
  }
}

// node_modules/.pnpm/@connectrpc+connect-web@2.3.2_@bufbuild+protobuf@2.17.0_@connectrpc+connect@2.3.2_@bufbuild+protobuf@2.17.0_/node_modules/@connectrpc/connect-web/dist/esm/connect-transport.js
var __await3 = function(v) {
  return this instanceof __await3 ? (this.v = v, this) : new __await3(v);
};
var __asyncGenerator3 = function(thisArg, _arguments, generator) {
  if (!Symbol.asyncIterator)
    throw new TypeError("Symbol.asyncIterator is not defined.");
  var g = generator.apply(thisArg, _arguments || []), i, q = [];
  return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
    return this;
  }, i;
  function awaitReturn(f) {
    return function(v) {
      return Promise.resolve(v).then(f, reject);
    };
  }
  function verb(n, f) {
    if (g[n]) {
      i[n] = function(v) {
        return new Promise(function(a, b) {
          q.push([n, v, a, b]) > 1 || resume(n, v);
        });
      };
      if (f)
        i[n] = f(i[n]);
    }
  }
  function resume(n, v) {
    try {
      step(g[n](v));
    } catch (e) {
      settle(q[0][3], e);
    }
  }
  function step(r) {
    r.value instanceof __await3 ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
  }
  function fulfill(value) {
    resume("next", value);
  }
  function reject(value) {
    resume("throw", value);
  }
  function settle(f, v) {
    if (f(v), q.shift(), q.length)
      resume(q[0][0], q[0][1]);
  }
};
var fetchOptions = {
  redirect: "error"
};
function createConnectTransport(options) {
  var _a;
  assertFetchApi();
  const useBinaryFormat = (_a = options.useBinaryFormat) !== null && _a !== undefined ? _a : false;
  return {
    async unary(method, signal, timeoutMs, header, message, contextValues) {
      const { serialize, parse } = createClientMethodSerializers(method, useBinaryFormat, options.jsonOptions, options.binaryOptions);
      timeoutMs = timeoutMs === undefined ? options.defaultTimeoutMs : timeoutMs <= 0 ? undefined : timeoutMs;
      return await runUnaryCall({
        interceptors: options.interceptors,
        signal,
        timeoutMs,
        req: {
          stream: false,
          service: method.parent,
          method,
          requestMethod: "POST",
          url: createMethodUrl(options.baseUrl, method),
          header: requestHeader(method.methodKind, useBinaryFormat, timeoutMs, header, false),
          contextValues: contextValues !== null && contextValues !== undefined ? contextValues : createContextValues(),
          message
        },
        next: async (req) => {
          var _a;
          const useGet = options.useHttpGet === true && method.idempotency === MethodOptions_IdempotencyLevel.NO_SIDE_EFFECTS;
          let body = null;
          if (useGet) {
            req = transformConnectPostToGetRequest(req, serialize(req.message), useBinaryFormat);
          } else {
            body = serialize(req.message);
          }
          const fetch2 = (_a = options.fetch) !== null && _a !== undefined ? _a : globalThis.fetch;
          const response = await fetch2(req.url, Object.assign(Object.assign({}, fetchOptions), { method: req.requestMethod, headers: req.header, signal: req.signal, body }));
          const { isUnaryError, unaryError } = validateResponse(method.methodKind, useBinaryFormat, response.status, response.headers);
          if (isUnaryError) {
            throw errorFromJson(await response.json(), appendHeaders(...trailerDemux(response.headers)), unaryError);
          }
          const [demuxedHeader, demuxedTrailer] = trailerDemux(response.headers);
          return {
            stream: false,
            service: method.parent,
            method,
            header: demuxedHeader,
            message: useBinaryFormat ? parse(new Uint8Array(await response.arrayBuffer())) : fromJson(method.output, await response.json(), getJsonOptions(options.jsonOptions)),
            trailer: demuxedTrailer
          };
        }
      });
    },
    async stream(method, signal, timeoutMs, header, input, contextValues) {
      const { serialize, parse } = createClientMethodSerializers(method, useBinaryFormat, options.jsonOptions, options.binaryOptions);
      function parseResponseBody(body, trailerTarget, header, signal) {
        return __asyncGenerator3(this, arguments, function* parseResponseBody_1() {
          const reader = createEnvelopeReadableStream(body).getReader();
          let endStreamReceived = false;
          for (;; ) {
            const result = yield __await3(reader.read());
            if (result.done) {
              break;
            }
            const { flags, data } = result.value;
            if ((flags & compressedFlag) === compressedFlag) {
              throw new ConnectError(`protocol error: received unsupported compressed output`, Code.Internal);
            }
            if ((flags & endStreamFlag) === endStreamFlag) {
              endStreamReceived = true;
              const endStream = endStreamFromJson(data);
              if (endStream.error) {
                const error = endStream.error;
                header.forEach((value, key) => {
                  error.metadata.append(key, value);
                });
                throw error;
              }
              endStream.metadata.forEach((value, key) => trailerTarget.set(key, value));
              continue;
            }
            yield yield __await3(parse(data));
          }
          if (!endStreamReceived) {
            throw "missing EndStreamResponse";
          }
        });
      }
      async function createRequestBody(input) {
        if (method.methodKind != "server_streaming") {
          throw "The fetch API does not support streaming request bodies";
        }
        const r = await input[Symbol.asyncIterator]().next();
        if (r.done == true) {
          throw "missing request message";
        }
        return encodeEnvelope(0, serialize(r.value));
      }
      timeoutMs = timeoutMs === undefined ? options.defaultTimeoutMs : timeoutMs <= 0 ? undefined : timeoutMs;
      return await runStreamingCall({
        interceptors: options.interceptors,
        timeoutMs,
        signal,
        req: {
          stream: true,
          service: method.parent,
          method,
          requestMethod: "POST",
          url: createMethodUrl(options.baseUrl, method),
          header: requestHeader(method.methodKind, useBinaryFormat, timeoutMs, header, false),
          contextValues: contextValues !== null && contextValues !== undefined ? contextValues : createContextValues(),
          message: input
        },
        next: async (req) => {
          var _a;
          const fetch2 = (_a = options.fetch) !== null && _a !== undefined ? _a : globalThis.fetch;
          const fRes = await fetch2(req.url, Object.assign(Object.assign({}, fetchOptions), { method: req.requestMethod, headers: req.header, signal: req.signal, body: await createRequestBody(req.message) }));
          validateResponse(method.methodKind, useBinaryFormat, fRes.status, fRes.headers);
          if (fRes.body === null) {
            throw "missing response body";
          }
          const trailer = new Headers;
          const res = Object.assign(Object.assign({}, req), { header: fRes.headers, trailer, message: parseResponseBody(fRes.body, trailer, fRes.headers, req.signal) });
          return res;
        }
      });
    }
  };
}
// node_modules/.pnpm/@bufbuild+protobuf@2.17.0/node_modules/@bufbuild/protobuf/dist/esm/codegenv2/service.js
function serviceDesc(file, path, ...paths) {
  if (paths.length > 0) {
    throw new Error;
  }
  return file.services[path];
}

// packages/addon-rpc/dist/gen/manus/addon/media/v1/common_pb.js
var file_manus_addon_media_v1_common = /* @__PURE__ */ fileDesc("CiFtYW51cy9hZGRvbi9tZWRpYS92MS9jb21tb24ucHJvdG8SFG1hbnVzLmFkZG9uLm1lZGlhLnYxIkUKG01lZGlhVGFza1F1ZXVlRmFsbGJhY2tNb2RlbBIQCghtb2RlbF9pZBgBIAEoCRIUCgxkaXNwbGF5X25hbWUYAiABKAki8wIKEk1lZGlhVGFza1F1ZXVlSW5mbxIQCghwb3NpdGlvbhgBIAEoAxITCgtldGFfc2Vjb25kcxgCIAEoAxIvCgtlbnF1ZXVlZF9hdBgDIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASNQoRcXVldWVfZGVhZGxpbmVfYXQYBCABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEjQKEHRhc2tfZGVhZGxpbmVfYXQYBSABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEhIKCmNhbmNlbGFibGUYBiABKAgSFAoMcXVldWVfcmVhc29uGAcgASgJEkkKDmZhbGxiYWNrX21vZGVsGAggASgLMjEubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFUYXNrUXVldWVGYWxsYmFja01vZGVsEiMKG2Nhbl9za2lwX3F1ZXVlX3dpdGhfY3JlZGl0cxgJIAEoCCKZAgoRTWVkaWFUYXNrQXBwcm92YWwSPQoIZGVjaXNpb24YASABKA4yKy5tYW51cy5hZGRvbi5tZWRpYS52MS5NZWRpYUFwcHJvdmFsRGVjaXNpb24SGQoRZXN0aW1hdGVkX2NyZWRpdHMYAiABKAUSGgoSbW9kZWxfZGlzcGxheV9uYW1lGAMgASgJEhgKEGR1cmF0aW9uX3NlY29uZHMYBCABKAUSRAoMYWNjZXB0X3Njb3BlGAUgASgOMi4ubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFBcHByb3ZhbEFjY2VwdFNjb3BlEi4KCmRlY2lkZWRfYXQYBiABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wIsUBChVNZWRpYURvd25sb2FkQXJ0aWZhY3QSEwoLYXJ0aWZhY3RfaWQYASABKAkSFAoMZG93bmxvYWRfdXJsGAIgASgJEhQKDGNvbnRlbnRfdHlwZRgDIAEoCRISCgpzaXplX2J5dGVzGAQgASgDEi4KCmV4cGlyZXNfYXQYBSABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEg4KBnNoYTI1NhgGIAEoCRIXCg9zZXNzaW9uX2ZpbGVfaWQYByABKAkiXAoZTWVkaWFEZWxldGVkVGFza1RvbWJzdG9uZRIPCgd0YXNrX2lkGAEgASgJEi4KCmRlbGV0ZWRfYXQYAiABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wIqUBChVNZWRpYVRhc2tBcnRpZmFjdE1ldGESDwoHdGFza19pZBgBIAEoCRITCgthcnRpZmFjdF9pZBgCIAEoCRIUCgxjb250ZW50X3R5cGUYAyABKAkSEgoKc2l6ZV9ieXRlcxgEIAEoAxIOCgZzaGEyNTYYBSABKAkSFwoPc2Vzc2lvbl9maWxlX2lkGAYgASgJEhMKC291dHB1dF9wYXRoGAcgASgJIjsKEkhvc3RBc3NldFJlZmVyZW5jZRITCgtzZXNzaW9uX3VpZBgBIAEoCRIQCghmaWxlX3VpZBgCIAEoCSLPAQoTVmlkZW9SZWZlcmVuY2VBc3NldBItCgRraW5kGAEgASgOMh8ubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFLaW5kEhQKDGRpc3BsYXlfbmFtZRgCIAEoCRIUCgpvYmplY3Rfa2V5GAMgASgJSAASPgoKaG9zdF9hc3NldBgEIAEoCzIoLm1hbnVzLmFkZG9uLm1lZGlhLnYxLkhvc3RBc3NldFJlZmVyZW5jZUgAEhMKC3ByZXZpZXdfdXJsGAUgASgJQggKBnNvdXJjZSKtAQoOTWVkaWFUYXNrRXJyb3ISDAoEY29kZRgBIAEoCRIPCgdtZXNzYWdlGAIgASgJEhEKCXJldHJ5YWJsZRgDIAEoCBIeChZlc3RpbWF0ZWRfd2FpdF9zZWNvbmRzGAQgASgDEkkKDmZhbGxiYWNrX21vZGVsGAUgASgLMjEubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFUYXNrUXVldWVGYWxsYmFja01vZGVsIj8KDk1lZGlhVGFza0JhdGNoEhAKCGJhdGNoX2lkGAEgASgJEg0KBWluZGV4GAIgASgFEgwKBHNpemUYAyABKAUibQoSTWVkaWFUYXNrUHJvbW90aW9uEhUKDXByb21vdGlvbl9rZXkYASABKAkSEwoLY2FtcGFpZ25faWQYAiABKAkSFAoMZnJlZV9hcHBsaWVkGAMgASgIEhUKDXNhdmVkX2NyZWRpdHMYBCABKAUixwIKE01lZGlhVGFza1N1Ym1pc3Npb24SDwoHdGFza19pZBgBIAEoCRI1CgZzdGF0dXMYAiABKA4yJS5tYW51cy5hZGRvbi5tZWRpYS52MS5NZWRpYVRhc2tTdGF0dXMSFAoMcmVzb3VyY2VfdXJpGAMgASgJEiEKGXN1Z2dlc3RlZF93YWxsX3RpbWVvdXRfbXMYBCABKAMSOQoIYXBwcm92YWwYBSABKAsyJy5tYW51cy5hZGRvbi5tZWRpYS52MS5NZWRpYVRhc2tBcHByb3ZhbBI3CgVxdWV1ZRgGIAEoCzIoLm1hbnVzLmFkZG9uLm1lZGlhLnYxLk1lZGlhVGFza1F1ZXVlSW5mbxI7Cglwcm9tb3Rpb24YByABKAsyKC5tYW51cy5hZGRvbi5tZWRpYS52MS5NZWRpYVRhc2tQcm9tb3Rpb24isQEKGE1lZGlhQmF0Y2hTdWJtaXNzaW9uSXRlbRITCgtiYXRjaF9pbmRleBgBIAEoBRI/CgpzdWJtaXNzaW9uGAIgASgLMikubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFUYXNrU3VibWlzc2lvbkgAEjUKBWVycm9yGAMgASgLMiQubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFUYXNrRXJyb3JIAEIICgZyZXN1bHQi/QQKEFZpZGVvVGFza0RldGFpbHMSFAoMYXNwZWN0X3JhdGlvGAEgASgJEhIKCnJlc29sdXRpb24YAiABKAkSGAoQZHVyYXRpb25fc2Vjb25kcxgDIAEoBRIWCg5nZW5lcmF0ZV9hdWRpbxgEIAEoCBIRCgl0YXNrX3R5cGUYBSABKAkSOAoHdXBzY2FsZRgGIAEoCzInLm1hbnVzLmFkZG9uLm1lZGlhLnYxLlZpZGVvVXBzY2FsZU1lZGlhEj0KCnJlZmVyZW5jZXMYDSADKAsyKS5tYW51cy5hZGRvbi5tZWRpYS52MS5WaWRlb1JlZmVyZW5jZUFzc2V0EkEKDmZpcnN0X2tleWZyYW1lGA8gASgLMikubWFudXMuYWRkb24ubWVkaWEudjEuVmlkZW9SZWZlcmVuY2VBc3NldBJACg1sYXN0X2tleWZyYW1lGBAgASgLMikubWFudXMuYWRkb24ubWVkaWEudjEuVmlkZW9SZWZlcmVuY2VBc3NldEoECAcQCEoECAgQCUoECAkQCkoECAoQC0oECAsQDEoECAwQDUoECA4QD1IVcmVmZXJlbmNlX29iamVjdF9rZXlzUht2aWRlb19yZWZlcmVuY2Vfb2JqZWN0X2tleXNSG2F1ZGlvX3JlZmVyZW5jZV9vYmplY3Rfa2V5c1IVcmVmZXJlbmNlX2hvc3RfYXNzZXRzUht2aWRlb19yZWZlcmVuY2VfaG9zdF9hc3NldHNSG2F1ZGlvX3JlZmVyZW5jZV9ob3N0X2Fzc2V0c1IXcmVmZXJlbmNlX2Rpc3BsYXlfbmFtZXNSF3JlZmVyZW5jZV9kb3dubG9hZF91cmxzIrMBChFWaWRlb1Vwc2NhbGVNZWRpYRIUCgxzb3VyY2Vfd2lkdGgYASABKAUSFQoNc291cmNlX2hlaWdodBgCIAEoBRIYChBkdXJhdGlvbl9zZWNvbmRzGAMgASgBEhQKDHRhcmdldF93aWR0aBgEIAEoBRIVCg10YXJnZXRfaGVpZ2h0GAUgASgFEhYKDnVwc2NhbGVfZmFjdG9yGAYgASgBEhIKCnNvdXJjZV9mcHMYByABKAEixQYKCU1lZGlhVGFzaxIPCgd0YXNrX2lkGAEgASgJEi0KBGtpbmQYAiABKA4yHy5tYW51cy5hZGRvbi5tZWRpYS52MS5NZWRpYUtpbmQSNQoGc3RhdHVzGAMgASgOMiUubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFUYXNrU3RhdHVzEg0KBWJyaWVmGAQgASgJEg4KBnByb21wdBgFIAEoCRINCgVtb2RlbBgGIAEoCRITCgtzdGFnZV9sYWJlbBgHIAEoCRIUCgx0cmlnZ2VyZWRfYnkYCCABKAkSEAoIcmV2aXNpb24YCSABKAUSFgoOcGFyZW50X3Rhc2tfaWQYCiABKAkSDgoGbGVnYWN5GAsgASgIEjMKBWJhdGNoGAwgASgLMiQubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFUYXNrQmF0Y2gSFgoOYXJ0aWZhY3RfY291bnQYDSABKAUSPgoJYXJ0aWZhY3RzGA4gAygLMisubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFEb3dubG9hZEFydGlmYWN0EjMKBWVycm9yGA8gASgLMiQubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFUYXNrRXJyb3ISLgoKY3JlYXRlZF9hdBgQIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASLgoKdXBkYXRlZF9hdBgRIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASNwoFdmlkZW8YEiABKAsyJi5tYW51cy5hZGRvbi5tZWRpYS52MS5WaWRlb1Rhc2tEZXRhaWxzSAASOQoIYXBwcm92YWwYEyABKAsyJy5tYW51cy5hZGRvbi5tZWRpYS52MS5NZWRpYVRhc2tBcHByb3ZhbBI3CgVxdWV1ZRgUIAEoCzIoLm1hbnVzLmFkZG9uLm1lZGlhLnYxLk1lZGlhVGFza1F1ZXVlSW5mbxI7Cglwcm9tb3Rpb24YFSABKAsyKC5tYW51cy5hZGRvbi5tZWRpYS52MS5NZWRpYVRhc2tQcm9tb3Rpb24SFwoPc2Vzc2lvbl9maWxlX2lkGBYgASgJQgkKB2RldGFpbHMqaQoJTWVkaWFLaW5kEhoKFk1FRElBX0tJTkRfVU5TUEVDSUZJRUQQABIUChBNRURJQV9LSU5EX1ZJREVPEAESFAoQTUVESUFfS0lORF9JTUFHRRACEhQKEE1FRElBX0tJTkRfQVVESU8QAyr8AQoPTWVkaWFUYXNrU3RhdHVzEiEKHU1FRElBX1RBU0tfU1RBVFVTX1VOU1BFQ0lGSUVEEAASHAoYTUVESUFfVEFTS19TVEFUVVNfUVVFVUVEEAESKgomTUVESUFfVEFTS19TVEFUVVNfV0FJVElOR19DT05GSVJNQVRJT04QAhIgChxNRURJQV9UQVNLX1NUQVRVU19HRU5FUkFUSU5HEAMSGwoXTUVESUFfVEFTS19TVEFUVVNfUkVBRFkQBBIcChhNRURJQV9UQVNLX1NUQVRVU19GQUlMRUQQBRIfChtNRURJQV9UQVNLX1NUQVRVU19DQU5DRUxMRUQQBirDAQoYTWVkaWFBcHByb3ZhbEFjY2VwdFNjb3BlEisKJ01FRElBX0FQUFJPVkFMX0FDQ0VQVF9TQ09QRV9VTlNQRUNJRklFRBAAEiQKIE1FRElBX0FQUFJPVkFMX0FDQ0VQVF9TQ09QRV9PTkNFEAESKQolTUVESUFfQVBQUk9WQUxfQUNDRVBUX1NDT1BFX1RISVNfVEFTSxACEikKJU1FRElBX0FQUFJPVkFMX0FDQ0VQVF9TQ09QRV9BTExfVEFTS1MQAyqxAQoVTWVkaWFBcHByb3ZhbERlY2lzaW9uEicKI01FRElBX0FQUFJPVkFMX0RFQ0lTSU9OX1VOU1BFQ0lGSUVEEAASIwofTUVESUFfQVBQUk9WQUxfREVDSVNJT05fUEVORElORxABEiQKIE1FRElBX0FQUFJPVkFMX0RFQ0lTSU9OX0FQUFJPVkVEEAISJAogTUVESUFfQVBQUk9WQUxfREVDSVNJT05fUkVKRUNURUQQAyqzAQoSTWVkaWFDYW5jZWxPdXRjb21lEiQKIE1FRElBX0NBTkNFTF9PVVRDT01FX1VOU1BFQ0lGSUVEEAASIgoeTUVESUFfQ0FOQ0VMX09VVENPTUVfQ0FOQ0VMTEVEEAESKAokTUVESUFfQ0FOQ0VMX09VVENPTUVfQUxSRUFEWV9TVEFSVEVEEAISKQolTUVESUFfQ0FOQ0VMX09VVENPTUVfQUxSRUFEWV9GSU5JU0hFRBADYgZwcm90bzM", [file_google_protobuf_timestamp]);
var MediaTaskErrorSchema = /* @__PURE__ */ messageDesc(file_manus_addon_media_v1_common, 8);
var MediaTaskSchema = /* @__PURE__ */ messageDesc(file_manus_addon_media_v1_common, 15);
var MediaKind;
(function(MediaKind) {
  MediaKind[MediaKind["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  MediaKind[MediaKind["VIDEO"] = 1] = "VIDEO";
  MediaKind[MediaKind["IMAGE"] = 2] = "IMAGE";
  MediaKind[MediaKind["AUDIO"] = 3] = "AUDIO";
})(MediaKind || (MediaKind = {}));
var MediaTaskStatus;
(function(MediaTaskStatus) {
  MediaTaskStatus[MediaTaskStatus["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  MediaTaskStatus[MediaTaskStatus["QUEUED"] = 1] = "QUEUED";
  MediaTaskStatus[MediaTaskStatus["WAITING_CONFIRMATION"] = 2] = "WAITING_CONFIRMATION";
  MediaTaskStatus[MediaTaskStatus["GENERATING"] = 3] = "GENERATING";
  MediaTaskStatus[MediaTaskStatus["READY"] = 4] = "READY";
  MediaTaskStatus[MediaTaskStatus["FAILED"] = 5] = "FAILED";
  MediaTaskStatus[MediaTaskStatus["CANCELLED"] = 6] = "CANCELLED";
})(MediaTaskStatus || (MediaTaskStatus = {}));
var MediaApprovalAcceptScope;
(function(MediaApprovalAcceptScope) {
  MediaApprovalAcceptScope[MediaApprovalAcceptScope["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  MediaApprovalAcceptScope[MediaApprovalAcceptScope["ONCE"] = 1] = "ONCE";
  MediaApprovalAcceptScope[MediaApprovalAcceptScope["THIS_TASK"] = 2] = "THIS_TASK";
  MediaApprovalAcceptScope[MediaApprovalAcceptScope["ALL_TASKS"] = 3] = "ALL_TASKS";
})(MediaApprovalAcceptScope || (MediaApprovalAcceptScope = {}));
var MediaApprovalDecision;
(function(MediaApprovalDecision) {
  MediaApprovalDecision[MediaApprovalDecision["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  MediaApprovalDecision[MediaApprovalDecision["PENDING"] = 1] = "PENDING";
  MediaApprovalDecision[MediaApprovalDecision["APPROVED"] = 2] = "APPROVED";
  MediaApprovalDecision[MediaApprovalDecision["REJECTED"] = 3] = "REJECTED";
})(MediaApprovalDecision || (MediaApprovalDecision = {}));
var MediaCancelOutcome;
(function(MediaCancelOutcome) {
  MediaCancelOutcome[MediaCancelOutcome["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  MediaCancelOutcome[MediaCancelOutcome["CANCELLED"] = 1] = "CANCELLED";
  MediaCancelOutcome[MediaCancelOutcome["ALREADY_STARTED"] = 2] = "ALREADY_STARTED";
  MediaCancelOutcome[MediaCancelOutcome["ALREADY_FINISHED"] = 3] = "ALREADY_FINISHED";
})(MediaCancelOutcome || (MediaCancelOutcome = {}));

// packages/addon-rpc/dist/gen/manus/addon/media/v1/studio_pb.js
var file_manus_addon_media_v1_studio = /* @__PURE__ */ fileDesc("CiFtYW51cy9hZGRvbi9tZWRpYS92MS9zdHVkaW8ucHJvdG8SFG1hbnVzLmFkZG9uLm1lZGlhLnYxIpUCCg9TdHVkaW9Bc3NldEl0ZW0SEAoIZmlsZV91aWQYASABKAkSEwoLc2Vzc2lvbl91aWQYAiABKAkSEQoJZmlsZV9uYW1lGAMgASgJEhQKDGRpc3BsYXlfbmFtZRgEIAEoCRIRCgltaW1lX3R5cGUYBSABKAkSMwoEa2luZBgGIAEoDjIlLm1hbnVzLmFkZG9uLm1lZGlhLnYxLlN0dWRpb0Fzc2V0S2luZBIUCgxkb3dubG9hZF91cmwYByABKAkSEQoJY292ZXJfdXJsGAggASgJEhUKDXVwZGF0ZWRfYXRfbXMYCSABKAMSFQoNc2Vzc2lvbl90aXRsZRgKIAEoCRITCgtkdXJhdGlvbl9tcxgLIAEoAyKvAQoYTGlzdFNlc3Npb25Bc3NldHNSZXF1ZXN0EhMKC3Nlc3Npb25fdWlkGAEgASgJEjQKBWtpbmRzGAIgAygOMiUubWFudXMuYWRkb24ubWVkaWEudjEuU3R1ZGlvQXNzZXRLaW5kEhIKCm1pbWVfdHlwZXMYAyADKAkSDQoFcXVlcnkYBCABKAkSEQoJcGFnZV9zaXplGAUgASgFEhIKCnBhZ2VfdG9rZW4YBiABKAkifAoZTGlzdFNlc3Npb25Bc3NldHNSZXNwb25zZRI0CgVpdGVtcxgBIAMoCzIlLm1hbnVzLmFkZG9uLm1lZGlhLnYxLlN0dWRpb0Fzc2V0SXRlbRIXCg9uZXh0X3BhZ2VfdG9rZW4YAiABKAkSEAoIaGFzX21vcmUYAyABKAgimgEKGExpc3RMaWJyYXJ5QXNzZXRzUmVxdWVzdBI0CgVraW5kcxgBIAMoDjIlLm1hbnVzLmFkZG9uLm1lZGlhLnYxLlN0dWRpb0Fzc2V0S2luZBISCgptaW1lX3R5cGVzGAIgAygJEg0KBXF1ZXJ5GAMgASgJEhEKCXBhZ2Vfc2l6ZRgEIAEoBRISCgpwYWdlX3Rva2VuGAUgASgJInwKGUxpc3RMaWJyYXJ5QXNzZXRzUmVzcG9uc2USNAoFaXRlbXMYASADKAsyJS5tYW51cy5hZGRvbi5tZWRpYS52MS5TdHVkaW9Bc3NldEl0ZW0SFwoPbmV4dF9wYWdlX3Rva2VuGAIgASgJEhAKCGhhc19tb3JlGAMgASgIIngKFU1lZGlhVXNlQ29uc2VudFN0YXR1cxIRCgljb25zZW50ZWQYASABKAgSFAoMY29weV92ZXJzaW9uGAIgASgJEhcKD2NvbnNlbnRlZF9hdF9tcxgDIAEoAxIdChVyZXF1aXJlZF9jb3B5X3ZlcnNpb24YBCABKAkiGwoZR2V0TWVkaWFVc2VDb25zZW50UmVxdWVzdCJaChpHZXRNZWRpYVVzZUNvbnNlbnRSZXNwb25zZRI8Cgdjb25zZW50GAEgASgLMisubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFVc2VDb25zZW50U3RhdHVzInQKHUNvbmZpcm1NZWRpYVVzZUNvbnNlbnRSZXF1ZXN0EhQKDGNvcHlfdmVyc2lvbhgBIAEoCRIlCh1yaWdodHNfYW5kX2NvbnNlbnRzX2NvbmZpcm1lZBgCIAEoCBIWCg50ZXJtc19hY2NlcHRlZBgDIAEoCCJeCh5Db25maXJtTWVkaWFVc2VDb25zZW50UmVzcG9uc2USPAoHY29uc2VudBgBIAEoCzIrLm1hbnVzLmFkZG9uLm1lZGlhLnYxLk1lZGlhVXNlQ29uc2VudFN0YXR1cyJ+ChdHZXRTdHVkaW9Db250ZXh0UmVxdWVzdBITCgtzZXNzaW9uX3VpZBgBIAEoCRIXCg9leHBlcmltZW50X2tleXMYAiADKAkSNQoEdmlldxgDIAEoDjInLm1hbnVzLmFkZG9uLm1lZGlhLnYxLlN0dWRpb0NvbnRleHRWaWV3IlEKIVZpZGVvUmVzb2x1dGlvbkR1cmF0aW9uQ29uc3RyYWludBISCgpyZXNvbHV0aW9uGAEgASgJEhgKEGR1cmF0aW9uX3NlY29uZHMYAiABKAUi6AEKEVZpZGVvTW9kZWxQcm9maWxlEhUKDWFzcGVjdF9yYXRpb3MYASADKAkSEwoLcmVzb2x1dGlvbnMYAiADKAkSGQoRYWxsb3dlZF9kdXJhdGlvbnMYAyADKAUSFAoMbWluX2R1cmF0aW9uGAQgASgFEhQKDG1heF9kdXJhdGlvbhgFIAEoBRJgCh9yZXNvbHV0aW9uX2R1cmF0aW9uX2NvbnN0cmFpbnRzGAYgAygLMjcubWFudXMuYWRkb24ubWVkaWEudjEuVmlkZW9SZXNvbHV0aW9uRHVyYXRpb25Db25zdHJhaW50IpMBChlWaWRlb01vZGVsUmVmZXJlbmNlTGltaXRzEhIKCm1heF9pbWFnZXMYASABKAUSEgoKbWF4X3ZpZGVvcxgCIAEoBRISCgptYXhfYXVkaW9zGAMgASgFEhoKEnN1cHBvcnRzX2tleWZyYW1lcxgEIAEoCBIeChZzdXBwb3J0c19sYXN0X2tleWZyYW1lGAUgASgIIpsDChVWaWRlb01vZGVsQ2F0YWxvZ0l0ZW0SCgoCaWQYASABKAkSFAoMZGlzcGxheV9uYW1lGAIgASgJEhIKCnNvcnRfb3JkZXIYAyABKAUSEgoKaXNfZGVmYXVsdBgEIAEoCBIQCghwcm9fb25seRgFIAEoCBI9CgphdWRpb19tb2RlGAYgASgOMikubWFudXMuYWRkb24ubWVkaWEudjEuVmlkZW9Nb2RlbEF1ZGlvTW9kZRIiChplc3RpbWF0ZWRfZHVyYXRpb25fc2Vjb25kcxgHIAEoBRIRCglwcm9tb190YWcYCCABKAkSOAoHcHJvZmlsZRgJIAEoCzInLm1hbnVzLmFkZG9uLm1lZGlhLnYxLlZpZGVvTW9kZWxQcm9maWxlEkkKEHJlZmVyZW5jZV9saW1pdHMYCiABKAsyLy5tYW51cy5hZGRvbi5tZWRpYS52MS5WaWRlb01vZGVsUmVmZXJlbmNlTGltaXRzEhEKCWF2YWlsYWJsZRgLIAEoCBIYChByZXF1aXJlc191cGdyYWRlGAwgASgIItgBChpTdHVkaW9Qcm9tb3Rpb25FbnRpdGxlbWVudBIVCg1wcm9tb3Rpb25fa2V5GAEgASgJEhMKC2NhbXBhaWduX2lkGAIgASgJEhgKEGNvc3RfY2FtcGFpZ25faWQYAyABKAkSDgoGYWN0aXZlGAQgASgIEhQKDGVuZHNfYXRfdW5peBgFIAEoAxIXCg9lbGlnaWJsZV9tb2RlbHMYBiADKAkSHAoUbWF4X2R1cmF0aW9uX3NlY29uZHMYByABKAUSFwoPcmVtYWluaW5nX3VuaXRzGAggASgFIqgFChhHZXRTdHVkaW9Db250ZXh0UmVzcG9uc2USEwoLdmlwX3ZlcnNpb24YASABKAkSFAoMaXNfcGFpZF90aWVyGAIgASgIEhkKEWRpc2FibGVkX2ZlYXR1cmVzGAMgAygJEiEKGXZpZGVvX2dlbmVyYXRpb25fZGlzYWJsZWQYBCABKAgSGQoRYXZhaWxhYmxlX2NyZWRpdHMYBSABKAMSEwoLY2FtcGFpZ25faWQYBiABKAkSYwoTZXhwZXJpbWVudF92YXJpYW50cxgHIAMoCzJGLm1hbnVzLmFkZG9uLm1lZGlhLnYxLkdldFN0dWRpb0NvbnRleHRSZXNwb25zZS5FeHBlcmltZW50VmFyaWFudHNFbnRyeRIPCgdwcm9kdWN0GAggASgJEhcKD2FjY291bnRfYmxvY2tlZBgJIAEoCBJGChFtZWRpYV91c2VfY29uc2VudBgKIAEoCzIrLm1hbnVzLmFkZG9uLm1lZGlhLnYxLk1lZGlhVXNlQ29uc2VudFN0YXR1cxI7CgZtb2RlbHMYCyADKAsyKy5tYW51cy5hZGRvbi5tZWRpYS52MS5WaWRlb01vZGVsQ2F0YWxvZ0l0ZW0SGAoQZGVmYXVsdF9tb2RlbF9pZBgMIAEoCRJLChFhY3RpdmVfcHJvbW90aW9ucxgNIAMoCzIwLm1hbnVzLmFkZG9uLm1lZGlhLnYxLlN0dWRpb1Byb21vdGlvbkVudGl0bGVtZW50Ej0KDGFwcGxpZWRfdmlldxgOIAEoDjInLm1hbnVzLmFkZG9uLm1lZGlhLnYxLlN0dWRpb0NvbnRleHRWaWV3GjkKF0V4cGVyaW1lbnRWYXJpYW50c0VudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCToCOAEqyAEKD1N0dWRpb0Fzc2V0S2luZBIhCh1TVFVESU9fQVNTRVRfS0lORF9VTlNQRUNJRklFRBAAEhsKF1NUVURJT19BU1NFVF9LSU5EX0lNQUdFEAESGwoXU1RVRElPX0FTU0VUX0tJTkRfVklERU8QAhIbChdTVFVESU9fQVNTRVRfS0lORF9BVURJTxADEh4KGlNUVURJT19BU1NFVF9LSU5EX0RPQ1VNRU5UEAQSGwoXU1RVRElPX0FTU0VUX0tJTkRfT1RIRVIQBSqpAQoTVmlkZW9Nb2RlbEF1ZGlvTW9kZRImCiJWSURFT19NT0RFTF9BVURJT19NT0RFX1VOU1BFQ0lGSUVEEAASIwofVklERU9fTU9ERUxfQVVESU9fTU9ERV9PUFRJT05BTBABEiQKIFZJREVPX01PREVMX0FVRElPX01PREVfQUxXQVlTX09OEAISHwobVklERU9fTU9ERUxfQVVESU9fTU9ERV9OT05FEAMqewoRU3R1ZGlvQ29udGV4dFZpZXcSIwofU1RVRElPX0NPTlRFWFRfVklFV19VTlNQRUNJRklFRBAAEhwKGFNUVURJT19DT05URVhUX1ZJRVdfRlVMTBABEiMKH1NUVURJT19DT05URVhUX1ZJRVdfRU5USVRMRU1FTlQQAmIGcHJvdG8z");
var StudioAssetKind;
(function(StudioAssetKind) {
  StudioAssetKind[StudioAssetKind["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  StudioAssetKind[StudioAssetKind["IMAGE"] = 1] = "IMAGE";
  StudioAssetKind[StudioAssetKind["VIDEO"] = 2] = "VIDEO";
  StudioAssetKind[StudioAssetKind["AUDIO"] = 3] = "AUDIO";
  StudioAssetKind[StudioAssetKind["DOCUMENT"] = 4] = "DOCUMENT";
  StudioAssetKind[StudioAssetKind["OTHER"] = 5] = "OTHER";
})(StudioAssetKind || (StudioAssetKind = {}));
var VideoModelAudioMode;
(function(VideoModelAudioMode) {
  VideoModelAudioMode[VideoModelAudioMode["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  VideoModelAudioMode[VideoModelAudioMode["OPTIONAL"] = 1] = "OPTIONAL";
  VideoModelAudioMode[VideoModelAudioMode["ALWAYS_ON"] = 2] = "ALWAYS_ON";
  VideoModelAudioMode[VideoModelAudioMode["NONE"] = 3] = "NONE";
})(VideoModelAudioMode || (VideoModelAudioMode = {}));
var StudioContextView;
(function(StudioContextView) {
  StudioContextView[StudioContextView["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  StudioContextView[StudioContextView["FULL"] = 1] = "FULL";
  StudioContextView[StudioContextView["ENTITLEMENT"] = 2] = "ENTITLEMENT";
})(StudioContextView || (StudioContextView = {}));

// packages/addon-rpc/dist/gen/manus/addon/media/v1/video_pb.js
var file_manus_addon_media_v1_video = /* @__PURE__ */ fileDesc("CiBtYW51cy9hZGRvbi9tZWRpYS92MS92aWRlby5wcm90bxIUbWFudXMuYWRkb24ubWVkaWEudjEi9wUKFkNyZWF0ZVZpZGVvVGFza1JlcXVlc3QSFwoPaWRlbXBvdGVuY3lfa2V5GAEgASgJEg0KBWJyaWVmGAIgASgJEg4KBnByb21wdBgDIAEoCRINCgVtb2RlbBgEIAEoCRIUCgxhc3BlY3RfcmF0aW8YBSABKAkSEgoKcmVzb2x1dGlvbhgGIAEoCRIYChBkdXJhdGlvbl9zZWNvbmRzGAcgASgFEhYKDmdlbmVyYXRlX2F1ZGlvGAggASgIEiEKGWZpcnN0X2tleWZyYW1lX29iamVjdF9rZXkYCiABKAkSIAoYbGFzdF9rZXlmcmFtZV9vYmplY3Rfa2V5GAsgASgJEhIKCmJhdGNoX3NpemUYDCABKAUSEQoJdGFza190eXBlGA8gASgJEksKGWZpcnN0X2tleWZyYW1lX2hvc3RfYXNzZXQYESABKAsyKC5tYW51cy5hZGRvbi5tZWRpYS52MS5Ib3N0QXNzZXRSZWZlcmVuY2USSgoYbGFzdF9rZXlmcmFtZV9ob3N0X2Fzc2V0GBIgASgLMigubWFudXMuYWRkb24ubWVkaWEudjEuSG9zdEFzc2V0UmVmZXJlbmNlEhMKC291dHB1dF9wYXRoGBUgASgJEj0KCnJlZmVyZW5jZXMYFiADKAsyKS5tYW51cy5hZGRvbi5tZWRpYS52MS5WaWRlb1JlZmVyZW5jZUFzc2V0EhsKE3NraXBfZnJlZV9wcm9tb3Rpb24YFyABKAhKBAgJEApKBAgNEA5KBAgOEA9KBAgQEBFKBAgTEBRKBAgUEBVSFXJlZmVyZW5jZV9vYmplY3Rfa2V5c1IbdmlkZW9fcmVmZXJlbmNlX29iamVjdF9rZXlzUhthdWRpb19yZWZlcmVuY2Vfb2JqZWN0X2tleXNSFXJlZmVyZW5jZV9ob3N0X2Fzc2V0c1IbdmlkZW9fcmVmZXJlbmNlX2hvc3RfYXNzZXRzUhthdWRpb19yZWZlcmVuY2VfaG9zdF9hc3NldHMiagoXQ3JlYXRlVmlkZW9UYXNrUmVzcG9uc2USEAoIYmF0Y2hfaWQYASABKAkSPQoFaXRlbXMYAiADKAsyLi5tYW51cy5hZGRvbi5tZWRpYS52MS5NZWRpYUJhdGNoU3VibWlzc2lvbkl0ZW0ijwIKH0NyZWF0ZVZpZGVvVmFyaWF0aW9uVGFza1JlcXVlc3QSFwoPaWRlbXBvdGVuY3lfa2V5GAEgASgJEg0KBWJyaWVmGAIgASgJEg4KBnByb21wdBgDIAEoCRINCgVtb2RlbBgFIAEoCRISCgpyZXNvbHV0aW9uGAYgASgJEhYKDmdlbmVyYXRlX2F1ZGlvGAcgASgIEiMKG3ZpZGVvX3JlZmVyZW5jZV9vYmplY3Rfa2V5cxgIIAMoCRISCgpiYXRjaF9zaXplGAkgASgFEhkKEXNvdXJjZV9vYmplY3Rfa2V5GAQgASgJEhMKC291dHB1dF9wYXRoGAsgASgJSgQIChALUgpzb3VyY2VfdXJsInMKIENyZWF0ZVZpZGVvVmFyaWF0aW9uVGFza1Jlc3BvbnNlEhAKCGJhdGNoX2lkGAEgASgJEj0KBWl0ZW1zGAIgAygLMi4ubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFCYXRjaFN1Ym1pc3Npb25JdGVtInEKF1Vwc2NhbGVWaWRlb1Rhc2tSZXF1ZXN0EhcKD2lkZW1wb3RlbmN5X2tleRgBIAEoCRINCgVicmllZhgCIAEoCRIZChFzb3VyY2Vfb2JqZWN0X2tleRgDIAEoCRITCgtvdXRwdXRfcGF0aBgEIAEoCSK3AQoYVXBzY2FsZVZpZGVvVGFza1Jlc3BvbnNlEj0KCnN1Ym1pc3Npb24YASABKAsyKS5tYW51cy5hZGRvbi5tZWRpYS52MS5NZWRpYVRhc2tTdWJtaXNzaW9uEg8KB3NraXBwZWQYAiABKAgSEwoLc2tpcF9yZWFzb24YAyABKAkSNgoFbWVkaWEYBCABKAsyJy5tYW51cy5hZGRvbi5tZWRpYS52MS5WaWRlb1Vwc2NhbGVNZWRpYSJwChdBcHByb3ZlTWVkaWFUYXNrUmVxdWVzdBIPCgd0YXNrX2lkGAEgASgJEkQKDGFjY2VwdF9zY29wZRgCIAEoDjIuLm1hbnVzLmFkZG9uLm1lZGlhLnYxLk1lZGlhQXBwcm92YWxBY2NlcHRTY29wZSKIAQoYQXBwcm92ZU1lZGlhVGFza1Jlc3BvbnNlEi0KBHRhc2sYASABKAsyHy5tYW51cy5hZGRvbi5tZWRpYS52MS5NZWRpYVRhc2sSPQoKc3VibWlzc2lvbhgCIAEoCzIpLm1hbnVzLmFkZG9uLm1lZGlhLnYxLk1lZGlhVGFza1N1Ym1pc3Npb24iKQoWUmVqZWN0TWVkaWFUYXNrUmVxdWVzdBIPCgd0YXNrX2lkGAEgASgJIkgKF1JlamVjdE1lZGlhVGFza1Jlc3BvbnNlEi0KBHRhc2sYASABKAsyHy5tYW51cy5hZGRvbi5tZWRpYS52MS5NZWRpYVRhc2siXQoWQ2FuY2VsTWVkaWFUYXNrUmVxdWVzdBIPCgd0YXNrX2lkGAEgASgJEg4KBnJlYXNvbhgCIAEoCRIiChpyZXF1aXJlX3BhaWRfc2tpcF9lbGlnaWJsZRgDIAEoCCKDAQoXQ2FuY2VsTWVkaWFUYXNrUmVzcG9uc2USOQoHb3V0Y29tZRgBIAEoDjIoLm1hbnVzLmFkZG9uLm1lZGlhLnYxLk1lZGlhQ2FuY2VsT3V0Y29tZRItCgR0YXNrGAIgASgLMh8ubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFUYXNrYgZwcm90bzM", [file_manus_addon_media_v1_common]);

// packages/addon-rpc/dist/gen/manus/addon/media/v1/media_pb.js
var file_manus_addon_media_v1_media = /* @__PURE__ */ fileDesc("CiBtYW51cy9hZGRvbi9tZWRpYS92MS9tZWRpYS5wcm90bxIUbWFudXMuYWRkb24ubWVkaWEudjEiawodQ3JlYXRlRmlsZVVwbG9hZFRpY2tldFJlcXVlc3QSEAoIZmlsZW5hbWUYASABKAkSFAoMY29udGVudF90eXBlGAIgASgJEhIKCnNpemVfYnl0ZXMYAyABKAMSDgoGc2hhMjU2GAQgASgJIpUCCh5DcmVhdGVGaWxlVXBsb2FkVGlja2V0UmVzcG9uc2USEgoKb2JqZWN0X2tleRgBIAEoCRISCgp1cGxvYWRfdXJsGAIgASgJEmMKEHJlcXVpcmVkX2hlYWRlcnMYAyADKAsySS5tYW51cy5hZGRvbi5tZWRpYS52MS5DcmVhdGVGaWxlVXBsb2FkVGlja2V0UmVzcG9uc2UuUmVxdWlyZWRIZWFkZXJzRW50cnkSLgoKZXhwaXJlc19hdBgEIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXAaNgoUUmVxdWlyZWRIZWFkZXJzRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4ASKHAQoZQmF0Y2hHZXRNZWRpYVRhc2tzUmVxdWVzdBIQCgh0YXNrX2lkcxgBIAMoCRIQCghiYXRjaF9pZBgCIAEoCRIdChVpbmNsdWRlX2Rvd25sb2FkX3VybHMYAyABKAgSJwofaW5jbHVkZV9yZWZlcmVuY2VfZG93bmxvYWRfdXJscxgEIAEoCCJMChpCYXRjaEdldE1lZGlhVGFza3NSZXNwb25zZRIuCgV0YXNrcxgBIAMoCzIfLm1hbnVzLmFkZG9uLm1lZGlhLnYxLk1lZGlhVGFzayKrAQocTGlzdFNlc3Npb25NZWRpYVRhc2tzUmVxdWVzdBItCgRraW5kGAEgASgOMh8ubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFLaW5kEg0KBWxpbWl0GAIgASgFEjQKEHNpbmNlX3VwZGF0ZWRfYXQYAyABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEhcKD2luY2x1ZGVfZGVsZXRlZBgEIAEoCCL2AQodTGlzdFNlc3Npb25NZWRpYVRhc2tzUmVzcG9uc2USLgoFdGFza3MYASADKAsyHy5tYW51cy5hZGRvbi5tZWRpYS52MS5NZWRpYVRhc2sSGAoQZ2VuZXJhdGluZ19jb3VudBgCIAEoBRJGCg1kZWxldGVkX3Rhc2tzGAMgAygLMi8ubWFudXMuYWRkb24ubWVkaWEudjEuTWVkaWFEZWxldGVkVGFza1RvbWJzdG9uZRJDCg5hcnRpZmFjdF9tZXRhcxgEIAMoCzIrLm1hbnVzLmFkZG9uLm1lZGlhLnYxLk1lZGlhVGFza0FydGlmYWN0TWV0YSIpChZEZWxldGVNZWRpYVRhc2tSZXF1ZXN0Eg8KB3Rhc2tfaWQYASABKAkiGQoXRGVsZXRlTWVkaWFUYXNrUmVzcG9uc2UyoA4KDE1lZGlhU2VydmljZRKDAQoWQ3JlYXRlRmlsZVVwbG9hZFRpY2tldBIzLm1hbnVzLmFkZG9uLm1lZGlhLnYxLkNyZWF0ZUZpbGVVcGxvYWRUaWNrZXRSZXF1ZXN0GjQubWFudXMuYWRkb24ubWVkaWEudjEuQ3JlYXRlRmlsZVVwbG9hZFRpY2tldFJlc3BvbnNlEm4KD0NyZWF0ZVZpZGVvVGFzaxIsLm1hbnVzLmFkZG9uLm1lZGlhLnYxLkNyZWF0ZVZpZGVvVGFza1JlcXVlc3QaLS5tYW51cy5hZGRvbi5tZWRpYS52MS5DcmVhdGVWaWRlb1Rhc2tSZXNwb25zZRKJAQoYQ3JlYXRlVmlkZW9WYXJpYXRpb25UYXNrEjUubWFudXMuYWRkb24ubWVkaWEudjEuQ3JlYXRlVmlkZW9WYXJpYXRpb25UYXNrUmVxdWVzdBo2Lm1hbnVzLmFkZG9uLm1lZGlhLnYxLkNyZWF0ZVZpZGVvVmFyaWF0aW9uVGFza1Jlc3BvbnNlEnEKEFVwc2NhbGVWaWRlb1Rhc2sSLS5tYW51cy5hZGRvbi5tZWRpYS52MS5VcHNjYWxlVmlkZW9UYXNrUmVxdWVzdBouLm1hbnVzLmFkZG9uLm1lZGlhLnYxLlVwc2NhbGVWaWRlb1Rhc2tSZXNwb25zZRJxChBBcHByb3ZlTWVkaWFUYXNrEi0ubWFudXMuYWRkb24ubWVkaWEudjEuQXBwcm92ZU1lZGlhVGFza1JlcXVlc3QaLi5tYW51cy5hZGRvbi5tZWRpYS52MS5BcHByb3ZlTWVkaWFUYXNrUmVzcG9uc2USbgoPUmVqZWN0TWVkaWFUYXNrEiwubWFudXMuYWRkb24ubWVkaWEudjEuUmVqZWN0TWVkaWFUYXNrUmVxdWVzdBotLm1hbnVzLmFkZG9uLm1lZGlhLnYxLlJlamVjdE1lZGlhVGFza1Jlc3BvbnNlEm4KD0NhbmNlbE1lZGlhVGFzaxIsLm1hbnVzLmFkZG9uLm1lZGlhLnYxLkNhbmNlbE1lZGlhVGFza1JlcXVlc3QaLS5tYW51cy5hZGRvbi5tZWRpYS52MS5DYW5jZWxNZWRpYVRhc2tSZXNwb25zZRJ3ChJCYXRjaEdldE1lZGlhVGFza3MSLy5tYW51cy5hZGRvbi5tZWRpYS52MS5CYXRjaEdldE1lZGlhVGFza3NSZXF1ZXN0GjAubWFudXMuYWRkb24ubWVkaWEudjEuQmF0Y2hHZXRNZWRpYVRhc2tzUmVzcG9uc2USgAEKFUxpc3RTZXNzaW9uTWVkaWFUYXNrcxIyLm1hbnVzLmFkZG9uLm1lZGlhLnYxLkxpc3RTZXNzaW9uTWVkaWFUYXNrc1JlcXVlc3QaMy5tYW51cy5hZGRvbi5tZWRpYS52MS5MaXN0U2Vzc2lvbk1lZGlhVGFza3NSZXNwb25zZRJuCg9EZWxldGVNZWRpYVRhc2sSLC5tYW51cy5hZGRvbi5tZWRpYS52MS5EZWxldGVNZWRpYVRhc2tSZXF1ZXN0Gi0ubWFudXMuYWRkb24ubWVkaWEudjEuRGVsZXRlTWVkaWFUYXNrUmVzcG9uc2USdAoRTGlzdFNlc3Npb25Bc3NldHMSLi5tYW51cy5hZGRvbi5tZWRpYS52MS5MaXN0U2Vzc2lvbkFzc2V0c1JlcXVlc3QaLy5tYW51cy5hZGRvbi5tZWRpYS52MS5MaXN0U2Vzc2lvbkFzc2V0c1Jlc3BvbnNlEnQKEUxpc3RMaWJyYXJ5QXNzZXRzEi4ubWFudXMuYWRkb24ubWVkaWEudjEuTGlzdExpYnJhcnlBc3NldHNSZXF1ZXN0Gi8ubWFudXMuYWRkb24ubWVkaWEudjEuTGlzdExpYnJhcnlBc3NldHNSZXNwb25zZRJ3ChJHZXRNZWRpYVVzZUNvbnNlbnQSLy5tYW51cy5hZGRvbi5tZWRpYS52MS5HZXRNZWRpYVVzZUNvbnNlbnRSZXF1ZXN0GjAubWFudXMuYWRkb24ubWVkaWEudjEuR2V0TWVkaWFVc2VDb25zZW50UmVzcG9uc2USgwEKFkNvbmZpcm1NZWRpYVVzZUNvbnNlbnQSMy5tYW51cy5hZGRvbi5tZWRpYS52MS5Db25maXJtTWVkaWFVc2VDb25zZW50UmVxdWVzdBo0Lm1hbnVzLmFkZG9uLm1lZGlhLnYxLkNvbmZpcm1NZWRpYVVzZUNvbnNlbnRSZXNwb25zZRJxChBHZXRTdHVkaW9Db250ZXh0Ei0ubWFudXMuYWRkb24ubWVkaWEudjEuR2V0U3R1ZGlvQ29udGV4dFJlcXVlc3QaLi5tYW51cy5hZGRvbi5tZWRpYS52MS5HZXRTdHVkaW9Db250ZXh0UmVzcG9uc2ViBnByb3RvMw", [file_google_protobuf_timestamp, file_manus_addon_media_v1_common, file_manus_addon_media_v1_studio, file_manus_addon_media_v1_video]);
var MediaService = /* @__PURE__ */ serviceDesc(file_manus_addon_media_v1_media, 0);
// packages/addon-rpc/dist/mediaClient.js
var MEDIA_KIND_TO_PROTO = {
  video: MediaKind.VIDEO,
  image: MediaKind.IMAGE,
  audio: MediaKind.AUDIO
};
function createMediaRpcClient(options) {
  const transport = createConnectTransport({
    baseUrl: options.baseUrl.replace(/\/+$/, ""),
    fetch: options.fetch,
    useBinaryFormat: options.useBinaryFormat ?? true
  });
  return createClient(MediaService, transport);
}
// apps/mcp/src/infra/fileTransfer.ts
import crypto5 from "node:crypto";
import fs3 from "node:fs";
import fsPromises2 from "node:fs/promises";
import os from "node:os";
import path4 from "node:path";

// apps/mcp/src/shared/workspace.ts
import crypto4 from "node:crypto";
var MEDIA_RUNTIME_WORKSPACE_ENV_VARS = [
  "MANUS_WORKSPACE_ROOT",
  "ADDON_WORKSPACE_ROOT",
  "MANUS_SANDBOX_WORKSPACE"
];
function resolveExecutionMode(raw, fallback = "auto") {
  const normalized = raw?.trim();
  if (normalized === "device_mcp" || normalized === "runtime_mcp" || normalized === "auto") {
    return normalized;
  }
  return fallback;
}
function requireWorkspaceRoot(workingDirectory, options = {}) {
  const trimmedWorkingDirectory = workingDirectory?.trim() || null;
  const invocation = options.invocation ?? {
    workingDirectory: trimmedWorkingDirectory,
    workspaceId: null,
    directoryId: null,
    dataDirectory: null
  };
  const resolved = resolveWorkspaceRoot({
    mode: options.executionMode ?? "device_mcp",
    invocation,
    runtimeWorkspaceEnvVars: MEDIA_RUNTIME_WORKSPACE_ENV_VARS,
    env: options.env
  });
  return resolved.workspaceRoot;
}
function resolvePathInWorkspace(filePath, workspaceRoot) {
  return resolvePathWithinWorkspace(filePath, workspaceRoot);
}
function createIdempotencyKey(prefix) {
  return `${prefix}-${crypto4.randomUUID()}`;
}

// apps/mcp/src/infra/fileTransfer.ts
var MEDIA_EXTENSION_CONTENT_TYPES = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".mov": "video/quicktime",
  ".webm": "video/webm",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".m4a": "audio/mp4",
  ".aac": "audio/aac",
  ".ogg": "audio/ogg",
  ".flac": "audio/flac"
};
var MEDIA_UPLOAD_ALLOWLIST = {
  allowedExtensions: Object.keys(MEDIA_EXTENSION_CONTENT_TYPES),
  allowedContentTypes: [...new Set(Object.values(MEDIA_EXTENSION_CONTENT_TYPES))]
};
var MAX_UPLOAD_FILENAME_BYTES = 120;
var MAX_WORKSPACE_MEDIA_FILENAME_CHARS = 96;
var SAFE_EXTENSION_PATTERN = /^\.[A-Za-z0-9]{1,16}$/;
var SHA256_HEX_PATTERN = /^[a-f0-9]{64}$/;
var ISO_BMFF_HEADER_INSPECT_BYTES = 4096;
var MAX_FTYP_BOX_BYTES = 4096;
var MAX_LEADING_ISO_BOXES = 8;
var NON_VIDEO_ISO_MAJOR_BRANDS = new Set([
  "avif",
  "avis",
  "heic",
  "heix",
  "hevc",
  "hevx",
  "mif1",
  "msf1",
  "M4A ",
  "M4B ",
  "M4P ",
  "m4a ",
  "m4b ",
  "m4p "
]);
var VALID_MP4_BRANDS = new Set([
  "isom",
  "iso2",
  "iso3",
  "iso4",
  "iso5",
  "iso6",
  "mp41",
  "mp42",
  "mp71",
  "avc1",
  "hev1",
  "hvc1",
  "M4V ",
  "m4v ",
  "mmp4",
  "dash",
  "msdh",
  "msix",
  "f4v ",
  "3gp4",
  "3gp5",
  "3gp6",
  "3gp7",
  "3g2a"
]);
var QUICKTIME_MOV_BRAND = "qt  ";
var LEADING_SKIPPABLE_BOX_TYPES = new Set(["free", "skip", "wide"]);
function isPrintableAsciiFourCC(buf, offset) {
  if (offset + 4 > buf.length)
    return false;
  for (let i = 0;i < 4; i += 1) {
    const byte = buf[offset + i];
    if (byte === undefined || byte < 32 || byte > 126)
      return false;
  }
  return true;
}
function readIsoBoxHeader(buf, offset, totalFileSize) {
  if (offset + 8 > buf.length)
    return;
  if (!isPrintableAsciiFourCC(buf, offset + 4))
    return;
  const rawSize = buf.readUInt32BE(offset);
  const type = buf.toString("ascii", offset + 4, offset + 8);
  if (rawSize === 0) {
    const remaining = totalFileSize - offset;
    if (remaining < 8)
      return;
    return { type, headerSize: 8, boxSize: remaining };
  }
  if (rawSize === 1) {
    if (offset + 16 > buf.length)
      return;
    const extended = buf.readBigUInt64BE(offset + 8);
    if (extended < 16n || extended > BigInt(totalFileSize - offset))
      return;
    return { type, headerSize: 16, boxSize: Number(extended) };
  }
  if (rawSize < 8 || offset + rawSize > totalFileSize)
    return;
  return { type, headerSize: 8, boxSize: rawSize };
}
async function inspectIsoBmffVideoFile(filePath) {
  const handle = await fsPromises2.open(filePath, "r");
  try {
    const stat = await handle.stat();
    if (!stat.isFile() || stat.size < 16) {
      throw new McpToolError("invalid_arguments", "Remote source video is empty or too small to be a valid MP4 or MOV file");
    }
    const readLength = Math.min(stat.size, ISO_BMFF_HEADER_INSPECT_BYTES);
    const headerBuf = Buffer.alloc(readLength);
    const { bytesRead } = await handle.read(headerBuf, 0, readLength, 0);
    const buf = bytesRead === readLength ? headerBuf : headerBuf.subarray(0, bytesRead);
    let offset = 0;
    let ftypBox;
    for (let index = 0;index < MAX_LEADING_ISO_BOXES && offset + 8 <= buf.length; index += 1) {
      const box = readIsoBoxHeader(buf, offset, stat.size);
      if (!box)
        break;
      if (box.type === "ftyp") {
        ftypBox = { headerSize: box.headerSize, boxSize: box.boxSize, offset };
        break;
      }
      if (!LEADING_SKIPPABLE_BOX_TYPES.has(box.type)) {
        break;
      }
      offset += box.boxSize;
    }
    if (!ftypBox) {
      throw new McpToolError("invalid_arguments", "Remote source URL did not return a valid MP4 or MOV video file (missing ISO BMFF ftyp header)");
    }
    const payloadLength = ftypBox.boxSize - ftypBox.headerSize;
    if (ftypBox.boxSize > MAX_FTYP_BOX_BYTES || payloadLength < 8 || (payloadLength - 8) % 4 !== 0 || ftypBox.offset + ftypBox.boxSize > buf.length) {
      throw new McpToolError("invalid_arguments", "Remote source URL returned a malformed MP4 or MOV ftyp container header");
    }
    const payloadStart = ftypBox.offset + ftypBox.headerSize;
    if (!isPrintableAsciiFourCC(buf, payloadStart)) {
      throw new McpToolError("invalid_arguments", "Remote source URL returned an invalid MP4 or MOV brand identifier");
    }
    const majorBrand = buf.toString("ascii", payloadStart, payloadStart + 4);
    if (NON_VIDEO_ISO_MAJOR_BRANDS.has(majorBrand)) {
      throw new McpToolError("invalid_arguments", "Remote source URL returned a non-video container instead of an MP4 or MOV video");
    }
    const brands = [majorBrand];
    for (let pos = payloadStart + 8;pos + 4 <= payloadStart + payloadLength; pos += 4) {
      if (buf.readUInt32BE(pos) === 0)
        continue;
      if (!isPrintableAsciiFourCC(buf, pos)) {
        throw new McpToolError("invalid_arguments", "Remote source URL returned a malformed MP4 or MOV compatible brand list");
      }
      brands.push(buf.toString("ascii", pos, pos + 4));
    }
    const hasMovBrand = brands.includes(QUICKTIME_MOV_BRAND);
    const hasMp4Brand = brands.some((brand) => VALID_MP4_BRANDS.has(brand));
    if (!hasMovBrand && !hasMp4Brand) {
      throw new McpToolError("invalid_arguments", "Remote source URL is not a supported MP4 or MOV video container");
    }
    const nextOffset = ftypBox.offset + ftypBox.boxSize;
    if (nextOffset >= stat.size || stat.size - nextOffset < 8) {
      throw new McpToolError("invalid_arguments", "Remote source URL returned an incomplete MP4 or MOV container without media boxes");
    }
    if (nextOffset + 8 <= buf.length) {
      const nextBox = readIsoBoxHeader(buf, nextOffset, stat.size);
      if (!nextBox) {
        throw new McpToolError("invalid_arguments", "Remote source URL returned a corrupted MP4 or MOV container structure");
      }
    }
    if (majorBrand === QUICKTIME_MOV_BRAND || hasMovBrand && !hasMp4Brand) {
      return { container: "mov", extension: ".mov", contentType: "video/quicktime" };
    }
    return { container: "mp4", extension: ".mp4", contentType: "video/mp4" };
  } finally {
    await handle.close().catch(() => {
      return;
    });
  }
}
var SAFE_MIME_TYPE_PATTERN = /^[a-z0-9][a-z0-9!#$&^_.+-]{0,63}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,63}$/;
function assertPlausibleRemoteVideoContentType(rawContentType) {
  if (!rawContentType)
    return;
  const mime = rawContentType.split(";", 1)[0]?.trim().toLowerCase() ?? "";
  if (!mime)
    return;
  if (mime.startsWith("video/") || mime === "application/mp4" || mime === "application/octet-stream" || mime === "binary/octet-stream") {
    return;
  }
  if (SAFE_MIME_TYPE_PATTERN.test(mime)) {
    throw new McpToolError("invalid_arguments", `Remote source URL returned non-video Content-Type "${mime}"; expected an MP4 or MOV video`);
  }
  throw new McpToolError("invalid_arguments", "Remote source URL returned a non-video Content-Type; expected an MP4 or MOV video");
}
function buildRemoteSourceFilename(sourceUrl, targetExtension) {
  let rawBase = "remote_source";
  try {
    const parsed = new URL(sourceUrl);
    const candidate = path4.posix.basename(parsed.pathname);
    if (candidate && candidate !== "/" && candidate !== "." && candidate !== "..") {
      try {
        rawBase = decodeURIComponent(candidate);
      } catch {
        rawBase = candidate;
      }
    }
  } catch {}
  const currentExt = path4.extname(rawBase);
  const stem = currentExt ? rawBase.slice(0, -currentExt.length) : rawBase;
  return sanitizeUploadFilename(`${stem || "remote_source"}${targetExtension}`);
}
function formatByteLimit(maxBytes) {
  if (maxBytes >= 1024 * 1024 && maxBytes % (1024 * 1024) === 0) {
    return `${maxBytes / (1024 * 1024)} MiB`;
  }
  return `${maxBytes} bytes`;
}
function normalizeRemoteSourceDownloadError(error, deadlineAt, maxBytes) {
  if (error instanceof McpToolError)
    return error;
  if (error instanceof WorkspaceFileError) {
    if (error.code === "file_too_large") {
      return new McpToolError("file_too_large", `Remote source video exceeds maximum allowed size (${formatByteLimit(maxBytes)})`, { retryable: false, cause: error });
    }
    return new McpToolError(error.code, error.message, { retryable: false, cause: error });
  }
  if (error instanceof Error) {
    if (error.name === "TimeoutError" || Date.now() >= deadlineAt) {
      return new McpToolError("upload_timeout", "Synchronous source video ingestion exceeded time budget", {
        retryable: true,
        cause: error
      });
    }
    if (error.name === "AbortError") {
      return new McpToolError("transfer_cancelled", "Remote source video download was cancelled", {
        retryable: false,
        cause: error
      });
    }
    const message = error.message;
    if (message === "file_download_partial_content_forbidden") {
      return new McpToolError("invalid_arguments", "Remote source video URL returned unexpected 206 Partial Content response", { retryable: false, cause: error });
    }
    if (message.startsWith("file_download_exceeds_max_bytes:")) {
      return new McpToolError("file_too_large", `Remote source video exceeds maximum allowed size (${formatByteLimit(maxBytes)})`, { retryable: false, cause: error });
    }
    if (message === "file_download_redirect_forbidden") {
      return new McpToolError("invalid_arguments", "Remote source video URL redirects are not allowed; provide a direct HTTPS URL to an MP4 or MOV file", { retryable: false, cause: error });
    }
    if (message === "invalid_transfer_url" || message === "transfer_url_must_be_https" || message.startsWith("ssrf_blocked:")) {
      return new McpToolError("invalid_arguments", "Remote source video URL was rejected by security policy", {
        retryable: false,
        cause: error
      });
    }
    const httpMatch = /^file_download_http_(\d{3})\b/.exec(message);
    if (httpMatch?.[1]) {
      const status = Number(httpMatch[1]);
      const retryable = status === 408 || status === 429 || status >= 500;
      return new McpToolError(retryable ? "transfer_http_error" : "invalid_arguments", `Failed to fetch remote source video (HTTP ${status})`, { retryable, details: { status }, cause: error });
    }
  }
  return new McpToolError("transfer_failed", "Failed to fetch remote source video", { retryable: true, cause: error });
}
function sanitizeUploadFilename(rawFilename) {
  const base = path4.basename(rawFilename).trim();
  const rawExt = path4.extname(base);
  const ext = SAFE_EXTENSION_PATTERN.test(rawExt) ? rawExt : "";
  const rawStem = ext ? base.slice(0, -ext.length) : base;
  const cleanedStem = rawStem.replace(/[^A-Za-z0-9._-]+/g, "_").replace(/_+/g, "_").replace(/^[._]+|[._]+$/g, "");
  const maxStemLen = Math.max(1, MAX_UPLOAD_FILENAME_BYTES - ext.length);
  const boundedStem = cleanedStem.slice(0, maxStemLen).replace(/[._]+$/g, "");
  const stem = boundedStem && boundedStem !== "." && boundedStem !== ".." ? boundedStem : "file";
  return `${stem}${ext}`;
}
function isValidSha256Hex(value) {
  return typeof value === "string" && SHA256_HEX_PATTERN.test(value);
}
function buildShortTaskToken(taskId) {
  const cleaned = taskId.toLowerCase().replace(/[^a-z0-9]+/g, "");
  if (cleaned.length >= 8)
    return cleaned.slice(0, 8);
  if (cleaned.length > 0)
    return cleaned;
  return crypto5.createHash("sha256").update(taskId).digest("hex").slice(0, 8);
}
function sanitizeWorkspaceMediaFilename(input) {
  const normalizedExt = input.extension?.trim().toLowerCase() ?? ".mp4";
  const ext = Object.hasOwn(MEDIA_EXTENSION_CONTENT_TYPES, normalizedExt) ? normalizedExt : ".mp4";
  const shortToken = buildShortTaskToken(input.taskId);
  const rawBrief = (input.brief ?? "").trim();
  const strippedBrief = rawBrief.replace(/https?:\/\/\S+/gi, " ").replace(/\b(?:x-amz-[a-z-]+|signature|token|secret|apikey|api_key|authorization)\s*[:=]\s*\S+/gi, " ");
  const cleanedStem = strippedBrief.replace(/[^A-Za-z0-9._-]+/g, "_").replace(/_+/g, "_").replace(/^[._-]+|[._-]+$/g, "");
  const maxStemLen = Math.max(8, MAX_WORKSPACE_MEDIA_FILENAME_CHARS - ext.length - shortToken.length - 1);
  const boundedStem = cleanedStem.slice(0, maxStemLen).replace(/[._-]+$/g, "");
  const stem = boundedStem && boundedStem !== "." && boundedStem !== ".." ? boundedStem : `media_${shortToken}`;
  return `${stem}${ext}`;
}
async function assertNoSymlinkInWorkspacePath(targetPath, workspaceRoot) {
  const resolvedRoot = path4.resolve(workspaceRoot);
  const lexicalTarget = path4.resolve(resolvedRoot, targetPath);
  const rootStat = await fsPromises2.lstat(resolvedRoot);
  if (rootStat.isSymbolicLink() || !rootStat.isDirectory()) {
    throw new McpToolError("invalid_workspace", "Workspace root must be a real non-symlink directory");
  }
  const rel = path4.relative(resolvedRoot, lexicalTarget);
  if (!rel || rel === ".." || rel.startsWith(`..${path4.sep}`) || path4.isAbsolute(rel)) {
    throw new McpToolError("invalid_arguments", "Output path must be a file inside the workspace root");
  }
  const segments = rel.split(path4.sep).filter(Boolean);
  let current = resolvedRoot;
  for (let index = 0;index < segments.length; index += 1) {
    const segment = segments[index];
    if (!segment)
      continue;
    current = path4.join(current, segment);
    let stat;
    try {
      stat = await fsPromises2.lstat(current);
    } catch (error) {
      if (error?.code === "ENOENT") {
        continue;
      }
      throw error;
    }
    if (stat.isSymbolicLink()) {
      throw new McpToolError("symlink_forbidden", "Symlink path is not allowed for media workspace sync");
    }
    const isLast = index === segments.length - 1;
    if (!isLast && !stat.isDirectory()) {
      throw new McpToolError("invalid_arguments", "Parent path component is not a directory");
    }
    if (isLast && stat.isDirectory()) {
      throw new McpToolError("invalid_arguments", "Target output path is an existing directory");
    }
  }
  return resolvePathInWorkspace(lexicalTarget, resolvedRoot);
}
async function computeRegularFileSha256(filePath) {
  const stat = await fsPromises2.lstat(filePath);
  if (stat.isSymbolicLink() || !stat.isFile()) {
    throw new McpToolError("symlink_forbidden", "Refusing to hash a symlink or non-regular file");
  }
  return await new Promise((resolve, reject) => {
    const hash = crypto5.createHash("sha256");
    let sizeBytes = 0;
    const stream = fs3.createReadStream(filePath);
    stream.on("data", (chunk) => {
      const buf = typeof chunk === "string" ? Buffer.from(chunk) : chunk;
      sizeBytes += buf.length;
      hash.update(buf);
    });
    stream.on("error", reject);
    stream.on("end", () => resolve({ sha256: hash.digest("hex"), sizeBytes }));
  });
}
function buildCollisionAlternativePath(basePath, taskId, attempt) {
  const dir = path4.dirname(basePath);
  const ext = path4.extname(basePath);
  const stem = ext ? path4.basename(basePath, ext) : path4.basename(basePath);
  const shortToken = buildShortTaskToken(taskId);
  const suffix = attempt === 0 ? `-${shortToken}` : `-${shortToken}-${attempt + 1}`;
  return path4.join(dir, `${stem}${suffix}${ext}`);
}
var HARDLINK_UNSUPPORTED_CODES = new Set(["EXDEV", "ENOTSUP", "EOPNOTSUPP", "EPERM", "ENOSYS", "EINVAL"]);

class MediaFileTransferService {
  client;
  maxTransferBytes;
  syncDownloadBudgetMs;
  allowLoopbackHttp;
  tempRootDir;
  hostPolicy;
  httpsRequestImpl;
  httpRequestImpl;
  constructor(options) {
    this.maxTransferBytes = options.maxTransferBytes ?? DEFAULT_MEDIA_TRANSFER_MAX_BYTES;
    this.syncDownloadBudgetMs = options.syncDownloadBudgetMs ?? DEFAULT_SYNC_DOWNLOAD_BUDGET_MS2;
    this.allowLoopbackHttp = options.allowLoopbackHttp === true;
    this.tempRootDir = options.tempRootDir;
    this.hostPolicy = options.hostPolicy;
    this.httpsRequestImpl = options.httpsRequestImpl;
    this.httpRequestImpl = options.httpRequestImpl;
    this.client = createMcpFileTransferClient({
      serverClient: options.serverClient,
      maxTransferBytes: this.maxTransferBytes,
      downloadMaxAttempts: options.downloadMaxAttempts ?? DEFAULT_MEDIA_DOWNLOAD_MAX_ATTEMPTS,
      retryBaseDelayMs: options.retryBaseDelayMs ?? 3000,
      maxBackoffMs: options.maxBackoffMs ?? 15000,
      syncUploadBudgetMs: options.syncUploadBudgetMs ?? DEFAULT_SYNC_UPLOAD_BUDGET_MS2,
      syncDownloadBudgetMs: options.syncDownloadBudgetMs ?? DEFAULT_SYNC_DOWNLOAD_BUDGET_MS2,
      allowLoopbackHttp: this.allowLoopbackHttp,
      ...this.hostPolicy ? { hostPolicy: this.hostPolicy } : {},
      ...this.httpsRequestImpl ? { httpsRequestImpl: this.httpsRequestImpl } : {},
      ...this.httpRequestImpl ? { httpRequestImpl: this.httpRequestImpl } : {},
      contentTypeByExtension: MEDIA_EXTENSION_CONTENT_TYPES,
      uploadAllowlist: MEDIA_UPLOAD_ALLOWLIST,
      isRetryableError: (error) => !options.isDeterministicError(error),
      requestUploadTicket: async (req) => {
        const ticket = await options.mediaRpc.createFileUploadTicket({
          filename: sanitizeUploadFilename(req.filename),
          contentType: req.contentType,
          sizeBytes: BigInt(req.sizeBytes),
          sha256: req.sha256
        });
        if (!ticket.objectKey?.trim() || !ticket.uploadUrl?.trim()) {
          throw new McpToolError("invalid_server_response", "CreateFileUploadTicket returned incomplete upload ticket");
        }
        return {
          objectKey: ticket.objectKey,
          uploadUrl: ticket.uploadUrl,
          requiredHeaders: ticket.requiredHeaders
        };
      }
    });
  }
  createSyncUploadDeadline(now = Date.now(), maxBudgetMs) {
    const defaultDeadline = this.client.createUploadDeadline(now);
    if (maxBudgetMs === undefined) {
      return defaultDeadline;
    }
    return Math.min(defaultDeadline, now + maxBudgetMs);
  }
  assertSyncUploadBudget(deadlineAt) {
    return this.client.assertUploadBudget(deadlineAt);
  }
  async uploadLocalFile(input) {
    const uploaded = await this.client.uploadLocalFile({
      filePath: input.filePath,
      allowedRoots: [input.workspaceRoot],
      maxBytes: input.maxBytes,
      deadlineAt: input.deadlineAt
    });
    return {
      objectKey: uploaded.objectKey,
      sizeBytes: uploaded.sizeBytes,
      sha256: uploaded.sha256
    };
  }
  async ingestRemoteSourceVideo(input) {
    const effectiveDeadlineAt = input.deadlineAt ?? this.createSyncUploadDeadline();
    const maxBytes = input.maxBytes ?? REMOTE_VIDEO_VARIATION_MAX_SOURCE_BYTES;
    const remainingDownloadMs = this.assertSyncUploadBudget(effectiveDeadlineAt);
    const tempBase = this.tempRootDir ?? os.tmpdir();
    const tempDir = await fsPromises2.mkdtemp(path4.join(tempBase, "manus-media-remote-source-"));
    try {
      const realTempDir = await fsPromises2.realpath(tempDir);
      const downloadedPath = path4.join(realTempDir, "source.bin");
      try {
        await downloadFileFromPresignedUrl(input.sourceUrl, downloadedPath, {
          allowedRoots: [realTempDir],
          maxBytes,
          timeoutMs: remainingDownloadMs,
          mkdir: false,
          allowLoopbackHttp: this.allowLoopbackHttp,
          ...this.hostPolicy,
          ...this.httpsRequestImpl ? { httpsRequestImpl: this.httpsRequestImpl } : {},
          ...this.httpRequestImpl ? { httpRequestImpl: this.httpRequestImpl } : {},
          onResponseHeaders: ({ contentType }) => {
            assertPlausibleRemoteVideoContentType(contentType);
          }
        });
      } catch (error) {
        throw normalizeRemoteSourceDownloadError(error, effectiveDeadlineAt, maxBytes);
      }
      this.assertSyncUploadBudget(effectiveDeadlineAt);
      const detected = await inspectIsoBmffVideoFile(downloadedPath);
      const stagedPath = path4.join(realTempDir, buildRemoteSourceFilename(input.sourceUrl, detected.extension));
      await fsPromises2.rename(downloadedPath, stagedPath);
      const uploaded = await this.client.uploadLocalFile({
        filePath: stagedPath,
        allowedRoots: [realTempDir],
        maxBytes,
        contentType: detected.contentType,
        deadlineAt: effectiveDeadlineAt
      });
      return {
        objectKey: uploaded.objectKey,
        sizeBytes: uploaded.sizeBytes,
        sha256: uploaded.sha256,
        contentType: detected.contentType
      };
    } finally {
      await fsPromises2.rm(tempDir, { recursive: true, force: true }).catch(() => {
        return;
      });
    }
  }
  async uploadDeduplicatedFiles(filePaths, workspaceRoot, cache, maxBytes, deadlineAt) {
    return await this.client.uploadDeduplicatedFiles({
      filePaths,
      allowedRoots: [workspaceRoot],
      cache,
      maxBytes,
      deadlineAt
    });
  }
  async downloadWithRetry(downloadUrl, outputPath, workspaceRoot, signal, deadlineAt) {
    return await this.client.downloadFileWithRetry({
      downloadUrl,
      outputPath,
      allowedRoots: [workspaceRoot],
      signal,
      deadlineAt
    });
  }
  async downloadArtifactsSynchronously(input) {
    const deliverableCount = Math.min(input.artifacts.length, input.outputPaths.length);
    const workspaceRoot = path4.resolve(input.workspaceRoot);
    const deadlineAt = Date.now() + this.syncDownloadBudgetMs;
    const writtenPaths = [];
    for (let index = 0;index < deliverableCount; index += 1) {
      const artifact = input.artifacts[index];
      const outputPath = input.outputPaths[index];
      if (!artifact?.downloadUrl || !outputPath) {
        throw new McpToolError("missing_media_artifact", "Artifact download_url is missing");
      }
      if (Date.now() >= deadlineAt) {
        throw new McpToolError("download_timeout", "Synchronous media artifact download exceeded time budget", {
          retryable: true
        });
      }
      const finalPath = await assertNoSymlinkInWorkspacePath(outputPath, workspaceRoot);
      const expectedSha256 = isValidSha256Hex(artifact.sha256) ? artifact.sha256 : undefined;
      if (expectedSha256) {
        try {
          const existing = await computeRegularFileSha256(finalPath);
          if (existing.sha256 === expectedSha256) {
            writtenPaths.push(finalPath);
            continue;
          }
        } catch (error) {
          if (error?.code !== "ENOENT")
            throw error;
        }
      }
      const targetDir = path4.dirname(finalPath);
      await fsPromises2.mkdir(targetDir, { recursive: true });
      await assertNoSymlinkInWorkspacePath(finalPath, workspaceRoot);
      const partPath = path4.join(targetDir, `.${path4.basename(finalPath)}.part-${crypto5.randomUUID()}`);
      const controller = new AbortController;
      let renamed = false;
      try {
        const written = await this.client.downloadFileWithRetry({
          downloadUrl: artifact.downloadUrl,
          outputPath: partPath,
          allowedRoots: [workspaceRoot],
          signal: controller.signal,
          deadlineAt
        });
        if (!written) {
          throw new McpToolError("download_timeout", "Synchronous media artifact download exceeded time budget", {
            retryable: true
          });
        }
        if (expectedSha256) {
          const actual = await computeRegularFileSha256(partPath);
          if (actual.sha256 !== expectedSha256) {
            throw new McpToolError("checksum_mismatch", `Downloaded artifact sha256 mismatch at index ${index}`, {
              retryable: true
            });
          }
        }
        await assertNoSymlinkInWorkspacePath(finalPath, workspaceRoot);
        await fsPromises2.rename(partPath, finalPath);
        renamed = true;
        writtenPaths.push(finalPath);
      } finally {
        if (!renamed) {
          await fsPromises2.rm(partPath, { force: true }).catch(() => {
            return;
          });
        }
      }
    }
    return writtenPaths;
  }
  async downloadArtifactSafely(input) {
    const expectedSha256 = isValidSha256Hex(input.expectedSha256) ? input.expectedSha256 : undefined;
    const workspaceRoot = path4.resolve(input.workspaceRoot);
    const initialTarget = await assertNoSymlinkInWorkspacePath(input.outputPath, workspaceRoot);
    let finalPath = initialTarget;
    let renamedFromCollision = false;
    let allowInPlaceOverwrite = !input.preserveExistingUnmanaged;
    const maxAttempts = input.preserveExistingUnmanaged ? 8 : 1;
    for (let attempt = 0;attempt < maxAttempts; attempt += 1) {
      const candidate = attempt === 0 ? initialTarget : buildCollisionAlternativePath(initialTarget, input.taskId, attempt - 1);
      const checkedCandidate = await assertNoSymlinkInWorkspacePath(candidate, workspaceRoot);
      let stat;
      try {
        stat = await fsPromises2.lstat(checkedCandidate);
      } catch (error) {
        if (error?.code !== "ENOENT")
          throw error;
      }
      if (!stat) {
        finalPath = checkedCandidate;
        renamedFromCollision = attempt > 0;
        break;
      }
      if (stat.isSymbolicLink() || !stat.isFile()) {
        if (!input.preserveExistingUnmanaged) {
          throw new McpToolError("symlink_forbidden", "Refusing to overwrite symlink or non-regular file");
        }
        continue;
      }
      const existing = await computeRegularFileSha256(checkedCandidate);
      if (expectedSha256 && existing.sha256 === expectedSha256) {
        return {
          path: checkedCandidate,
          sha256: existing.sha256,
          sizeBytes: existing.sizeBytes,
          skipped: true,
          renamedFromCollision: attempt > 0
        };
      }
      if (!input.preserveExistingUnmanaged) {
        finalPath = checkedCandidate;
        allowInPlaceOverwrite = true;
        break;
      }
      if (input.managedRecordedSha256 && existing.sha256 === input.managedRecordedSha256) {
        finalPath = checkedCandidate;
        allowInPlaceOverwrite = true;
        break;
      }
      if (attempt === maxAttempts - 1) {
        finalPath = await assertNoSymlinkInWorkspacePath(buildCollisionAlternativePath(initialTarget, `${input.taskId}-${crypto5.randomUUID().slice(0, 6)}`, 0), workspaceRoot);
        renamedFromCollision = true;
      }
    }
    const targetDir = path4.dirname(finalPath);
    await fsPromises2.mkdir(targetDir, { recursive: true });
    await assertNoSymlinkInWorkspacePath(finalPath, workspaceRoot);
    const partPath = path4.join(targetDir, `.${path4.basename(finalPath)}.part-${crypto5.randomUUID()}`);
    let renamed = false;
    try {
      await downloadFileFromPresignedUrl(input.downloadUrl, partPath, {
        allowedRoots: [workspaceRoot],
        maxBytes: input.maxBytes ?? this.maxTransferBytes,
        timeoutMs: input.timeoutMs ?? DEFAULT_SYNC_DOWNLOAD_BUDGET_MS2,
        mkdir: false,
        signal: input.signal,
        allowLoopbackHttp: this.allowLoopbackHttp,
        ...this.hostPolicy,
        ...this.httpsRequestImpl ? { httpsRequestImpl: this.httpsRequestImpl } : {},
        ...this.httpRequestImpl ? { httpRequestImpl: this.httpRequestImpl } : {}
      });
      const actual = await computeRegularFileSha256(partPath);
      if (expectedSha256 && actual.sha256 !== expectedSha256) {
        throw new McpToolError("checksum_mismatch", `Downloaded artifact sha256 mismatch for task ${input.taskId}`);
      }
      const committed = await commitDownloadedPart({
        partPath,
        initialTarget,
        preferredPath: finalPath,
        workspaceRoot,
        taskId: input.taskId,
        allowInPlaceOverwrite,
        renamedFromCollision
      });
      renamed = true;
      return {
        path: committed.path,
        sha256: actual.sha256,
        sizeBytes: actual.sizeBytes,
        skipped: false,
        renamedFromCollision: committed.renamedFromCollision
      };
    } finally {
      if (!renamed) {
        await fsPromises2.rm(partPath, { force: true }).catch(() => {
          return;
        });
      }
    }
  }
}
async function commitDownloadedPart(input) {
  if (input.allowInPlaceOverwrite) {
    await assertNoSymlinkInWorkspacePath(input.preferredPath, input.workspaceRoot);
    await fsPromises2.rename(input.partPath, input.preferredPath);
    return { path: input.preferredPath, renamedFromCollision: input.renamedFromCollision };
  }
  const maxCommitAttempts = 10;
  for (let attempt = 0;attempt < maxCommitAttempts; attempt += 1) {
    let rawCandidate;
    if (attempt === 0) {
      rawCandidate = input.preferredPath;
    } else if (attempt < maxCommitAttempts - 1) {
      rawCandidate = buildCollisionAlternativePath(input.initialTarget, input.taskId, attempt - 1);
    } else {
      rawCandidate = buildCollisionAlternativePath(input.initialTarget, `${input.taskId}-${crypto5.randomUUID().slice(0, 6)}`, 0);
    }
    const checkedPath = await assertNoSymlinkInWorkspacePath(rawCandidate, input.workspaceRoot);
    try {
      await fsPromises2.link(input.partPath, checkedPath);
      await fsPromises2.unlink(input.partPath).catch(() => {
        return;
      });
      return {
        path: checkedPath,
        renamedFromCollision: input.renamedFromCollision || checkedPath !== input.initialTarget
      };
    } catch (error) {
      const code = error?.code;
      if (code === "EEXIST") {
        continue;
      }
      if (code && HARDLINK_UNSUPPORTED_CODES.has(code)) {
        try {
          await fsPromises2.lstat(checkedPath);
          continue;
        } catch (statError) {
          if (statError?.code !== "ENOENT")
            throw statError;
        }
        await fsPromises2.rename(input.partPath, checkedPath);
        return {
          path: checkedPath,
          renamedFromCollision: input.renamedFromCollision || checkedPath !== input.initialTarget
        };
      }
      throw error;
    }
  }
  throw new McpToolError("download_failed", `Failed to allocate non-colliding file path for task ${input.taskId}`);
}

// apps/mcp/src/infra/mediaService.ts
var DETERMINISTIC_CONNECT_CODES = new Set([
  Code.InvalidArgument,
  Code.NotFound,
  Code.PermissionDenied,
  Code.FailedPrecondition,
  Code.Unimplemented
]);
var DETERMINISTIC_TOOL_CODES = new Set([
  "missing_job_input",
  "missing_media_artifact",
  "invalid_arguments",
  "path_outside_root",
  "file_too_large",
  "missing_workspace_root",
  "invalid_server_response"
]);
function classifyDeterministicMediaError(error) {
  if (error instanceof WorkspaceFileError) {
    return { code: error.code, message: error.message };
  }
  if (error instanceof McpToolError && DETERMINISTIC_TOOL_CODES.has(error.code)) {
    return { code: error.code, message: error.message };
  }
  if (error instanceof ConnectError && DETERMINISTIC_CONNECT_CODES.has(error.code)) {
    return { code: `rpc_${Code[error.code]?.toLowerCase() ?? "error"}`, message: error.rawMessage || error.message };
  }
  return;
}
var MAX_SUBMISSION_ERROR_MESSAGE_LENGTH = 500;
var MAX_SUBMISSION_ERROR_SCAN_LENGTH = 4096;
function stripNonWhitespaceControlChars(input) {
  let out = "";
  for (let i = 0;i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    const isWhitespaceControl = code === 9 || code === 10 || code === 13;
    const isControl = code <= 31 && !isWhitespaceControl || code >= 127 && code <= 159;
    if (!isControl)
      out += input[i];
  }
  return out;
}
function redactSensitiveErrorContent(input) {
  let result = input.replace(/https?:\/\/[^\s"'<>)\]]+/gi, (match) => {
    try {
      const parsed = new URL(match);
      const hasUserinfo = Boolean(parsed.username || parsed.password);
      const hasQueryOrHash = Boolean(parsed.search || parsed.hash);
      if (!hasUserinfo && !hasQueryOrHash)
        return match;
      const auth = hasUserinfo ? "[redacted]@" : "";
      const suffix = hasQueryOrHash ? "?[redacted]" : "";
      return `${parsed.protocol}//${auth}${parsed.host}${parsed.pathname}${suffix}`;
    } catch {
      return match.replace(/:\/\/[^/\s@]+@/, "://[redacted]@").replace(/[?#].*$/, "?[redacted]");
    }
  });
  result = result.replace(/(\/[^\s?#"']+)\?[^\s"'<>)\]]*=[^\s"'<>)\]]*/g, "$1?[redacted]");
  result = result.replace(/(["']?)\bauthorization\1\s*[:=]\s*(?:"[^"\r\n]+"|'[^'\r\n]+'|((?:(?:bearer|basic)\s+)?[^\s,;'"<>)\]}]+))/gi, "Authorization: [redacted]");
  result = result.replace(/\bbearer\s+[A-Za-z0-9._~+/=-]{8,}/gi, "Bearer [redacted]");
  result = result.replace(/\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g, "[redacted]");
  result = result.replace(/(["']?)\b(x-amz-(?:signature|security-token|credential)|access[-_]?token|refresh[-_]?token|id[-_]?token|x-api-key|api[-_]?key|client[-_]?secret|secret|password|passwd|signature|token|sig|cookie)\1(\s*[:=]\s*)(?:"[^"\r\n]+"|'[^'\r\n]+'|([^\s&;,'"<>)\]}]+))/gi, (full, keyQuote, key, sep, unquotedValue) => {
    if (unquotedValue === undefined) {
      const quote = full.endsWith("'") ? "'" : '"';
      return `${keyQuote}${key}${keyQuote}${sep}${quote}[redacted]${quote}`;
    }
    const trailingPunct = unquotedValue.endsWith(".") ? "." : "";
    return `${keyQuote}${key}${keyQuote}${sep}[redacted]${trailingPunct}`;
  });
  return result;
}
function truncateSubmissionErrorMessage(input, maxLength) {
  if (input.length <= maxLength)
    return input;
  let cutoff = Math.max(0, maxLength - 3);
  if (cutoff > 0) {
    const lastCode = input.charCodeAt(cutoff - 1);
    if (lastCode >= 55296 && lastCode <= 56319) {
      cutoff -= 1;
    }
  }
  return `${input.slice(0, cutoff).trimEnd()}...`;
}
function sanitizeSubmissionErrorMessage(rawMessage, fallback) {
  if (!rawMessage)
    return fallback;
  const bounded = rawMessage.slice(0, MAX_SUBMISSION_ERROR_SCAN_LENGTH);
  const cleaned = redactSensitiveErrorContent(stripNonWhitespaceControlChars(bounded)).trim();
  if (!cleaned)
    return fallback;
  return truncateSubmissionErrorMessage(cleaned, MAX_SUBMISSION_ERROR_MESSAGE_LENGTH);
}
function mapSubmissionConnectError(error) {
  if (error instanceof ConnectError) {
    if (error.code === Code.InvalidArgument) {
      throw new McpToolError("invalid_arguments", sanitizeSubmissionErrorMessage(error.rawMessage, "Invalid media submission arguments"));
    }
    if (error.code === Code.ResourceExhausted) {
      const message = sanitizeSubmissionErrorMessage(error.rawMessage, "Media generation was not started due to session entitlement, quota, or tier limits");
      const queueRejection = extractVideoQueueRejectionFromConnectError(error);
      if (queueRejection) {
        throw new McpToolError("video_queue_rejected", message, {
          retryable: true,
          details: queueRejection
        });
      }
      const quotaWall = extractVideoQuotaWallDetails(error, message);
      if (quotaWall) {
        throw new McpToolError("video_quota_wall", message, {
          retryable: false,
          details: quotaWall
        });
      }
      throw new McpToolError("generation_not_started", message);
    }
    if (error.code === Code.Unavailable) {
      const queueRejection = extractVideoQueueRejectionFromConnectError(error);
      if (queueRejection) {
        const message = sanitizeSubmissionErrorMessage(error.rawMessage, "Video generation queue is temporarily unavailable");
        throw new McpToolError("video_queue_rejected", message, {
          retryable: true,
          details: queueRejection
        });
      }
    }
    if (error.code === Code.PermissionDenied) {
      throw new McpToolError("permission_denied", sanitizeSubmissionErrorMessage(error.rawMessage, "Media submission denied by server authorization or policy"));
    }
    if (error.code === Code.FailedPrecondition) {
      if (isMediaConsentRequiredConnectError(error)) {
        throw new McpToolError("media_use_consent_required", sanitizeSubmissionErrorMessage(error.rawMessage, "Media use confirmation is required before generating videos"));
      }
      throw new McpToolError("failed_precondition", sanitizeSubmissionErrorMessage(error.rawMessage, "Media submission precondition was not met"));
    }
  }
  throw error;
}
function isMediaConsentRequiredConnectError(error) {
  for (const detail of error.details) {
    if ("debug" in detail && detail.debug && typeof detail.debug === "object") {
      const reason = detail.debug.reason;
      if (reason === "MEDIA_USE_CONSENT_REQUIRED") {
        return true;
      }
    }
    if ("type" in detail && detail.type === "google.rpc.ErrorInfo" && detail.value instanceof Uint8Array) {
      const decoded = new TextDecoder().decode(detail.value);
      if (decoded.includes("MEDIA_USE_CONSENT_REQUIRED")) {
        return true;
      }
    }
  }
  const message = (error.rawMessage || error.message || "").toLowerCase();
  return message.includes("media_use_consent_required") || message.includes("media use consent");
}
function normalizeQueueRejectionReason(raw) {
  if (typeof raw !== "string")
    return;
  const normalized = raw.trim().toLowerCase();
  if (normalized === "queue_full" || normalized === "queue_paused" || normalized === "queue_user_limit") {
    return normalized;
  }
  return;
}
function extractQueueRejectionFromTaskError(error) {
  const reason = normalizeQueueRejectionReason(error.code);
  if (!reason)
    return;
  const rawWait = Number(error.estimatedWaitSeconds);
  const estimatedWaitSeconds = Number.isFinite(rawWait) && rawWait > 0 ? Math.trunc(rawWait) : undefined;
  const fallbackId = error.fallbackModel?.modelId?.trim();
  const fallbackModel = fallbackId ? {
    modelId: fallbackId,
    displayName: error.fallbackModel?.displayName?.trim() || fallbackId
  } : undefined;
  return {
    reason,
    ...estimatedWaitSeconds !== undefined ? { estimatedWaitSeconds } : {},
    ...fallbackModel ? { fallbackModel } : {}
  };
}
function extractVideoQueueRejectionFromConnectError(error) {
  const taskErrors = error.findDetails(MediaTaskErrorSchema);
  for (const taskError of taskErrors) {
    const extracted = extractQueueRejectionFromTaskError(taskError);
    if (extracted)
      return extracted;
  }
  for (const detail of error.details) {
    if ("debug" in detail && detail.debug && typeof detail.debug === "object") {
      const reason = normalizeQueueRejectionReason(detail.debug.reason);
      if (reason)
        return { reason };
    }
    if ("type" in detail && detail.type === "google.rpc.ErrorInfo" && detail.value instanceof Uint8Array) {
      const decoded = new TextDecoder().decode(detail.value);
      if (decoded.includes("QUEUE_FULL"))
        return { reason: "queue_full" };
      if (decoded.includes("QUEUE_PAUSED"))
        return { reason: "queue_paused" };
      if (decoded.includes("QUEUE_USER_LIMIT"))
        return { reason: "queue_user_limit" };
    }
  }
  return;
}
function parsePositiveInt(value) {
  if (typeof value === "number" && Number.isFinite(value) && value > 0) {
    return Math.trunc(value);
  }
  if (typeof value === "string" && /^\d+$/.test(value.trim())) {
    const parsed = Number.parseInt(value.trim(), 10);
    if (Number.isFinite(parsed) && parsed > 0)
      return parsed;
  }
  return;
}
function parseNonNegativeInt(value) {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
    return Math.trunc(value);
  }
  if (typeof value === "string" && /^\d+$/.test(value.trim())) {
    const parsed = Number.parseInt(value.trim(), 10);
    if (Number.isFinite(parsed) && parsed >= 0)
      return parsed;
  }
  return;
}
function extractQuotaFromMetadata(metadata) {
  if (!metadata)
    return;
  const limit = parsePositiveInt(metadata.limit ?? metadata.quota_limit);
  if (limit === undefined)
    return;
  const used = parseNonNegativeInt(metadata.used ?? metadata.quota_used);
  const rawResetsAt = metadata.resetsAt ?? metadata.resets_at;
  const resetsAt = typeof rawResetsAt === "string" && rawResetsAt.trim() ? rawResetsAt.trim() : undefined;
  const rawPeriod = metadata.period ?? metadata.quota_period;
  const period = rawPeriod === "monthly" || rawPeriod === "daily" ? rawPeriod : undefined;
  return {
    limit,
    ...used !== undefined ? { used } : {},
    ...resetsAt ? { resetsAt } : {},
    ...period ? { period } : {}
  };
}
function extractVideoQuotaWallDetails(error, sanitizedMessage) {
  const hasFreeModelAlternative = /\bonly with model=/i.test(sanitizedMessage);
  for (const detail of error.details) {
    if ("debug" in detail && detail.debug && typeof detail.debug === "object") {
      const debugObj = detail.debug;
      const quota = extractQuotaFromMetadata(debugObj.metadata);
      if (debugObj.reason === "VIDEO_QUOTA_EXHAUSTED") {
        return {
          reasonCode: "VIDEO_QUOTA_EXHAUSTED",
          ...quota ? { quota } : {}
        };
      }
      if (debugObj.reason === "VIDEO_MODEL_REQUIRES_MEMBERSHIP") {
        if (hasFreeModelAlternative)
          return;
        return {
          reasonCode: "VIDEO_MODEL_REQUIRES_MEMBERSHIP",
          ...quota ? { quota } : {}
        };
      }
    }
    if ("type" in detail && detail.type === "google.rpc.ErrorInfo" && detail.value instanceof Uint8Array) {
      const decoded = new TextDecoder().decode(detail.value);
      if (decoded.includes("VIDEO_QUOTA_EXHAUSTED")) {
        return { reasonCode: "VIDEO_QUOTA_EXHAUSTED" };
      }
      if (decoded.includes("VIDEO_MODEL_REQUIRES_MEMBERSHIP")) {
        if (hasFreeModelAlternative)
          return;
        return { reasonCode: "VIDEO_MODEL_REQUIRES_MEMBERSHIP" };
      }
    }
  }
  const upper = sanitizedMessage.toUpperCase();
  if (upper.includes("VIDEO_QUOTA_EXHAUSTED")) {
    return { reasonCode: "VIDEO_QUOTA_EXHAUSTED" };
  }
  if (upper.includes("VIDEO_MODEL_REQUIRES_MEMBERSHIP")) {
    if (hasFreeModelAlternative)
      return;
    return { reasonCode: "VIDEO_MODEL_REQUIRES_MEMBERSHIP" };
  }
  return;
}
function mapReadConnectError(error) {
  if (error instanceof ConnectError) {
    if (error.code === Code.InvalidArgument) {
      throw new McpToolError("invalid_arguments", sanitizeSubmissionErrorMessage(error.rawMessage, "Invalid media query arguments"));
    }
    if (error.code === Code.NotFound) {
      throw new McpToolError("not_found", sanitizeSubmissionErrorMessage(error.rawMessage, "Media task not found"));
    }
    if (error.code === Code.PermissionDenied) {
      throw new McpToolError("permission_denied", sanitizeSubmissionErrorMessage(error.rawMessage, "Media read denied by server authorization or policy"));
    }
    if (error.code === Code.FailedPrecondition) {
      throw new McpToolError("failed_precondition", sanitizeSubmissionErrorMessage(error.rawMessage, "Media read precondition was not met"));
    }
    if (error.code === Code.ResourceExhausted) {
      throw new McpToolError("resource_exhausted", sanitizeSubmissionErrorMessage(error.rawMessage, "Media read rate or quota limit exceeded"));
    }
  }
  throw error;
}
function normalizeUpscaleMedia(media) {
  if (!media)
    return;
  return {
    sourceWidth: media.sourceWidth,
    sourceHeight: media.sourceHeight,
    durationSeconds: media.durationSeconds,
    targetWidth: media.targetWidth,
    targetHeight: media.targetHeight,
    upscaleFactor: media.upscaleFactor,
    sourceFps: media.sourceFps
  };
}
function isRejectedSubmissionStatus(status) {
  return status === MediaTaskStatus.FAILED || status === MediaTaskStatus.CANCELLED;
}
function throwSubmissionTaskError(error) {
  const message = sanitizeSubmissionErrorMessage(error.message, "Media submission failed before task acceptance");
  const queueRejection = extractQueueRejectionFromTaskError(error);
  if (queueRejection) {
    throw new McpToolError("video_queue_rejected", message, {
      retryable: error.retryable,
      details: queueRejection
    });
  }
  const rawCode = error.code.trim();
  const code = rawCode && /^[a-z0-9_]{1,64}$/i.test(rawCode) ? rawCode.toLowerCase() : "submission_failed";
  throw new McpToolError(code, message, error.retryable ? { retryable: true } : undefined);
}
function normalizeBatchSubmissionItems(items, fallbackWallTimeoutMs) {
  const accepted = items.find((item) => item.result.case === "submission" && !isRejectedSubmissionStatus(item.result.value.status));
  if (accepted?.result.case === "submission") {
    const submission = normalizeSubmission(accepted.result.value, fallbackWallTimeoutMs);
    let partialQueueRejection;
    for (const item of items) {
      if (item.result.case !== "error")
        continue;
      const extracted = extractQueueRejectionFromTaskError(item.result.value);
      if (extracted) {
        partialQueueRejection = extracted;
        break;
      }
    }
    return partialQueueRejection ? { ...submission, partialQueueRejection } : submission;
  }
  const failed = items.find((item) => item.result.case === "error");
  if (failed?.result.case === "error") {
    throwSubmissionTaskError(failed.result.value);
  }
  const rejected = items.find((item) => item.result.case === "submission");
  if (rejected?.result.case === "submission") {
    return normalizeSubmission(rejected.result.value, fallbackWallTimeoutMs);
  }
  throw new McpToolError("invalid_server_response", "MediaService returned no submission items");
}
function normalizeApproval(approval) {
  if (!approval)
    return;
  if (approval.decision === MediaApprovalDecision.UNSPECIFIED && approval.estimatedCredits <= 0) {
    return;
  }
  return {
    decision: approval.decision,
    estimatedCredits: approval.estimatedCredits,
    modelDisplayName: approval.modelDisplayName,
    durationSeconds: approval.durationSeconds
  };
}
function normalizeSubmission(submission, fallbackWallTimeoutMs) {
  if (isRejectedSubmissionStatus(submission?.status)) {
    const fallbackMessage = submission?.status === MediaTaskStatus.CANCELLED ? "Media submission was cancelled before task acceptance" : "Media submission failed before task acceptance";
    throw new McpToolError("submission_failed", fallbackMessage);
  }
  const taskId = submission?.taskId?.trim();
  if (!taskId) {
    throw new McpToolError("invalid_server_response", "MediaService returned an incomplete submission");
  }
  const rawTimeout = submission?.suggestedWallTimeoutMs ? Number(submission.suggestedWallTimeoutMs) : 0;
  const status = submission?.status;
  const isAwaitingApproval = status === MediaTaskStatus.WAITING_CONFIRMATION;
  const approval = normalizeApproval(submission?.approval);
  return {
    taskId,
    ...status !== undefined ? { status } : {},
    resourceUri: isAwaitingApproval ? buildVideoApprovalResourceUri(taskId) : buildMediaTaskResourceUri(taskId),
    wallTimeoutMs: rawTimeout > 0 ? rawTimeout : fallbackWallTimeoutMs,
    ...approval ? { approval } : {}
  };
}
function parseResumeInput(raw) {
  if (!raw)
    return;
  const taskId = typeof raw.taskId === "string" ? raw.taskId.trim() : "";
  const workspaceRoot = typeof raw.workspaceRoot === "string" ? raw.workspaceRoot.trim() : "";
  const outputPaths = Array.isArray(raw.outputPaths) ? raw.outputPaths.filter((item) => typeof item === "string" && item.trim().length > 0) : [];
  if (!taskId || !workspaceRoot || outputPaths.length === 0)
    return;
  return { taskId, outputPaths, workspaceRoot };
}
function createConnectMediaService(options) {
  const transfer = new MediaFileTransferService({
    serverClient: options.serverClient,
    mediaRpc: options.mediaRpc,
    maxTransferBytes: options.maxTransferBytes,
    downloadMaxAttempts: options.downloadMaxAttempts,
    retryBaseDelayMs: options.pollIntervalMs,
    maxBackoffMs: options.maxBackoffMs,
    syncUploadBudgetMs: options.syncUploadBudgetMs,
    syncDownloadBudgetMs: options.syncDownloadBudgetMs,
    allowLoopbackHttp: options.allowLoopbackTransferHttp,
    tempRootDir: options.tempRootDir,
    hostPolicy: options.hostPolicy,
    httpsRequestImpl: options.httpsRequestImpl,
    httpRequestImpl: options.httpRequestImpl,
    isDeterministicError: (error) => classifyDeterministicMediaError(error) !== undefined
  });
  let cachedRunner;
  function resolveRunner() {
    if (cachedRunner)
      return cachedRunner;
    if (!options.hostJobReporter) {
      throw new McpToolError("missing_host_call_config", "HostCall configuration is required for async video job operations");
    }
    const reporter = typeof options.hostJobReporter === "function" ? options.hostJobReporter() : options.hostJobReporter;
    cachedRunner = createAsyncTaskJobRunner({
      reporter,
      defaultStageLabel: "Generating video...",
      pollIntervalMs: options.pollIntervalMs,
      maxBackoffMs: options.maxBackoffMs,
      maxTransientOutageMs: options.maxTransientOutageMs,
      heartbeatIntervalMs: options.heartbeatIntervalMs,
      parseInput: parseResumeInput,
      classifyDeterministicError: classifyDeterministicMediaError,
      buildFailureDetails: (input) => input ? { task_id: input.taskId } : undefined,
      poll: async (input) => {
        const response = await options.mediaRpc.batchGetMediaTasks({
          taskIds: [input.taskId],
          includeDownloadUrls: true
        });
        const task = response.tasks.find((item) => item.taskId === input.taskId);
        if (!task) {
          return {
            kind: "failed",
            code: "not_found",
            message: `Media task ${input.taskId} was not found`,
            retryable: false,
            details: { task_id: input.taskId }
          };
        }
        if (task.status === MediaTaskStatus.READY) {
          if (task.artifacts.length === 0) {
            return {
              kind: "failed",
              code: "missing_media_artifact",
              message: "Media task completed without any downloadable artifacts",
              retryable: false,
              details: { task_id: input.taskId }
            };
          }
          return { kind: "ready", value: task };
        }
        if (task.status === MediaTaskStatus.FAILED || task.status === MediaTaskStatus.CANCELLED) {
          return {
            kind: "failed",
            code: task.error?.code || (task.status === MediaTaskStatus.CANCELLED ? "task_cancelled" : "task_failed"),
            message: task.error?.message || `Media task ended with status ${MediaTaskStatus[task.status] ?? task.status}`,
            retryable: task.error?.retryable ?? false,
            details: { task_id: input.taskId }
          };
        }
        return { kind: "running", stageLabel: task.stageLabel || "Generating video..." };
      },
      deliver: async (task, input, helpers) => {
        const savedPaths = [];
        const deliverableCount = Math.min(task.artifacts.length, input.outputPaths.length);
        const videoDetails = task.details.case === "video" ? task.details.value : undefined;
        const isUpscale = videoDetails?.taskType === "upscale";
        for (let index = 0;index < deliverableCount; index += 1) {
          const artifact = task.artifacts[index];
          const targetPath = input.outputPaths[index];
          if (!artifact?.downloadUrl || !targetPath) {
            throw new McpToolError("missing_media_artifact", "Artifact download_url is missing");
          }
          await helpers.reportStage(isUpscale ? "Downloading upscaled video..." : "Downloading generated video...");
          if (helpers.signal.aborted)
            return;
          const written = await transfer.downloadWithRetry(artifact.downloadUrl, targetPath, input.workspaceRoot, helpers.signal);
          if (!written || helpers.signal.aborted)
            return;
          savedPaths.push(written.path);
        }
        const upscale = videoDetails?.upscale;
        const upscaleOutput = isUpscale && upscale && (upscale.targetWidth > 0 || upscale.sourceWidth > 0) ? normalizeUpscaleMedia(upscale) : undefined;
        const summary = isUpscale ? upscaleOutput ? `Successfully upscaled video, saved to ${savedPaths.join(", ")}. Source: ${upscaleOutput.sourceWidth}x${upscaleOutput.sourceHeight}. Target: ${upscaleOutput.targetWidth}x${upscaleOutput.targetHeight}. Duration: ${upscaleOutput.durationSeconds} seconds. Scale: ${upscaleOutput.upscaleFactor}x.` : `Successfully upscaled video, saved to ${savedPaths.join(", ")}` : `Saved ${savedPaths.length} video artifact(s): ${savedPaths.join(", ")}`;
        return {
          output: {
            taskId: input.taskId,
            savedPaths,
            summary,
            ...upscaleOutput ? { upscale: upscaleOutput } : {}
          },
          artifacts: savedPaths.map((absolutePath) => ({ local: { absolutePath } }))
        };
      }
    });
    return cachedRunner;
  }
  return {
    allowLoopbackTransferHttp: options.allowLoopbackTransferHttp === true,
    createSyncUploadDeadline: (now, maxBudgetMs) => transfer.createSyncUploadDeadline(now, maxBudgetMs),
    assertSyncUploadBudget: (deadlineAt) => transfer.assertSyncUploadBudget(deadlineAt),
    uploadLocalFile: (input) => transfer.uploadLocalFile(input),
    ingestRemoteSourceVideo: (input) => transfer.ingestRemoteSourceVideo(input),
    uploadDeduplicatedFiles: (paths, root, cache, maxBytes, deadlineAt) => transfer.uploadDeduplicatedFiles(paths, root, cache, maxBytes, deadlineAt),
    async createVideoTask(input, callOptions) {
      try {
        const rpcOptions = callOptions?.evalAutoSkip ? { headers: { "X-Manus-Eval-Context": JSON.stringify({ autoSkipInteraction: true }) } } : undefined;
        const response = await options.mediaRpc.createVideoTask(input, rpcOptions);
        return normalizeBatchSubmissionItems(response.items);
      } catch (error) {
        mapSubmissionConnectError(error);
      }
    },
    async createVideoVariationTask(input, callOptions) {
      try {
        const rpcOptions = callOptions?.evalAutoSkip ? { headers: { "X-Manus-Eval-Context": JSON.stringify({ autoSkipInteraction: true }) } } : undefined;
        const response = await options.mediaRpc.createVideoVariationTask(input, rpcOptions);
        return normalizeBatchSubmissionItems(response.items);
      } catch (error) {
        mapSubmissionConnectError(error);
      }
    },
    async upscaleVideoTask(input, callOptions) {
      try {
        const response = await options.mediaRpc.upscaleVideoTask(input, callOptions);
        const media = normalizeUpscaleMedia(response.media);
        if (response.skipped) {
          return {
            skipped: true,
            reason: response.skipReason?.trim() || undefined,
            ...media ? { media } : {}
          };
        }
        return {
          skipped: false,
          ...normalizeSubmission(response.submission, DEFAULT_UPSCALE_WALL_TIMEOUT_MS),
          ...media ? { media } : {}
        };
      } catch (error) {
        mapSubmissionConnectError(error);
      }
    },
    async listMediaTasks(input) {
      try {
        const response = await options.mediaRpc.listSessionMediaTasks({
          kind: input.kind ?? MediaKind.UNSPECIFIED,
          limit: input.limit ?? 20
        });
        return response.tasks;
      } catch (error) {
        mapReadConnectError(error);
      }
    },
    async listMediaSyncDelta(input) {
      try {
        return await options.mediaRpc.listSessionMediaTasks({
          kind: input.kind ?? MediaKind.UNSPECIFIED,
          limit: input.limit ?? 50,
          sinceUpdatedAt: input.sinceUpdatedAt,
          includeDeleted: input.includeDeleted ?? true
        });
      } catch (error) {
        mapReadConnectError(error);
      }
    },
    async batchGetMediaTasks(input) {
      try {
        const response = await options.mediaRpc.batchGetMediaTasks(input);
        return response.tasks;
      } catch (error) {
        mapReadConnectError(error);
      }
    },
    async cancelMediaTask(input) {
      const response = await options.mediaRpc.cancelMediaTask({
        taskId: input.taskId,
        reason: input.reason ?? ""
      });
      return {
        outcome: response.outcome,
        cancelled: response.outcome === MediaCancelOutcome.CANCELLED
      };
    },
    downloadMediaArtifacts: (input) => transfer.downloadArtifactsSynchronously(input),
    downloadArtifactSafely: (input) => transfer.downloadArtifactSafely(input),
    ensureAsyncJobHostConfigured: () => {
      resolveRunner();
    },
    resumeTask: (args) => resolveRunner().resume(args),
    cancelTask: (args) => cachedRunner?.stopWorker(args) ?? "absent"
  };
}

// apps/mcp/src/infra/rpcClient.ts
function createHostMediaBackend(rawEndpoint, options = {}) {
  const endpoint = parseHostAddonServerEndpoint(rawEndpoint, options);
  const client = new AddonServerClient({ endpoint });
  const authenticatedFetch = client.createAuthenticatedFetch();
  return {
    endpoint,
    client,
    authenticatedFetch,
    mediaRpc: createMediaRpcClient({
      baseUrl: endpoint,
      fetch: authenticatedFetch,
      useBinaryFormat: options.useBinaryFormat
    }),
    authMiddleware: withSubjectTokenMiddleware(client)
  };
}

// apps/mcp/src/tools/sync/workspaceSync.ts
import crypto6 from "node:crypto";
import fsPromises3 from "node:fs/promises";
import os2 from "node:os";
import path5 from "node:path";

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function joinValues(array, separator = "|") {
  return array.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}

class Cached {
  constructor(getter) {
    this._getter = getter;
    this._value = undefined;
  }
  get value() {
    const getter = this._getter;
    if (getter !== undefined) {
      this._value = getter();
      this._getter = undefined;
    }
    return this._value;
  }
}
function cached(getter) {
  return new Cached(getter);
}
function nullish(input) {
  return input === null || input === undefined;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function rawShape(def) {
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
  return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
  Object.defineProperty(target, key, {
    get() {
      const value = getter();
      assignProp(this, key, value);
      return value;
    },
    enumerable: true,
    configurable: true
  });
}
function putProp(target, key, value) {
  if (key in target)
    assignProp(target, key, value);
  else
    target[key] = value;
}
function mirrorShape(target, source, keys, wrap) {
  const raw = sourceShape(source);
  for (const key of keys) {
    const desc = Object.getOwnPropertyDescriptor(raw, key);
    if (!desc.enumerable)
      continue;
    if (desc.get) {
      deferProp(target, key, () => {
        const value = source._zod.def.shape[key];
        return wrap ? wrap(value, key) : value;
      });
    } else
      putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
  }
}
function mirrorProps(target, source) {
  for (const key of Reflect.ownKeys(source)) {
    const desc = Object.getOwnPropertyDescriptor(source, key);
    if (!desc.enumerable)
      continue;
    if (desc.get)
      deferProp(target, key, () => source[key]);
    else
      putProp(target, key, desc.value);
  }
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject2(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject2(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === undefined)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject2(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone2(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== undefined) {
    if (params?.error !== undefined)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function stringifyPrimitive(value) {
  if (typeof value === "bigint")
    return value.toString() + "n";
  if (typeof value === "string")
    return `"${value}"`;
  return `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin !== undefined && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = /* @__PURE__ */ (() => ({
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-340282346638528860000000000000000000000, 340282346638528860000000000000000000000],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
var BIGINT_FORMAT_RANGES = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const newShape = {};
  mirrorShape(newShape, schema, maskedKeys(schema, mask));
  return clone2(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function maskedKeys(schema, mask) {
  const raw = sourceShape(schema);
  const keys = [];
  for (const key of Reflect.ownKeys(mask)) {
    if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) {
      throw new Error(`Unrecognized key: "${String(key)}"`);
    }
    if (mask[key])
      keys.push(key);
  }
  return keys;
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const omitted = new Set(maskedKeys(schema, mask));
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));
  return clone2(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = sourceShape(schema);
    for (const key of Reflect.ownKeys(shape)) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  return clone2(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
  mirrorProps(newShape, shape);
  return newShape;
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  return clone2(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge2(a, b) {
  if (!b?._zod?.def) {
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  }
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const newShape = {};
  mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
  mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
  const def = mergeDefs(a._zod.def, {
    shape: newShape,
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone2(a, def);
}
function partial(Class, schema, mask, name = "partial") {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
  }
  const selected = mask ? new Set(maskedKeys(schema, mask)) : undefined;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class && ((value, key) => selected && !selected.has(key) ? value : new Class({ type: "optional", innerType: value })));
  return clone2(schema, mergeDefs(schema._zod.def, { shape: newShape, checks: [] }));
}
function required(Class, schema, mask) {
  const selected = mask ? new Set(maskedKeys(schema, mask)) : undefined;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => selected && !selected.has(key) ? value : new Class({ type: "nonoptional", innerType: value }));
  return clone2(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a;
    (_a = iss).path ?? (_a.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function sizeCaps(defChecks) {
  const caps = [];
  for (const ch of defChecks ?? []) {
    const d = ch._zod.def;
    if (!/_(length|size)$|_equals$/.test(d.check))
      break;
    const max = d.maximum ?? d.length ?? d.size;
    if (max >= 0)
      caps.push([max, ch]);
  }
  return caps;
}
function attachSchema(issues, start, inst) {
  var _a;
  for (let i = start;i < issues.length; i++) {
    (_a = issues[i]).schema ?? (_a.schema = inst);
  }
}
function finalizeIssue(iss, ctx, config) {
  var _a;
  const traits = iss.inst?._zod?.traits;
  if (traits?.has("$ZodType")) {
    if (traits.has("$ZodCheck"))
      (_a = iss).schema ?? (_a.schema = iss.inst);
    else
      iss.schema = iss.inst;
  }
  const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : undefined;
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
  const full = {};
  for (const k of Object.keys(iss)) {
    if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__")
      continue;
    full[k] = iss[k];
  }
  full.path ?? (full.path = []);
  full.message = message;
  if (ctx?.reportInput) {
    full.input = iss.input;
  }
  return full;
}
var highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str) {
  const units = str.length;
  if (!highSurrogate.test(str))
    return units;
  let count = units;
  for (let i = 0;i < units - 1; i++) {
    if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {
      count--;
      i++;
    }
  }
  return count;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function parsedType(data) {
  const t = typeof data;
  switch (t) {
    case "number": {
      return Number.isNaN(data) ? "nan" : "number";
    }
    case "object": {
      if (data === null) {
        return "null";
      }
      if (Array.isArray(data)) {
        return "array";
      }
      const obj = data;
      if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) {
        return obj.constructor.name;
      }
    }
  }
  return t;
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}
function members(proto, table) {
  for (const key in table) {
    const desc = Object.getOwnPropertyDescriptor(table, key);
    if (desc.get)
      Object.defineProperty(proto, key, { ...desc, enumerable: false });
    else
      defineBound(proto, key, desc.value);
  }
}
function own(inst, key, value, enumerable = true) {
  Object.defineProperty(inst, key, { configurable: true, writable: true, enumerable, value });
  return value;
}
function hide(inst, key, value) {
  return own(inst, key, value, false);
}
function derived(computes, table) {
  for (const key in computes) {
    const compute = computes[key];
    Object.defineProperty(table, key, {
      configurable: true,
      enumerable: true,
      get() {
        return own(this, key, compute(this));
      },
      set(value) {
        own(this, key, value);
      }
    });
  }
  return table;
}
function defineBound(proto, key, fn) {
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      return this == null ? fn : own(this, key, fn.bind(this));
    },
    set(value) {
      own(this, key, value);
    }
  });
}
function claim(inst, sentinel) {
  const proto = Object.getPrototypeOf(inst);
  return sentinel in proto ? undefined : proto;
}
var installing;
var broke = false;
var breaker = {
  configurable: true,
  get() {
    broke = true;
    return;
  }
};
function defineLazyInternal(inst, key, compute) {
  const proto = Object.getPrototypeOf(inst._zod);
  if (key in proto && installing !== inst._zod) {
    installing = undefined;
    return;
  }
  installing = inst._zod;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      Object.defineProperty(this, key, breaker);
      const outer = broke;
      broke = false;
      try {
        const value = compute(this);
        if (broke)
          delete this[key];
        else
          Object.defineProperty(this, key, { configurable: true, writable: true, value });
        broke = broke || outer;
        return value;
      } catch (err) {
        delete this[key];
        broke = broke || outer;
        throw err;
      }
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, value });
    }
  });
}
function installLazyProp(inst, key, make, enumerable) {
  const proto = claim(inst, key);
  if (!proto)
    return;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      const desc = { configurable: true, writable: true, enumerable, value: undefined };
      Object.defineProperty(this, key, desc);
      desc.value = make(this);
      Object.defineProperty(this, key, desc);
      return desc.value;
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, enumerable, value });
    }
  });
}
var CONSTANT_CATCH = "~constantCatch";
function constantCatch(value) {
  const fn = () => value;
  fn[CONSTANT_CATCH] = true;
  return fn;
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/core.js
var _a;
var _zodDesc = { value: undefined, enumerable: false };
var _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
  const E = _E;
  if (E) {
    const saved = E.stackTraceLimit;
    if (typeof saved === "number") {
      try {
        E.stackTraceLimit = 0;
      } catch {
        _E = null;
        return new Definition;
      }
      try {
        return new Definition;
      } finally {
        E.stackTraceLimit = saved;
      }
    }
  }
  return new Definition;
}
function $constructor(name, initializer, proto, params) {
  const zodProto = {};
  function Internals(def) {
    this.def = def;
    this.constr = _;
    this.traits = new Set;
  }
  Internals.prototype = zodProto;
  const protoMembers = proto;
  const initialized = protoMembers && new WeakSet;
  function init(inst, def) {
    if (!inst._zod) {
      _zodDesc.value = new Internals(def);
      try {
        Object.defineProperty(inst, "_zod", _zodDesc);
      } finally {
        _zodDesc.value = undefined;
      }
    } else if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer(inst, def);
    if (initialized) {
      const own = Object.getPrototypeOf(inst);
      const ctorProto = inst._zod.constr.prototype;
      let up = own;
      while (up && up !== ctorProto)
        up = Object.getPrototypeOf(up);
      const target = up ?? own;
      if (!initialized.has(target)) {
        initialized.add(target);
        members(target, protoMembers);
      }
    }
    const proto = _.prototype;
    for (const k in proto) {
      if (!Object.prototype.hasOwnProperty.call(proto, k))
        continue;
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;

  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    const inst = params?.Parent ? newError(Definition) : this;
    init(inst, def);
    const deferred = inst._zod.deferred;
    if (deferred) {
      for (const fn of deferred) {
        fn();
      }
      inst._zod.deferred = undefined;
    }
    const pp = globalThis.__zod_globalConfig?.postProcessor;
    if (pp)
      pp(inst);
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}

class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}
// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/errors.js
function _getMessage() {
  const internals = this._zod;
  internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2));
  return internals.message;
}
function _setMessage(value) {
  this._zod.message = value;
}
var _messageDesc = {
  get: _getMessage,
  set: _setMessage,
  enumerable: true,
  configurable: true
};
var _issuesDesc = { value: undefined, enumerable: false };
var _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  _issuesDesc.value = def;
  Object.defineProperty(inst, "issues", _issuesDesc);
  _issuesDesc.value = undefined;
  Object.defineProperty(inst, "message", _messageDesc);
  const proto = Object.getPrototypeOf(inst);
  if (!_installedToString.has(proto)) {
    _installedToString.add(proto);
    Object.defineProperty(proto, "toString", {
      configurable: true,
      enumerable: false,
      get() {
        const value = () => this.message;
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
        return value;
      },
      set(value) {
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
      }
    });
  }
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, undefined, {
  Parent: Error
});
function node(obj, key, make) {
  if (!Object.prototype.hasOwnProperty.call(obj, key)) {
    if (key === "__proto__") {
      Object.defineProperty(obj, key, { value: make(), writable: true, enumerable: true, configurable: true });
    } else {
      obj[key] = make();
    }
  }
  return obj[key];
}
function flattenError(error, mapper = (issue) => issue.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error.issues) {
    if (sub.path.length > 0) {
      node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error, mapper = (issue) => issue.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (el === "_errors") {
              if (terminal)
                curr._errors.push(mapper(issue));
              i++;
              continue;
            }
            if (!Object.prototype.hasOwnProperty.call(curr, el)) {
              Object.defineProperty(curr, el, {
                value: { _errors: [] },
                enumerable: true,
                writable: true,
                configurable: true
              });
            }
            const node = curr[el];
            if (terminal) {
              node._errors.push(mapper(issue));
            }
            curr = node;
            i++;
          }
        }
      }
    }
  };
  processError(error);
  return fieldErrors;
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/parse.js
function finalizeParams(callee, params) {
  return { callee: params?.callee ?? callee, Err: params?.Err };
}
var _parse = (_Err) => {
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
    const result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise) {
      throw new $ZodAsyncError;
    }
    if (result.issues.length) {
      const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, _params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
var _parseAsync = (_Err) => {
  const fn = async (schema, value, _ctx, params) => {
    const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
    let result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise)
      result = await result;
    if (result.issues.length) {
      const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
function failure(Err, issues, ctx) {
  let error;
  return {
    success: false,
    get error() {
      if (!error) {
        error = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config())));
        issues = undefined;
        ctx = undefined;
      }
      return error;
    },
    set error(e) {
      error = e;
      issues = undefined;
      ctx = undefined;
    }
  };
}
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
var COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
var COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
var validate = (schema, value, _ctx) => {
  const validator = schema._zod.bag.validator;
  if (validator !== undefined) {
    if (validator(value) !== COMPILE_INVALID)
      return true;
    if (validator.definite === true && _ctx === undefined)
      return false;
  }
  return validateFallback(schema, value, _ctx);
};
function validateFallback(schema, value, _ctx) {
  const ctx = _ctx ? { ..._ctx, async: false, abortEarly: true } : { async: false, abortEarly: true };
  const fallbackRun = schema._zod.bag.fallbackRun;
  let result;
  if (fallbackRun) {
    ctx[COMPILE_FALLBACK] = true;
    result = fallbackRun({ value, issues: [] }, ctx);
  } else {
    result = schema._zod.run({ value, issues: [] }, ctx);
  }
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length === 0;
}
var validateAsync = async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true, abortEarly: true } : { async: true, abortEarly: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length === 0;
};
var _encode = (_Err) => {
  const parse = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return parse(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _decode = (_Err) => {
  const parse = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    return parse(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _encodeAsync = (_Err) => {
  const parseAsync = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return await parseAsync(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _decodeAsync = (_Err) => {
  const parseAsync = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    return await parseAsync(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
  return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version) => {
  if (!version)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
function anchor(source) {
  return new RegExp(`^${source}$`);
}
var date = /* @__PURE__ */ anchor(dateSource);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const opts = ["Z"];
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const qualified = `${timeSource({ precision: args.precision, seconds: true })}(?:${opts.join("|")})`;
  const timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var anyString = /^[\s\S]{0,}$/;
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
var _whenHasLength = (payload) => {
  const val = payload.value;
  return !nullish(val) && val.length !== undefined;
};
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? def.value !== BigInt(0) && payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units > def.maximum ? codePointLength(input) : units;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a, _b;
  $ZodCheck.init(inst, def);
  if (def.pattern)
    (_a = inst._zod).check ?? (_a.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/doc.js
class Doc {
  constructor(args = [], closed = {}) {
    this.content = [];
    this.indent = 0;
    this.args = args;
    this.closed = closed;
  }
  indented(fn) {
    this.indent += 1;
    try {
      fn(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split(`
`).filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const content = this?.content ?? [``];
    const factory = new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${content.join(`
`)}
};`);
    return factory(...Object.values(this.closed));
  }
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 6,
  patch: 7
};

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const defChecks = inst._zod.def.checks;
  const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks, ctx) => {
      if (payload.memo)
        return payload;
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError;
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            attachSchema(payload.issues, currLen, inst);
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          attachSchema(payload.issues, currLen, inst);
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary) => {
            return handleCanaryResult(canary, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return result.then((result) => runChecks(result, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
}, {
  get "~standard"() {
    return hide(this, "~standard", standardProps(this));
  },
  set "~standard"(value) {
    own(this, "~standard", value);
  }
});
var toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync2(inst, value) {
  const ctx = { async: true };
  return toStandardResult(await inst._zod.run({ value, issues: [] }, ctx), ctx);
}
function standardProps(inst) {
  return {
    validate: (value) => {
      const ctx = { async: false };
      try {
        const r = inst._zod.run({ value, issues: [] }, ctx);
        if (!(r instanceof Promise))
          return toStandardResult(r, ctx);
      } catch (_) {}
      return validateAsync2(inst, value);
    },
    vendor: "zod",
    version: 1
  };
}
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = def.pattern ?? anyString;
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_) {}
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === undefined)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var URL_BAD_FORMAT = 1;
var URL_UNPARSEABLE = 2;
function canParseURL(input) {
  try {
    if (typeof URL !== "undefined" && typeof URL.canParse === "function")
      return URL.canParse(input);
    new URL(input);
    return true;
  } catch {
    return false;
  }
}
function validateURL(trimmed, def) {
  if (!("normalize" in def) && !("hostname" in def) && !("protocol" in def)) {
    return canParseURL(trimmed) || URL_UNPARSEABLE;
  }
  return parseURLObject(trimmed, def);
}
function parseURLObject(trimmed, def) {
  if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed)) {
    return URL_BAD_FORMAT;
  }
  try {
    if (typeof URL !== "undefined") {
      const URLStatic = URL;
      if (typeof URLStatic.parse === "function")
        return URLStatic.parse(trimmed) ?? URL_UNPARSEABLE;
    }
    return new URL(trimmed);
  } catch {
    return URL_UNPARSEABLE;
  }
}
var asciiTabOrNewline = /[\t\n\r]/g;
function stripTabAndNewline(value) {
  return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url, hostname) {
  hostname.lastIndex = 0;
  return hostname.test(url.hostname);
}
function urlProtocolOk(url, protocol) {
  protocol.lastIndex = 0;
  return protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol);
}
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      const url = validateURL(trimmed, def);
      if (url === URL_BAD_FORMAT) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url === URL_UNPARSEABLE) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url === true) {
        payload.value = stripTabAndNewline(trimmed);
        return;
      }
      if (def.hostname && !urlHostnameOk(url, def.hostname)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid hostname",
          pattern: def.hostname.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      if (def.protocol && !urlProtocolOk(url, def.protocol)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid protocol",
          pattern: def.protocol.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      payload.value = def.normalize ? url.href : stripTabAndNewline(trimmed);
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  if (def.length !== undefined && (!Number.isInteger(def.length) || def.length < 1))
    throw new Error(`Invalid nanoid length: ${def.length}`);
  def.pattern ?? (def.pattern = def.length === undefined ? nanoid : nanoidOfLength(def.length));
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
});
var ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
  if (!ipv6Alphabet.test(value))
    return false;
  return canParseURL(`http://[${value}]`);
}
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidIPv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
  const parts = value.split("/");
  if (parts.length !== 2)
    return false;
  const [address, prefix] = parts;
  if (!prefix)
    return false;
  const prefixNum = Number(prefix);
  if (`${prefixNum}` !== prefix)
    return false;
  if (prefixNum < 0 || prefixNum > 128)
    return false;
  return isValidIPv6(address);
}
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidCIDRv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64Charset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
  if (!base64urlCharset.test(data))
    return false;
  const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64urlCharset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : undefined : undefined;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
function capSize(inst, size) {
  const caps = sizeCaps(inst._zod.def.checks);
  if (!caps.length)
    return;
  const cap = Math.min(...caps.map((c) => c[0]));
  const parse = inst._zod.parse;
  inst._zod.parse = (payload, ctx) => {
    const n = size(payload.value);
    if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
      for (const [max, ch] of sizeCaps(inst._zod.def.checks)) {
        if (n > max && ch._zod.def.when(payload)) {
          const start = payload.issues.length;
          ch._zod.check(payload);
          payload.issues[start].continue = false;
          attachSchema(payload.issues, start, inst);
          return payload;
        }
      }
    }
    return parse(payload, ctx);
  };
}
var arraySize = (input) => Array.isArray(input) ? input.length : -1;
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  const memo = globalConfig.memoizer;
  memo?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo ? memo.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
    const proms = [];
    const abortEarly = ctx?.abortEarly;
    for (let i = 0;i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleArrayResult(result, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
        if (abortEarly && result.issues.length !== 0 && aborted(result))
          break;
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
  capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input, optin, optout) {
  const isPresent = key in input;
  const isOptionalOut = optout === "optional";
  if (!isPresent && isOptionalOut && optin === "optional") {
    return;
  }
  if (result.issues.length) {
    if (optin !== undefined && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && optin === undefined) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: undefined,
        path: [key]
      });
    }
    return;
  }
  if (result.value === undefined) {
    if (isPresent || optin === "defaulted" && !isOptionalOut) {
      final.value[key] = undefined;
    }
  } else {
    final.value[key] = result.value;
  }
}
var NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  const ownSymbols = Object.getOwnPropertySymbols(def.shape);
  const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
  const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
  for (const k of allKeys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    allKeys,
    symbolKeys,
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const optin = _catchall.optin;
  const optout = _catchall.optout;
  let seen = 0;
  for (const key in input) {
    if (abortEarly && payload.issues.length !== seen) {
      if (aborted(payload, seen))
        break;
      seen = payload.issues.length;
    }
    if (keySet.has(key))
      continue;
    if (key === "__proto__") {
      if (t === "never")
        unrecognized.push(key);
      continue;
    }
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
    } else {
      handlePropertyResult(r, payload, key, input, optin, optout);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst,
      continue: true
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  const sh = desc?.get ? desc.get.raw : def.shape ?? {};
  if (sh) {
    const get = () => {
      const newSh = { ...sh };
      Object.defineProperty(def, "shape", { value: newSh });
      get.raw = newSh;
      return newSh;
    };
    get.raw = sh;
    Object.defineProperty(def, "shape", { get });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazyInternal(inst, "propValues", (zod) => {
    const shape = zod.def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        if (!Object.prototype.hasOwnProperty.call(propValues, key)) {
          assignProp(propValues, key, new Set);
        }
        for (const v of field.values)
          propValues[key].add(v);
        if (field.optin !== undefined)
          propValues[key].add(undefined);
      }
    }
    return propValues;
  });
  const isObject = isObject2;
  const catchall = def.catchall;
  let value;
  const memo = globalConfig.memoizer;
  memo?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
    const proms = [];
    const shape = value.shape;
    const abortEarly = ctx?.abortEarly;
    let seen = payload.issues.length;
    for (const key of value.allKeys) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      if (key === "__proto__")
        continue;
      const el = shape[key];
      const optin = el._zod.optin;
      const optout = el._zod.optout;
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
      } else {
        handlePropertyResult(r, payload, key, input, optin, optout);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const memo = globalConfig.memoizer;
  const generateFastpass = (shape) => {
    const normalized = _normalized.value;
    const syms = normalized.symbolKeys;
    const doc = new Doc(["payload", "ctx"], { shape, inst, memo, syms });
    const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    doc.write(`const input = payload.value;`);
    const ids = Object.create(null);
    let counter = 0;
    for (const key of normalized.allKeys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(memo ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
    for (const key of normalized.allKeys) {
      if (key === "__proto__")
        continue;
      const id = ids[key];
      const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key);
      const isPresent = `${k} in input`;
      const schema = shape[key];
      const optin = schema?._zod?.optin;
      const isOptionalIn = optin !== undefined;
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(k)};`);
      if (isOptionalIn && isOptionalOut) {
        const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
        doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
        if (optin === "defaulted") {
          doc.write(`newResult[${k}] = ${id}.value;`);
        } else {
          doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
        }
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    return doc.compile();
  };
  let fastpass;
  const isObject = isObject2;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst, ctx?.abortEarly === true);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== undefined) ? "optional" : undefined);
  defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : undefined);
  defineLazyInternal(inst, "values", (zod) => {
    if (zod.def.options.every((o) => o._zod.values)) {
      return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    if (zod.def.options.every((o) => o._zod.pattern)) {
      const patterns = zod.def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleUnionResults(results, payload, inst, ctx);
    });
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left, right]) => {
        return handleIntersectionResults(payload, left, right);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    if (Object.prototype.hasOwnProperty.call(newObj, "__proto__"))
      delete newObj.__proto__;
    for (const key of sharedKeys) {
      if (key === "__proto__")
        continue;
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0;index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = new Map;
  let unrecIssue;
  const keyIssues = new Map;
  const collect = (iss, side) => {
    let keys;
    if (iss.code === "unrecognized_keys" && !iss.path?.length) {
      unrecIssue ?? (unrecIssue = iss);
      keys = iss.keys;
    } else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
      const k = String(iss.path[0]);
      if (!keyIssues.has(k))
        keyIssues.set(k, iss);
      keys = [k];
    } else {
      return false;
    }
    for (const k of keys) {
      if (!unrecKeys.has(k))
        unrecKeys.set(k, {});
      unrecKeys.get(k)[side] = true;
    }
    return true;
  };
  for (const iss of left.issues) {
    if (!collect(iss, "l"))
      result.issues.push(iss);
  }
  for (const iss of right.issues) {
    if (!collect(iss, "r"))
      result.issues.push(iss);
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length) {
    const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
    if (aggregated.length)
      result.issues.push({ ...unrecIssue, keys: aggregated });
    for (const k of bothKeys) {
      if (!aggregated.includes(k) && keyIssues.has(k))
        result.issues.push(keyIssues.get(k));
    }
  }
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    if (aborted(result))
      return result;
    throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  const memo = globalConfig.memoizer;
  memo?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values && !def.partial) {
      payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
      const recordKeys = new Set;
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          if (key === "__proto__")
            continue;
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          if (outKey === "__proto__")
            continue;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result) => {
              if (result.issues.length) {
                payload.issues.push(...prefixIssues(key, result.issues));
              }
              payload.value[outKey] = result.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          if (def.mode === "loose") {
            if (key === "__proto__")
              continue;
            payload.value[key] = input[key];
          } else {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          }
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    } else {
      payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
      let unrecognized;
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else if (values) {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const outKey = keyResult.value;
        if (outKey === "__proto__")
          continue;
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result) => {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[outKey] = result.value;
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  defineLazyInternal(inst, "pattern", (zod) => {
    const patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
    return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  globalConfig.memoizer?.guard(inst);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output) => {
        payload.value = output;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError;
    }
    payload.value = _out;
    return payload;
  };
});
function handleOptionalResult(payload, result) {
  payload.value = result.issues.length ? undefined : result.value;
  return payload;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  inst._zod.optout = "optional";
  defineLazyInternal(inst, "values", (zod) => {
    const values = zod.def.innerType._zod.values;
    return values ? new Set([...values, undefined]) : undefined;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === undefined) {
      if (def.innerType._zod.optin !== "defaulted")
        return payload;
      const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
      if (result instanceof Promise)
        return result.then((result) => handleOptionalResult(payload, result));
      return handleOptionalResult(payload, result);
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : undefined;
  });
  defineLazyInternal(inst, "values", (zod) => {
    return zod.def.innerType._zod.values ? new Set([...zod.def.innerType._zod.values, null]) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleDefaultResult(result, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === undefined) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => {
    const v = zod.def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== undefined)) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleNonOptionalResult(result, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === undefined) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
function handleCatchResult(payload, result, def, ctx) {
  if (!result.issues.length) {
    payload.value = result.value;
    if (result.memo)
      payload.memo = true;
    return payload;
  }
  payload.value = def.catchValue({
    ...result,
    value: payload.value,
    error: {
      issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
    },
    input: payload.value
  });
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleCatchResult(payload, result, def, ctx));
    }
    return handleCatchResult(payload, result, def, ctx);
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handlePipeResult(right, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left) => handlePipeResult(left, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  if (!payload.memo)
    payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r) => handleRefineResult(r, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      path: [...inst._zod.def.path ?? []],
      continue: !inst._zod.def.abort
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}
// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/memoizer.js
class $ZodCyclicError extends Error {
  constructor() {
    super(`Cannot parse a reference cycle that closes through a transform`);
    this.name = "ZodCyclicError";
  }
}
var STATE = "~memo";
var NO_ISSUES = [];
function isRef(value) {
  return value !== null && typeof value === "object";
}
function cloneIssues(issues) {
  return issues.map((iss) => iss.path ? { ...iss, path: iss.path.slice() } : { ...iss });
}
var recursive = /* @__PURE__ */ new WeakMap;
var NONE = 0;
var ASSUMED = 1;
var PROVEN = 2;
function isRecursive(inst, stack, resolve) {
  const cached = recursive.get(inst);
  if (cached !== undefined)
    return cached ? PROVEN : NONE;
  if (stack.has(inst))
    return PROVEN;
  stack.add(inst);
  let result = NONE;
  const check = (child) => {
    if (result !== PROVEN && child?._zod) {
      const answer = isRecursive(child, stack, resolve);
      if (answer > result)
        result = answer;
    }
  };
  const shape = (sh, spread) => {
    let answer = NONE;
    for (const key of Reflect.ownKeys(sh)) {
      const desc = Object.getOwnPropertyDescriptor(sh, key);
      if (spread && !desc.enumerable)
        continue;
      const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve) : NONE;
      if (child > answer)
        answer = child;
    }
    return answer;
  };
  const merge = (answer) => {
    if (answer > result)
      result = answer;
  };
  const def = inst._zod.def;
  const kind = def.type;
  switch (kind) {
    case "object": {
      const raw = rawShape(def);
      merge(raw ? shape(raw, true) : ASSUMED);
      check(def.catchall);
      break;
    }
    case "array":
      check(def.element);
      break;
    case "tuple":
      for (const el of def.items)
        check(el);
      check(def.rest);
      break;
    case "record":
    case "map":
      check(def.keyType);
      check(def.valueType);
      break;
    case "set":
      check(def.valueType);
      break;
    case "union":
      for (const el of def.options)
        check(el);
      break;
    case "intersection":
      check(def.left);
      check(def.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      check(def.innerType);
      break;
    case "pipe":
      check(def.in);
      check(def.out);
      break;
    case "function":
      check(def.input);
      check(def.output);
      break;
    case "lazy": {
      const inner = def._cachedInner ?? (resolve ? inst._zod.innerType : undefined);
      merge(inner ? isRecursive(inner, stack, false) : ASSUMED);
      break;
    }
    case "template_literal":
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default: {
      for (const key in def) {
        const desc = Object.getOwnPropertyDescriptor(def, key);
        if (!desc || desc.get)
          continue;
        const value = desc.value;
        if (!value || typeof value !== "object")
          continue;
        if (value._zod)
          check(value);
        else if (Array.isArray(value))
          for (const el of value)
            check(el);
      }
    }
  }
  stack.delete(inst);
  return settle(inst, result);
}
function settle(inst, answer) {
  if (answer !== ASSUMED)
    recursive.set(inst, answer === PROVEN);
  return answer;
}
function bucketFor(state, inst) {
  let bucket = state.buckets.get(inst);
  if (!bucket) {
    bucket = new WeakMap;
    state.buckets.set(inst, bucket);
  }
  return bucket;
}
var handoff;
var open = [];
var memo = {
  alloc(_inst, payload, empty) {
    const bucket = handoff;
    if (!bucket)
      return empty;
    handoff = undefined;
    const entry = { value: empty, issues: null };
    bucket.set(payload.value, entry);
    open.push(entry);
    return empty;
  },
  guard(inst) {
    var _a;
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value))
          throw new $ZodCyclicError;
        return base(payload, ctx);
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  },
  attach(inst) {
    var _a;
    let isRecursiveInst;
    let rechecked = false;
    let lastCtx;
    let lastBucket;
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (isRecursiveInst === undefined) {
          const walked = isRecursive(inst, new Set, false);
          if (walked === NONE) {
            inst._zod.parse = base;
            if (inst._zod.run === wrapped)
              inst._zod.run = base;
            return base(payload, ctx);
          }
          if (walked === PROVEN || rechecked)
            isRecursiveInst = true;
          else
            rechecked = true;
        }
        const input = payload.value;
        if (!isRef(input))
          return base(payload, ctx);
        let state = ctx[STATE];
        if (!state) {
          state = { buckets: new WeakMap, backEdges: undefined };
          ctx[STATE] = state;
        }
        let bucket;
        if (lastCtx === ctx) {
          bucket = lastBucket;
        } else {
          bucket = bucketFor(state, inst);
          lastCtx = ctx;
          lastBucket = bucket;
        }
        const hit = bucket.get(input);
        if (hit) {
          payload.value = hit.value;
          if (hit.issues) {
            if (hit.issues.length)
              payload.issues.push(...cloneIssues(hit.issues));
          } else {
            payload.memo = true;
            state.backEdges ?? (state.backEdges = new WeakSet);
            state.backEdges.add(hit.value);
          }
          return payload;
        }
        handoff = bucket;
        const depth = open.length;
        const result = base(payload, ctx);
        handoff = undefined;
        const entry = open.length > depth ? open.pop() : undefined;
        if (result instanceof Promise) {
          return result.then((r) => {
            if (entry)
              entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;
            return r;
          });
        }
        if (entry)
          entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;
        return result;
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  }
};
function memoizer() {
  return memo;
}
function isBackEdge(ctx, value) {
  const backEdges = ctx[STATE]?.backEdges;
  return backEdges !== undefined && isRef(value) && backEdges.has(value);
}
// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/locales/en.js
var error = () => {
  const Sizable = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const FormatDictionary = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  };
  const TypeDictionary = {
    nan: "NaN"
  };
  function getTypeName(type, input) {
    if (type === "number" && typeof input === "number" && !Number.isFinite(input)) {
      return String(input);
    }
    return TypeDictionary[type] ?? type;
  }
  return (issue) => {
    switch (issue.code) {
      case "invalid_type": {
        const expected = getTypeName(issue.expected);
        const receivedType = parsedType(issue.input);
        const received = getTypeName(receivedType, issue.input);
        return `Invalid input: expected ${expected}, received ${received}`;
      }
      case "invalid_value":
        if (issue.values.length === 1)
          return `Invalid input: expected ${stringifyPrimitive(issue.values[0])}`;
        return `Invalid option: expected one of ${joinValues(issue.values, "|")}`;
      case "too_big": {
        const adj = issue.exact ? "exactly " : issue.inclusive ? "<=" : "<";
        const sizing = getSizing(issue.origin);
        if (sizing)
          return `Too big: expected ${issue.origin ?? "value"} to have ${adj}${issue.maximum.toString()} ${sizing.unit ?? "elements"}`;
        return `Too big: expected ${issue.origin ?? "value"} to be ${adj}${issue.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue.exact ? "exactly " : issue.inclusive ? ">=" : ">";
        const sizing = getSizing(issue.origin);
        if (sizing) {
          return `Too small: expected ${issue.origin} to have ${adj}${issue.minimum.toString()} ${sizing.unit}`;
        }
        return `Too small: expected ${issue.origin} to be ${adj}${issue.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue;
        if (_issue.format === "starts_with") {
          return `Invalid string: must start with "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Invalid string: must end with "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Invalid string: must include "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Invalid string: must match pattern ${_issue.pattern}`;
        return `Invalid ${FormatDictionary[_issue.format] ?? issue.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${issue.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${issue.keys.length > 1 ? "s" : ""}: ${joinValues(issue.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${issue.origin}`;
      case "invalid_union":
        if (issue.options && Array.isArray(issue.options) && issue.options.length > 0) {
          const opts = issue.options.map((o) => `'${o}'`).join(" | ");
          return `Invalid discriminator value. Expected ${opts}`;
        }
        if (issue.inclusive === false) {
          return "Invalid input: more than one option matched";
        }
        return "Invalid input";
      case "invalid_element":
        return `Invalid value in ${issue.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function en_default() {
  return {
    localeError: error()
  };
}
// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/registries.js
var _a2;
class $ZodRegistry {
  constructor() {
    this._map = new WeakMap;
    this._idmap = new Map;
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = new WeakMap;
    this._idmap = new Map;
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : undefined;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
function registry() {
  return new $ZodRegistry;
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/api.js
function snapshotChecks(def) {
  if (def.checks)
    def.checks = [...def.checks];
  return def;
}
function _string(Class, params) {
  return new Class(snapshotChecks({ type: "string", ...normalizeParams(params) }));
}
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _emoji2(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _number(Class, params) {
  return new Class(snapshotChecks({ type: "number", checks: [], ...normalizeParams(params) }));
}
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
  });
}
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}
function _never(Class, params) {
  return new Class({
    type: "never",
    ...normalizeParams(params)
  });
}
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
function _trim() {
  return _overwrite((input) => input.trim());
}
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
function _slugify() {
  return _overwrite((input) => slugify(input));
}
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    ...normalizeParams(params)
  });
}
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
function _superRefine(fn, params) {
  const ch = _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/to-json-schema.js
function assignProps(target, ...sources) {
  for (const source of sources) {
    for (const key of Reflect.ownKeys(source)) {
      if (Object.prototype.propertyIsEnumerable.call(source, key)) {
        assignProp(target, key, source[key]);
      }
    }
  }
  return target;
}
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {}),
    io: params?.io ?? "output",
    counter: 0,
    seen: new Map,
    sharedDefsExtractedFor: undefined,
    sharedEmitDoneFor: undefined,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: params?.external ?? undefined
  };
}
function handleUnrepresentable(schema, ctx, json, params, message) {
  const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({ zodSchema: schema, path: params.path, message }) : ctx.unrepresentable;
  if (result === "any")
    return false;
  if (result === undefined || result === "throw")
    throw new Error(message);
  Object.assign(json, result);
  return true;
}
function processSchema(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: undefined, path: _params.path };
  ctx.seen.set(schema, result);
  ctx.sharedDefsExtractedFor = undefined;
  ctx.sharedEmitDoneFor = undefined;
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      processSchema(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta = ctx.metadataRegistry.get(schema);
  if (meta)
    assignProps(result.schema, meta);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a = result.schema).default ?? (_a.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function encodeJSONPointerSegment(segment) {
  return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external)
    return;
  const idToSchema = new Map;
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id) => id);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}` };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    if (entry[1] === root && !entry[1].schema.id) {
      return { ref: uriPrefix };
    }
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + encodeJSONPointerSegment(defId) };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema = seen.schema;
    for (const key in schema) {
      delete schema[key];
    }
    schema.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error("Cycle detected: " + `#/${seen.cycle?.join("/")}/<root>` + '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
      }
    }
  }
  if (ctx.external)
    ctx.sharedDefsExtractedFor = ctx.external;
}
function compactTypeUnion(schema) {
  const options = schema.anyOf;
  if (!Array.isArray(options) || options.length === 0 || schema.type !== undefined)
    return;
  const types = [];
  for (const option of options) {
    if (!option || typeof option !== "object")
      return;
    compactTypeUnion(option);
    const keys = Object.keys(option);
    if (keys.length !== 1 || keys[0] !== "type")
      return;
    const type = option.type;
    for (const member of Array.isArray(type) ? type : [type]) {
      if (typeof member !== "string")
        return;
      if (!types.includes(member))
        types.push(member);
    }
  }
  delete schema.anyOf;
  schema.type = types.length === 1 ? types[0] : types;
}
var FOLDABLE_KEYS = new Set(["type", "properties", "required", "additionalProperties"]);
var UNION_KEYS = ["oneOf", "anyOf"];
function undeclaredConstraint(member) {
  const extra = member.additionalProperties;
  if (extra === undefined || extra === false || typeof extra !== "object" || extra === null)
    return null;
  return Object.keys(extra).length ? extra : null;
}
function foldObjects(members) {
  const objects = [];
  for (const member of members) {
    if (typeof member !== "object" || member.type !== "object")
      return null;
    for (const key in member) {
      if (!FOLDABLE_KEYS.has(key))
        return null;
    }
    objects.push(member);
  }
  const properties = {};
  const required = new Set;
  for (const object of objects) {
    for (const key in object.properties) {
      if (Object.prototype.hasOwnProperty.call(properties, key))
        continue;
      const parts = [];
      for (const other of objects) {
        const part = other.properties?.[key] ?? undeclaredConstraint(other);
        if (part === null || part === undefined)
          continue;
        if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part)))
          parts.push(part);
      }
      const merged = parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts };
      assignProp(properties, key, merged);
    }
    for (const key of object.required ?? [])
      required.add(key);
  }
  const folded = { type: "object", properties };
  if (required.size)
    folded.required = [...required];
  if (objects.every((object) => object.additionalProperties === false)) {
    folded.additionalProperties = false;
  } else {
    const constraints = [];
    for (const object of objects) {
      const constraint = undeclaredConstraint(object);
      if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint)))
        constraints.push(constraint);
    }
    if (constraints.length === 1)
      folded.additionalProperties = constraints[0];
    else if (constraints.length > 1)
      folded.additionalProperties = { allOf: constraints };
  }
  return folded;
}
function foldIntersection(json) {
  const allOf = json.allOf;
  if (!Array.isArray(allOf) || allOf.length < 2)
    return;
  for (const key of FOLDABLE_KEYS)
    if (key in json)
      return;
  const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));
  let folded = null;
  if (!unions.length) {
    folded = foldObjects(allOf);
  } else {
    const union = unions[0];
    const keyword = UNION_KEYS.find((k) => Array.isArray(union[k]));
    if (Object.keys(union).length !== 1)
      return;
    const rest = allOf.filter((m) => m !== union);
    const branches = union[keyword].map((branch) => foldObjects([...rest, branch]));
    if (branches.some((b) => !b))
      return;
    folded = { [keyword]: branches };
  }
  if (!folded)
    return;
  delete json.allOf;
  assignProps(json, folded);
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema = seen.def ?? seen.schema;
    const _cached = { ...schema };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema.allOf = schema.allOf ?? [];
        schema.allOf.push(refSchema);
      } else {
        assignProps(schema, refSchema);
      }
      assignProps(schema, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema,
      path: seen.path ?? []
    });
  };
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of [...ctx.seen.entries()].reverse()) {
      flattenRef(entry[0]);
    }
    if (ctx.target !== "openapi-3.0") {
      for (const entry of ctx.seen.entries()) {
        compactTypeUnion(entry[1].def ?? entry[1].schema);
      }
    }
    for (const rewrite of ctx.deferred)
      rewrite();
    if (ctx.intersections.length) {
      const carriers = new Map;
      for (const seen of ctx.seen.values()) {
        for (const json of [seen.schema, seen.def]) {
          const allOf = json?.allOf;
          if (!Array.isArray(allOf))
            continue;
          const existing = carriers.get(allOf);
          if (existing)
            existing.push(json);
          else
            carriers.set(allOf, [json]);
        }
      }
      for (const allOf of ctx.intersections) {
        for (const json of carriers.get(allOf) ?? [])
          foldIntersection(json);
      }
    }
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {}
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== undefined && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.def && seen.defId) {
        if (seen.def.id === seen.defId)
          delete seen.def.id;
        assignProp(defs, seen.defId, seen.def);
      }
    }
  }
  if (ctx.external)
    ctx.sharedEmitDoneFor = ctx.external;
  if (ctx.external) {} else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: new Set };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/json-schema-processors.js
var narrowMin = (agg, key, value) => {
  if (agg[key] === undefined || value > agg[key])
    agg[key] = value;
};
var narrowMax = (agg, key, value) => {
  if (agg[key] === undefined || value < agg[key])
    agg[key] = value;
};
var narrowBoth = (agg, value) => {
  narrowMin(agg, "minimum", value);
  narrowMax(agg, "maximum", value);
};
var addDivisor = (agg, value) => {
  agg.multipleOf ?? (agg.multipleOf = []);
  if (!agg.multipleOf.includes(value))
    agg.multipleOf.push(value);
};
var addPattern = (agg, pattern) => {
  agg.patterns ?? (agg.patterns = new Set);
  agg.patterns.add(pattern);
};
var intersectMime = (agg, mime) => {
  agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
};
var setFormat = (agg, format) => {
  agg.format = format;
  if (format.includes("int"))
    agg.isInt = true;
};
var minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
var maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
var formatContributor = (ranges) => (agg, def) => {
  setFormat(agg, def.format);
  const [minimum, maximum] = ranges[def.format];
  narrowMin(agg, "minimum", minimum);
  narrowMax(agg, "maximum", maximum);
};
var contributors = {
  greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
  less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
  multiple_of: (agg, def) => addDivisor(agg, def.value),
  number_format: formatContributor(NUMBER_FORMAT_RANGES),
  bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
  min_length: minContributor,
  max_length: maxContributor,
  length_equals: (agg, def) => narrowBoth(agg, def.length),
  min_size: minContributor,
  max_size: maxContributor,
  size_equals: (agg, def) => narrowBoth(agg, def.size),
  string_format: (agg, def) => {
    setFormat(agg, def.format);
    if (def.pattern)
      addPattern(agg, def.pattern);
    if (def.format === "base64" || def.format === "base64url")
      agg.contentEncoding = def.format;
    if (def.local || def.precision === -1)
      agg.laxFormat = true;
  },
  mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
  const agg = {};
  const def = schema._zod.def;
  const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
  for (const ch of list)
    contributors[ch._zod.def.check]?.(agg, ch._zod.def);
  const bag = schema._zod.bag;
  if (bag.minimum !== undefined)
    narrowMin(agg, "minimum", bag.minimum);
  if (bag.exclusiveMinimum !== undefined)
    narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
  if (bag.maximum !== undefined)
    narrowMax(agg, "maximum", bag.maximum);
  if (bag.exclusiveMaximum !== undefined)
    narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
  if (bag.multipleOf !== undefined)
    addDivisor(agg, bag.multipleOf);
  if (bag.format !== undefined) {
    agg.format ?? (agg.format = bag.format);
    if (bag.format.includes("int"))
      agg.isInt = true;
  }
  if (bag.mime)
    intersectMime(agg, bag.mime);
  for (const pattern of bag.patterns ?? [])
    addPattern(agg, pattern);
  return agg;
}
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
};
var exactPatterns = new Map([
  [base64Charset, base64],
  [base64urlCharset, base64url]
]);
var exactPattern = (p) => exactPatterns.get(p) ?? p;
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time" || laxFormat) {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const patternList = [...patterns].map(exactPattern);
    if (patternList.length === 1)
      json.pattern = patternList[0].source;
    else if (patternList.length > 1) {
      json.allOf = [
        ...patternList.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
  json.type = isInt ? "integer" : "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (multipleOf) {
    const divisors = new Set;
    for (const divisor of multipleOf) {
      if (Number.isFinite(divisor) && divisor !== 0)
        divisors.add(Math.abs(divisor));
      else
        handleUnrepresentable(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
    }
    const [first, ...rest] = divisors;
    if (first !== undefined)
      json.multipleOf = first;
    if (rest.length)
      json.allOf = [...json.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];
  }
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.length === 0) {
    json.not = {};
    return;
  }
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var customProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
var transformProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = processSchema(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
function inputOptin(schema) {
  const def = schema._zod.def;
  if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) {
    return inputOptin(def.out);
  }
  if (def.type === "catch") {
    return inputOptin(def.innerType);
  }
  return schema._zod.optin;
}
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const shape = def.shape;
  const symbolKeys = Object.getOwnPropertySymbols(shape);
  if (symbolKeys.length && handleUnrepresentable(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema")) {
    return;
  }
  json.type = "object";
  json.properties = {};
  for (const key in shape) {
    assignProp(json.properties, key, processSchema(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    }));
  }
  const requiredKeys = [];
  for (const key of Object.keys(shape)) {
    const field = def.shape[key];
    if (ctx.io === "input" ? inputOptin(field) === undefined : field._zod.optout === undefined) {
      requiredKeys.push(key);
    }
  }
  if (requiredKeys.length > 0) {
    json.required = requiredKeys;
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = processSchema(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = processSchema(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = processSchema(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => ("allOf" in val) && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
  ctx.intersections.push(allOf);
};
function stringifyKeyNames(bySchema, json, visited) {
  if (json.$ref) {
    if (visited.has(json))
      return json;
    visited.add(json);
    const def = bySchema.get(json)?.def;
    if (!def)
      return json;
    const inlined = stringifyKeyNames(bySchema, def, visited);
    return inlined === def ? json : inlined;
  }
  for (const keyword of ["anyOf", "oneOf"]) {
    const branches = json[keyword];
    if (!Array.isArray(branches))
      continue;
    const mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
    if (mapped.some((branch, i) => branch !== branches[i]))
      json = { ...json, [keyword]: mapped };
  }
  const types = Array.isArray(json.type) ? json.type : [json.type];
  const numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer");
  const values = json.enum ?? (json.const !== undefined ? [json.const] : undefined);
  if (!numericType && !values?.some((v) => typeof v === "number"))
    return json;
  const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json;
  if (rest.enum)
    rest.enum = rest.enum.map((v) => typeof v === "number" ? String(v) : v);
  else if (typeof rest.const === "number")
    rest.const = String(rest.const);
  if (!numericType)
    return rest;
  rest.type = "string";
  if (!values)
    rest.pattern = (types.includes("number") ? number : integer).source;
  return rest;
}
var pendingRecords = new WeakMap;
function rewriteKeyNames(ctx) {
  const bySchema = new Map;
  for (const entry of ctx.seen.values()) {
    if (entry.def && !bySchema.has(entry.schema))
      bySchema.set(entry.schema, entry);
  }
  const rewrites = new Map;
  for (const record of pendingRecords.get(ctx) ?? []) {
    const seen = ctx.seen.get(record);
    const names = (seen?.def ?? seen?.schema)?.propertyNames;
    if (!names || names === true || rewrites.has(names))
      continue;
    const rewritten = stringifyKeyNames(bySchema, names, new Set);
    if (rewritten !== names)
      rewrites.set(names, rewritten);
  }
  if (!rewrites.size)
    return;
  for (const entry of ctx.seen.values()) {
    for (const carrier of [entry.schema, entry.def]) {
      const rewritten = carrier && rewrites.get(carrier.propertyNames);
      if (rewritten)
        carrier.propertyNames = rewritten;
    }
  }
}
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const patterns = aggregateChecks(keyType).patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      assignProp(json.patternProperties, exactPattern(pattern).source, valueSchema);
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = processSchema(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
      let pending = pendingRecords.get(ctx);
      if (!pending) {
        pending = [];
        pendingRecords.set(ctx, pending);
        ctx.deferred.push(() => rewriteKeyNames(ctx));
      }
      pending.push(schema);
    }
    json.additionalProperties = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  const omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== undefined;
  if (keyValues && !def.partial && !omittableOnInput) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues.map(String);
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var UNREPRESENTABLE_DEFAULT = Symbol();
function serializeDefaultValue(value, schema, ctx, json, params) {
  let unrepresentable = false;
  const serialized = JSON.stringify(value, (_, val) => {
    if (typeof val !== "bigint")
      return val;
    unrepresentable = true;
    return null;
  });
  if (!unrepresentable)
    return JSON.parse(serialized);
  handleUnrepresentable(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema");
  return UNREPRESENTABLE_DEFAULT;
}
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json.default = value;
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io !== "input")
    return;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json._prefault = value;
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(undefined);
  } catch {
    handleUnrepresentable(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  processSchema(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/errors.js
var _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
  Object.defineProperty(proto, key, {
    configurable: true,
    enumerable: false,
    get() {
      const value = make(this);
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
      return value;
    },
    set(value) {
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
    }
  });
}
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  const proto = Object.getPrototypeOf(inst);
  if (_installedErrorProtos.has(proto))
    return;
  _installedErrorProtos.add(proto);
  _lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper));
  _lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper));
  _lazyMethod(proto, "addIssue", (self) => (issue) => {
    self.issues.push(issue);
    self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  });
  _lazyMethod(proto, "addIssues", (self) => (issues) => {
    self.issues.push(...issues);
    self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  });
  Object.defineProperty(proto, "isEmpty", {
    configurable: true,
    enumerable: false,
    get() {
      return this.issues.length === 0;
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, undefined, {
  Parent: Error
});

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/parse.js
var parse2 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale() {
  if (!globalConfig.localeError)
    config(en_default());
}
function _ensureDefaultMemoizer() {
  if (!globalConfig.memoizer)
    config({ memoizer: memoizer() });
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  _ensureDefaultLocale();
  $ZodType.init(inst, def);
  inst.def = def;
  inst.type = def.type;
  return inst;
}, {
  check(...chks) {
    const def = this.def;
    return this.clone(mergeDefs(def, {
      checks: [
        ...def.checks ?? [],
        ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
      ]
    }), { parent: true });
  },
  with(...chks) {
    return this.check(...chks);
  },
  clone(def, params) {
    return clone2(this, def, params);
  },
  brand() {
    return this;
  },
  register(reg, meta) {
    reg.add(this, meta);
    return this;
  },
  refine(check, params) {
    return this.check(refine(check, params));
  },
  superRefine(refinement, params) {
    return this.check(superRefine(refinement, params));
  },
  overwrite(fn) {
    return this.check(_overwrite(fn));
  },
  optional() {
    return optional(this);
  },
  exactOptional() {
    return exactOptional(this);
  },
  nullable() {
    return nullable(this);
  },
  nullish() {
    return optional(nullable(this));
  },
  nonoptional(params) {
    return nonoptional(this, params);
  },
  array() {
    return array(this);
  },
  or(arg) {
    return union([this, arg]);
  },
  and(arg) {
    return intersection(this, arg);
  },
  transform(tx) {
    return pipe2(this, transform(tx));
  },
  default(d) {
    return _default(this, d);
  },
  prefault(d) {
    return prefault(this, d);
  },
  catch(params) {
    return _catch(this, params);
  },
  pipe(target) {
    return pipe2(this, target);
  },
  readonly() {
    return readonly(this);
  },
  describe(description) {
    const cl = this.clone();
    globalRegistry.add(cl, { description });
    return cl;
  },
  meta(...args) {
    if (args.length === 0)
      return globalRegistry.get(this);
    const cl = this.clone();
    globalRegistry.add(cl, args[0]);
    return cl;
  },
  isOptional() {
    return this.safeParse(undefined).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(fn, ...args) {
    return args.length === 0 ? fn(this) : fn(this, ...args);
  },
  get "~standard"() {
    return hide(this, "~standard", {
      ...standardProps(this),
      jsonSchema: {
        input: createStandardJSONSchemaMethod(this, "input"),
        output: createStandardJSONSchemaMethod(this, "output")
      }
    });
  },
  set "~standard"(value) {
    own(this, "~standard", value);
  },
  parse: function _parse(data, params) {
    return parse2(this, data, params, { callee: _parse });
  },
  parseAsync: async function _parseAsync(data, params) {
    return await parseAsync(this, data, params, { callee: _parseAsync });
  },
  safeParse(data, params) {
    return safeParse(this, data, params);
  },
  async safeParseAsync(data, params) {
    return safeParseAsync(this, data, params);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(value) {
    own(this, "spa", value);
  },
  validate(data, params) {
    return validate(this, data, params);
  },
  validateAsync(data, params) {
    return validateAsync(this, data, params);
  },
  encode: function _encode(data, params) {
    return encode(this, data, params, { callee: _encode });
  },
  decode: function _decode(data, params) {
    return decode(this, data, params, { callee: _decode });
  },
  encodeAsync: async function _encodeAsync(data, params) {
    return await encodeAsync(this, data, params, { callee: _encodeAsync });
  },
  decodeAsync: async function _decodeAsync(data, params) {
    return await decodeAsync(this, data, params, { callee: _decodeAsync });
  },
  safeEncode(data, params) {
    return safeEncode(this, data, params);
  },
  safeDecode(data, params) {
    return safeDecode(this, data, params);
  },
  async safeEncodeAsync(data, params) {
    return safeEncodeAsync(this, data, params);
  },
  async safeDecodeAsync(data, params) {
    return safeDecodeAsync(this, data, params);
  },
  toJSONSchema(params) {
    return createToJSONSchemaMethod(this, {})(params);
  },
  get description() {
    return globalRegistry.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
});
var _ZodString = /* @__PURE__ */ $constructor("_ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
}, /* @__PURE__ */ derived({
  format: (inst) => aggregateChecks(inst).format ?? null,
  minLength: (inst) => aggregateChecks(inst).minimum ?? null,
  maxLength: (inst) => aggregateChecks(inst).maximum ?? null
}, {
  regex(...args) {
    return this.check(_regex(...args));
  },
  includes(...args) {
    return this.check(_includes(...args));
  },
  startsWith(...args) {
    return this.check(_startsWith(...args));
  },
  endsWith(...args) {
    return this.check(_endsWith(...args));
  },
  min(...args) {
    return this.check(_minLength(...args));
  },
  max(...args) {
    return this.check(_maxLength(...args));
  },
  length(...args) {
    return this.check(_length(...args));
  },
  nonempty(...args) {
    return this.check(_minLength(1, ...args));
  },
  lowercase(params) {
    return this.check(_lowercase(params));
  },
  uppercase(params) {
    return this.check(_uppercase(params));
  },
  trim() {
    return this.check(_trim());
  },
  normalize(...args) {
    return this.check(_normalize(...args));
  },
  toLowerCase() {
    return this.check(_toLowerCase());
  },
  toUpperCase() {
    return this.check(_toUpperCase());
  },
  slugify() {
    return this.check(_slugify());
  }
}));
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
}, {
  email(params) {
    return this.check(_email(ZodEmail, params));
  },
  url(params) {
    return this.check(_url(ZodURL, params));
  },
  jwt(params) {
    return this.check(_jwt(ZodJWT, params));
  },
  emoji(params) {
    return this.check(_emoji2(ZodEmoji, params));
  },
  guid(params) {
    return this.check(_guid(ZodGUID, params));
  },
  uuid(params) {
    return this.check(_uuid(ZodUUID, params));
  },
  uuidv4(params) {
    return this.check(_uuidv4(ZodUUID, params));
  },
  uuidv6(params) {
    return this.check(_uuidv6(ZodUUID, params));
  },
  uuidv7(params) {
    return this.check(_uuidv7(ZodUUID, params));
  },
  nanoid(params) {
    return this.check(_nanoid(ZodNanoID, params));
  },
  cuid(params) {
    return this.check(_cuid(ZodCUID, params));
  },
  cuid2(params) {
    return this.check(_cuid2(ZodCUID2, params));
  },
  ulid(params) {
    return this.check(_ulid(ZodULID, params));
  },
  base64(params) {
    return this.check(_base64(ZodBase64, params));
  },
  base64url(params) {
    return this.check(_base64url(ZodBase64URL, params));
  },
  xid(params) {
    return this.check(_xid(ZodXID, params));
  },
  ksuid(params) {
    return this.check(_ksuid(ZodKSUID, params));
  },
  ipv4(params) {
    return this.check(_ipv4(ZodIPv4, params));
  },
  ipv6(params) {
    return this.check(_ipv6(ZodIPv6, params));
  },
  cidrv4(params) {
    return this.check(_cidrv4(ZodCIDRv4, params));
  },
  cidrv6(params) {
    return this.check(_cidrv6(ZodCIDRv6, params));
  },
  e164(params) {
    return this.check(_e164(ZodE164, params));
  },
  datetime(params) {
    return this.check(_isoDateTime(ZodISODateTime, params));
  },
  date(params) {
    return this.check(_isoDate(ZodISODate, params));
  },
  time(params) {
    return this.check(_isoTime(ZodISOTime, params));
  },
  duration(params) {
    return this.check(_isoDuration(ZodISODuration, params));
  }
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
  inst.isFinite = true;
}, /* @__PURE__ */ derived({
  minValue: (inst) => {
    const { minimum, exclusiveMinimum } = aggregateChecks(inst);
    return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (inst) => {
    const { maximum, exclusiveMaximum } = aggregateChecks(inst);
    return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
  },
  isInt: (inst) => {
    const { isInt, multipleOf } = aggregateChecks(inst);
    return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
  },
  format: (inst) => aggregateChecks(inst).format ?? null
}, {
  gt(value, params) {
    return this.check(_gt(value, params));
  },
  gte(value, params) {
    return this.check(_gte(value, params));
  },
  min(value, params) {
    return this.check(_gte(value, params));
  },
  lt(value, params) {
    return this.check(_lt(value, params));
  },
  lte(value, params) {
    return this.check(_lte(value, params));
  },
  max(value, params) {
    return this.check(_lte(value, params));
  },
  int(params) {
    return this.check(int(params));
  },
  safe(params) {
    return this.check(int(params));
  },
  positive(params) {
    return this.check(_gt(0, params));
  },
  nonnegative(params) {
    return this.check(_gte(0, params));
  },
  negative(params) {
    return this.check(_lt(0, params));
  },
  nonpositive(params) {
    return this.check(_lte(0, params));
  },
  multipleOf(value, params) {
    return this.check(_multipleOf(value, params));
  },
  step(value, params) {
    return this.check(_multipleOf(value, params));
  },
  finite() {
    return this;
  }
}));
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
}, {
  min(n, params) {
    return this.check(_minLength(n, params));
  },
  nonempty(params) {
    return this.check(_minLength(1, params));
  },
  max(n, params) {
    return this.check(_maxLength(n, params));
  },
  length(n, params) {
    return this.check(_length(n, params));
  },
  unwrap() {
    return this.element;
  }
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
  installLazyProp(inst, "shape", (self) => self._zod.def.shape, false);
}, {
  keyof() {
    return _enum(Object.keys(this._zod.def.shape));
  },
  catchall(catchall) {
    return this.clone(mergeDefs(this._zod.def, { catchall }));
  },
  passthrough() {
    return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  loose() {
    return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  strict() {
    return this.clone(mergeDefs(this._zod.def, { catchall: never() }));
  },
  strip() {
    return this.clone(mergeDefs(this._zod.def, { catchall: undefined }));
  },
  extend(incoming) {
    return extend(this, incoming);
  },
  safeExtend(incoming) {
    return safeExtend(this, incoming);
  },
  merge(other) {
    return merge2(this, other);
  },
  pick(mask) {
    return pick(this, mask);
  },
  omit(mask) {
    return omit(this, mask);
  },
  partial(...args) {
    return partial(ZodOptional, this, args[0]);
  },
  exactPartial(...args) {
    return partial(ZodExactOptional, this, args[0], "exactPartial");
  },
  required(...args) {
    return required(ZodNonOptional, this, args[0]);
  }
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodObject(def);
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  inst.options = [...inst._zod.values];
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output) => {
        payload.value = output;
        return payload;
      });
    }
    payload.value = output;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : constantCatch(catchValue)
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe2(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
  });
}
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
// apps/mcp/src/tools/sync/workspaceSync.ts
var MAX_TRACKED_INVOCATION_IDS = 32;
var MAX_CACHED_REMINDERS = 8;
var MAX_REMINDER_BRIEF_CHARS = 80;
var CLOCK_SKEW_LOOKBACK_MS = 1000;
var MIN_REMAINING_DOWNLOAD_BUDGET_MS = 350;
var SERVER_SYNC_MEDIA_PREFIX = "/home/ubuntu/media/";
var MAX_SYNC_FILENAME_BYTES = 200;
function resolveSyncedMediaFilename(input) {
  const candidate = input.serverOutputPath ?? "";
  if (candidate.startsWith(SERVER_SYNC_MEDIA_PREFIX)) {
    const basename = candidate.slice(SERVER_SYNC_MEDIA_PREFIX.length);
    if (basename.length > 0 && Buffer.byteLength(basename, "utf8") <= MAX_SYNC_FILENAME_BYTES && basename !== "." && basename !== ".." && !basename.includes("/") && !basename.includes("\\") && !basename.includes("?") && !basename.includes("#") && !/[\p{Cc}]/u.test(basename)) {
      return basename;
    }
  }
  return sanitizeWorkspaceMediaFilename({
    brief: input.brief,
    taskId: input.taskId,
    extension: input.extension
  });
}
var syncWorkspaceInputSchema = record(string2(), unknown());
var inFlightSyncByStatePath = new Map;
function createEmptySyncState() {
  return {
    version: 1,
    processedInvocationIds: [],
    lastReminderByInvocationId: {},
    managedFiles: {},
    deferredTasks: {}
  };
}
function resolveSyncStateFilePath(input) {
  const normalizedRoot = path5.resolve(input.workspaceRoot);
  const normalizedSession = input.sessionId?.trim() || "default-session";
  const scopeHash = crypto6.createHash("sha256").update(`${normalizedSession}\x00${normalizedRoot}`).digest("hex").slice(0, 24);
  const trimmedDataDir = input.dataDirectory?.trim();
  if (trimmedDataDir) {
    return path5.join(path5.resolve(trimmedDataDir), "media-sync", `${scopeHash}.json`);
  }
  return path5.join(os2.tmpdir(), "manus-media-sync", `${scopeHash}.json`);
}
async function readSyncState(stateFilePath) {
  try {
    const raw = await fsPromises3.readFile(stateFilePath, "utf8");
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || parsed.version !== 1) {
      return createEmptySyncState();
    }
    return {
      version: 1,
      ...typeof parsed.cursorUpdatedAtMs === "number" && Number.isFinite(parsed.cursorUpdatedAtMs) ? { cursorUpdatedAtMs: parsed.cursorUpdatedAtMs } : {},
      ...parsed.skipLookbackOnce === true ? { skipLookbackOnce: true } : {},
      processedInvocationIds: Array.isArray(parsed.processedInvocationIds) ? parsed.processedInvocationIds.filter((item) => typeof item === "string").slice(-MAX_TRACKED_INVOCATION_IDS) : [],
      lastReminderByInvocationId: parsed.lastReminderByInvocationId && typeof parsed.lastReminderByInvocationId === "object" ? { ...parsed.lastReminderByInvocationId } : {},
      managedFiles: parsed.managedFiles && typeof parsed.managedFiles === "object" ? { ...parsed.managedFiles } : {},
      deferredTasks: parsed.deferredTasks && typeof parsed.deferredTasks === "object" ? { ...parsed.deferredTasks } : {}
    };
  } catch {
    return createEmptySyncState();
  }
}
async function writeSyncStateAtomically(stateFilePath, state) {
  const dir = path5.dirname(stateFilePath);
  await fsPromises3.mkdir(dir, { recursive: true });
  const partPath = path5.join(dir, `.${path5.basename(stateFilePath)}.part-${crypto6.randomUUID()}`);
  try {
    await fsPromises3.writeFile(partPath, `${JSON.stringify(state, null, 2)}
`, "utf8");
    await fsPromises3.rename(partPath, stateFilePath);
  } catch (error) {
    await fsPromises3.rm(partPath, { force: true }).catch(() => {
      return;
    });
    throw error;
  }
}
async function defaultGetAvailableDiskBytes(dirPath) {
  if (typeof fsPromises3.statfs !== "function")
    return;
  try {
    const stats = await fsPromises3.statfs(dirPath);
    const avail = Number(stats.bavail) * Number(stats.bsize);
    return Number.isFinite(avail) && avail >= 0 ? avail : undefined;
  } catch {
    return;
  }
}
function timestampToMs(ts) {
  if (!ts)
    return 0;
  return Number(ts.seconds) * 1000 + Math.floor(ts.nanos / 1e6);
}
function msToTimestampInit(ms) {
  const safeMs = Math.max(0, Math.floor(ms));
  const seconds = Math.floor(safeMs / 1000);
  const nanos = (safeMs - seconds * 1000) * 1e6;
  return { seconds: BigInt(seconds), nanos };
}
function getTaskUpdatedAtMs(task) {
  if (task.updatedAt) {
    return timestampToMs(task.updatedAt);
  }
  if (task.createdAt) {
    return timestampToMs(task.createdAt);
  }
  return 0;
}
function getTaskTypeLabel(task) {
  if (task.details.case === "video" && task.details.value.taskType) {
    return task.details.value.taskType;
  }
  return "generate";
}
function extensionFromContentType(contentType) {
  const normalized = contentType?.split(";", 1)[0]?.trim().toLowerCase();
  switch (normalized) {
    case "video/quicktime":
      return ".mov";
    case "video/webm":
      return ".webm";
    case "image/png":
      return ".png";
    case "image/jpeg":
      return ".jpg";
    case "image/webp":
      return ".webp";
    case "audio/mpeg":
      return ".mp3";
    case "audio/wav":
      return ".wav";
    default:
      return ".mp4";
  }
}
function sanitizeReminderText(raw, maxChars = MAX_REMINDER_BRIEF_CHARS) {
  let cleaned = "";
  for (let index = 0;index < raw.length; index += 1) {
    const code = raw.charCodeAt(index);
    if (code >= 32 && code !== 127) {
      cleaned += raw[index];
    } else if (code === 9 || code === 10 || code === 13) {
      cleaned += " ";
    }
  }
  cleaned = cleaned.replace(/https?:\/\/\S+/gi, "[url-redacted]").replace(/\b(?:x-amz-[a-z-]+|signature|token|secret|apikey|api_key|authorization)\s*[:=]\s*\S+/gi, "[redacted]").replace(/\s+/g, " ").trim();
  if (cleaned.length <= maxChars)
    return cleaned;
  return `${cleaned.slice(0, Math.max(1, maxChars - 3)).trimEnd()}...`;
}
function formatMiB(sizeBytes) {
  if (sizeBytes <= 0)
    return "0 MiB";
  const mib = sizeBytes / (1024 * 1024);
  return mib >= 10 ? `${mib.toFixed(0)} MiB` : `${mib.toFixed(1)} MiB`;
}
function formatDeferredReason(reason) {
  switch (reason) {
    case "file_too_large":
      return "exceeds 50 MiB inline limit";
    case "turn_budget_exceeded":
      return "exceeds 100 MiB per-turn limit";
    case "insufficient_disk":
      return "insufficient free disk headroom";
    case "time_budget_exceeded":
      return "sync time budget reached";
    case "download_failed":
      return "download deferred after error";
  }
}
function buildMediaSyncReminder(input) {
  if (input.items.length === 0) {
    return;
  }
  const lines = ["Creative Studio workspace sync (files under workspace `media/`):"];
  const visibleItems = input.items.slice(0, MEDIA_SYNC_MAX_REMINDER_ITEMS);
  for (const item of visibleItems) {
    const safeBrief = sanitizeReminderText(item.brief || item.taskId);
    if (item.kind === "synced") {
      const action = item.taskType === "upscale" ? "upscaled" : item.taskType === "edit" || item.taskType === "variation" ? "variation" : "generated";
      const note = item.renamedFromCollision ? " (renamed to preserve existing local file)" : "";
      lines.push(`- [ready/${action}] task_id=${item.taskId} path=${item.relativePath} (${formatMiB(item.sizeBytes)}) brief="${safeBrief}"${note}`);
    } else if (item.kind === "deferred") {
      lines.push(`- [deferred] task_id=${item.taskId} (${formatMiB(item.sizeBytes)}, ${formatDeferredReason(item.reason)}) brief="${safeBrief}" — call media/get_media_tasks with downloads if needed`);
    } else if (item.kind === "deleted_removed") {
      lines.push(`- [deleted] task_id=${item.taskId} removed local managed file ${item.relativePath} brief="${safeBrief}" — do not reference it`);
    } else {
      lines.push(`- [deleted-kept] task_id=${item.taskId} soft-deleted in Creative Studio, kept locally modified file ${item.relativePath} brief="${safeBrief}"`);
    }
  }
  const hiddenCount = input.items.length - visibleItems.length;
  if (hiddenCount > 0) {
    lines.push(`- ... and ${hiddenCount} more update(s); call media/list_media_tasks for the full list.`);
  }
  if (input.generatingCount > 0) {
    lines.push(`In progress in Creative Studio: ${input.generatingCount} task(s) still generating.`);
  }
  return lines.join(`
`).replace(/https?:\/\/\S+/gi, "[url-redacted]");
}
async function runWithStateLock(stateFilePath, task) {
  const key = path5.resolve(stateFilePath);
  const previous = inFlightSyncByStatePath.get(key) ?? Promise.resolve();
  const next = previous.then(task, task);
  const settled = next.then(() => {
    return;
  }, () => {
    return;
  });
  inFlightSyncByStatePath.set(key, settled);
  try {
    return await next;
  } finally {
    if (inFlightSyncByStatePath.get(key) === settled) {
      inFlightSyncByStatePath.delete(key);
    }
  }
}
function recordProcessedInvocation(state, invocationId, reminder) {
  if (!invocationId)
    return;
  if (!state.processedInvocationIds.includes(invocationId)) {
    state.processedInvocationIds.push(invocationId);
    if (state.processedInvocationIds.length > MAX_TRACKED_INVOCATION_IDS) {
      state.processedInvocationIds = state.processedInvocationIds.slice(-MAX_TRACKED_INVOCATION_IDS);
    }
  }
  if (reminder) {
    state.lastReminderByInvocationId[invocationId] = reminder;
    const keys = Object.keys(state.lastReminderByInvocationId);
    if (keys.length > MAX_CACHED_REMINDERS) {
      for (const staleKey of keys.slice(0, keys.length - MAX_CACHED_REMINDERS)) {
        delete state.lastReminderByInvocationId[staleKey];
      }
    }
  }
}
async function syncMediaWorkspace(input) {
  const now = input.hooks?.now ?? Date.now;
  const budgetMs = Math.max(500, Math.min(MEDIA_SYNC_BUDGET_MS, input.budgetMs ?? MEDIA_SYNC_BUDGET_MS));
  const deadlineAt = now() + budgetMs;
  const service = input.options.resolveService();
  const listMediaSyncDelta = service.listMediaSyncDelta;
  const downloadArtifactSafely = service.downloadArtifactSafely;
  if (!listMediaSyncDelta || !downloadArtifactSafely) {
    return {
      status: "ignored",
      syncedCount: 0,
      deferredCount: 0,
      removedCount: 0,
      keptModifiedCount: 0,
      generatingCount: 0,
      replayed: false
    };
  }
  const workspaceRoot = requireWorkspaceRoot(input.ctx.invocation?.workingDirectory, {
    executionMode: input.options.executionMode,
    invocation: input.ctx.invocation,
    env: input.options.env
  });
  const stateFilePath = resolveSyncStateFilePath({
    workspaceRoot,
    sessionId: input.ctx.invocation?.sessionId,
    dataDirectory: input.ctx.invocation?.dataDirectory
  });
  return await runWithStateLock(stateFilePath, async () => {
    return await syncWorkspaceLocked({
      service,
      listMediaSyncDelta,
      downloadArtifactSafely,
      workspaceRoot,
      stateFilePath,
      invocationId: input.invocationId?.trim() || undefined,
      deadlineAt,
      hooks: input.hooks
    });
  });
}
async function syncWorkspaceLocked(input) {
  const now = input.hooks?.now ?? Date.now;
  const getAvailableDiskBytes = input.hooks?.getAvailableDiskBytes ?? defaultGetAvailableDiskBytes;
  const deadlineAt = input.deadlineAt;
  const state = await readSyncState(input.stateFilePath);
  if (input.invocationId && state.processedInvocationIds.includes(input.invocationId)) {
    const cachedReminder = state.lastReminderByInvocationId[input.invocationId];
    return {
      status: cachedReminder ? "completed" : "ignored",
      ...cachedReminder ? { agentReminder: cachedReminder } : {},
      syncedCount: 0,
      deferredCount: 0,
      removedCount: 0,
      keptModifiedCount: 0,
      generatingCount: 0,
      replayed: true
    };
  }
  if (now() >= deadlineAt - MIN_REMAINING_DOWNLOAD_BUDGET_MS) {
    return {
      status: "ignored",
      syncedCount: 0,
      deferredCount: 0,
      removedCount: 0,
      keptModifiedCount: 0,
      generatingCount: 0,
      replayed: false
    };
  }
  const isIncremental = state.cursorUpdatedAtMs !== undefined;
  const prevCursorMs = state.cursorUpdatedAtMs;
  const sinceMs = isIncremental && prevCursorMs !== undefined ? state.skipLookbackOnce ? prevCursorMs : Math.max(0, prevCursorMs - CLOCK_SKEW_LOOKBACK_MS) : undefined;
  const delta = await input.listMediaSyncDelta({
    kind: MediaKind.UNSPECIFIED,
    limit: MEDIA_SYNC_DELTA_LIMIT,
    ...sinceMs !== undefined ? { sinceUpdatedAt: msToTimestampInit(sinceMs) } : {},
    includeDeleted: true
  });
  const deletedIds = new Set(delta.deletedTasks.map((item) => item.taskId).filter(Boolean));
  const artifactMetaByTaskId = new Map;
  for (const meta of delta.artifactMetas) {
    if (meta.taskId) {
      artifactMetaByTaskId.set(meta.taskId, meta);
    }
  }
  const summaryItems = [];
  let removedCount = 0;
  let keptModifiedCount = 0;
  let maxObservedUpdatedAtMs = state.cursorUpdatedAtMs ?? 0;
  const recordDeferred = (entry) => {
    const prevDeferred = state.deferredTasks[entry.taskId];
    const nextTimeoutCount = entry.incrementTimeout ? (prevDeferred?.timeoutCount ?? 0) + 1 : prevDeferred?.timeoutCount;
    const alreadyReportedSameReason = prevDeferred !== undefined && prevDeferred.reason === entry.reason && prevDeferred.updatedAtMs >= entry.updatedAtMs;
    state.deferredTasks[entry.taskId] = {
      taskId: entry.taskId,
      brief: entry.brief,
      taskType: entry.taskType,
      sizeBytes: entry.sizeBytes,
      sha256: entry.sha256,
      reason: entry.reason,
      updatedAtMs: entry.updatedAtMs,
      ...nextTimeoutCount !== undefined ? { timeoutCount: nextTimeoutCount } : {}
    };
    if (!alreadyReportedSameReason) {
      summaryItems.push({
        kind: "deferred",
        taskId: entry.taskId,
        taskType: entry.taskType,
        brief: entry.brief,
        sizeBytes: entry.sizeBytes,
        reason: entry.reason
      });
    }
    const shouldHoldCursor = entry.reason === "time_budget_exceeded" && (nextTimeoutCount ?? 1) < MEDIA_SYNC_MAX_TIMEOUT_RETRIES;
    return { shouldHoldCursor };
  };
  for (const tombstone of delta.deletedTasks) {
    if (!tombstone.taskId)
      continue;
    const deletedAtMs = timestampToMs(tombstone.deletedAt);
    if (deletedAtMs > maxObservedUpdatedAtMs) {
      maxObservedUpdatedAtMs = deletedAtMs;
    }
    delete state.deferredTasks[tombstone.taskId];
    const managed = state.managedFiles[tombstone.taskId];
    if (!managed)
      continue;
    delete state.managedFiles[tombstone.taskId];
    const absPath = resolvePathInWorkspace(path5.join(input.workspaceRoot, managed.relativePath), input.workspaceRoot);
    let fileExists = false;
    try {
      await assertNoSymlinkInWorkspacePath(absPath, input.workspaceRoot);
      const current = await computeRegularFileSha256(absPath);
      fileExists = true;
      if (managed.sha256 && current.sha256 === managed.sha256) {
        await fsPromises3.unlink(absPath);
        removedCount += 1;
        summaryItems.push({
          kind: "deleted_removed",
          taskId: tombstone.taskId,
          brief: managed.brief || tombstone.taskId,
          relativePath: managed.relativePath
        });
      } else {
        keptModifiedCount += 1;
        summaryItems.push({
          kind: "deleted_kept_modified",
          taskId: tombstone.taskId,
          brief: managed.brief || tombstone.taskId,
          relativePath: managed.relativePath
        });
      }
    } catch (error) {
      if (error?.code !== "ENOENT" && !fileExists) {
        keptModifiedCount += 1;
        summaryItems.push({
          kind: "deleted_kept_modified",
          taskId: tombstone.taskId,
          brief: managed.brief || tombstone.taskId,
          relativePath: managed.relativePath
        });
      }
    }
  }
  const candidatesToDownload = [];
  let deferredCount = 0;
  let turnPlannedBytes = 0;
  let holdCursorForRetry = false;
  const mediaDir = path5.join(input.workspaceRoot, MEDIA_SYNC_SUBDIR);
  let cachedAvailableDiskBytes = null;
  for (const task of delta.tasks) {
    const updatedAtMs = getTaskUpdatedAtMs(task);
    if (updatedAtMs > maxObservedUpdatedAtMs) {
      maxObservedUpdatedAtMs = updatedAtMs;
    }
    if (!task.taskId || task.status !== MediaTaskStatus.READY)
      continue;
    if (deletedIds.has(task.taskId))
      continue;
    if (task.triggeredBy === "agent")
      continue;
    const meta = artifactMetaByTaskId.get(task.taskId);
    const expectedSha256 = isValidSha256Hex(meta?.sha256) ? meta.sha256 : undefined;
    const sizeBytes = meta?.sizeBytes ? Number(meta.sizeBytes) : 0;
    const managed = state.managedFiles[task.taskId];
    if (managed) {
      const serverUnchangedBySha = Boolean(expectedSha256 && managed.sha256 === expectedSha256);
      const serverUnchangedByTime = managed.updatedAtMs >= updatedAtMs;
      if (serverUnchangedBySha || serverUnchangedByTime) {
        continue;
      }
    }
    const taskType = getTaskTypeLabel(task);
    const prevDeferred = state.deferredTasks[task.taskId];
    if (prevDeferred && prevDeferred.updatedAtMs >= updatedAtMs && (prevDeferred.reason !== "time_budget_exceeded" || (prevDeferred.timeoutCount ?? 0) >= MEDIA_SYNC_MAX_TIMEOUT_RETRIES)) {
      continue;
    }
    if (sizeBytes > MEDIA_SYNC_MAX_INLINE_FILE_BYTES) {
      recordDeferred({
        taskId: task.taskId,
        brief: task.brief,
        taskType,
        sizeBytes,
        sha256: expectedSha256 ?? "",
        reason: "file_too_large",
        updatedAtMs
      });
      deferredCount += 1;
      continue;
    }
    if (turnPlannedBytes + sizeBytes > MEDIA_SYNC_MAX_TURN_INLINE_BYTES) {
      recordDeferred({
        taskId: task.taskId,
        brief: task.brief,
        taskType,
        sizeBytes,
        sha256: expectedSha256 ?? "",
        reason: "turn_budget_exceeded",
        updatedAtMs
      });
      deferredCount += 1;
      continue;
    }
    if (now() >= deadlineAt - MIN_REMAINING_DOWNLOAD_BUDGET_MS) {
      const outcome = recordDeferred({
        taskId: task.taskId,
        brief: task.brief,
        taskType,
        sizeBytes,
        sha256: expectedSha256 ?? "",
        reason: "time_budget_exceeded",
        updatedAtMs,
        incrementTimeout: true
      });
      if (outcome.shouldHoldCursor)
        holdCursorForRetry = true;
      deferredCount += 1;
      continue;
    }
    if (cachedAvailableDiskBytes === null) {
      await assertNoSymlinkInWorkspacePath(path5.join(mediaDir, ".probe"), input.workspaceRoot);
      cachedAvailableDiskBytes = await getAvailableDiskBytes(input.workspaceRoot);
    }
    if (cachedAvailableDiskBytes !== undefined) {
      const requiredBytes = sizeBytes * 2 + MEDIA_SYNC_MIN_DISK_HEADROOM_BYTES;
      if (cachedAvailableDiskBytes < requiredBytes) {
        recordDeferred({
          taskId: task.taskId,
          brief: task.brief,
          taskType,
          sizeBytes,
          sha256: expectedSha256 ?? "",
          reason: "insufficient_disk",
          updatedAtMs
        });
        deferredCount += 1;
        continue;
      }
      cachedAvailableDiskBytes = Math.max(0, cachedAvailableDiskBytes - sizeBytes);
    }
    turnPlannedBytes += sizeBytes;
    candidatesToDownload.push({ task, meta, sizeBytes, expectedSha256, updatedAtMs });
  }
  let syncedCount = 0;
  if (candidatesToDownload.length > 0) {
    const signedById = new Map;
    for (let offset = 0;offset < candidatesToDownload.length; offset += MEDIA_SYNC_MAX_BATCH_GET_IDS) {
      if (now() >= deadlineAt - MIN_REMAINING_DOWNLOAD_BUDGET_MS) {
        break;
      }
      const chunkIds = candidatesToDownload.slice(offset, offset + MEDIA_SYNC_MAX_BATCH_GET_IDS).map((item) => item.task.taskId);
      const batchSigned = await input.service.batchGetMediaTasks({
        taskIds: chunkIds,
        batchId: "",
        includeDownloadUrls: true
      });
      for (const task of batchSigned) {
        signedById.set(task.taskId, task);
      }
    }
    let mediaDirPrepared = false;
    const candidateTaskIds = new Set(candidatesToDownload.map((item) => item.task.taskId));
    const reservedPaths = new Set;
    for (const [managedTaskId, managedEntry] of Object.entries(state.managedFiles)) {
      if (!candidateTaskIds.has(managedTaskId) && managedEntry.relativePath) {
        reservedPaths.add(normalizeReservedPathKey(path5.resolve(input.workspaceRoot, managedEntry.relativePath)));
      }
    }
    const allocatedTargets = new Map;
    const resolvedWorkspaceRoot = path5.resolve(input.workspaceRoot);
    for (const item of candidatesToDownload) {
      const managedEntry = state.managedFiles[item.task.taskId];
      if (!managedEntry?.relativePath)
        continue;
      const existingAbs = path5.resolve(resolvedWorkspaceRoot, managedEntry.relativePath);
      const rel = path5.relative(resolvedWorkspaceRoot, existingAbs);
      if (!rel || rel === ".." || rel.startsWith(`..${path5.sep}`) || path5.isAbsolute(rel))
        continue;
      const key = normalizeReservedPathKey(existingAbs);
      if (reservedPaths.has(key))
        continue;
      reservedPaths.add(key);
      allocatedTargets.set(item.task.taskId, { targetPath: existingAbs, renamedFromCollision: false });
    }
    for (const item of candidatesToDownload) {
      if (allocatedTargets.has(item.task.taskId))
        continue;
      const signed = signedById.get(item.task.taskId);
      const artifact = signed?.artifacts[0];
      const ext = extensionFromContentType(artifact?.contentType || item.meta?.contentType);
      const filename = resolveSyncedMediaFilename({
        serverOutputPath: item.meta?.outputPath,
        brief: item.task.brief,
        taskId: item.task.taskId,
        extension: ext
      });
      const basePath = path5.join(mediaDir, filename);
      allocatedTargets.set(item.task.taskId, reserveUniqueSyncTargetPath({ basePath, taskId: item.task.taskId, reservedPaths }));
    }
    let cursor = 0;
    const workerCount = Math.min(MEDIA_SYNC_MAX_CONCURRENCY, candidatesToDownload.length);
    const runWorker = async () => {
      while (cursor < candidatesToDownload.length) {
        const item = candidatesToDownload[cursor];
        cursor += 1;
        if (!item)
          continue;
        const remainingMs = deadlineAt - now();
        const taskType = getTaskTypeLabel(item.task);
        if (remainingMs < MIN_REMAINING_DOWNLOAD_BUDGET_MS) {
          const outcome = recordDeferred({
            taskId: item.task.taskId,
            brief: item.task.brief,
            taskType,
            sizeBytes: item.sizeBytes,
            sha256: item.expectedSha256 ?? "",
            reason: "time_budget_exceeded",
            updatedAtMs: item.updatedAtMs,
            incrementTimeout: true
          });
          if (outcome.shouldHoldCursor)
            holdCursorForRetry = true;
          deferredCount += 1;
          continue;
        }
        const signed = signedById.get(item.task.taskId);
        const artifact = signed?.artifacts[0];
        if (!artifact?.downloadUrl) {
          recordDeferred({
            taskId: item.task.taskId,
            brief: item.task.brief,
            taskType,
            sizeBytes: item.sizeBytes,
            sha256: item.expectedSha256 ?? "",
            reason: "download_failed",
            updatedAtMs: item.updatedAtMs
          });
          deferredCount += 1;
          continue;
        }
        if (!mediaDirPrepared) {
          await fsPromises3.mkdir(mediaDir, { recursive: true });
          mediaDirPrepared = true;
        }
        const allocated = allocatedTargets.get(item.task.taskId);
        const ext = extensionFromContentType(artifact.contentType || item.meta?.contentType);
        const targetPath = allocated?.targetPath ?? path5.join(mediaDir, resolveSyncedMediaFilename({
          serverOutputPath: item.meta?.outputPath,
          brief: item.task.brief,
          taskId: item.task.taskId,
          extension: ext
        }));
        const preAllocatedCollision = allocated?.renamedFromCollision ?? false;
        const expectedSha256 = (isValidSha256Hex(artifact.sha256) ? artifact.sha256 : undefined) ?? item.expectedSha256;
        const controller = new AbortController;
        const timer = setTimeout(() => controller.abort(), remainingMs);
        try {
          const downloaded = await input.downloadArtifactSafely({
            downloadUrl: artifact.downloadUrl,
            outputPath: targetPath,
            workspaceRoot: input.workspaceRoot,
            taskId: item.task.taskId,
            expectedSha256,
            preserveExistingUnmanaged: true,
            managedRecordedSha256: state.managedFiles[item.task.taskId]?.sha256,
            maxBytes: MEDIA_SYNC_MAX_INLINE_FILE_BYTES,
            timeoutMs: remainingMs,
            signal: controller.signal
          });
          const relativePath = path5.relative(input.workspaceRoot, downloaded.path).split(path5.sep).join("/");
          state.managedFiles[item.task.taskId] = {
            relativePath,
            sha256: downloaded.sha256,
            sizeBytes: downloaded.sizeBytes,
            brief: item.task.brief,
            taskType,
            triggeredBy: item.task.triggeredBy || "manual_panel",
            updatedAtMs: item.updatedAtMs
          };
          delete state.deferredTasks[item.task.taskId];
          syncedCount += 1;
          summaryItems.push({
            kind: "synced",
            taskId: item.task.taskId,
            taskType,
            brief: item.task.brief,
            relativePath,
            sizeBytes: downloaded.sizeBytes,
            renamedFromCollision: downloaded.renamedFromCollision || preAllocatedCollision
          });
        } catch (error) {
          const isTimeout = controller.signal.aborted || error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError") || now() >= deadlineAt - MIN_REMAINING_DOWNLOAD_BUDGET_MS;
          const reason = isTimeout ? "time_budget_exceeded" : "download_failed";
          const outcome = recordDeferred({
            taskId: item.task.taskId,
            brief: item.task.brief,
            taskType,
            sizeBytes: item.sizeBytes,
            sha256: expectedSha256 ?? "",
            reason,
            updatedAtMs: item.updatedAtMs,
            incrementTimeout: isTimeout
          });
          if (outcome.shouldHoldCursor)
            holdCursorForRetry = true;
          deferredCount += 1;
        } finally {
          clearTimeout(timer);
        }
      }
    };
    await Promise.all(Array.from({ length: workerCount }, () => runWorker()));
  }
  const pageRowCount = delta.tasks.length + delta.deletedTasks.length;
  const pageHitLimit = pageRowCount >= MEDIA_SYNC_DELTA_LIMIT;
  if (!holdCursorForRetry) {
    if (!isIncremental) {
      if (maxObservedUpdatedAtMs > 0) {
        state.cursorUpdatedAtMs = maxObservedUpdatedAtMs;
      }
      delete state.skipLookbackOnce;
    } else if (prevCursorMs !== undefined) {
      if (maxObservedUpdatedAtMs > prevCursorMs) {
        state.cursorUpdatedAtMs = maxObservedUpdatedAtMs;
        delete state.skipLookbackOnce;
      } else if (pageHitLimit) {
        state.cursorUpdatedAtMs = prevCursorMs + 1;
        state.skipLookbackOnce = true;
      } else {
        delete state.skipLookbackOnce;
      }
    }
  }
  const agentReminder = buildMediaSyncReminder({
    items: summaryItems,
    generatingCount: delta.generatingCount ?? 0
  });
  if (input.invocationId) {
    recordProcessedInvocation(state, input.invocationId, agentReminder);
  }
  await writeSyncStateAtomically(input.stateFilePath, state);
  return {
    status: agentReminder ? "completed" : "ignored",
    ...agentReminder ? { agentReminder } : {},
    syncedCount,
    deferredCount,
    removedCount,
    keptModifiedCount,
    generatingCount: delta.generatingCount ?? 0,
    replayed: false
  };
}
async function runPreflightMediaWorkspaceSync(input) {
  if (!input.ctx.invocation?.workingDirectory && input.options.executionMode === "device_mcp") {
    return;
  }
  try {
    if (input.referencedLocalPaths !== undefined) {
      const workspaceRoot = requireWorkspaceRoot(input.ctx.invocation?.workingDirectory, {
        executionMode: input.options.executionMode,
        invocation: input.ctx.invocation,
        env: input.options.env
      });
      const mediaRoot = path5.resolve(workspaceRoot, MEDIA_SYNC_SUBDIR);
      let needsMediaSync = false;
      for (const rawPath of input.referencedLocalPaths) {
        if (!rawPath)
          continue;
        const absPath = path5.resolve(rawPath);
        if (absPath !== mediaRoot && !absPath.startsWith(`${mediaRoot}${path5.sep}`))
          continue;
        try {
          await fsPromises3.lstat(absPath);
        } catch (error) {
          if (error?.code === "ENOENT") {
            needsMediaSync = true;
            break;
          }
        }
      }
      if (!needsMediaSync) {
        return;
      }
    }
    return await syncMediaWorkspace({
      options: input.options,
      ctx: input.ctx,
      budgetMs: MEDIA_SYNC_PREFLIGHT_BUDGET_MS
    });
  } catch {
    return;
  }
}
function createMediaWorkspaceSyncTool(options, hooks) {
  return defineMcpTool({
    name: MEDIA_SYNC_WORKSPACE_TOOL,
    description: "Host-only user-chat hook: incrementally sync Creative Studio ready/deleted media artifacts into workspace media/ and emit a compact agent reminder.",
    visibility: "host",
    inputSchema: syncWorkspaceInputSchema,
    handler: async (raw, ctx) => {
      const invocationId = typeof raw.invocation_id === "string" && raw.invocation_id.trim() ? raw.invocation_id.trim() : undefined;
      const result = await syncMediaWorkspace({
        options,
        ctx,
        invocationId,
        budgetMs: MEDIA_SYNC_BUDGET_MS,
        hooks
      });
      return createJsonToolResult({
        status: result.status,
        ...result.agentReminder ? { agent_reminder: result.agentReminder } : {},
        syncedCount: result.syncedCount,
        deferredCount: result.deferredCount,
        removedCount: result.removedCount,
        keptModifiedCount: result.keptModifiedCount,
        generatingCount: result.generatingCount,
        replayed: result.replayed
      });
    }
  });
}
function normalizeReservedPathKey(filePath) {
  return path5.resolve(filePath).toLowerCase();
}
function reserveUniqueSyncTargetPath(input) {
  const baseKey = normalizeReservedPathKey(input.basePath);
  if (!input.reservedPaths.has(baseKey)) {
    input.reservedPaths.add(baseKey);
    return { targetPath: input.basePath, renamedFromCollision: false };
  }
  for (let attempt = 0;attempt < 16; attempt += 1) {
    const candidate = buildCollisionAlternativePath(input.basePath, input.taskId, attempt);
    const key = normalizeReservedPathKey(candidate);
    if (!input.reservedPaths.has(key)) {
      input.reservedPaths.add(key);
      return { targetPath: candidate, renamedFromCollision: true };
    }
  }
  const fallback = buildCollisionAlternativePath(input.basePath, `${input.taskId}-${crypto6.randomUUID().slice(0, 6)}`, 0);
  input.reservedPaths.add(normalizeReservedPathKey(fallback));
  return { targetPath: fallback, renamedFromCollision: true };
}

// apps/mcp/src/tools/tasks/handlers.ts
import { createHash } from "node:crypto";

// apps/mcp/src/schemas/generated/video.ts
var VIDEO_MODELS = [
  "auto",
  "veo3.1-fast",
  "veo3.1",
  "gemini-omni-flash-preview",
  "minimax-h3",
  "seedance-2-0",
  "seedance-2-0-fast",
  "seedance-2-0-mini",
  "seedance-2-5",
  "wan3.0-video-prime",
  "happywan",
  "kling-4.0",
  "kling-4.5-preview",
  "magi-2",
  "muse-video-2.0"
];
var GENERATE_VIDEO_DESCRIPTION = 'Generate a video using AI based on prompts and visual references.\n\n<instructions>\n- This tool generates short clips with optional audio and can include multiple distinct shots\n- Use `generate_audio` to control whether the video has audio. When it is enabled, use the prompt only to describe the desired narration, dialogue, music, or sound effects.\n- Use detailed prompts to achieve accurate video results\n- Use reference images to maintain visual consistency across multiple shots\n- Except for `kling-4.5-preview` keyframes, every image provided through `references`, `keyframes.first`, or `keyframes.last` MUST have a pixel aspect ratio matching `aspect_ratio`. Regenerate or crop any mismatched image before calling this tool; do not add a background or padding to the generated video afterward to force the requested ratio.\n- If you provide a last keyframe, you MUST also provide a first keyframe (except for `happywan`, which also supports a last keyframe alone)\n- Use `model="auto"` by default when the user does not explicitly specify a model (or when system instructions specify `auto`). While an active Video Boost promotion applies, the server automatically routes compatible `auto` requests to `magi-2` at 1080p (narrowing duration only when the promotion specifies a positive duration cap; otherwise preserving `magi-2`\'s native 4-30s range), or falls back to the session default model otherwise. Follow any applicable video-generation instructions in the system prompt. Session restrictions may override the requested model, resolution, and duration; unsupported capabilities return an error.\n- Use `minimax-h3` when cost matters most.\n- Prefer `seedance-2-5` when the user asks for an explicit high-quality model or when quality matters most without relying on `auto`.\n- Use `seedance-2-0` for medium quality.\n- Use `veo3.1`, `veo3.1-fast`, `gemini-omni-flash-preview`, `wan3.0-video-prime`, `happywan`, `kling-4.0`, `kling-4.5-preview`, `magi-2`, or `muse-video-2.0` directly only when the user explicitly selects or names that model (or when system instructions specify it).\n- `minimax-h3` supports 5-15 second generation at 768p with up to 9 image references, 3 video references (2-15 seconds each, at most 15 seconds total), and 3 audio references (2-15 seconds each, at most 15 seconds total). Audio references require at least one image or video reference. Video and audio references can be provided together.\n- `seedance-2-0`, `seedance-2-0-fast`, `seedance-2-0-mini`, and `seedance-2-5` support reference-driven generation. `seedance-2-5` accepts 4-30 seconds in one-second increments, landscape or portrait, first and last keyframes, up to 30 reference images, 10 reference videos, and 10 reference audio files at 480p or 720p. `seedance-2-0`, `seedance-2-0-fast`, and `seedance-2-0-mini` accept 4-15 seconds, up to 9 reference images, 3 reference videos, 3 reference audio files, and first and last keyframes; `seedance-2-0` supports 720p or 1080p while `seedance-2-0-fast` and `seedance-2-0-mini` support only 720p. Seedance audio references require at least one image, video, or keyframe.\n- `wan3.0-video-prime` (Wan 3.0 Prime) supports 3-30 second generation at 720p only with up to 10 image references, 5 video references, and 5 audio references. Audio references can be used without image or video references.\n- `happywan` (HappyWan) supports 2-45 second generation at 480p, 720p (default), or 1080p with up to 50 image references, 10 video references, and 10 audio references. Audio references can be used without image or video references, and a last keyframe can be provided without a first keyframe.\n- `kling-4.0` (Kling 4.0) supports 3-30 second generation at 720p (default) or 1080p with up to 10 image references, 5 video references (3-30 seconds each, at most 30 seconds total), and both keyframes. It does not support audio references, and it always generates audio natively, so `generate_audio` has no effect. Keyframes can be combined with image or video references.\n- `kling-4.5-preview` (Kling 4.5 Preview) supports 3-45 integer seconds at 1080p (default) or 480p (Draft). Use text only, or a required first frame with an optional last frame. A last frame alone is not supported; both frames must have matching aspect ratios. Do not swap keyframes or switch models to work around this requirement. No image, video, or audio references. With keyframes, the frames determine the output aspect ratio. The audio flag is ignored.\n- `magi-2` (Magi 2) supports 4-30 second generation at 1080p only with up to 10 image references, 5 video references, and 5 audio references (usable alone without visual references), or first and last keyframes (cannot combine keyframes with references).\n- `muse-video-2.0` (Muse Video 2.0) supports 4-30 second generation at 720p only with native audio always on, up to 20 images total including the first keyframe, 5 video references, and 5 audio references (first keyframe supported; no last keyframe). Every reference video for `muse-video-2.0` MUST be 24 fps; convert non-24 fps clips (e.g. 30 fps) to 24 fps with `ffmpeg` before calling this tool.\n- Reference audio constraints: `seedance-2-5` accepts up to 10 files, each 2-30 seconds inclusive, with at most 30 seconds total. `seedance-2-0`, `seedance-2-0-fast`, `seedance-2-0-mini`, and `minimax-h3` accept up to 3 files, each 2-15 seconds inclusive, with at most 15 seconds total. `wan3.0-video-prime` accepts up to 5 files, each 1-15 seconds inclusive, with at most 15 seconds total. `happywan` accepts up to 10 files, each 2-45 seconds inclusive, with at most 45 seconds total.\n- When `seedance-2-5` or `happywan` receives a reference video (`video_references` or `video_reference`), `task_type` is required; requests without it are rejected. Set it to match the user\'s intent: `reference` to make a new, separate clip that only uses the videos to lock characters, scenes, motion, or camera work; `extend` to continue an existing video forward or backward. The model also reads the prompt wording. When the wording and `task_type` disagree, the request may fail, or it may succeed as the declared `task_type` and still be charged: a `reference` request worded as an edit produces a new clip, not an edited video. For `reference`, do not start the prompt with Continue, Revise, Edit, or Replace, and do not ask to continue, extend, or edit the referenced video; describe the new clip instead. For `extend`, name the video explicitly, e.g. "Extend @video1 forward by 5 seconds: ...". Without `video_references`, omit `task_type`.\n- Do not use `generate_video` to edit an existing video. To change an existing video (add, remove, replace, or restyle something in it), use `generate_video_variation`. If `generate_video_variation` is unavailable in this session, tell the user that video editing is unavailable; you may offer a new clip instead, but do not word a `reference` or `extend` request as an edit.\n- For `task_type` `extend`, the output keeps the extended video\'s aspect ratio, and `aspect_ratio` is ignored. `duration_seconds` sets the length of the new segment only: the output contains only the new segment, not the original video. To deliver the full extended video, join the original video and the output.\n- Use `aspect_ratio`, `duration_seconds`, `resolution`, and `generate_audio` for video controls. Do not restate these controls as metadata in `prompt`; the backend adapts them for the selected model.\n- If the user does not specify duration, use 5 seconds for minimax-h3 and 8 seconds for other models\n- Save path MUST be an absolute path including full working directory and file extension\n- Only MP4 format is supported for video generation\n- Minor visual artifacts are inherent to current video generation models and are NOT defects to fix.\n- Prefer screenshots or extracted frames for requested or necessary visual checks; use manus-analyze-video only when the task needs it. Static frames do not verify continuous motion or audio.\n- Keep verification proportionate; avoid exhaustive checks or repeated regeneration by default.\n</instructions>\n\n<recommended_usage>\n- Use when users explicitly request video generation\n</recommended_usage>';
var generateVideoInputSchema = object({
  brief: string2().trim().min(1).max(200).describe("A one-sentence summary of what this operation does and aims to achieve"),
  path: string2().trim().min(1).regex(/\.mp4$/i, "Save path must end with .mp4").describe("Absolute path where the generated video will be saved. Must include file extension (.mp4)."),
  model: _enum(VIDEO_MODELS).describe(`Video generation model. Use "auto" by default when the user does not explicitly specify a model (while an active Video Boost promotion applies, the server automatically routes compatible requests to magi-2 at 1080p—narrowing duration only when the promotion sets a positive cap—or falls back to the session default model otherwise). Use minimax-h3 when cost matters most. Prefer seedance-2-5 when quality matters most with an explicit model. Use seedance-2-0 for medium quality. Use veo3.1, veo3.1-fast, gemini-omni-flash-preview, wan3.0-video-prime, happywan, kling-4.0, kling-4.5-preview, magi-2, or muse-video-2.0 directly only when the user explicitly selects or names that model—or when retrying a cancelled free-queued video with skip_free_promotion=true after a video_queue_skip_with_credits notification, in which case pass the original task's concrete resolved model (e.g. magi-2) instead of "auto". Keep every argument within the selected model's documented capabilities.`),
  prompt: string2().trim().min(1).regex(/\S/, "Prompt must contain non-whitespace text").describe(`Describes the desired video content, style, scene dynamics, and, when generate_audio is true, the desired audio content. Do not repeat aspect ratio, duration, resolution, or the generate-audio flag in this prompt.
Example: "A golden retriever running through a field at sunset, cinematic style, with natural wind and birds when audio is enabled."`),
  aspect_ratio: _enum(["landscape", "portrait"]).describe("Aspect ratio of the generated video. All exposed models support landscape (16:9) and portrait (9:16); square is not supported. For kling-4.5-preview with keyframes, aspect_ratio is ignored. Otherwise every input image used as a first or last frame must have the same pixel aspect ratio."),
  resolution: _enum(["480p", "720p", "768p", "1080p"]).describe("Output resolution. Use 480p or 720p (default) for seedance-2-5; use 480p, 720p (default), or 1080p for happywan; use 720p for Gemini Omni, seedance-2-0-fast, seedance-2-0-mini, wan3.0-video-prime, and muse-video-2.0; use 768p for MiniMax H3; use 720p (default) or 1080p for kling-4.0; use 480p (Draft) or 1080p (default) for kling-4.5-preview; use 1080p only for magi-2. Veo 3.1 models and seedance-2-0 support 720p or 1080p. Veo 1080p requires duration_seconds=8. The current integration does not support 4K."),
  references: array(string2().trim().min(1).describe("Absolute path to a reference image")).max(50).nullable().optional().describe("Optional list of absolute paths to input images. muse-video-2.0 accepts up to 20 images total including keyframes.first; happywan accepts up to 50 reference images; seedance-2-5 accepts up to 30; seedance-2-0, seedance-2-0-fast, seedance-2-0-mini, and MiniMax H3 support up to 9; wan3.0-video-prime, kling-4.0, and magi-2 support up to 10; kling-4.5-preview accepts only keyframes, not references; other models support at most 1. For minimax-h3, wan3.0-video-prime, happywan, and magi-2, image references can accompany audio references but cannot be combined with keyframes."),
  video_references: array(string2().trim().min(1).describe("Absolute path to a reference video")).max(10).nullable().optional().describe("Optional list of absolute paths to reference videos. seedance-2-5 accepts up to 10; happywan supports up to 10, each 2-45 seconds inclusive, with at most 45 seconds total; seedance-2-0, seedance-2-0-fast, and seedance-2-0-mini support up to 3; MiniMax H3 supports up to 3, each 2-15 seconds inclusive, with at most 15 seconds total; wan3.0-video-prime supports up to 5, each 1-15 seconds inclusive, with at most 15 seconds total; kling-4.0 supports up to 5, each 3-30 seconds inclusive, with at most 30 seconds total; magi-2 supports up to 5; muse-video-2.0 supports up to 5 and requires every reference video to be 24 fps (transcode non-24 fps clips with ffmpeg first); Gemini Omni supports at most 1. Other models do not support video references."),
  audio_references: array(string2().trim().min(1).describe("Absolute path to a reference audio file")).max(10).nullable().optional().describe("Optional list of absolute paths to reference audio files. `seedance-2-5` accepts up to 10 files, each 2-30 seconds inclusive, with at most 30 seconds total. `happywan` accepts up to 10 files, each 2-45 seconds inclusive, with at most 45 seconds total. `seedance-2-0`, `seedance-2-0-fast`, `seedance-2-0-mini`, and `minimax-h3` accept up to 3 files, each 2-15 seconds inclusive, with at most 15 seconds total. `wan3.0-video-prime` accepts up to 5 files, each 1-15 seconds inclusive, with at most 15 seconds total. `muse-video-2.0` accepts up to 5 audio files, usable without visual references. `magi-2` accepts up to 5 audio files and allows audio references without visual references. Audio references are only supported by Seedance, MiniMax H3, `wan3.0-video-prime`, `happywan`, `magi-2`, and `muse-video-2.0`. Seedance requires at least one image, video, or keyframe. MiniMax H3 requires at least one image or video reference and cannot combine audio or other references with keyframes."),
  video_reference: string2().trim().min(1).nullable().optional().describe("Optional single reference video kept for compatibility. Use video_references when providing multiple videos."),
  audio_reference: string2().trim().min(1).nullable().optional().describe("Optional single reference audio file kept for compatibility. Use audio_references when providing multiple audio files."),
  duration_seconds: number2().int().min(2).max(45).describe("Duration in seconds. Use exactly 4, 6, or 8 for veo3.1-fast and veo3.1; any integer from 3 through 10 for gemini-omni-flash-preview; any integer from 4 through 30 for seedance-2-5, magi-2, and muse-video-2.0; any integer from 4 through 15 for seedance-2-0, seedance-2-0-fast, and seedance-2-0-mini; any integer from 5 through 15 for minimax-h3; any integer from 3 through 30 for wan3.0-video-prime, where the total length of video_references plus duration_seconds must not exceed 30; any integer from 3 through 30 for kling-4.0; any integer from 3 through 45 for kling-4.5-preview; and any integer from 2 through 45 for happywan. Use 5 for minimax-h3 and 8 for other models when the user does not specify a duration. Veo 1080p requires 8 seconds."),
  generate_audio: boolean2().describe("Whether to request audio in the generated video. Always set this explicitly; the backend translates the request into model-specific instructions. kling-4.0 always generates audio natively, so this flag has no effect for it. The flag is also ignored for kling-4.5-preview and muse-video-2.0; Muse native audio is always on."),
  keyframes: object({
    first: string2().trim().min(1).nullable().optional().describe("Absolute path to the first frame image. For muse-video-2.0 it counts toward the total limit of 20 images including references."),
    last: string2().trim().min(1).nullable().optional().describe("Absolute path to the last frame image. Not supported by muse-video-2.0.")
  }).strict().nullable().optional().describe("Optional first and last frame images. muse-video-2.0 supports only first, can combine it with references, and counts it toward the 20-image total cap. For kling-4.5-preview both frames must match each other; otherwise each image must match aspect_ratio. If last is provided, first must also be provided except for happywan (which also supports last alone). Veo, Seedance, wan3.0-video-prime, happywan, kling-4.0, kling-4.5-preview, and magi-2 support both frames; Gemini Omni supports only the first frame, so do not provide last for Omni. For minimax-h3, wan3.0-video-prime, happywan, and magi-2, keyframes cannot be combined with image, video, or audio references."),
  task_type: _enum(["reference", "extend"]).nullable().optional().describe("Required for seedance-2-5 and happywan when video_references or video_reference is set; omit it otherwise. Ignored by other models. reference makes a new, separate clip from the references; extend continues the referenced video, keeps its aspect ratio, and requires at least one video reference. Video editing is not available here; use generate_video_variation."),
  skip_free_promotion: boolean2().nullable().optional().describe("Optional flag to bypass active free promotion queuing (such as Video Boost) and generate immediately using credits with the requested model. Set to true only when the user explicitly asks to skip the free queue and pay with credits (or on a video_queue_skip_with_credits notification, where you MUST pass the concrete resolved model from the cancelled task such as magi-2 rather than auto); omit or leave false otherwise.")
}).strict();
var generateVideoToolSchema = {
  name: "generate_video",
  description: GENERATE_VIDEO_DESCRIPTION,
  inputSchema: generateVideoInputSchema
};
var GENERATE_VIDEO_VARIATION_DESCRIPTION = "Edit or modify an existing video using AI based on a source video and prompt.\n\n<instructions>\n- Save path MUST be an absolute path including full working directory and `.mp4` extension\n- Source video must be provided via `video` as either an absolute local file path or an HTTPS URL to an MP4 or MOV file\n- `generate_video_variation` supports only `seedance-2-5`. Always set `model` to `seedance-2-5`.\n- The output has the same duration and aspect ratio as the source video; there is no duration or aspect ratio control. The source video must be 4-30 seconds long; trim a longer video with `ffmpeg` before editing it.\n- In `prompt`, refer to the source video as @video1 and to `video_references` as @video2, @video3, and so on. The output follows @video1. Use `video_references` only for extra videos the edit needs, such as an object, character, or style to bring in.\n- Use `resolution` and `generate_audio` for video controls. Do not restate these controls as metadata in `prompt`.\n- Minor visual artifacts are inherent to current video generation models and are NOT defects to fix.\n- Prefer screenshots or extracted frames for requested or necessary visual checks; use manus-analyze-video only when the task needs it. Static frames do not verify continuous motion or audio.\n- Keep verification proportionate; avoid exhaustive checks or repeated regeneration by default.\n</instructions>\n\n<recommended_usage>\n- Use when users ask to edit, modify, restyle, animate, or transform an existing video\n- Use when users provide an existing video and describe how it should change\n</recommended_usage>";
var generateVideoVariationInputSchema = object({
  brief: string2().trim().min(1).max(200).describe("A one-sentence summary of what this operation does and aims to achieve"),
  path: string2().trim().min(1).regex(/\.mp4$/i, "Save path must end with .mp4").describe("Absolute path where the modified video will be saved. Must include file extension (.mp4)."),
  model: _enum(["seedance-2-5"]).describe("Video editing supports only seedance-2-5."),
  video: string2().trim().min(1).describe("Source video to edit (@video1). Use an absolute local file path in the sandbox or an HTTPS URL to an MP4 or MOV file that is 4-30 seconds long. The output has the same duration and aspect ratio."),
  video_references: array(string2().trim().min(1).regex(/\.(?:mp4|mov)$/i, "Reference video must be MP4 or MOV").describe("Absolute path to an extra video for the edit")).max(9).optional().describe("Optional extra videos for the edit, referred to in prompt as @video2, @video3, and so on. Use absolute local paths to MP4 or MOV files. Up to 9; together with the source video, at most 30 seconds in total."),
  prompt: string2().trim().min(1).regex(/\S/, "Prompt must contain non-whitespace text").describe("Detailed prompt describing how to modify the source video. Do not repeat resolution or the generate-audio flag in this prompt."),
  resolution: _enum(["480p", "720p"]).describe("Output resolution. Use 720p unless the user asks for 480p."),
  generate_audio: boolean2().describe("Whether to request audio in the generated video. Always set this explicitly; the backend translates the request into model-specific instructions.")
}).strict();
var generateVideoVariationToolSchema = {
  name: "generate_video_variation",
  description: GENERATE_VIDEO_VARIATION_DESCRIPTION,
  inputSchema: generateVideoVariationInputSchema
};
var UPSCALE_VIDEO_DESCRIPTION = "Upscale an existing MP4 or MOV video while preserving its aspect ratio, audio, and duration.\n\n<instructions>\n- Provide `video` as an absolute path to an existing MP4 or MOV file on the execution computer.\n- Save `path` MUST be an absolute path including the full working directory and `.mp4` extension.\n- The source video must be no longer than five minutes and no larger than 64 MiB.\n- The output has a maximum 1920-pixel long edge and 1080-pixel short edge.\n- The maximum scale factor is 4, so very small videos can remain below 1080p.\n- Avoid calling this tool when either source edge already reaches the 1920x1080 output limit.\n- If the tool returns `skipped: true` (`paidJobStarted: false`, `outputWritten: false`), it finished synchronously without registering a background Host job or writing `path`; use `sourcePath` directly and do NOT call `job wait`.\n- Do not retry automatically after an uncertain submission result.\n</instructions>";
var upscaleVideoInputSchema = object({
  brief: string2().trim().min(1).max(200).describe("A one-sentence summary of what this operation does and aims to achieve"),
  video: string2().trim().min(1).regex(/\.(?:mp4|mov)$/i, "Source video must be MP4 or MOV").describe("Absolute path to the existing MP4 or MOV source video on the execution computer."),
  path: string2().trim().min(1).regex(/\.mp4$/i, "Save path must end with .mp4").describe("Absolute path where the upscaled video will be saved when an upscale job runs (not written if the call returns skipped: true). Must include the .mp4 extension.")
}).strict();
var upscaleVideoToolSchema = {
  name: "upscale_video",
  description: UPSCALE_VIDEO_DESCRIPTION,
  inputSchema: upscaleVideoInputSchema
};
var LIST_MEDIA_TASKS_DESCRIPTION = 'List media generation and editing tasks in the current session, including tasks created, regenerated, or modified manually by the user in Creative Studio.\n\n<instructions>\n- Returns synchronously without creating a background Host job or opening a panel; do NOT call `job wait` after calling this tool.\n- Call this tool first when you receive a `manual_media_updated` reminder or when the user refers to media they manually generated, regenerated, or edited in the right-hand Creative Studio panel.\n- Tasks are returned newest-first by `updated_at`, with `triggeredBy` (`"agent"` vs `"manual_panel"`), `brief`, `stageLabel`, `revision`, `parentTaskId`, `artifactCount`, `legacy`, `video` metadata, optional `error` (`{ code, message, retryable }`), and optional `batch` (`{ batchId, index, size }`).\n- Concurrent batch generations (e.g. x2/x4) create separate tasks sharing the same `batch.batchId`; group siblings by `batch.batchId` and order them within the batch by `batch.index` (`0..size-1`).\n- Long prompts are truncated in list results for context brevity (`promptTruncated: true`); call `get_media_tasks` to read full prompts/details or download ready artifacts onto disk.\n</instructions>\n\n<recommended_usage>\n- Use when syncing user-initiated generations or edits from Creative Studio\n- Use when inspecting prior media tasks and configurations in the current session\n</recommended_usage>';
var listMediaTasksInputSchema = object({
  kind: _enum(["video", "image", "audio"]).optional().describe("Optional media modality filter; omit to list all modalities in the current session."),
  limit: number2().int().min(1).max(100).optional().describe("Maximum number of session media tasks to return (default 20, max 100).")
}).strict();
var listMediaTasksToolSchema = {
  name: "list_media_tasks",
  description: LIST_MEDIA_TASKS_DESCRIPTION,
  inputSchema: listMediaTasksInputSchema
};
var GET_MEDIA_TASKS_DESCRIPTION = 'Inspect media tasks, download ready files, or start background delivery after a high-cost video approval.\n\n<instructions>\n- By default this tool returns synchronously without starting a Host job or opening a panel; do NOT call `job wait` for synchronous results.\n- After `video_approval_resolved` with `decision: "approved"`, call once with `background: true`, `task_ids: [task_id]` and `downloads: [{ task_id, output_path }]` using the original absolute .mp4 path. Never resubmit the generation. Do not use background mode for ordinary or auto-approved tasks that already have a job.\n- Background mode shows the generation card, opens Creative Studio and starts a Host download job for an approved queued, generating or ready video. Use `job wait` for that job before delivering the file. Failed or cancelled tasks return `jobStarted: false` without a card or job.\n- Specify either `task_ids` (1 to 20 unique IDs) or `batch_id` (mutually exclusive). Tasks that do not exist or belong to another session are omitted and reported in `missingTaskIds`.\n- Returns full task metadata (`brief`, `stageLabel`, `batch`, `video` config, `legacy`, optional `error`, and full prompt) while stripping short-lived signed download URLs from model output.\n- Provide `downloads` (up to 4 `{ task_id, output_path }` entries) with absolute paths inside the current working directory when you need ready video file(s) saved directly on disk for downstream processing (such as `ffmpeg`, `generate_video_variation`, or `upscale_video`). Omit `downloads` when only checking status or full prompts so no download tickets are minted.\n- Default downloads complete atomically before this tool returns within the synchronous download budget (240s).\n</instructions>\n\n<recommended_usage>\n- Use when checking the status, full prompt, or config of one or more tasks returned by `list_media_tasks` or a `manual_media_updated` reminder\n- Use when pulling one or more ready Creative Studio video artifacts onto disk in the current working directory\n</recommended_usage>';
var getMediaTasksInputSchema = object({
  task_ids: array(string2().trim().min(1).max(128).describe("Media task ID.")).min(1).max(20).optional().describe("Target media task IDs returned by `list_media_tasks`, task creation, or a `manual_media_updated` reminder (1 to 20 unique IDs; mutually exclusive with `batch_id`)."),
  batch_id: string2().trim().min(1).max(128).optional().describe("Optional concurrent batch ID (`batch.batchId`) to inspect all sibling tasks in that batch (mutually exclusive with `task_ids`)."),
  downloads: array(object({
    task_id: string2().trim().min(1).max(128).describe("Media task ID whose primary artifact should be downloaded."),
    output_path: string2().trim().min(1).describe("Absolute path inside the working directory where the downloaded file will be saved.")
  }).strict().describe("Download target mapping a `task_id` to an absolute `output_path` inside the working directory.")).min(1).max(4).optional().describe("Up to 4 ready tasks for synchronous download, or exactly one approved video for background delivery."),
  background: boolean2().optional().describe("Set true only after manual approval of a high-cost video to track and download it asynchronously. Requires one task ID and its matching .mp4 download target. Defaults to false.")
}).strict();
var getMediaTasksToolSchema = {
  name: "get_media_tasks",
  description: GET_MEDIA_TASKS_DESCRIPTION,
  inputSchema: getMediaTasksInputSchema
};

// apps/mcp/src/tools/video/presenter.ts
function normalizeWallTimeoutMs(raw) {
  if (raw === undefined || !Number.isFinite(raw) || raw <= 0) {
    return ADDON_JOB_DEFAULT_ASYNC_TASK_WALL_TIMEOUT_MS;
  }
  const truncated = Math.trunc(raw);
  return Math.min(ADDON_JOB_MAX_WALL_TIMEOUT_MS, Math.max(ADDON_JOB_MIN_WALL_TIMEOUT_MS, truncated));
}
function buildSubmittedVideoEnvelope(params) {
  const jobInput = {
    kind: "video",
    protoMediaKind: MediaKind.VIDEO,
    taskId: params.taskId,
    outputPaths: params.outputPaths,
    workspaceRoot: params.workspaceRoot
  };
  const wallTimeoutMs = normalizeWallTimeoutMs(params.wallTimeoutMs);
  const isTaskResourceUri = params.resourceUri.startsWith(MEDIA_TASK_RESOURCE_URI_PREFIX) && params.resourceUri.length > MEDIA_TASK_RESOURCE_URI_PREFIX.length;
  let effect;
  try {
    effect = createAddonJobStartEffect({
      mode: "async_task",
      presentation: isTaskResourceUri ? { type: "resource_card", resourceUri: params.resourceUri } : undefined,
      brief: params.brief,
      resumeTool: VIDEO_RESUME_TOOL,
      cancelTool: VIDEO_CANCEL_TOOL,
      idempotencyKey: params.idempotencyKey,
      wallTimeoutMs,
      input: jobInput
    });
  } catch {
    throw new McpToolError("invalid_job_start_effect", "Failed to construct async job_start effect");
  }
  const resourceTitle = params.brief.trim() || "Video generation";
  const evalSuffix = params.evalAutoSkipApplied ? " (autoSkipInteraction applied: high-cost confirmation card bypassed for unattended eval)." : "";
  const partialQueueSuffix = params.partialQueueRejection ? params.partialQueueRejection.fallbackModel ? ` Some additional batch slots were rejected due to ${params.partialQueueRejection.reason}; fallback model available: ${params.partialQueueRejection.fallbackModel.displayName} (${params.partialQueueRejection.fallbackModel.modelId}, uses credits).` : ` Some additional batch slots were rejected due to ${params.partialQueueRejection.reason}.` : "";
  const baseResult = createAddonResourceToolResult({
    addonId: params.addonId,
    resource: {
      resourceUri: params.resourceUri,
      ...params.replaceKey ? { replaceKey: params.replaceKey } : {},
      title: resourceTitle,
      preventAutoCollapse: true,
      fileProjection: "none",
      supportsTaskCompletion: true,
      chatCard: { widgetId: VIDEO_GENERATION_CARD_WIDGET_ID },
      initialData: {
        mutable: true,
        renderData: {
          taskId: params.taskId,
          suggestedWallTimeoutMs: wallTimeoutMs
        }
      }
    },
    ...params.widgetUri ? { widgetUri: params.widgetUri } : {},
    title: resourceTitle,
    text: `Video task ${params.taskId} submitted (${params.brief}). Output target: ${params.outputPaths.join(", ")}.${evalSuffix}${partialQueueSuffix}`,
    effects: [effect],
    modelSummary: `Submitted video task ${params.taskId} for ${params.outputPaths.join(", ")}.${evalSuffix}${partialQueueSuffix}`
  });
  if (params.widgetUri) {
    for (const widget of baseResult.structuredContent.addon_result.widgets) {
      widget.resourceUri = MEDIA_RESOURCE_URI_TEMPLATE;
    }
  }
  const result = isTaskResourceUri ? withAddonResourceLink(baseResult, {
    uri: params.resourceUri,
    name: resourceTitle,
    title: resourceTitle
  }) : baseResult;
  return result;
}
function buildAwaitingApprovalEnvelope(params) {
  const resourceUri = buildVideoApprovalResourceUri(params.taskId);
  const downloadArgs = {
    task_ids: [params.taskId],
    downloads: [{ task_id: params.taskId, output_path: params.outputPath }],
    background: true
  };
  const text = `Video task ${params.taskId} (${params.modelDisplayName}, ~${params.estimatedCredits} credits) ` + `is awaiting user approval on the interactive confirmation card. ` + `No upstream generation has started and no credits have been charged. ` + `Do NOT retry automatically; wait for the "${VIDEO_APPROVAL_RESOLVED_NOTIFICATION_TAG}" wake notification ` + `with the user's decision. If approved, call get_media_tasks once with ${JSON.stringify(downloadArgs)} ` + `to show the generation card and start delivery. Use job wait for the download before handing over the MP4. ` + `If jobStarted is false or an error is returned, do not wait. If rejected, acknowledge cancellation and stop.`;
  const base = createAddonResourceToolResult({
    addonId: params.addonId,
    title: "Video Generation Approval",
    text,
    modelSummary: text,
    resource: {
      resourceUri,
      title: "Video Generation Approval",
      preventAutoCollapse: true,
      fileProjection: "none",
      supportsTaskCompletion: false,
      chatCard: {
        widgetId: VIDEO_APPROVAL_WIDGET_ID
      },
      initialData: {
        mutable: true,
        renderData: {
          taskId: params.taskId,
          model: params.model,
          modelDisplayName: params.modelDisplayName,
          durationSeconds: params.durationSeconds,
          estimatedCredits: params.estimatedCredits,
          brief: params.brief,
          decision: "pending"
        }
      }
    }
  });
  return withAddonResourceLink(base, {
    uri: resourceUri,
    name: `video-approval-${params.taskId}`,
    title: "Video Generation Approval",
    description: `${params.modelDisplayName} (~${params.estimatedCredits} credits)`
  });
}
function buildMediaConsentEnvelope(params) {
  const resourceUri = buildMediaConsentResourceUri(params.consentId);
  const text = `Media generation requires the user's one-time media use compliance confirmation before starting. ` + `An interactive consent card has been shown in the chat. ` + `No video task was created and no credits were charged. ` + `Do NOT call video generation tools again yet; wait for the "${MEDIA_USE_CONSENT_NOTIFICATION_TAG}" wake notification and then retry the user's original video request.`;
  const base = createAddonResourceToolResult({
    addonId: params.addonId,
    title: "Media Use Confirmation",
    text,
    modelSummary: text,
    resource: {
      resourceUri,
      title: "Media Use Confirmation",
      preventAutoCollapse: true,
      fileProjection: "none",
      supportsTaskCompletion: false,
      chatCard: {
        widgetId: MEDIA_CONSENT_WIDGET_ID
      },
      initialData: {
        mutable: true,
        renderData: {
          consentId: params.consentId,
          brief: params.brief,
          model: params.model
        }
      }
    }
  });
  return withAddonResourceLink(base, {
    uri: resourceUri,
    name: `media-use-consent-${params.consentId}`,
    title: "Media Use Confirmation",
    description: "Confirm media generation ownership and compliance terms"
  });
}
function extractVideoQuotaWallErrorDetails(error) {
  if (error.code !== "video_quota_wall")
    return;
  const details = error.details;
  const reasonCode = details?.reasonCode === "VIDEO_QUOTA_EXHAUSTED" ? "VIDEO_QUOTA_EXHAUSTED" : "VIDEO_MODEL_REQUIRES_MEMBERSHIP";
  return {
    reasonCode,
    ...details?.quota ? { quota: details.quota } : {}
  };
}
function buildVideoQuotaWallEnvelope(params) {
  const resourceUri = buildVideoQuotaWallResourceUri(params.wallId);
  const text = `${params.reasonMessage} ` + "An interactive upgrade card has been shown in the chat. " + "No video generation was started and no credits were charged. " + "Do NOT retry video generation automatically; let the user decide whether to upgrade or adjust their request.";
  const quota = params.details.quota;
  const effectQuota = quota && quota.limit > 0 ? {
    limit: quota.limit,
    ...quota.resetsAt ? { resetsAt: quota.resetsAt } : {}
  } : undefined;
  const base = createAddonResourceToolResult({
    addonId: params.addonId,
    title: "Video Generation Quota",
    text,
    modelSummary: text,
    resource: {
      resourceUri,
      title: "Video Generation Quota",
      replaceKey: VIDEO_QUOTA_WALL_REPLACE_KEY,
      supportsTaskCompletion: false,
      preventAutoCollapse: true,
      fileProjection: "none",
      chatCard: {
        widgetId: VIDEO_QUOTA_WALL_WIDGET_ID
      },
      initialData: {
        mutable: true,
        renderData: {
          wallId: params.wallId,
          reasonCode: params.details.reasonCode,
          ...params.model ? { model: params.model } : {},
          isPaidTier: false,
          ...quota ? { quota } : {}
        }
      }
    },
    effects: [
      {
        type: "host_prompt_upgrade",
        params: {
          source: "quota_wall",
          featureKey: "video_generation",
          ...effectQuota ? { quota: effectQuota } : {}
        }
      }
    ]
  });
  const resourceLink = createAddonResourceLink({
    uri: resourceUri,
    name: `video-quota-wall-${params.wallId}`,
    title: "Video Generation Quota",
    description: "Upgrade to Pro to unlock video generation"
  });
  return {
    ...base,
    isError: true,
    content: [...base.content, resourceLink]
  };
}
function extractVideoQueueRejectionDetails(error) {
  if (error.code !== "video_queue_rejected")
    return;
  const details = error.details;
  const reason = details?.reason;
  if (reason !== "queue_full" && reason !== "queue_paused" && reason !== "queue_user_limit") {
    return;
  }
  const rawWait = details?.estimatedWaitSeconds;
  const estimatedWaitSeconds = typeof rawWait === "number" && Number.isFinite(rawWait) && rawWait > 0 ? Math.trunc(rawWait) : undefined;
  const rawFallback = details?.fallbackModel;
  const fallbackId = typeof rawFallback?.modelId === "string" ? rawFallback.modelId.trim() : "";
  const fallbackModel = fallbackId ? {
    modelId: fallbackId,
    displayName: typeof rawFallback?.displayName === "string" && rawFallback.displayName.trim() ? rawFallback.displayName.trim() : fallbackId
  } : undefined;
  return {
    reason,
    ...estimatedWaitSeconds !== undefined ? { estimatedWaitSeconds } : {},
    ...fallbackModel ? { fallbackModel } : {}
  };
}
function buildVideoQueueRejectionEnvelope(params) {
  const resourceUri = buildVideoQueueStatusResourceUri(params.rejectionId);
  const fallback = params.details.fallbackModel;
  const waitHint = params.details.estimatedWaitSeconds !== undefined && params.details.estimatedWaitSeconds >= 3600 ? ` Estimated wait exceeds ${Math.max(1, Math.floor(params.details.estimatedWaitSeconds / 3600))} hours.` : "";
  const fallbackHint = fallback ? ` The card offers a one-click option to continue with ${fallback.displayName} (uses credits, no waiting).` : "";
  const text = `${params.reasonMessage}${waitHint} ` + `An interactive queue status card has been shown in the chat.${fallbackHint} ` + "No video task was started and no credits were charged. " + "Do NOT retry the same model automatically; wait for the user to choose or briefly inform them.";
  const renderData = {
    kind: "queue_rejection",
    mode: params.details.reason,
    ...params.model ? { model: params.model } : {},
    ...params.details.estimatedWaitSeconds !== undefined ? { estimatedWaitSeconds: params.details.estimatedWaitSeconds } : {},
    ...fallback ? { fallbackModel: fallback } : {}
  };
  const title = params.details.reason === "queue_paused" ? "Video Queue Paused" : "Video Queue Full";
  const chatCard = {
    widgetId: VIDEO_GENERATION_CARD_WIDGET_ID,
    hostActions: ["send_user_message"]
  };
  const snapshot = validateAddonInlineResourceSnapshot(params.addonId, {
    resourceUri,
    preventAutoCollapse: true,
    descriptor: {
      dataSource: "inline",
      title,
      replaceKey: VIDEO_QUEUE_STATUS_REPLACE_KEY,
      supportsTaskCompletion: false,
      chatCard
    },
    renderData
  });
  const base = createAddonResourceToolResult({
    addonId: params.addonId,
    title,
    text,
    modelSummary: text,
    resource: {
      resourceUri: snapshot.resourceUri,
      title: snapshot.descriptor.title,
      replaceKey: snapshot.descriptor.replaceKey,
      supportsTaskCompletion: snapshot.descriptor.supportsTaskCompletion,
      preventAutoCollapse: snapshot.preventAutoCollapse,
      fileProjection: "none",
      descriptor: snapshot.descriptor,
      renderData: snapshot.renderData
    }
  });
  return withAddonResourceLink(base, {
    uri: resourceUri,
    name: `video-queue-status-${params.rejectionId}`,
    title,
    description: fallback ? `Continue with ${fallback.displayName}` : title
  });
}

// apps/mcp/src/tools/tasks/presenter.ts
var PUBLIC_ARTIFACT_KEYS = [
  "artifactId",
  "contentType",
  "sizeBytes",
  "expiresAt"
];
var PUBLIC_BATCH_METADATA_KEYS = [
  "batchId",
  "index",
  "size"
];
var PUBLIC_ERROR_KEYS = [
  "code",
  "message",
  "retryable"
];
var PUBLIC_APPROVAL_KEYS = [
  "decision",
  "estimatedCredits",
  "modelDisplayName",
  "durationSeconds",
  "acceptScope",
  "decidedAt"
];
var PUBLIC_QUEUE_KEYS = [
  "position",
  "etaSeconds",
  "enqueuedAt",
  "queueDeadlineAt",
  "taskDeadlineAt",
  "cancelable",
  "queueReason"
];
var PUBLIC_PROMOTION_KEYS = [
  "promotionKey",
  "campaignId",
  "freeApplied",
  "savedCredits"
];
var PUBLIC_VIDEO_METADATA_KEYS = [
  "taskType",
  "aspectRatio",
  "resolution",
  "durationSeconds",
  "generateAudio"
];
var PUBLIC_UPSCALE_METADATA_KEYS = [
  "sourceWidth",
  "sourceHeight",
  "targetWidth",
  "targetHeight",
  "durationSeconds",
  "sourceFps",
  "upscaleFactor"
];
var PUBLIC_TASK_KEYS = [
  "taskId",
  "kind",
  "status",
  "stageLabel",
  "brief",
  "prompt",
  "model",
  "triggeredBy",
  "revision",
  "parentTaskId",
  "artifactCount",
  "legacy",
  "createdAt",
  "updatedAt"
];
function stripProtoEnumPrefix(raw, prefix) {
  if (typeof raw !== "string" || !raw)
    return "unspecified";
  return (raw.startsWith(prefix) ? raw.slice(prefix.length) : raw).toLowerCase();
}
function isJsonObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
function pickAllowedKeys(source, keys) {
  const picked = {};
  for (const key of keys) {
    if (!Object.hasOwn(source, key))
      continue;
    const value = source[key];
    if (value !== undefined) {
      picked[key] = value;
    }
  }
  return picked;
}
var PROTO_ASPECT_RATIO_TO_MODEL = {
  "16:9": "landscape",
  "9:16": "portrait"
};
function pickPublicVideoMetadata(rawVideo) {
  if (!isJsonObject(rawVideo))
    return;
  const picked = pickAllowedKeys(rawVideo, PUBLIC_VIDEO_METADATA_KEYS);
  const rawAspect = typeof picked.aspectRatio === "string" ? picked.aspectRatio.trim() : "";
  const rawResolution = typeof picked.resolution === "string" ? picked.resolution.trim() : "";
  const rawTaskType = typeof picked.taskType === "string" ? picked.taskType.trim() : "";
  picked.aspectRatio = rawAspect ? PROTO_ASPECT_RATIO_TO_MODEL[rawAspect] ?? rawAspect : "unspecified";
  picked.resolution = rawResolution || "unspecified";
  picked.taskType = rawTaskType || "unspecified";
  if (isJsonObject(rawVideo.upscale)) {
    picked.upscale = pickAllowedKeys(rawVideo.upscale, PUBLIC_UPSCALE_METADATA_KEYS);
  }
  return picked;
}
function pickPublicBatchMetadata(rawBatch) {
  if (!isJsonObject(rawBatch))
    return;
  const picked = pickAllowedKeys(rawBatch, PUBLIC_BATCH_METADATA_KEYS);
  if (typeof picked.batchId !== "string" || !picked.batchId.trim())
    return;
  return picked;
}
function pickPublicTaskError(rawError) {
  if (!isJsonObject(rawError))
    return;
  const picked = pickAllowedKeys(rawError, PUBLIC_ERROR_KEYS);
  const code = typeof picked.code === "string" ? picked.code.trim() : "";
  const message = typeof picked.message === "string" ? picked.message.trim() : "";
  if (!code && !message)
    return;
  return picked;
}
function pickPublicTaskApproval(rawApproval) {
  if (!isJsonObject(rawApproval))
    return;
  const picked = pickAllowedKeys(rawApproval, PUBLIC_APPROVAL_KEYS);
  picked.decision = stripProtoEnumPrefix(picked.decision, "MEDIA_APPROVAL_DECISION_");
  if (typeof picked.acceptScope === "string" && picked.acceptScope) {
    const normalizedScope = stripProtoEnumPrefix(picked.acceptScope, "MEDIA_APPROVAL_ACCEPT_SCOPE_");
    if (normalizedScope === "unspecified") {
      delete picked.acceptScope;
    } else {
      picked.acceptScope = normalizedScope;
    }
  }
  if (picked.decision === "unspecified" && !(typeof picked.estimatedCredits === "number" && picked.estimatedCredits > 0)) {
    return;
  }
  return picked;
}
function pickPublicTaskQueue(rawQueue) {
  if (!isJsonObject(rawQueue))
    return;
  const picked = pickAllowedKeys(rawQueue, PUBLIC_QUEUE_KEYS);
  if (Object.keys(picked).length === 0)
    return;
  return picked;
}
function pickPublicTaskPromotion(rawPromotion) {
  if (!isJsonObject(rawPromotion))
    return;
  const picked = pickAllowedKeys(rawPromotion, PUBLIC_PROMOTION_KEYS);
  if (Object.keys(picked).length === 0)
    return;
  if (!picked.promotionKey && !picked.campaignId && !picked.freeApplied && !picked.savedCredits) {
    return;
  }
  return picked;
}
function serializePublicTask(task, options) {
  const raw = toJson(MediaTaskSchema, task, { alwaysEmitImplicit: true });
  const picked = pickAllowedKeys(raw, PUBLIC_TASK_KEYS);
  picked.kind = stripProtoEnumPrefix(picked.kind, "MEDIA_KIND_");
  picked.status = stripProtoEnumPrefix(picked.status, "MEDIA_TASK_STATUS_");
  picked.artifactCount = task.artifactCount > 0 ? task.artifactCount : task.artifacts.length;
  const video = pickPublicVideoMetadata(raw.video);
  if (video) {
    picked.video = video;
  }
  const batch = pickPublicBatchMetadata(raw.batch);
  if (batch) {
    picked.batch = batch;
  }
  const error = pickPublicTaskError(raw.error);
  if (error) {
    picked.error = error;
  }
  const approval = pickPublicTaskApproval(raw.approval);
  if (approval) {
    picked.approval = approval;
  }
  const queue = pickPublicTaskQueue(raw.queue);
  if (queue) {
    picked.queue = queue;
  }
  const promotion = pickPublicTaskPromotion(raw.promotion);
  if (promotion) {
    picked.promotion = promotion;
  }
  if (options.truncatePrompt && typeof picked.prompt === "string" && picked.prompt.length > DEFAULT_LIST_PROMPT_MAX_CHARS) {
    picked.prompt = `${picked.prompt.slice(0, DEFAULT_LIST_PROMPT_MAX_CHARS)}…`;
    picked.promptTruncated = true;
  }
  if (options.includeArtifacts) {
    picked.artifacts = Array.isArray(raw.artifacts) ? raw.artifacts.filter(isJsonObject).map((item) => pickAllowedKeys(item, PUBLIC_ARTIFACT_KEYS)) : [];
  }
  return picked;
}
function serializePublicTaskSummary(task) {
  return serializePublicTask(task, { truncatePrompt: true, includeArtifacts: false });
}
function serializePublicTaskDetail(task) {
  return serializePublicTask(task, { truncatePrompt: false, includeArtifacts: true });
}

// apps/mcp/src/tools/tasks/validator.ts
function validateAndResolveGetMediaTasksInput(input, workingDirectory, workspaceOptions) {
  const hasTaskIds = Array.isArray(input.task_ids) && input.task_ids.length > 0;
  const batchId = input.batch_id?.trim() || undefined;
  if (hasTaskIds === Boolean(batchId)) {
    throw new McpToolError("invalid_arguments", "Specify either task_ids or batch_id, not both");
  }
  const taskIds = [];
  const taskIdSet = new Set;
  if (hasTaskIds && input.task_ids) {
    for (const rawId of input.task_ids) {
      const id = rawId.trim();
      if (!id) {
        throw new McpToolError("invalid_arguments", "task_ids must not contain empty entries");
      }
      if (taskIdSet.has(id)) {
        throw new McpToolError("invalid_arguments", `Duplicate task_id in task_ids: ${id}`);
      }
      taskIdSet.add(id);
      taskIds.push(id);
    }
  }
  const requestedDownloads = input.downloads ?? [];
  if (requestedDownloads.length === 0) {
    return { taskIds, ...batchId ? { batchId } : {}, downloads: [] };
  }
  const workspaceRoot = requireWorkspaceRoot(workingDirectory, workspaceOptions);
  const seenDownloadTasks = new Set;
  const seenOutputPaths = new Set;
  const downloads = [];
  for (const item of requestedDownloads) {
    const taskId = item.task_id.trim();
    if (!taskId) {
      throw new McpToolError("invalid_arguments", "downloads entry must include a non-empty task_id");
    }
    if (hasTaskIds && !taskIdSet.has(taskId)) {
      throw new McpToolError("invalid_arguments", `Download target task_id ${taskId} must also be included in task_ids`);
    }
    if (seenDownloadTasks.has(taskId)) {
      throw new McpToolError("invalid_arguments", `Duplicate task_id in downloads: ${taskId}`);
    }
    seenDownloadTasks.add(taskId);
    const outputPath = resolvePathInWorkspace(item.output_path, workspaceRoot);
    if (seenOutputPaths.has(outputPath)) {
      throw new McpToolError("invalid_arguments", `Duplicate output_path in downloads: ${outputPath}`);
    }
    seenOutputPaths.add(outputPath);
    downloads.push({ taskId, outputPath });
  }
  return {
    taskIds,
    ...batchId ? { batchId } : {},
    workspaceRoot,
    downloads
  };
}

// apps/mcp/src/tools/tasks/handlers.ts
var QUEUE_DELIVERY_BUFFER_MS = 5 * 60000;
async function startApprovedVideoDownload(options, resolved) {
  const { taskIds, downloads, workspaceRoot } = resolved;
  const target = downloads[0];
  if (!workspaceRoot || taskIds.length !== 1 || downloads.length !== 1 || !target || !/\.mp4$/i.test(target.outputPath)) {
    throw new McpToolError("invalid_arguments", "Background delivery requires one task_id and one matching .mp4 download");
  }
  const service = options.resolveService();
  const tasks = await service.batchGetMediaTasks({ taskIds, batchId: "", includeDownloadUrls: false });
  const task = tasks.find((item) => item.taskId === target.taskId);
  if (!task)
    throw new McpToolError("not_found", `Media task ${target.taskId} was not found`);
  if (task.kind !== MediaKind.VIDEO)
    throw new McpToolError("invalid_arguments", "Background delivery requires a video");
  if (task.status === MediaTaskStatus.CANCELLED || task.status === MediaTaskStatus.FAILED) {
    return createJsonToolResult({
      jobStarted: false,
      outputWritten: false,
      count: 1,
      tasks: [serializePublicTaskDetail(task)]
    });
  }
  if (task.approval?.decision !== MediaApprovalDecision.APPROVED || task.status !== MediaTaskStatus.QUEUED && task.status !== MediaTaskStatus.GENERATING && task.status !== MediaTaskStatus.READY) {
    throw new McpToolError("failed_precondition", "Background delivery requires a manually approved queued, generating or ready video. For an existing job use job wait.");
  }
  service.ensureAsyncJobHostConfigured();
  const deadline = task.queue?.taskDeadlineAt;
  const remainingMs = deadline ? Number(deadline.seconds) * 1000 + Math.floor(deadline.nanos / 1e6) - Date.now() : 0;
  const key = `video-approval-${createHash("sha256").update(task.taskId).digest("hex")}`;
  return buildSubmittedVideoEnvelope({
    addonId: options.addonId,
    widgetUri: options.widgetUri?.trim() || undefined,
    brief: task.brief.trim() || "Download approved video",
    taskId: task.taskId,
    resourceUri: buildMediaTaskResourceUri(task.taskId),
    idempotencyKey: key,
    replaceKey: key,
    wallTimeoutMs: Math.max(ADDON_JOB_DEFAULT_ASYNC_TASK_WALL_TIMEOUT_MS, remainingMs + QUEUE_DELIVERY_BUFFER_MS),
    outputPaths: [target.outputPath],
    workspaceRoot
  });
}
function createMediaTaskReadTools(options) {
  return [
    defineMcpTool({
      name: listMediaTasksToolSchema.name,
      description: listMediaTasksToolSchema.description,
      inputSchema: listMediaTasksToolSchema.inputSchema,
      handler: async (input, ctx) => {
        const preflightSync = await runPreflightMediaWorkspaceSync({ options, ctx });
        const service = options.resolveService();
        const rawTasks = await service.listMediaTasks({
          kind: input.kind ? MEDIA_KIND_TO_PROTO[input.kind] : undefined,
          limit: input.limit
        });
        const tasks = rawTasks.map((task) => serializePublicTaskSummary(task));
        return createJsonToolResult({
          count: tasks.length,
          tasks,
          ...preflightSync?.agentReminder ? { workspaceSync: preflightSync.agentReminder } : {}
        });
      }
    }),
    defineMcpTool({
      name: getMediaTasksToolSchema.name,
      description: getMediaTasksToolSchema.description,
      inputSchema: getMediaTasksToolSchema.inputSchema,
      handler: async (input, ctx) => {
        const resolved = validateAndResolveGetMediaTasksInput(input, ctx.invocation?.workingDirectory, {
          executionMode: options.executionMode,
          env: options.env
        });
        if (input.background)
          return startApprovedVideoDownload(options, resolved);
        let preflightSyncReminder;
        if (resolved.downloads.length === 0) {
          const preflightSync = await runPreflightMediaWorkspaceSync({ options, ctx });
          preflightSyncReminder = preflightSync?.agentReminder;
        }
        const service = options.resolveService();
        const downloadTaskIds = resolved.downloads.map((target) => target.taskId);
        const queryMatchesDownloadsExactly = resolved.downloads.length > 0 && !resolved.batchId && resolved.taskIds.length === downloadTaskIds.length;
        const rawTasks = await service.batchGetMediaTasks({
          taskIds: resolved.taskIds,
          batchId: resolved.batchId ?? "",
          includeDownloadUrls: queryMatchesDownloadsExactly
        });
        const tasksById = new Map(rawTasks.map((task) => [task.taskId, task]));
        const missingTaskIds = resolved.taskIds.length > 0 ? resolved.taskIds.filter((taskId) => !tasksById.has(taskId)) : [];
        let savedFiles;
        if (resolved.downloads.length > 0 && resolved.workspaceRoot) {
          for (const target of resolved.downloads) {
            const meta = tasksById.get(target.taskId);
            if (!meta) {
              throw new McpToolError("not_found", `Media task ${target.taskId} was not found`);
            }
            if (meta.status !== MediaTaskStatus.READY) {
              throw new McpToolError("media_task_not_ready", `Media task ${meta.taskId || target.taskId} is not ready for download (status: ${MediaTaskStatus[meta.status] ?? meta.status})`);
            }
          }
          let signedTasksById = tasksById;
          if (!queryMatchesDownloadsExactly) {
            const signedTasks = await service.batchGetMediaTasks({
              taskIds: downloadTaskIds,
              batchId: "",
              includeDownloadUrls: true
            });
            signedTasksById = new Map(signedTasks.map((task) => [task.taskId, task]));
            for (const signed of signedTasks) {
              tasksById.set(signed.taskId, signed);
            }
          }
          const artifactsToDownload = [];
          const outputPaths = [];
          for (const target of resolved.downloads) {
            const detail = signedTasksById.get(target.taskId);
            if (!detail) {
              throw new McpToolError("not_found", `Media task ${target.taskId} was not found`);
            }
            if (detail.status !== MediaTaskStatus.READY) {
              throw new McpToolError("media_task_not_ready", `Media task ${detail.taskId || target.taskId} is not ready for download (status: ${MediaTaskStatus[detail.status] ?? detail.status})`);
            }
            const primaryArtifact = detail.artifacts[0];
            if (!primaryArtifact?.downloadUrl) {
              throw new McpToolError("missing_media_artifact", `Media task ${detail.taskId || target.taskId} has no downloadable artifacts`);
            }
            artifactsToDownload.push(primaryArtifact);
            outputPaths.push(target.outputPath);
          }
          const writtenPaths = await service.downloadMediaArtifacts({
            artifacts: artifactsToDownload,
            outputPaths,
            workspaceRoot: resolved.workspaceRoot
          });
          savedFiles = downloadTaskIds.map((taskId, index) => ({
            taskId,
            path: writtenPaths[index] ?? outputPaths[index] ?? ""
          }));
        }
        const tasks = rawTasks.map((task) => serializePublicTaskDetail(tasksById.get(task.taskId) ?? task));
        return createJsonToolResult({
          count: tasks.length,
          tasks,
          ...missingTaskIds.length > 0 ? { missingTaskIds } : {},
          ...savedFiles ? { savedFiles } : {},
          ...preflightSyncReminder ? { workspaceSync: preflightSyncReminder } : {}
        });
      }
    })
  ];
}

// apps/mcp/src/tools/video/generateVideo.ts
import path7 from "node:path";

// apps/mcp/src/tools/video/validator.ts
import { createHash as createHash2 } from "node:crypto";
import path6 from "node:path";
var VIDEO_SOURCE_PATTERN = /\.(?:mp4|mov)$/i;
var VALID_AUTO_RESOLUTIONS = ["480p", "720p", "768p", "1080p"];
var AUTO_MIN_DURATION_SECONDS = 2;
var AUTO_MAX_DURATION_SECONDS = 45;
var AUTO_MAX_REFERENCE_IMAGES = 30;
var AUTO_MAX_REFERENCE_VIDEOS = 10;
var AUTO_MAX_REFERENCE_AUDIOS = 10;
var VEO_CAPABILITY = {
  displayName: "Veo 3.1",
  durations: { kind: "enum", values: [4, 6, 8] },
  resolutions: ["720p", "1080p"],
  maxReferenceImages: 1,
  maxReferenceVideos: 0,
  maxReferenceAudios: 0,
  audioRequiresVisualReference: false,
  supportsLastKeyframe: true,
  supportsLastKeyframeAlone: false,
  forbidsKeyframeWithReferences: false,
  requiresTaskTypeWithVideoReferences: false,
  resolutionDurationConstraints: [{ resolution: "1080p", durationSeconds: 8 }]
};
var VIDEO_MODEL_CAPABILITIES = {
  "veo3.1-fast": VEO_CAPABILITY,
  "veo3.1": VEO_CAPABILITY,
  "gemini-omni-flash-preview": {
    displayName: "Gemini Omni",
    durations: { kind: "range", min: 3, max: 10 },
    resolutions: ["720p"],
    maxReferenceImages: 1,
    maxReferenceVideos: 1,
    maxReferenceAudios: 0,
    audioRequiresVisualReference: false,
    supportsLastKeyframe: false,
    supportsLastKeyframeAlone: false,
    forbidsKeyframeWithReferences: false,
    requiresTaskTypeWithVideoReferences: false
  },
  "minimax-h3": {
    displayName: "MiniMax H3",
    durations: { kind: "range", min: 5, max: 15 },
    resolutions: ["768p"],
    maxReferenceImages: 9,
    maxReferenceVideos: 3,
    maxReferenceAudios: 3,
    audioRequiresVisualReference: true,
    supportsLastKeyframe: true,
    supportsLastKeyframeAlone: false,
    forbidsKeyframeWithReferences: true,
    requiresTaskTypeWithVideoReferences: false
  },
  "seedance-2-0": {
    displayName: "Seedance 2.0",
    durations: { kind: "range", min: 4, max: 15 },
    resolutions: ["720p", "1080p"],
    maxReferenceImages: 9,
    maxReferenceVideos: 3,
    maxReferenceAudios: 3,
    audioRequiresVisualReference: true,
    supportsLastKeyframe: true,
    supportsLastKeyframeAlone: false,
    forbidsKeyframeWithReferences: false,
    requiresTaskTypeWithVideoReferences: false
  },
  "seedance-2-0-fast": {
    displayName: "Seedance 2.0 Fast",
    durations: { kind: "range", min: 4, max: 15 },
    resolutions: ["720p"],
    maxReferenceImages: 9,
    maxReferenceVideos: 3,
    maxReferenceAudios: 3,
    audioRequiresVisualReference: true,
    supportsLastKeyframe: true,
    supportsLastKeyframeAlone: false,
    forbidsKeyframeWithReferences: false,
    requiresTaskTypeWithVideoReferences: false
  },
  "seedance-2-0-mini": {
    displayName: "Seedance 2.0 Mini",
    durations: { kind: "range", min: 4, max: 15 },
    resolutions: ["720p"],
    maxReferenceImages: 9,
    maxReferenceVideos: 3,
    maxReferenceAudios: 3,
    audioRequiresVisualReference: true,
    supportsLastKeyframe: true,
    supportsLastKeyframeAlone: false,
    forbidsKeyframeWithReferences: false,
    requiresTaskTypeWithVideoReferences: false
  },
  "seedance-2-5": {
    displayName: "Seedance 2.5",
    durations: { kind: "range", min: 4, max: 30 },
    resolutions: ["480p", "720p"],
    maxReferenceImages: 30,
    maxReferenceVideos: 10,
    maxReferenceAudios: 10,
    audioRequiresVisualReference: true,
    supportsLastKeyframe: true,
    supportsLastKeyframeAlone: false,
    forbidsKeyframeWithReferences: false,
    requiresTaskTypeWithVideoReferences: true
  },
  "wan3.0-video-prime": {
    displayName: "Wan 3.0 Prime",
    durations: { kind: "range", min: 3, max: 30 },
    resolutions: ["720p"],
    maxReferenceImages: 10,
    maxReferenceVideos: 5,
    maxReferenceAudios: 5,
    audioRequiresVisualReference: false,
    supportsLastKeyframe: true,
    supportsLastKeyframeAlone: false,
    forbidsKeyframeWithReferences: true,
    requiresTaskTypeWithVideoReferences: false
  },
  happywan: {
    displayName: "HappyWan",
    durations: { kind: "range", min: 2, max: 45 },
    resolutions: ["480p", "720p", "1080p"],
    maxReferenceImages: 50,
    maxReferenceVideos: 10,
    maxReferenceAudios: 10,
    audioRequiresVisualReference: false,
    supportsLastKeyframe: true,
    supportsLastKeyframeAlone: true,
    forbidsKeyframeWithReferences: true,
    requiresTaskTypeWithVideoReferences: true
  },
  "kling-4.0": {
    displayName: "Kling 4.0",
    durations: { kind: "range", min: 3, max: 30 },
    resolutions: ["720p", "1080p"],
    maxReferenceImages: 10,
    maxReferenceVideos: 5,
    maxReferenceAudios: 0,
    audioRequiresVisualReference: false,
    supportsLastKeyframe: true,
    supportsLastKeyframeAlone: false,
    forbidsKeyframeWithReferences: false,
    requiresTaskTypeWithVideoReferences: false
  },
  "kling-4.5-preview": {
    displayName: "Kling 4.5 Preview",
    durations: { kind: "range", min: 3, max: 45 },
    resolutions: ["1080p", "480p"],
    maxReferenceImages: 0,
    maxReferenceVideos: 0,
    maxReferenceAudios: 0,
    audioRequiresVisualReference: false,
    supportsLastKeyframe: true,
    supportsLastKeyframeAlone: false,
    forbidsKeyframeWithReferences: true,
    requiresTaskTypeWithVideoReferences: false
  },
  "magi-2": {
    displayName: "Magi 2",
    durations: { kind: "range", min: 4, max: 30 },
    resolutions: ["1080p"],
    maxReferenceImages: 10,
    maxReferenceVideos: 5,
    maxReferenceAudios: 5,
    audioRequiresVisualReference: false,
    supportsLastKeyframe: true,
    supportsLastKeyframeAlone: false,
    forbidsKeyframeWithReferences: true,
    requiresTaskTypeWithVideoReferences: false
  },
  "muse-video-2.0": {
    displayName: "Muse Video 2.0",
    durations: { kind: "range", min: 4, max: 30 },
    resolutions: ["720p"],
    maxReferenceImages: 20,
    maxReferenceVideos: 5,
    maxReferenceAudios: 5,
    audioRequiresVisualReference: false,
    supportsLastKeyframe: false,
    supportsLastKeyframeAlone: false,
    forbidsKeyframeWithReferences: false,
    requiresTaskTypeWithVideoReferences: false
  }
};
function joinList(values) {
  if (values.length === 1)
    return String(values[0]);
  if (values.length === 2)
    return `${values[0]} or ${values[1]}`;
  return `${values.slice(0, -1).join(", ")}, or ${values[values.length - 1]}`;
}
function maxCountError(displayName, max, singular, plural) {
  if (max === 0)
    return `${displayName} does not support ${plural}.`;
  if (max === 1)
    return `${displayName} supports at most one ${singular}.`;
  return `${displayName} supports at most ${max} ${plural}.`;
}
function isDurationAllowed(capability, durationSeconds) {
  if (capability.durations.kind === "range") {
    return durationSeconds >= capability.durations.min && durationSeconds <= capability.durations.max;
  }
  return capability.durations.values.includes(durationSeconds);
}
function durationError(capability) {
  if (capability.durations.kind === "enum") {
    return `${capability.displayName} video duration must be ${joinList(capability.durations.values)} seconds.`;
  }
  return `${capability.displayName} video duration must be between ${capability.durations.min} and ${capability.durations.max} seconds.`;
}
function validateGenerateVideoModelCapabilities(input, counts) {
  if (input.model === "auto") {
    if (!VALID_AUTO_RESOLUTIONS.includes(input.resolution)) {
      throw new McpToolError("invalid_arguments", `Auto video model supports only ${joinList(VALID_AUTO_RESOLUTIONS)} resolution.`);
    }
    if (!Number.isInteger(input.duration_seconds) || input.duration_seconds < AUTO_MIN_DURATION_SECONDS || input.duration_seconds > AUTO_MAX_DURATION_SECONDS) {
      throw new McpToolError("invalid_arguments", `Auto video duration must be between ${AUTO_MIN_DURATION_SECONDS} and ${AUTO_MAX_DURATION_SECONDS} seconds.`);
    }
    if (counts.imageRefs > AUTO_MAX_REFERENCE_IMAGES) {
      throw new McpToolError("invalid_arguments", maxCountError("Auto", AUTO_MAX_REFERENCE_IMAGES, "reference image", "reference images"));
    }
    if (counts.videoRefs > AUTO_MAX_REFERENCE_VIDEOS) {
      throw new McpToolError("invalid_arguments", maxCountError("Auto", AUTO_MAX_REFERENCE_VIDEOS, "reference video", "reference videos"));
    }
    if (counts.audioRefs > AUTO_MAX_REFERENCE_AUDIOS) {
      throw new McpToolError("invalid_arguments", maxCountError("Auto", AUTO_MAX_REFERENCE_AUDIOS, "reference audio file", "reference audio files"));
    }
    if (counts.hasLastKeyframe && !counts.hasFirstKeyframe) {
      throw new McpToolError("invalid_arguments", "keyframes.last requires keyframes.first except for happywan");
    }
    if (counts.videoRefs === 0 && input.task_type) {
      throw new McpToolError("invalid_arguments", "Omit task_type when no video references are provided");
    }
    return;
  }
  const capability = VIDEO_MODEL_CAPABILITIES[input.model];
  if (!capability) {
    throw new McpToolError("invalid_arguments", `Unsupported video model: ${String(input.model)}`);
  }
  const imageCount = counts.imageRefs + (input.model === "muse-video-2.0" && counts.hasFirstKeyframe ? 1 : 0);
  if (imageCount > capability.maxReferenceImages) {
    throw new McpToolError("invalid_arguments", maxCountError(capability.displayName, capability.maxReferenceImages, "reference image", "reference images"));
  }
  if (counts.videoRefs > capability.maxReferenceVideos) {
    throw new McpToolError("invalid_arguments", maxCountError(capability.displayName, capability.maxReferenceVideos, "reference video", "reference videos"));
  }
  if (counts.audioRefs > capability.maxReferenceAudios) {
    throw new McpToolError("invalid_arguments", maxCountError(capability.displayName, capability.maxReferenceAudios, "reference audio file", "reference audio files"));
  }
  if (counts.hasLastKeyframe && !capability.supportsLastKeyframe) {
    throw new McpToolError("invalid_arguments", `${capability.displayName} video supports only a first keyframe and does not support a last keyframe.`);
  }
  if (counts.hasLastKeyframe && !counts.hasFirstKeyframe && !capability.supportsLastKeyframeAlone) {
    throw new McpToolError("invalid_arguments", "keyframes.last requires keyframes.first except for happywan");
  }
  const hasAnyKeyframe = counts.hasFirstKeyframe || counts.hasLastKeyframe;
  const hasAnyReference = counts.imageRefs > 0 || counts.videoRefs > 0 || counts.audioRefs > 0;
  if (capability.forbidsKeyframeWithReferences && hasAnyKeyframe && hasAnyReference) {
    throw new McpToolError("invalid_arguments", `${capability.displayName} keyframes and reference inputs cannot be provided together.`);
  }
  if (capability.audioRequiresVisualReference && counts.audioRefs > 0) {
    const hasVisualReference = counts.imageRefs > 0 || counts.videoRefs > 0 || hasAnyKeyframe;
    if (!hasVisualReference) {
      throw new McpToolError("invalid_arguments", `${capability.displayName} audio reference requires an image, video, or keyframe.`);
    }
  }
  if (!capability.resolutions.includes(input.resolution)) {
    throw new McpToolError("invalid_arguments", `${capability.displayName} video supports only ${joinList(capability.resolutions)} resolution.`);
  }
  if (!isDurationAllowed(capability, input.duration_seconds)) {
    throw new McpToolError("invalid_arguments", durationError(capability));
  }
  const resolutionConstraint = capability.resolutionDurationConstraints?.find((constraint) => constraint.resolution === input.resolution);
  if (resolutionConstraint && input.duration_seconds !== resolutionConstraint.durationSeconds) {
    throw new McpToolError("invalid_arguments", `${capability.displayName} video at ${resolutionConstraint.resolution} requires an ${resolutionConstraint.durationSeconds}-second duration.`);
  }
  if (counts.videoRefs > 0 && capability.requiresTaskTypeWithVideoReferences && !input.task_type) {
    throw new McpToolError("invalid_arguments", `task_type ('reference' or 'extend') is required for ${input.model} when video references are provided`);
  }
  if (counts.videoRefs === 0 && input.task_type) {
    throw new McpToolError("invalid_arguments", "Omit task_type when no video references are provided");
  }
}
function validateAndResolveGenerateVideoInput(input, workingDirectory, workspaceOptions) {
  const rawImageRefs = input.references ?? [];
  const rawVideoRefs = [...input.video_references ?? [], ...input.video_reference ? [input.video_reference] : []];
  const rawAudioRefs = [...input.audio_references ?? [], ...input.audio_reference ? [input.audio_reference] : []];
  const rawFirstKeyframe = input.keyframes?.first ?? undefined;
  const rawLastKeyframe = input.keyframes?.last ?? undefined;
  validateGenerateVideoModelCapabilities(input, {
    imageRefs: rawImageRefs.length,
    videoRefs: rawVideoRefs.length,
    audioRefs: rawAudioRefs.length,
    hasFirstKeyframe: Boolean(rawFirstKeyframe),
    hasLastKeyframe: Boolean(rawLastKeyframe)
  });
  const workspaceRoot = requireWorkspaceRoot(workingDirectory, workspaceOptions);
  const outputPath = resolvePathInWorkspace(input.path, workspaceRoot);
  return {
    workspaceRoot,
    outputPath,
    imageRefs: rawImageRefs.map((p) => resolvePathInWorkspace(p, workspaceRoot)),
    videoRefs: rawVideoRefs.map((p) => resolvePathInWorkspace(p, workspaceRoot)),
    audioRefs: rawAudioRefs.map((p) => resolvePathInWorkspace(p, workspaceRoot)),
    firstKeyframe: rawFirstKeyframe ? resolvePathInWorkspace(rawFirstKeyframe, workspaceRoot) : undefined,
    lastKeyframe: rawLastKeyframe ? resolvePathInWorkspace(rawLastKeyframe, workspaceRoot) : undefined
  };
}
function validateAndResolveVideoVariationInput(input, workingDirectory, workspaceOptions) {
  const capability = VIDEO_MODEL_CAPABILITIES[input.model];
  if (!capability.resolutions.includes(input.resolution)) {
    throw new McpToolError("invalid_arguments", `${capability.displayName} video supports only ${joinList(capability.resolutions)} resolution.`);
  }
  const extraVideoRefs = input.video_references ?? [];
  if (extraVideoRefs.length + 1 > capability.maxReferenceVideos) {
    throw new McpToolError("invalid_arguments", `${capability.displayName} accepts at most ${capability.maxReferenceVideos} videos for editing, including the video to edit.`);
  }
  const workspaceRoot = requireWorkspaceRoot(workingDirectory, workspaceOptions);
  const outputPath = resolvePathInWorkspace(input.path, workspaceRoot);
  const rawVideo = input.video.trim();
  let sourceUrl;
  let sourcePath;
  if (isRemoteHttpUrl(rawVideo) || URI_SCHEME_PATTERN.test(rawVideo)) {
    sourceUrl = validateRemoteSourceVideoUrl(rawVideo, workspaceOptions?.allowLoopbackHttp === true);
  } else {
    if (!VIDEO_SOURCE_PATTERN.test(rawVideo)) {
      throw new McpToolError("invalid_arguments", "Local source video must end with .mp4 or .mov");
    }
    sourcePath = resolvePathInWorkspace(rawVideo, workspaceRoot);
  }
  return {
    workspaceRoot,
    outputPath,
    sourcePath,
    sourceUrl,
    videoRefs: extraVideoRefs.map((p) => resolvePathInWorkspace(p, workspaceRoot))
  };
}
function validateAndResolveUpscaleVideoInput(input, workingDirectory, workspaceOptions) {
  const workspaceRoot = requireWorkspaceRoot(workingDirectory, workspaceOptions);
  if (!VIDEO_SOURCE_PATTERN.test(input.video)) {
    throw new McpToolError("invalid_arguments", "Source video must end with .mp4 or .mov");
  }
  if (!/\.mp4$/i.test(input.path)) {
    throw new McpToolError("invalid_arguments", "Save path must end with .mp4");
  }
  const sourcePath = resolvePathInWorkspace(input.video, workspaceRoot);
  const outputPath = resolvePathInWorkspace(input.path, workspaceRoot);
  if (sourcePath === outputPath) {
    throw new McpToolError("invalid_arguments", "Source video path and output path must be different to avoid overwriting the source video");
  }
  return {
    workspaceRoot,
    sourcePath,
    outputPath
  };
}
var SANDBOX_OUTPUT_PATH_PREFIXES = ["/home/ubuntu/", "/workspace/"];
var DEVICE_PRODUCT_OUTPUT_PATH_PREFIX = "/.manus/device-products/";
var MAX_SANDBOX_OUTPUT_PATH_BYTES = 255;
var MAX_INVOCATION_DEVICE_ID_LENGTH = 128;
var ADDON_DEVICE_ID_META_KEY = "ai.manus/deviceId";
var INVOCATION_CONTEXT_META_KEY = "ai.manus/invocationContext";
function normalizeInvocationDeviceId(raw) {
  if (typeof raw !== "string") {
    return;
  }
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > MAX_INVOCATION_DEVICE_ID_LENGTH || /[\s\p{Cc}]/u.test(trimmed)) {
    return;
  }
  return trimmed;
}
function extractInvocationDeviceId(ctx) {
  const rawParams = ctx?.rawParams;
  const meta = rawParams && typeof rawParams === "object" ? rawParams._meta : undefined;
  if (meta && typeof meta === "object") {
    const fromTopLevel = normalizeInvocationDeviceId(meta[ADDON_DEVICE_ID_META_KEY]);
    if (fromTopLevel) {
      return fromTopLevel;
    }
  }
  const fromInvocation = normalizeInvocationDeviceId(ctx?.invocation?.deviceId);
  if (fromInvocation) {
    return fromInvocation;
  }
  if (!meta || typeof meta !== "object") {
    return;
  }
  const invocationContext = meta[INVOCATION_CONTEXT_META_KEY];
  if (!invocationContext || typeof invocationContext !== "object") {
    return;
  }
  return normalizeInvocationDeviceId(invocationContext.deviceId);
}
function isWindowsDevicePath(value) {
  return /^[A-Za-z]:[\\/]/.test(value) || value.startsWith("\\\\");
}
function safeDeviceProductFilename(value) {
  const name = [...value].map((character) => {
    const code = character.codePointAt(0) ?? 0;
    return code < 32 || code >= 127 && code <= 159 || character === "/" || character === "\\" ? "_" : character;
  }).join("");
  if (name.trim() === "" || name === "." || name === "..") {
    return "attachment";
  }
  const extension = path6.posix.extname(name);
  const suffix = [...extension].slice(0, 20);
  const stem = name.slice(0, name.length - extension.length);
  return [...stem].slice(0, 140 - suffix.length).concat(suffix).join("");
}
function computeDeviceProductOutputPathHint(params) {
  const trimmedPath = params.resolvedOutputPath.trim();
  if (!trimmedPath) {
    return;
  }
  const rootHint = params.workingDirectory?.trim() || trimmedPath;
  const isWindows = isWindowsDevicePath(rootHint) || isWindowsDevicePath(trimmedPath);
  const style = isWindows ? path6.win32 : path6.posix;
  const normalized = style.normalize(trimmedPath).normalize("NFC");
  const pathKey = isWindows ? normalized.toLowerCase() : normalized;
  const rawFilename = style.basename(trimmedPath) || trimmedPath;
  const filename = safeDeviceProductFilename(isWindows ? rawFilename.toLowerCase() : rawFilename);
  const pathHash = createHash2("sha256").update(JSON.stringify([params.deviceId, pathKey])).digest("hex").slice(0, 32);
  const candidate = `${DEVICE_PRODUCT_OUTPUT_PATH_PREFIX}${pathHash}/${filename}`;
  if (Buffer.byteLength(candidate, "utf8") > MAX_SANDBOX_OUTPUT_PATH_BYTES || candidate.includes("\\") || candidate.includes("?") || candidate.includes("#") || /[\p{Cc}]/u.test(candidate)) {
    return;
  }
  return candidate;
}
function resolveSandboxOutputPathHint(resolvedOutputPath, options) {
  const deviceId = normalizeInvocationDeviceId(options?.deviceId);
  if (deviceId) {
    return computeDeviceProductOutputPathHint({
      resolvedOutputPath,
      deviceId,
      workingDirectory: options?.workingDirectory
    });
  }
  const matchedPrefix = SANDBOX_OUTPUT_PATH_PREFIXES.find((prefix) => resolvedOutputPath.startsWith(prefix));
  if (!matchedPrefix || resolvedOutputPath.endsWith("/") || Buffer.byteLength(resolvedOutputPath, "utf8") > MAX_SANDBOX_OUTPUT_PATH_BYTES || resolvedOutputPath.includes("\\") || resolvedOutputPath.includes("?") || resolvedOutputPath.includes("#") || /[\p{Cc}]/u.test(resolvedOutputPath)) {
    return;
  }
  const remainder = resolvedOutputPath.slice(matchedPrefix.length);
  if (!remainder) {
    return;
  }
  for (const segment of remainder.split("/")) {
    if (!segment || segment === "." || segment === "..") {
      return;
    }
  }
  return resolvedOutputPath;
}
var URI_SCHEME_PATTERN = /^[A-Za-z][A-Za-z0-9+.-]+:/;
function isLoopbackHostname(hostname) {
  const normalized = hostname.trim().toLowerCase().replace(/^\[|\]$/g, "");
  return normalized === "localhost" || normalized === "127.0.0.1" || normalized === "::1";
}
function validateRemoteSourceVideoUrl(rawUrl, allowLoopbackHttp) {
  const trimmed = rawUrl.trim();
  if (allowLoopbackHttp) {
    if (trimmed.length > MAX_UNTRUSTED_URL_LENGTH) {
      throw new McpToolError("invalid_arguments", `Remote source video URL exceeds maximum length of ${MAX_UNTRUSTED_URL_LENGTH} characters`);
    }
    let parsed;
    try {
      parsed = new URL(trimmed);
    } catch {
      throw new McpToolError("invalid_arguments", "Remote source video URL is not a valid URL");
    }
    if (parsed.protocol === "http:" && isLoopbackHostname(parsed.hostname)) {
      if (parsed.username || parsed.password) {
        throw new McpToolError("invalid_arguments", "Remote source video URL must not contain embedded credentials");
      }
      return parsed.toString();
    }
  }
  return validateUntrustedHttpsUrlSyntax(trimmed, { label: "Remote source video URL" }).toString();
}

// apps/mcp/src/tools/video/generateVideo.ts
function createGenerateVideoTool(options, widgetUri) {
  return defineMcpTool({
    name: generateVideoToolSchema.name,
    description: generateVideoToolSchema.description,
    inputSchema: generateVideoToolSchema.inputSchema,
    handler: async (input, ctx) => {
      const resolved = validateAndResolveGenerateVideoInput(input, ctx.invocation?.workingDirectory, {
        executionMode: options.executionMode,
        env: options.env
      });
      await runPreflightMediaWorkspaceSync({
        options,
        ctx,
        referencedLocalPaths: [
          ...resolved.imageRefs,
          ...resolved.videoRefs,
          ...resolved.audioRefs,
          ...resolved.firstKeyframe ? [resolved.firstKeyframe] : [],
          ...resolved.lastKeyframe ? [resolved.lastKeyframe] : []
        ]
      });
      const service = options.resolveService();
      service.ensureAsyncJobHostConfigured();
      const uploadDeadlineAt = service.createSyncUploadDeadline();
      const uploadCache = new Map;
      const referenceObjectKeys = await service.uploadDeduplicatedFiles(resolved.imageRefs, resolved.workspaceRoot, uploadCache, undefined, uploadDeadlineAt);
      const videoReferenceObjectKeys = await service.uploadDeduplicatedFiles(resolved.videoRefs, resolved.workspaceRoot, uploadCache, undefined, uploadDeadlineAt);
      const audioReferenceObjectKeys = await service.uploadDeduplicatedFiles(resolved.audioRefs, resolved.workspaceRoot, uploadCache, undefined, uploadDeadlineAt);
      const firstKeyframeObjectKey = resolved.firstKeyframe ? (await service.uploadDeduplicatedFiles([resolved.firstKeyframe], resolved.workspaceRoot, uploadCache, undefined, uploadDeadlineAt))[0] : undefined;
      const lastKeyframeObjectKey = resolved.lastKeyframe ? (await service.uploadDeduplicatedFiles([resolved.lastKeyframe], resolved.workspaceRoot, uploadCache, undefined, uploadDeadlineAt))[0] : undefined;
      service.assertSyncUploadBudget(uploadDeadlineAt);
      const idempotencyKey = createIdempotencyKey("video");
      const outputPathHint = resolveSandboxOutputPathHint(resolved.outputPath, {
        deviceId: extractInvocationDeviceId(ctx),
        workingDirectory: ctx.invocation?.workingDirectory
      });
      const evalAutoSkip = ctx.evalContext?.autoSkipInteraction === true;
      const sanitizeDisplayName = (filePath) => {
        if (!filePath)
          return "";
        const cleaned = Array.from(path7.basename(filePath)).filter((ch) => {
          const code = ch.codePointAt(0) ?? 0;
          return code >= 32 && code !== 127;
        }).join("").trim();
        return cleaned ? Array.from(cleaned).slice(0, 255).join("").trim() : "";
      };
      const references = [
        ...referenceObjectKeys.map((objectKey, index) => ({
          kind: MediaKind.IMAGE,
          displayName: sanitizeDisplayName(resolved.imageRefs[index]),
          source: { case: "objectKey", value: objectKey }
        })),
        ...videoReferenceObjectKeys.map((objectKey, index) => ({
          kind: MediaKind.VIDEO,
          displayName: sanitizeDisplayName(resolved.videoRefs[index]),
          source: { case: "objectKey", value: objectKey }
        })),
        ...audioReferenceObjectKeys.map((objectKey, index) => ({
          kind: MediaKind.AUDIO,
          displayName: sanitizeDisplayName(resolved.audioRefs[index]),
          source: { case: "objectKey", value: objectKey }
        }))
      ];
      let submitted;
      try {
        submitted = await service.createVideoTask({
          idempotencyKey,
          brief: input.brief,
          prompt: input.prompt,
          model: input.model,
          aspectRatio: input.aspect_ratio === "portrait" ? "9:16" : "16:9",
          resolution: input.resolution,
          durationSeconds: input.duration_seconds,
          generateAudio: input.generate_audio,
          references,
          firstKeyframeObjectKey,
          lastKeyframeObjectKey,
          taskType: input.task_type ?? "",
          batchSize: 1,
          ...outputPathHint ? { outputPath: outputPathHint } : {},
          ...input.skip_free_promotion ? { skipFreePromotion: true } : {}
        }, evalAutoSkip ? { evalAutoSkip: true } : undefined);
      } catch (error) {
        if (error instanceof McpToolError && error.code === "media_use_consent_required") {
          if (evalAutoSkip) {
            throw new McpToolError("media_use_consent_required", "Media use consent is not yet granted for this account (interactive consent card skipped because autoSkipInteraction is enabled).");
          }
          return buildMediaConsentEnvelope({
            addonId: options.addonId,
            consentId: createIdempotencyKey("consent"),
            brief: input.brief,
            model: input.model
          });
        }
        if (error instanceof McpToolError && error.code === "video_quota_wall") {
          if (evalAutoSkip) {
            throw new McpToolError("generation_not_started", error.message);
          }
          const details = extractVideoQuotaWallErrorDetails(error);
          if (details) {
            return buildVideoQuotaWallEnvelope({
              addonId: options.addonId,
              wallId: createIdempotencyKey("quota-wall"),
              model: input.model,
              reasonMessage: error.message,
              details
            });
          }
        }
        if (error instanceof McpToolError && error.code === "video_queue_rejected") {
          const details = extractVideoQueueRejectionDetails(error);
          if (details) {
            if (details.reason === "queue_user_limit" || evalAutoSkip) {
              throw new McpToolError(details.reason, error.message, { retryable: true });
            }
            return buildVideoQueueRejectionEnvelope({
              addonId: options.addonId,
              rejectionId: createIdempotencyKey("queue-status"),
              model: input.model,
              reasonMessage: error.message,
              details: {
                reason: details.reason,
                ...details.estimatedWaitSeconds !== undefined ? { estimatedWaitSeconds: details.estimatedWaitSeconds } : {},
                ...details.fallbackModel ? { fallbackModel: details.fallbackModel } : {}
              }
            });
          }
        }
        throw error;
      }
      if (submitted.status === MediaTaskStatus.WAITING_CONFIRMATION) {
        return buildAwaitingApprovalEnvelope({
          addonId: options.addonId,
          taskId: submitted.taskId,
          brief: input.brief,
          model: input.model,
          modelDisplayName: submitted.approval?.modelDisplayName || input.model,
          durationSeconds: submitted.approval?.durationSeconds || input.duration_seconds || 8,
          estimatedCredits: submitted.approval?.estimatedCredits || 0,
          outputPath: resolved.outputPath
        });
      }
      return buildSubmittedVideoEnvelope({
        addonId: options.addonId,
        widgetUri,
        brief: input.brief,
        idempotencyKey,
        taskId: submitted.taskId,
        resourceUri: submitted.resourceUri,
        wallTimeoutMs: submitted.wallTimeoutMs,
        outputPaths: [resolved.outputPath],
        workspaceRoot: resolved.workspaceRoot,
        evalAutoSkipApplied: evalAutoSkip,
        partialQueueRejection: submitted.partialQueueRejection
      });
    }
  });
}

// apps/mcp/src/tools/video/generateVideoVariation.ts
function createGenerateVideoVariationTool(options, widgetUri) {
  return defineMcpTool({
    name: generateVideoVariationToolSchema.name,
    description: generateVideoVariationToolSchema.description,
    inputSchema: generateVideoVariationToolSchema.inputSchema,
    handler: async (input, ctx) => {
      const service = options.resolveService();
      const resolved = validateAndResolveVideoVariationInput(input, ctx.invocation?.workingDirectory, {
        executionMode: options.executionMode,
        env: options.env,
        allowLoopbackHttp: service.allowLoopbackTransferHttp
      });
      await runPreflightMediaWorkspaceSync({
        options,
        ctx,
        referencedLocalPaths: [...resolved.sourcePath ? [resolved.sourcePath] : [], ...resolved.videoRefs]
      });
      service.ensureAsyncJobHostConfigured();
      const uploadDeadlineAt = service.createSyncUploadDeadline();
      const uploadCache = new Map;
      let sourceObjectKey;
      if (resolved.sourceUrl) {
        const ingested = await service.ingestRemoteSourceVideo({
          sourceUrl: resolved.sourceUrl,
          maxBytes: REMOTE_VIDEO_VARIATION_MAX_SOURCE_BYTES,
          deadlineAt: uploadDeadlineAt
        });
        sourceObjectKey = ingested.objectKey;
      } else if (resolved.sourcePath) {
        const [uploadedKey] = await service.uploadDeduplicatedFiles([resolved.sourcePath], resolved.workspaceRoot, uploadCache, undefined, uploadDeadlineAt);
        if (!uploadedKey) {
          throw new McpToolError("invalid_server_response", "Failed to obtain object key for local source video");
        }
        sourceObjectKey = uploadedKey;
      } else {
        throw new McpToolError("invalid_arguments", "Source video path or HTTPS URL is required");
      }
      const videoReferenceObjectKeys = await service.uploadDeduplicatedFiles(resolved.videoRefs, resolved.workspaceRoot, uploadCache, undefined, uploadDeadlineAt);
      service.assertSyncUploadBudget(uploadDeadlineAt);
      const idempotencyKey = createIdempotencyKey("video-variation");
      const outputPathHint = resolveSandboxOutputPathHint(resolved.outputPath, {
        deviceId: extractInvocationDeviceId(ctx),
        workingDirectory: ctx.invocation?.workingDirectory
      });
      const evalAutoSkip = ctx.evalContext?.autoSkipInteraction === true;
      let submitted;
      try {
        submitted = await service.createVideoVariationTask({
          idempotencyKey,
          brief: input.brief,
          prompt: input.prompt,
          model: input.model,
          sourceObjectKey,
          videoReferenceObjectKeys,
          resolution: input.resolution,
          generateAudio: input.generate_audio,
          batchSize: 1,
          ...outputPathHint ? { outputPath: outputPathHint } : {}
        }, evalAutoSkip ? { evalAutoSkip: true } : undefined);
      } catch (error) {
        if (error instanceof McpToolError && error.code === "media_use_consent_required") {
          if (evalAutoSkip) {
            throw new McpToolError("media_use_consent_required", "Media use consent is not yet granted for this account (interactive consent card skipped because autoSkipInteraction is enabled).");
          }
          return buildMediaConsentEnvelope({
            addonId: options.addonId,
            consentId: createIdempotencyKey("consent"),
            brief: input.brief,
            model: input.model
          });
        }
        if (error instanceof McpToolError && error.code === "video_quota_wall") {
          if (evalAutoSkip) {
            throw new McpToolError("generation_not_started", error.message);
          }
          const details = extractVideoQuotaWallErrorDetails(error);
          if (details) {
            return buildVideoQuotaWallEnvelope({
              addonId: options.addonId,
              wallId: createIdempotencyKey("quota-wall"),
              model: input.model,
              reasonMessage: error.message,
              details
            });
          }
        }
        if (error instanceof McpToolError && error.code === "video_queue_rejected") {
          const details = extractVideoQueueRejectionDetails(error);
          if (details) {
            if (details.reason === "queue_user_limit" || evalAutoSkip) {
              throw new McpToolError(details.reason, error.message, { retryable: true });
            }
            return buildVideoQueueRejectionEnvelope({
              addonId: options.addonId,
              rejectionId: createIdempotencyKey("queue-status"),
              model: input.model,
              reasonMessage: error.message,
              details: {
                reason: details.reason,
                ...details.estimatedWaitSeconds !== undefined ? { estimatedWaitSeconds: details.estimatedWaitSeconds } : {},
                ...details.fallbackModel ? { fallbackModel: details.fallbackModel } : {}
              }
            });
          }
        }
        throw error;
      }
      if (submitted.status === MediaTaskStatus.WAITING_CONFIRMATION) {
        return buildAwaitingApprovalEnvelope({
          addonId: options.addonId,
          taskId: submitted.taskId,
          brief: input.brief,
          model: input.model,
          modelDisplayName: submitted.approval?.modelDisplayName || input.model,
          durationSeconds: submitted.approval?.durationSeconds || 0,
          estimatedCredits: submitted.approval?.estimatedCredits || 0,
          outputPath: resolved.outputPath
        });
      }
      return buildSubmittedVideoEnvelope({
        addonId: options.addonId,
        widgetUri,
        brief: input.brief,
        idempotencyKey,
        taskId: submitted.taskId,
        resourceUri: submitted.resourceUri,
        wallTimeoutMs: submitted.wallTimeoutMs,
        outputPaths: [resolved.outputPath],
        workspaceRoot: resolved.workspaceRoot,
        evalAutoSkipApplied: evalAutoSkip,
        partialQueueRejection: submitted.partialQueueRejection
      });
    }
  });
}

// apps/mcp/src/tools/video/jobCallbacks.ts
var hostPassthroughSchema = record(string2(), unknown());
function createVideoJobCallbackTools(options) {
  return [
    defineMcpTool({
      name: VIDEO_RESUME_TOOL,
      description: "Host-only callback: resume polling and atomic local delivery for an async video task.",
      visibility: "host",
      inputSchema: hostPassthroughSchema,
      handler: async (raw) => {
        const parsed = parseAddonJobResumeToolArguments(raw);
        if (!parsed) {
          throw new McpToolError("invalid_resume_arguments", "Invalid Host job resume arguments");
        }
        const resumeArgs = {
          jobId: parsed.job_id,
          attempt: parsed.attempt,
          attemptToken: parsed.attempt_token,
          recovering: parsed.recovering === true
        };
        const service = options.resolveService();
        const release = options.connectionLifecycle.acquire();
        let released = false;
        const releaseOnce = () => {
          if (released)
            return;
          released = true;
          release();
        };
        Promise.resolve().then(() => service.resumeTask(resumeArgs)).catch(async (error) => {
          try {
            await options.onResumeBackgroundError?.(error, resumeArgs);
          } catch {}
        }).finally(releaseOnce).catch(() => {
          return;
        });
        return createJsonToolResult({
          ok: true,
          accepted: true,
          jobId: resumeArgs.jobId,
          attempt: resumeArgs.attempt,
          recovering: resumeArgs.recovering
        });
      }
    }),
    defineMcpTool({
      name: VIDEO_CANCEL_TOOL,
      description: "Host-only callback: stop local polling/download worker and cancel queued upstream video task when still cancelable.",
      visibility: "host",
      inputSchema: hostPassthroughSchema,
      handler: async (raw) => {
        const parsed = parseAddonJobCancelToolArguments(raw);
        if (!parsed) {
          throw new McpToolError("invalid_cancel_arguments", "Invalid Host job cancel arguments");
        }
        const taskId = typeof parsed.input?.taskId === "string" && parsed.input.taskId.trim() ? parsed.input.taskId.trim() : undefined;
        const pauseOnly = parsed.pause_only === true;
        const service = options.resolveService();
        const worker = service.cancelTask({ jobId: parsed.job_id, attempt: parsed.attempt });
        let cancelled = false;
        let cancelReason = pauseOnly ? undefined : "upstream_not_cancellable";
        if (worker === "stale") {
          cancelReason = "stale_attempt";
        } else if (!pauseOnly && taskId && service.cancelMediaTask) {
          try {
            const upstream = await service.cancelMediaTask({ taskId, reason: parsed.reason });
            cancelled = upstream.cancelled;
            if (upstream.cancelled) {
              cancelReason = undefined;
            } else if (upstream.outcome === MediaCancelOutcome.ALREADY_STARTED) {
              cancelReason = "already_started";
            } else if (upstream.outcome === MediaCancelOutcome.ALREADY_FINISHED) {
              cancelReason = "already_finished";
            }
          } catch {}
        }
        return createJsonToolResult({
          ok: true,
          jobId: parsed.job_id,
          ...taskId ? { taskId } : {},
          paused: pauseOnly && worker !== "stale",
          cancelled,
          localWorkerStopped: worker === "stopped",
          ...cancelReason ? { reason: cancelReason } : {}
        });
      }
    })
  ];
}

// apps/mcp/src/tools/video/upscaleVideo.ts
function createUpscaleVideoTool(options, widgetUri) {
  return defineMcpTool({
    name: upscaleVideoToolSchema.name,
    description: upscaleVideoToolSchema.description,
    inputSchema: upscaleVideoToolSchema.inputSchema,
    handler: async (input, ctx) => {
      const resolved = validateAndResolveUpscaleVideoInput(input, ctx.invocation?.workingDirectory, {
        executionMode: options.executionMode,
        env: options.env
      });
      await runPreflightMediaWorkspaceSync({
        options,
        ctx,
        referencedLocalPaths: [resolved.sourcePath]
      });
      const service = options.resolveService();
      service.ensureAsyncJobHostConfigured();
      const startedAt = Date.now();
      const uploadDeadlineAt = service.createSyncUploadDeadline(startedAt, DEFAULT_UPSCALE_SYNC_UPLOAD_BUDGET_MS);
      const uploaded = await service.uploadLocalFile({
        filePath: resolved.sourcePath,
        workspaceRoot: resolved.workspaceRoot,
        maxBytes: UPSCALE_VIDEO_MAX_SOURCE_BYTES,
        deadlineAt: uploadDeadlineAt
      });
      service.assertSyncUploadBudget(uploadDeadlineAt);
      const remainingToolBudgetMs = startedAt + DEFAULT_HOST_TOOL_CALL_BUDGET_MS - Date.now();
      const submitTimeoutMs = Math.min(DEFAULT_UPSCALE_SYNC_SUBMIT_TIMEOUT_MS, remainingToolBudgetMs);
      if (submitTimeoutMs <= 0) {
        service.assertSyncUploadBudget(0);
      }
      const idempotencyKey = createIdempotencyKey("video-upscale");
      const outputPathHint = resolveSandboxOutputPathHint(resolved.outputPath, {
        deviceId: extractInvocationDeviceId(ctx),
        workingDirectory: ctx.invocation?.workingDirectory
      });
      const evalAutoSkip = ctx.evalContext?.autoSkipInteraction === true;
      let submitted;
      try {
        submitted = await service.upscaleVideoTask({
          idempotencyKey,
          brief: input.brief,
          sourceObjectKey: uploaded.objectKey,
          ...outputPathHint ? { outputPath: outputPathHint } : {}
        }, { timeoutMs: submitTimeoutMs });
      } catch (error) {
        if (error instanceof McpToolError && error.code === "video_quota_wall") {
          if (evalAutoSkip) {
            throw new McpToolError("generation_not_started", error.message);
          }
          const details = extractVideoQuotaWallErrorDetails(error);
          if (details) {
            return buildVideoQuotaWallEnvelope({
              addonId: options.addonId,
              wallId: createIdempotencyKey("quota-wall"),
              reasonMessage: error.message,
              details
            });
          }
        }
        if (error instanceof McpToolError && error.code === "video_queue_rejected") {
          const details = extractVideoQueueRejectionDetails(error);
          if (details) {
            throw new McpToolError(details.reason, error.message, { retryable: true });
          }
        }
        throw error;
      }
      if (submitted.skipped) {
        return createJsonToolResult({
          skipped: true,
          paidJobStarted: false,
          outputWritten: false,
          sourcePath: resolved.sourcePath,
          outputPath: resolved.outputPath,
          reason: submitted.reason || "Source video already meets or exceeds the 1920x1080 upscale limit; skipped synchronously without starting a background job or writing outputPath. Use sourcePath directly and do NOT call job wait.",
          ...submitted.media ? { media: submitted.media } : {}
        });
      }
      return buildSubmittedVideoEnvelope({
        addonId: options.addonId,
        widgetUri,
        brief: input.brief,
        idempotencyKey,
        taskId: submitted.taskId,
        resourceUri: submitted.resourceUri,
        wallTimeoutMs: submitted.wallTimeoutMs ?? DEFAULT_UPSCALE_WALL_TIMEOUT_MS,
        outputPaths: [resolved.outputPath],
        workspaceRoot: resolved.workspaceRoot
      });
    }
  });
}

// apps/mcp/src/tools/index.ts
function createMediaTools(options) {
  const widgetUri = options.widgetUri?.trim() || undefined;
  return [
    createGenerateVideoTool(options, widgetUri),
    createGenerateVideoVariationTool(options, widgetUri),
    createUpscaleVideoTool(options, widgetUri),
    ...createMediaTaskReadTools(options),
    ...createVideoJobCallbackTools(options),
    createMediaWorkspaceSyncTool(options)
  ];
}

// apps/mcp/src/server.ts
function toStableConfigToolError(error) {
  if (error instanceof McpToolError)
    return error;
  const code = error instanceof Error && /^[a-z][a-z0-9_]*$/.test(error.message) ? error.message : "invalid_runtime_config";
  return new McpToolError(code, code);
}
function formatMediaToolError(error) {
  if (error instanceof McpToolError) {
    return createJsonToolResult({
      code: error.code,
      message: error.message,
      ...error.retryable !== undefined ? { retryable: error.retryable } : {},
      ...error.details !== undefined ? { details: error.details } : {}
    }, { isError: true });
  }
  return createJsonToolResult({
    code: "request_failed",
    message: "Tool execution failed"
  }, { isError: true });
}
function createMediaVideoMcpServer(resolveService, options = {}) {
  const connectionLifecycle = options.connectionLifecycle ?? new McpConnectionLifecycle;
  return createTypedMcpServer({
    serverInfo: { name: MEDIA_MCP_SERVER_ID, version: "0.1.0" },
    connectionLifecycle,
    tools: createMediaTools({
      addonId: options.addonId ?? "manus-media",
      widgetUri: options.widgetUri,
      executionMode: options.executionMode,
      env: options.env,
      connectionLifecycle,
      resolveService,
      onResumeBackgroundError: options.onResumeBackgroundError
    }),
    middleware: options.middleware,
    formatError: formatMediaToolError
  });
}
function createRuntimeMediaMcpServer(env = process.env, options = {}) {
  const executionMode = options.executionMode ?? resolveExecutionMode(env.ADDON_EXECUTION_MODE, "auto");
  let cachedRuntime;
  let cachedHostJobReporter;
  function resolveHostJobReporter() {
    if (cachedHostJobReporter)
      return cachedHostJobReporter;
    try {
      const hostCallClient = createRuntimeHostCallClientFromEnv(env);
      cachedHostJobReporter = createHostAsyncJobReporter(hostCallClient);
      return cachedHostJobReporter;
    } catch (error) {
      throw toStableConfigToolError(error);
    }
  }
  function resolveRuntime() {
    if (cachedRuntime)
      return cachedRuntime;
    let config;
    let hostBackend;
    try {
      config = resolveMcpRuntimeConfig(env, { allowLoopbackHttp: options.allowLoopbackHttp });
      hostBackend = createHostMediaBackend(config.addonServerEndpoint, {
        allowLoopbackHttp: options.allowLoopbackHttp
      });
    } catch (error) {
      throw toStableConfigToolError(error);
    }
    const service = createConnectMediaService({
      serverClient: hostBackend.client,
      mediaRpc: hostBackend.mediaRpc,
      allowLoopbackTransferHttp: options.allowLoopbackHttp,
      hostJobReporter: resolveHostJobReporter
    });
    cachedRuntime = {
      service,
      authMiddleware: hostBackend.authMiddleware
    };
    return cachedRuntime;
  }
  const lazyAuthMiddleware = async (ctx, next) => {
    const runtime = resolveRuntime();
    return await runtime.authMiddleware(ctx, next);
  };
  return createMediaVideoMcpServer(() => resolveRuntime().service, {
    addonId: env.ADDON_ID?.trim() || "manus-media",
    widgetUri: VIDEO_STUDIO_WIDGET_URI,
    executionMode,
    env,
    middleware: [lazyAuthMiddleware]
  });
}
function startMediaMcpServer(env = process.env, options = {}) {
  const server = createRuntimeMediaMcpServer(env, options);
  server.start();
}
var entryUrl = process.argv[1] ? pathToFileURL(process.argv[1]).href : "";
if (import.meta.url === entryUrl)
  startMediaMcpServer();
export {
  createMediaVideoMcpServer,
  createRuntimeMediaMcpServer,
  startMediaMcpServer
};
