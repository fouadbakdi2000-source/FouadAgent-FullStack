import { createRequire } from "node:module";
var __create = Object.create;
var __getProtoOf = Object.getPrototypeOf;
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toESMCache_node;
var __toESMCache_esm;
var __toESM = (mod, isNodeMode, target) => {
  var canCache = mod != null && typeof mod === "object";
  if (canCache) {
    var cache = isNodeMode ? __toESMCache_node ??= new WeakMap : __toESMCache_esm ??= new WeakMap;
    var cached = cache.get(mod);
    if (cached)
      return cached;
  }
  target = mod != null ? __create(__getProtoOf(mod)) : {};
  const to = isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", { value: mod, enumerable: true }) : target;
  if (mod && typeof mod === "object" || typeof mod === "function") {
    for (let key of __getOwnPropNames(mod))
      if (!__hasOwnProp.call(to, key))
        __defProp(to, key, {
          get: __accessProp.bind(mod, key),
          enumerable: true
        });
  }
  if (canCache)
    cache.set(mod, to);
  return to;
};
var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);
var __require = /* @__PURE__ */ createRequire(import.meta.url);

// node_modules/.pnpm/process-nextick-args@2.0.1/node_modules/process-nextick-args/index.js
var require_process_nextick_args = __commonJS(function(exports, module) {
  if (typeof process === "undefined" || !process.version || process.version.indexOf("v0.") === 0 || process.version.indexOf("v1.") === 0 && process.version.indexOf("v1.8.") !== 0) {
    module.exports = { nextTick };
  } else {
    module.exports = process;
  }
  function nextTick(fn, arg1, arg2, arg3) {
    if (typeof fn !== "function") {
      throw new TypeError('"callback" argument must be a function');
    }
    var len = arguments.length;
    var args, i;
    switch (len) {
      case 0:
      case 1:
        return process.nextTick(fn);
      case 2:
        return process.nextTick(function afterTickOne() {
          fn.call(null, arg1);
        });
      case 3:
        return process.nextTick(function afterTickTwo() {
          fn.call(null, arg1, arg2);
        });
      case 4:
        return process.nextTick(function afterTickThree() {
          fn.call(null, arg1, arg2, arg3);
        });
      default:
        args = new Array(len - 1);
        i = 0;
        while (i < args.length) {
          args[i++] = arguments[i];
        }
        return process.nextTick(function afterTick() {
          fn.apply(null, args);
        });
    }
  }
});

// node_modules/.pnpm/isarray@1.0.0/node_modules/isarray/index.js
var require_isarray = __commonJS(function(exports, module) {
  var toString = {}.toString;
  module.exports = Array.isArray || function(arr) {
    return toString.call(arr) == "[object Array]";
  };
});

// node_modules/.pnpm/safe-buffer@5.1.2/node_modules/safe-buffer/index.js
var require_safe_buffer = __commonJS(function(exports, module) {
  var buffer = __require("buffer");
  var Buffer2 = buffer.Buffer;
  function copyProps(src, dst) {
    for (var key in src) {
      dst[key] = src[key];
    }
  }
  if (Buffer2.from && Buffer2.alloc && Buffer2.allocUnsafe && Buffer2.allocUnsafeSlow) {
    module.exports = buffer;
  } else {
    copyProps(buffer, exports);
    exports.Buffer = SafeBuffer;
  }
  function SafeBuffer(arg, encodingOrOffset, length) {
    return Buffer2(arg, encodingOrOffset, length);
  }
  copyProps(Buffer2, SafeBuffer);
  SafeBuffer.from = function(arg, encodingOrOffset, length) {
    if (typeof arg === "number") {
      throw new TypeError("Argument must not be a number");
    }
    return Buffer2(arg, encodingOrOffset, length);
  };
  SafeBuffer.alloc = function(size, fill, encoding) {
    if (typeof size !== "number") {
      throw new TypeError("Argument must be a number");
    }
    var buf = Buffer2(size);
    if (fill !== undefined) {
      if (typeof encoding === "string") {
        buf.fill(fill, encoding);
      } else {
        buf.fill(fill);
      }
    } else {
      buf.fill(0);
    }
    return buf;
  };
  SafeBuffer.allocUnsafe = function(size) {
    if (typeof size !== "number") {
      throw new TypeError("Argument must be a number");
    }
    return Buffer2(size);
  };
  SafeBuffer.allocUnsafeSlow = function(size) {
    if (typeof size !== "number") {
      throw new TypeError("Argument must be a number");
    }
    return buffer.SlowBuffer(size);
  };
});

// node_modules/.pnpm/core-util-is@1.0.3/node_modules/core-util-is/lib/util.js
var require_util = __commonJS(function(exports) {
  function isArray(arg) {
    if (Array.isArray) {
      return Array.isArray(arg);
    }
    return objectToString(arg) === "[object Array]";
  }
  exports.isArray = isArray;
  function isBoolean(arg) {
    return typeof arg === "boolean";
  }
  exports.isBoolean = isBoolean;
  function isNull(arg) {
    return arg === null;
  }
  exports.isNull = isNull;
  function isNullOrUndefined(arg) {
    return arg == null;
  }
  exports.isNullOrUndefined = isNullOrUndefined;
  function isNumber(arg) {
    return typeof arg === "number";
  }
  exports.isNumber = isNumber;
  function isString(arg) {
    return typeof arg === "string";
  }
  exports.isString = isString;
  function isSymbol(arg) {
    return typeof arg === "symbol";
  }
  exports.isSymbol = isSymbol;
  function isUndefined(arg) {
    return arg === undefined;
  }
  exports.isUndefined = isUndefined;
  function isRegExp(re) {
    return objectToString(re) === "[object RegExp]";
  }
  exports.isRegExp = isRegExp;
  function isObject(arg) {
    return typeof arg === "object" && arg !== null;
  }
  exports.isObject = isObject;
  function isDate(d) {
    return objectToString(d) === "[object Date]";
  }
  exports.isDate = isDate;
  function isError(e) {
    return objectToString(e) === "[object Error]" || e instanceof Error;
  }
  exports.isError = isError;
  function isFunction(arg) {
    return typeof arg === "function";
  }
  exports.isFunction = isFunction;
  function isPrimitive(arg) {
    return arg === null || typeof arg === "boolean" || typeof arg === "number" || typeof arg === "string" || typeof arg === "symbol" || typeof arg === "undefined";
  }
  exports.isPrimitive = isPrimitive;
  exports.isBuffer = __require("buffer").Buffer.isBuffer;
  function objectToString(o) {
    return Object.prototype.toString.call(o);
  }
});

// node_modules/.pnpm/inherits@2.0.4/node_modules/inherits/inherits_browser.js
var require_inherits_browser = __commonJS(function(exports, module) {
  if (typeof Object.create === "function") {
    module.exports = function inherits(ctor, superCtor) {
      if (superCtor) {
        ctor.super_ = superCtor;
        ctor.prototype = Object.create(superCtor.prototype, {
          constructor: {
            value: ctor,
            enumerable: false,
            writable: true,
            configurable: true
          }
        });
      }
    };
  } else {
    module.exports = function inherits(ctor, superCtor) {
      if (superCtor) {
        ctor.super_ = superCtor;
        var TempCtor = function() {};
        TempCtor.prototype = superCtor.prototype;
        ctor.prototype = new TempCtor;
        ctor.prototype.constructor = ctor;
      }
    };
  }
});

// node_modules/.pnpm/inherits@2.0.4/node_modules/inherits/inherits.js
var require_inherits = __commonJS(function(exports, module) {
  try {
    util = __require("util");
    if (typeof util.inherits !== "function")
      throw "";
    module.exports = util.inherits;
  } catch (e) {
    module.exports = require_inherits_browser();
  }
  var util;
});

// node_modules/.pnpm/readable-stream@2.3.8/node_modules/readable-stream/lib/internal/streams/BufferList.js
var require_BufferList = __commonJS(function(exports, module) {
  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  var Buffer2 = require_safe_buffer().Buffer;
  var util = __require("util");
  function copyBuffer(src, target, offset) {
    src.copy(target, offset);
  }
  module.exports = function() {
    function BufferList() {
      _classCallCheck(this, BufferList);
      this.head = null;
      this.tail = null;
      this.length = 0;
    }
    BufferList.prototype.push = function push(v) {
      var entry = { data: v, next: null };
      if (this.length > 0)
        this.tail.next = entry;
      else
        this.head = entry;
      this.tail = entry;
      ++this.length;
    };
    BufferList.prototype.unshift = function unshift(v) {
      var entry = { data: v, next: this.head };
      if (this.length === 0)
        this.tail = entry;
      this.head = entry;
      ++this.length;
    };
    BufferList.prototype.shift = function shift() {
      if (this.length === 0)
        return;
      var ret = this.head.data;
      if (this.length === 1)
        this.head = this.tail = null;
      else
        this.head = this.head.next;
      --this.length;
      return ret;
    };
    BufferList.prototype.clear = function clear() {
      this.head = this.tail = null;
      this.length = 0;
    };
    BufferList.prototype.join = function join(s) {
      if (this.length === 0)
        return "";
      var p = this.head;
      var ret = "" + p.data;
      while (p = p.next) {
        ret += s + p.data;
      }
      return ret;
    };
    BufferList.prototype.concat = function concat(n) {
      if (this.length === 0)
        return Buffer2.alloc(0);
      var ret = Buffer2.allocUnsafe(n >>> 0);
      var p = this.head;
      var i = 0;
      while (p) {
        copyBuffer(p.data, ret, i);
        i += p.data.length;
        p = p.next;
      }
      return ret;
    };
    return BufferList;
  }();
  if (util && util.inspect && util.inspect.custom) {
    module.exports.prototype[util.inspect.custom] = function() {
      var obj = util.inspect({ length: this.length });
      return this.constructor.name + " " + obj;
    };
  }
});

// node_modules/.pnpm/readable-stream@2.3.8/node_modules/readable-stream/lib/internal/streams/destroy.js
var require_destroy = __commonJS(function(exports, module) {
  var pna = require_process_nextick_args();
  function destroy(err, cb) {
    var _this = this;
    var readableDestroyed = this._readableState && this._readableState.destroyed;
    var writableDestroyed = this._writableState && this._writableState.destroyed;
    if (readableDestroyed || writableDestroyed) {
      if (cb) {
        cb(err);
      } else if (err) {
        if (!this._writableState) {
          pna.nextTick(emitErrorNT, this, err);
        } else if (!this._writableState.errorEmitted) {
          this._writableState.errorEmitted = true;
          pna.nextTick(emitErrorNT, this, err);
        }
      }
      return this;
    }
    if (this._readableState) {
      this._readableState.destroyed = true;
    }
    if (this._writableState) {
      this._writableState.destroyed = true;
    }
    this._destroy(err || null, function(err) {
      if (!cb && err) {
        if (!_this._writableState) {
          pna.nextTick(emitErrorNT, _this, err);
        } else if (!_this._writableState.errorEmitted) {
          _this._writableState.errorEmitted = true;
          pna.nextTick(emitErrorNT, _this, err);
        }
      } else if (cb) {
        cb(err);
      }
    });
    return this;
  }
  function undestroy() {
    if (this._readableState) {
      this._readableState.destroyed = false;
      this._readableState.reading = false;
      this._readableState.ended = false;
      this._readableState.endEmitted = false;
    }
    if (this._writableState) {
      this._writableState.destroyed = false;
      this._writableState.ended = false;
      this._writableState.ending = false;
      this._writableState.finalCalled = false;
      this._writableState.prefinished = false;
      this._writableState.finished = false;
      this._writableState.errorEmitted = false;
    }
  }
  function emitErrorNT(self2, err) {
    self2.emit("error", err);
  }
  module.exports = {
    destroy,
    undestroy
  };
});

// node_modules/.pnpm/util-deprecate@1.0.2/node_modules/util-deprecate/node.js
var require_node = __commonJS(function(exports, module) {
  module.exports = __require("util").deprecate;
});

// node_modules/.pnpm/readable-stream@2.3.8/node_modules/readable-stream/lib/_stream_writable.js
var require__stream_writable = __commonJS(function(exports, module) {
  var pna = require_process_nextick_args();
  module.exports = Writable;
  function CorkedRequest(state) {
    var _this = this;
    this.next = null;
    this.entry = null;
    this.finish = function() {
      onCorkedFinish(_this, state);
    };
  }
  var asyncWrite = ["v0.10", "v0.9."].indexOf(process.version.slice(0, 5)) > -1 ? setImmediate : pna.nextTick;
  var Duplex;
  Writable.WritableState = WritableState;
  var util = Object.create(require_util());
  util.inherits = require_inherits();
  var internalUtil = {
    deprecate: require_node()
  };
  var Stream = __require("stream");
  var Buffer2 = require_safe_buffer().Buffer;
  var OurUint8Array = (typeof global !== "undefined" ? global : typeof window !== "undefined" ? window : typeof self !== "undefined" ? self : {}).Uint8Array || function() {};
  function _uint8ArrayToBuffer(chunk) {
    return Buffer2.from(chunk);
  }
  function _isUint8Array(obj) {
    return Buffer2.isBuffer(obj) || obj instanceof OurUint8Array;
  }
  var destroyImpl = require_destroy();
  util.inherits(Writable, Stream);
  function nop() {}
  function WritableState(options, stream) {
    Duplex = Duplex || require__stream_duplex();
    options = options || {};
    var isDuplex = stream instanceof Duplex;
    this.objectMode = !!options.objectMode;
    if (isDuplex)
      this.objectMode = this.objectMode || !!options.writableObjectMode;
    var hwm = options.highWaterMark;
    var writableHwm = options.writableHighWaterMark;
    var defaultHwm = this.objectMode ? 16 : 16 * 1024;
    if (hwm || hwm === 0)
      this.highWaterMark = hwm;
    else if (isDuplex && (writableHwm || writableHwm === 0))
      this.highWaterMark = writableHwm;
    else
      this.highWaterMark = defaultHwm;
    this.highWaterMark = Math.floor(this.highWaterMark);
    this.finalCalled = false;
    this.needDrain = false;
    this.ending = false;
    this.ended = false;
    this.finished = false;
    this.destroyed = false;
    var noDecode = options.decodeStrings === false;
    this.decodeStrings = !noDecode;
    this.defaultEncoding = options.defaultEncoding || "utf8";
    this.length = 0;
    this.writing = false;
    this.corked = 0;
    this.sync = true;
    this.bufferProcessing = false;
    this.onwrite = function(er) {
      onwrite(stream, er);
    };
    this.writecb = null;
    this.writelen = 0;
    this.bufferedRequest = null;
    this.lastBufferedRequest = null;
    this.pendingcb = 0;
    this.prefinished = false;
    this.errorEmitted = false;
    this.bufferedRequestCount = 0;
    this.corkedRequestsFree = new CorkedRequest(this);
  }
  WritableState.prototype.getBuffer = function getBuffer() {
    var current = this.bufferedRequest;
    var out = [];
    while (current) {
      out.push(current);
      current = current.next;
    }
    return out;
  };
  (function() {
    try {
      Object.defineProperty(WritableState.prototype, "buffer", {
        get: internalUtil.deprecate(function() {
          return this.getBuffer();
        }, "_writableState.buffer is deprecated. Use _writableState.getBuffer " + "instead.", "DEP0003")
      });
    } catch (_) {}
  })();
  var realHasInstance;
  if (typeof Symbol === "function" && Symbol.hasInstance && typeof Function.prototype[Symbol.hasInstance] === "function") {
    realHasInstance = Function.prototype[Symbol.hasInstance];
    Object.defineProperty(Writable, Symbol.hasInstance, {
      value: function(object) {
        if (realHasInstance.call(this, object))
          return true;
        if (this !== Writable)
          return false;
        return object && object._writableState instanceof WritableState;
      }
    });
  } else {
    realHasInstance = function(object) {
      return object instanceof this;
    };
  }
  function Writable(options) {
    Duplex = Duplex || require__stream_duplex();
    if (!realHasInstance.call(Writable, this) && !(this instanceof Duplex)) {
      return new Writable(options);
    }
    this._writableState = new WritableState(options, this);
    this.writable = true;
    if (options) {
      if (typeof options.write === "function")
        this._write = options.write;
      if (typeof options.writev === "function")
        this._writev = options.writev;
      if (typeof options.destroy === "function")
        this._destroy = options.destroy;
      if (typeof options.final === "function")
        this._final = options.final;
    }
    Stream.call(this);
  }
  Writable.prototype.pipe = function() {
    this.emit("error", new Error("Cannot pipe, not readable"));
  };
  function writeAfterEnd(stream, cb) {
    var er = new Error("write after end");
    stream.emit("error", er);
    pna.nextTick(cb, er);
  }
  function validChunk(stream, state, chunk, cb) {
    var valid = true;
    var er = false;
    if (chunk === null) {
      er = new TypeError("May not write null values to stream");
    } else if (typeof chunk !== "string" && chunk !== undefined && !state.objectMode) {
      er = new TypeError("Invalid non-string/buffer chunk");
    }
    if (er) {
      stream.emit("error", er);
      pna.nextTick(cb, er);
      valid = false;
    }
    return valid;
  }
  Writable.prototype.write = function(chunk, encoding, cb) {
    var state = this._writableState;
    var ret = false;
    var isBuf = !state.objectMode && _isUint8Array(chunk);
    if (isBuf && !Buffer2.isBuffer(chunk)) {
      chunk = _uint8ArrayToBuffer(chunk);
    }
    if (typeof encoding === "function") {
      cb = encoding;
      encoding = null;
    }
    if (isBuf)
      encoding = "buffer";
    else if (!encoding)
      encoding = state.defaultEncoding;
    if (typeof cb !== "function")
      cb = nop;
    if (state.ended)
      writeAfterEnd(this, cb);
    else if (isBuf || validChunk(this, state, chunk, cb)) {
      state.pendingcb++;
      ret = writeOrBuffer(this, state, isBuf, chunk, encoding, cb);
    }
    return ret;
  };
  Writable.prototype.cork = function() {
    var state = this._writableState;
    state.corked++;
  };
  Writable.prototype.uncork = function() {
    var state = this._writableState;
    if (state.corked) {
      state.corked--;
      if (!state.writing && !state.corked && !state.bufferProcessing && state.bufferedRequest)
        clearBuffer(this, state);
    }
  };
  Writable.prototype.setDefaultEncoding = function setDefaultEncoding(encoding) {
    if (typeof encoding === "string")
      encoding = encoding.toLowerCase();
    if (!(["hex", "utf8", "utf-8", "ascii", "binary", "base64", "ucs2", "ucs-2", "utf16le", "utf-16le", "raw"].indexOf((encoding + "").toLowerCase()) > -1))
      throw new TypeError("Unknown encoding: " + encoding);
    this._writableState.defaultEncoding = encoding;
    return this;
  };
  function decodeChunk(state, chunk, encoding) {
    if (!state.objectMode && state.decodeStrings !== false && typeof chunk === "string") {
      chunk = Buffer2.from(chunk, encoding);
    }
    return chunk;
  }
  Object.defineProperty(Writable.prototype, "writableHighWaterMark", {
    enumerable: false,
    get: function() {
      return this._writableState.highWaterMark;
    }
  });
  function writeOrBuffer(stream, state, isBuf, chunk, encoding, cb) {
    if (!isBuf) {
      var newChunk = decodeChunk(state, chunk, encoding);
      if (chunk !== newChunk) {
        isBuf = true;
        encoding = "buffer";
        chunk = newChunk;
      }
    }
    var len = state.objectMode ? 1 : chunk.length;
    state.length += len;
    var ret = state.length < state.highWaterMark;
    if (!ret)
      state.needDrain = true;
    if (state.writing || state.corked) {
      var last = state.lastBufferedRequest;
      state.lastBufferedRequest = {
        chunk,
        encoding,
        isBuf,
        callback: cb,
        next: null
      };
      if (last) {
        last.next = state.lastBufferedRequest;
      } else {
        state.bufferedRequest = state.lastBufferedRequest;
      }
      state.bufferedRequestCount += 1;
    } else {
      doWrite(stream, state, false, len, chunk, encoding, cb);
    }
    return ret;
  }
  function doWrite(stream, state, writev, len, chunk, encoding, cb) {
    state.writelen = len;
    state.writecb = cb;
    state.writing = true;
    state.sync = true;
    if (writev)
      stream._writev(chunk, state.onwrite);
    else
      stream._write(chunk, encoding, state.onwrite);
    state.sync = false;
  }
  function onwriteError(stream, state, sync, er, cb) {
    --state.pendingcb;
    if (sync) {
      pna.nextTick(cb, er);
      pna.nextTick(finishMaybe, stream, state);
      stream._writableState.errorEmitted = true;
      stream.emit("error", er);
    } else {
      cb(er);
      stream._writableState.errorEmitted = true;
      stream.emit("error", er);
      finishMaybe(stream, state);
    }
  }
  function onwriteStateUpdate(state) {
    state.writing = false;
    state.writecb = null;
    state.length -= state.writelen;
    state.writelen = 0;
  }
  function onwrite(stream, er) {
    var state = stream._writableState;
    var sync = state.sync;
    var cb = state.writecb;
    onwriteStateUpdate(state);
    if (er)
      onwriteError(stream, state, sync, er, cb);
    else {
      var finished = needFinish(state);
      if (!finished && !state.corked && !state.bufferProcessing && state.bufferedRequest) {
        clearBuffer(stream, state);
      }
      if (sync) {
        asyncWrite(afterWrite, stream, state, finished, cb);
      } else {
        afterWrite(stream, state, finished, cb);
      }
    }
  }
  function afterWrite(stream, state, finished, cb) {
    if (!finished)
      onwriteDrain(stream, state);
    state.pendingcb--;
    cb();
    finishMaybe(stream, state);
  }
  function onwriteDrain(stream, state) {
    if (state.length === 0 && state.needDrain) {
      state.needDrain = false;
      stream.emit("drain");
    }
  }
  function clearBuffer(stream, state) {
    state.bufferProcessing = true;
    var entry = state.bufferedRequest;
    if (stream._writev && entry && entry.next) {
      var l = state.bufferedRequestCount;
      var buffer = new Array(l);
      var holder = state.corkedRequestsFree;
      holder.entry = entry;
      var count = 0;
      var allBuffers = true;
      while (entry) {
        buffer[count] = entry;
        if (!entry.isBuf)
          allBuffers = false;
        entry = entry.next;
        count += 1;
      }
      buffer.allBuffers = allBuffers;
      doWrite(stream, state, true, state.length, buffer, "", holder.finish);
      state.pendingcb++;
      state.lastBufferedRequest = null;
      if (holder.next) {
        state.corkedRequestsFree = holder.next;
        holder.next = null;
      } else {
        state.corkedRequestsFree = new CorkedRequest(state);
      }
      state.bufferedRequestCount = 0;
    } else {
      while (entry) {
        var chunk = entry.chunk;
        var encoding = entry.encoding;
        var cb = entry.callback;
        var len = state.objectMode ? 1 : chunk.length;
        doWrite(stream, state, false, len, chunk, encoding, cb);
        entry = entry.next;
        state.bufferedRequestCount--;
        if (state.writing) {
          break;
        }
      }
      if (entry === null)
        state.lastBufferedRequest = null;
    }
    state.bufferedRequest = entry;
    state.bufferProcessing = false;
  }
  Writable.prototype._write = function(chunk, encoding, cb) {
    cb(new Error("_write() is not implemented"));
  };
  Writable.prototype._writev = null;
  Writable.prototype.end = function(chunk, encoding, cb) {
    var state = this._writableState;
    if (typeof chunk === "function") {
      cb = chunk;
      chunk = null;
      encoding = null;
    } else if (typeof encoding === "function") {
      cb = encoding;
      encoding = null;
    }
    if (chunk !== null && chunk !== undefined)
      this.write(chunk, encoding);
    if (state.corked) {
      state.corked = 1;
      this.uncork();
    }
    if (!state.ending)
      endWritable(this, state, cb);
  };
  function needFinish(state) {
    return state.ending && state.length === 0 && state.bufferedRequest === null && !state.finished && !state.writing;
  }
  function callFinal(stream, state) {
    stream._final(function(err) {
      state.pendingcb--;
      if (err) {
        stream.emit("error", err);
      }
      state.prefinished = true;
      stream.emit("prefinish");
      finishMaybe(stream, state);
    });
  }
  function prefinish(stream, state) {
    if (!state.prefinished && !state.finalCalled) {
      if (typeof stream._final === "function") {
        state.pendingcb++;
        state.finalCalled = true;
        pna.nextTick(callFinal, stream, state);
      } else {
        state.prefinished = true;
        stream.emit("prefinish");
      }
    }
  }
  function finishMaybe(stream, state) {
    var need = needFinish(state);
    if (need) {
      prefinish(stream, state);
      if (state.pendingcb === 0) {
        state.finished = true;
        stream.emit("finish");
      }
    }
    return need;
  }
  function endWritable(stream, state, cb) {
    state.ending = true;
    finishMaybe(stream, state);
    if (cb) {
      if (state.finished)
        pna.nextTick(cb);
      else
        stream.once("finish", cb);
    }
    state.ended = true;
    stream.writable = false;
  }
  function onCorkedFinish(corkReq, state, err) {
    var entry = corkReq.entry;
    corkReq.entry = null;
    while (entry) {
      var cb = entry.callback;
      state.pendingcb--;
      cb(err);
      entry = entry.next;
    }
    state.corkedRequestsFree.next = corkReq;
  }
  Object.defineProperty(Writable.prototype, "destroyed", {
    get: function() {
      if (this._writableState === undefined) {
        return false;
      }
      return this._writableState.destroyed;
    },
    set: function(value) {
      if (!this._writableState) {
        return;
      }
      this._writableState.destroyed = value;
    }
  });
  Writable.prototype.destroy = destroyImpl.destroy;
  Writable.prototype._undestroy = destroyImpl.undestroy;
  Writable.prototype._destroy = function(err, cb) {
    this.end();
    cb(err);
  };
});

// node_modules/.pnpm/readable-stream@2.3.8/node_modules/readable-stream/lib/_stream_duplex.js
var require__stream_duplex = __commonJS(function(exports, module) {
  var pna = require_process_nextick_args();
  var objectKeys = Object.keys || function(obj) {
    var keys = [];
    for (var key in obj) {
      keys.push(key);
    }
    return keys;
  };
  module.exports = Duplex;
  var util = Object.create(require_util());
  util.inherits = require_inherits();
  var Readable = require__stream_readable();
  var Writable = require__stream_writable();
  util.inherits(Duplex, Readable);
  {
    keys = objectKeys(Writable.prototype);
    for (v = 0;v < keys.length; v++) {
      method = keys[v];
      if (!Duplex.prototype[method])
        Duplex.prototype[method] = Writable.prototype[method];
    }
  }
  var keys;
  var method;
  var v;
  function Duplex(options) {
    if (!(this instanceof Duplex))
      return new Duplex(options);
    Readable.call(this, options);
    Writable.call(this, options);
    if (options && options.readable === false)
      this.readable = false;
    if (options && options.writable === false)
      this.writable = false;
    this.allowHalfOpen = true;
    if (options && options.allowHalfOpen === false)
      this.allowHalfOpen = false;
    this.once("end", onend);
  }
  Object.defineProperty(Duplex.prototype, "writableHighWaterMark", {
    enumerable: false,
    get: function() {
      return this._writableState.highWaterMark;
    }
  });
  function onend() {
    if (this.allowHalfOpen || this._writableState.ended)
      return;
    pna.nextTick(onEndNT, this);
  }
  function onEndNT(self2) {
    self2.end();
  }
  Object.defineProperty(Duplex.prototype, "destroyed", {
    get: function() {
      if (this._readableState === undefined || this._writableState === undefined) {
        return false;
      }
      return this._readableState.destroyed && this._writableState.destroyed;
    },
    set: function(value) {
      if (this._readableState === undefined || this._writableState === undefined) {
        return;
      }
      this._readableState.destroyed = value;
      this._writableState.destroyed = value;
    }
  });
  Duplex.prototype._destroy = function(err, cb) {
    this.push(null);
    this.end();
    pna.nextTick(cb, err);
  };
});

// node_modules/.pnpm/string_decoder@1.1.1/node_modules/string_decoder/lib/string_decoder.js
var require_string_decoder = __commonJS(function(exports) {
  var Buffer2 = require_safe_buffer().Buffer;
  var isEncoding = Buffer2.isEncoding || function(encoding) {
    encoding = "" + encoding;
    switch (encoding && encoding.toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
      case "raw":
        return true;
      default:
        return false;
    }
  };
  function _normalizeEncoding(enc) {
    if (!enc)
      return "utf8";
    var retried;
    while (true) {
      switch (enc) {
        case "utf8":
        case "utf-8":
          return "utf8";
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return "utf16le";
        case "latin1":
        case "binary":
          return "latin1";
        case "base64":
        case "ascii":
        case "hex":
          return enc;
        default:
          if (retried)
            return;
          enc = ("" + enc).toLowerCase();
          retried = true;
      }
    }
  }
  function normalizeEncoding(enc) {
    var nenc = _normalizeEncoding(enc);
    if (typeof nenc !== "string" && (Buffer2.isEncoding === isEncoding || !isEncoding(enc)))
      throw new Error("Unknown encoding: " + enc);
    return nenc || enc;
  }
  exports.StringDecoder = StringDecoder;
  function StringDecoder(encoding) {
    this.encoding = normalizeEncoding(encoding);
    var nb;
    switch (this.encoding) {
      case "utf16le":
        this.text = utf16Text;
        this.end = utf16End;
        nb = 4;
        break;
      case "utf8":
        this.fillLast = utf8FillLast;
        nb = 4;
        break;
      case "base64":
        this.text = base64Text;
        this.end = base64End;
        nb = 3;
        break;
      default:
        this.write = simpleWrite;
        this.end = simpleEnd;
        return;
    }
    this.lastNeed = 0;
    this.lastTotal = 0;
    this.lastChar = Buffer2.allocUnsafe(nb);
  }
  StringDecoder.prototype.write = function(buf) {
    if (buf.length === 0)
      return "";
    var r;
    var i;
    if (this.lastNeed) {
      r = this.fillLast(buf);
      if (r === undefined)
        return "";
      i = this.lastNeed;
      this.lastNeed = 0;
    } else {
      i = 0;
    }
    if (i < buf.length)
      return r ? r + this.text(buf, i) : this.text(buf, i);
    return r || "";
  };
  StringDecoder.prototype.end = utf8End;
  StringDecoder.prototype.text = utf8Text;
  StringDecoder.prototype.fillLast = function(buf) {
    if (this.lastNeed <= buf.length) {
      buf.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed);
      return this.lastChar.toString(this.encoding, 0, this.lastTotal);
    }
    buf.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, buf.length);
    this.lastNeed -= buf.length;
  };
  function utf8CheckByte(byte) {
    if (byte <= 127)
      return 0;
    else if (byte >> 5 === 6)
      return 2;
    else if (byte >> 4 === 14)
      return 3;
    else if (byte >> 3 === 30)
      return 4;
    return byte >> 6 === 2 ? -1 : -2;
  }
  function utf8CheckIncomplete(self2, buf, i) {
    var j = buf.length - 1;
    if (j < i)
      return 0;
    var nb = utf8CheckByte(buf[j]);
    if (nb >= 0) {
      if (nb > 0)
        self2.lastNeed = nb - 1;
      return nb;
    }
    if (--j < i || nb === -2)
      return 0;
    nb = utf8CheckByte(buf[j]);
    if (nb >= 0) {
      if (nb > 0)
        self2.lastNeed = nb - 2;
      return nb;
    }
    if (--j < i || nb === -2)
      return 0;
    nb = utf8CheckByte(buf[j]);
    if (nb >= 0) {
      if (nb > 0) {
        if (nb === 2)
          nb = 0;
        else
          self2.lastNeed = nb - 3;
      }
      return nb;
    }
    return 0;
  }
  function utf8CheckExtraBytes(self2, buf, p) {
    if ((buf[0] & 192) !== 128) {
      self2.lastNeed = 0;
      return "�";
    }
    if (self2.lastNeed > 1 && buf.length > 1) {
      if ((buf[1] & 192) !== 128) {
        self2.lastNeed = 1;
        return "�";
      }
      if (self2.lastNeed > 2 && buf.length > 2) {
        if ((buf[2] & 192) !== 128) {
          self2.lastNeed = 2;
          return "�";
        }
      }
    }
  }
  function utf8FillLast(buf) {
    var p = this.lastTotal - this.lastNeed;
    var r = utf8CheckExtraBytes(this, buf, p);
    if (r !== undefined)
      return r;
    if (this.lastNeed <= buf.length) {
      buf.copy(this.lastChar, p, 0, this.lastNeed);
      return this.lastChar.toString(this.encoding, 0, this.lastTotal);
    }
    buf.copy(this.lastChar, p, 0, buf.length);
    this.lastNeed -= buf.length;
  }
  function utf8Text(buf, i) {
    var total = utf8CheckIncomplete(this, buf, i);
    if (!this.lastNeed)
      return buf.toString("utf8", i);
    this.lastTotal = total;
    var end = buf.length - (total - this.lastNeed);
    buf.copy(this.lastChar, 0, end);
    return buf.toString("utf8", i, end);
  }
  function utf8End(buf) {
    var r = buf && buf.length ? this.write(buf) : "";
    if (this.lastNeed)
      return r + "�";
    return r;
  }
  function utf16Text(buf, i) {
    if ((buf.length - i) % 2 === 0) {
      var r = buf.toString("utf16le", i);
      if (r) {
        var c = r.charCodeAt(r.length - 1);
        if (c >= 55296 && c <= 56319) {
          this.lastNeed = 2;
          this.lastTotal = 4;
          this.lastChar[0] = buf[buf.length - 2];
          this.lastChar[1] = buf[buf.length - 1];
          return r.slice(0, -1);
        }
      }
      return r;
    }
    this.lastNeed = 1;
    this.lastTotal = 2;
    this.lastChar[0] = buf[buf.length - 1];
    return buf.toString("utf16le", i, buf.length - 1);
  }
  function utf16End(buf) {
    var r = buf && buf.length ? this.write(buf) : "";
    if (this.lastNeed) {
      var end = this.lastTotal - this.lastNeed;
      return r + this.lastChar.toString("utf16le", 0, end);
    }
    return r;
  }
  function base64Text(buf, i) {
    var n = (buf.length - i) % 3;
    if (n === 0)
      return buf.toString("base64", i);
    this.lastNeed = 3 - n;
    this.lastTotal = 3;
    if (n === 1) {
      this.lastChar[0] = buf[buf.length - 1];
    } else {
      this.lastChar[0] = buf[buf.length - 2];
      this.lastChar[1] = buf[buf.length - 1];
    }
    return buf.toString("base64", i, buf.length - n);
  }
  function base64End(buf) {
    var r = buf && buf.length ? this.write(buf) : "";
    if (this.lastNeed)
      return r + this.lastChar.toString("base64", 0, 3 - this.lastNeed);
    return r;
  }
  function simpleWrite(buf) {
    return buf.toString(this.encoding);
  }
  function simpleEnd(buf) {
    return buf && buf.length ? this.write(buf) : "";
  }
});

// node_modules/.pnpm/readable-stream@2.3.8/node_modules/readable-stream/lib/_stream_readable.js
var require__stream_readable = __commonJS(function(exports, module) {
  var pna = require_process_nextick_args();
  module.exports = Readable;
  var isArray = require_isarray();
  var Duplex;
  Readable.ReadableState = ReadableState;
  var EE = __require("events").EventEmitter;
  var EElistenerCount = function(emitter, type) {
    return emitter.listeners(type).length;
  };
  var Stream = __require("stream");
  var Buffer2 = require_safe_buffer().Buffer;
  var OurUint8Array = (typeof global !== "undefined" ? global : typeof window !== "undefined" ? window : typeof self !== "undefined" ? self : {}).Uint8Array || function() {};
  function _uint8ArrayToBuffer(chunk) {
    return Buffer2.from(chunk);
  }
  function _isUint8Array(obj) {
    return Buffer2.isBuffer(obj) || obj instanceof OurUint8Array;
  }
  var util = Object.create(require_util());
  util.inherits = require_inherits();
  var debugUtil = __require("util");
  var debug = undefined;
  if (debugUtil && debugUtil.debuglog) {
    debug = debugUtil.debuglog("stream");
  } else {
    debug = function() {};
  }
  var BufferList = require_BufferList();
  var destroyImpl = require_destroy();
  var StringDecoder;
  util.inherits(Readable, Stream);
  var kProxyEvents = ["error", "close", "destroy", "pause", "resume"];
  function prependListener(emitter, event, fn) {
    if (typeof emitter.prependListener === "function")
      return emitter.prependListener(event, fn);
    if (!emitter._events || !emitter._events[event])
      emitter.on(event, fn);
    else if (isArray(emitter._events[event]))
      emitter._events[event].unshift(fn);
    else
      emitter._events[event] = [fn, emitter._events[event]];
  }
  function ReadableState(options, stream) {
    Duplex = Duplex || require__stream_duplex();
    options = options || {};
    var isDuplex = stream instanceof Duplex;
    this.objectMode = !!options.objectMode;
    if (isDuplex)
      this.objectMode = this.objectMode || !!options.readableObjectMode;
    var hwm = options.highWaterMark;
    var readableHwm = options.readableHighWaterMark;
    var defaultHwm = this.objectMode ? 16 : 16 * 1024;
    if (hwm || hwm === 0)
      this.highWaterMark = hwm;
    else if (isDuplex && (readableHwm || readableHwm === 0))
      this.highWaterMark = readableHwm;
    else
      this.highWaterMark = defaultHwm;
    this.highWaterMark = Math.floor(this.highWaterMark);
    this.buffer = new BufferList;
    this.length = 0;
    this.pipes = null;
    this.pipesCount = 0;
    this.flowing = null;
    this.ended = false;
    this.endEmitted = false;
    this.reading = false;
    this.sync = true;
    this.needReadable = false;
    this.emittedReadable = false;
    this.readableListening = false;
    this.resumeScheduled = false;
    this.destroyed = false;
    this.defaultEncoding = options.defaultEncoding || "utf8";
    this.awaitDrain = 0;
    this.readingMore = false;
    this.decoder = null;
    this.encoding = null;
    if (options.encoding) {
      if (!StringDecoder)
        StringDecoder = require_string_decoder().StringDecoder;
      this.decoder = new StringDecoder(options.encoding);
      this.encoding = options.encoding;
    }
  }
  function Readable(options) {
    Duplex = Duplex || require__stream_duplex();
    if (!(this instanceof Readable))
      return new Readable(options);
    this._readableState = new ReadableState(options, this);
    this.readable = true;
    if (options) {
      if (typeof options.read === "function")
        this._read = options.read;
      if (typeof options.destroy === "function")
        this._destroy = options.destroy;
    }
    Stream.call(this);
  }
  Object.defineProperty(Readable.prototype, "destroyed", {
    get: function() {
      if (this._readableState === undefined) {
        return false;
      }
      return this._readableState.destroyed;
    },
    set: function(value) {
      if (!this._readableState) {
        return;
      }
      this._readableState.destroyed = value;
    }
  });
  Readable.prototype.destroy = destroyImpl.destroy;
  Readable.prototype._undestroy = destroyImpl.undestroy;
  Readable.prototype._destroy = function(err, cb) {
    this.push(null);
    cb(err);
  };
  Readable.prototype.push = function(chunk, encoding) {
    var state = this._readableState;
    var skipChunkCheck;
    if (!state.objectMode) {
      if (typeof chunk === "string") {
        encoding = encoding || state.defaultEncoding;
        if (encoding !== state.encoding) {
          chunk = Buffer2.from(chunk, encoding);
          encoding = "";
        }
        skipChunkCheck = true;
      }
    } else {
      skipChunkCheck = true;
    }
    return readableAddChunk(this, chunk, encoding, false, skipChunkCheck);
  };
  Readable.prototype.unshift = function(chunk) {
    return readableAddChunk(this, chunk, null, true, false);
  };
  function readableAddChunk(stream, chunk, encoding, addToFront, skipChunkCheck) {
    var state = stream._readableState;
    if (chunk === null) {
      state.reading = false;
      onEofChunk(stream, state);
    } else {
      var er;
      if (!skipChunkCheck)
        er = chunkInvalid(state, chunk);
      if (er) {
        stream.emit("error", er);
      } else if (state.objectMode || chunk && chunk.length > 0) {
        if (typeof chunk !== "string" && !state.objectMode && Object.getPrototypeOf(chunk) !== Buffer2.prototype) {
          chunk = _uint8ArrayToBuffer(chunk);
        }
        if (addToFront) {
          if (state.endEmitted)
            stream.emit("error", new Error("stream.unshift() after end event"));
          else
            addChunk(stream, state, chunk, true);
        } else if (state.ended) {
          stream.emit("error", new Error("stream.push() after EOF"));
        } else {
          state.reading = false;
          if (state.decoder && !encoding) {
            chunk = state.decoder.write(chunk);
            if (state.objectMode || chunk.length !== 0)
              addChunk(stream, state, chunk, false);
            else
              maybeReadMore(stream, state);
          } else {
            addChunk(stream, state, chunk, false);
          }
        }
      } else if (!addToFront) {
        state.reading = false;
      }
    }
    return needMoreData(state);
  }
  function addChunk(stream, state, chunk, addToFront) {
    if (state.flowing && state.length === 0 && !state.sync) {
      stream.emit("data", chunk);
      stream.read(0);
    } else {
      state.length += state.objectMode ? 1 : chunk.length;
      if (addToFront)
        state.buffer.unshift(chunk);
      else
        state.buffer.push(chunk);
      if (state.needReadable)
        emitReadable(stream);
    }
    maybeReadMore(stream, state);
  }
  function chunkInvalid(state, chunk) {
    var er;
    if (!_isUint8Array(chunk) && typeof chunk !== "string" && chunk !== undefined && !state.objectMode) {
      er = new TypeError("Invalid non-string/buffer chunk");
    }
    return er;
  }
  function needMoreData(state) {
    return !state.ended && (state.needReadable || state.length < state.highWaterMark || state.length === 0);
  }
  Readable.prototype.isPaused = function() {
    return this._readableState.flowing === false;
  };
  Readable.prototype.setEncoding = function(enc) {
    if (!StringDecoder)
      StringDecoder = require_string_decoder().StringDecoder;
    this._readableState.decoder = new StringDecoder(enc);
    this._readableState.encoding = enc;
    return this;
  };
  var MAX_HWM = 8388608;
  function computeNewHighWaterMark(n) {
    if (n >= MAX_HWM) {
      n = MAX_HWM;
    } else {
      n--;
      n |= n >>> 1;
      n |= n >>> 2;
      n |= n >>> 4;
      n |= n >>> 8;
      n |= n >>> 16;
      n++;
    }
    return n;
  }
  function howMuchToRead(n, state) {
    if (n <= 0 || state.length === 0 && state.ended)
      return 0;
    if (state.objectMode)
      return 1;
    if (n !== n) {
      if (state.flowing && state.length)
        return state.buffer.head.data.length;
      else
        return state.length;
    }
    if (n > state.highWaterMark)
      state.highWaterMark = computeNewHighWaterMark(n);
    if (n <= state.length)
      return n;
    if (!state.ended) {
      state.needReadable = true;
      return 0;
    }
    return state.length;
  }
  Readable.prototype.read = function(n) {
    debug("read", n);
    n = parseInt(n, 10);
    var state = this._readableState;
    var nOrig = n;
    if (n !== 0)
      state.emittedReadable = false;
    if (n === 0 && state.needReadable && (state.length >= state.highWaterMark || state.ended)) {
      debug("read: emitReadable", state.length, state.ended);
      if (state.length === 0 && state.ended)
        endReadable(this);
      else
        emitReadable(this);
      return null;
    }
    n = howMuchToRead(n, state);
    if (n === 0 && state.ended) {
      if (state.length === 0)
        endReadable(this);
      return null;
    }
    var doRead = state.needReadable;
    debug("need readable", doRead);
    if (state.length === 0 || state.length - n < state.highWaterMark) {
      doRead = true;
      debug("length less than watermark", doRead);
    }
    if (state.ended || state.reading) {
      doRead = false;
      debug("reading or ended", doRead);
    } else if (doRead) {
      debug("do read");
      state.reading = true;
      state.sync = true;
      if (state.length === 0)
        state.needReadable = true;
      this._read(state.highWaterMark);
      state.sync = false;
      if (!state.reading)
        n = howMuchToRead(nOrig, state);
    }
    var ret;
    if (n > 0)
      ret = fromList(n, state);
    else
      ret = null;
    if (ret === null) {
      state.needReadable = true;
      n = 0;
    } else {
      state.length -= n;
    }
    if (state.length === 0) {
      if (!state.ended)
        state.needReadable = true;
      if (nOrig !== n && state.ended)
        endReadable(this);
    }
    if (ret !== null)
      this.emit("data", ret);
    return ret;
  };
  function onEofChunk(stream, state) {
    if (state.ended)
      return;
    if (state.decoder) {
      var chunk = state.decoder.end();
      if (chunk && chunk.length) {
        state.buffer.push(chunk);
        state.length += state.objectMode ? 1 : chunk.length;
      }
    }
    state.ended = true;
    emitReadable(stream);
  }
  function emitReadable(stream) {
    var state = stream._readableState;
    state.needReadable = false;
    if (!state.emittedReadable) {
      debug("emitReadable", state.flowing);
      state.emittedReadable = true;
      if (state.sync)
        pna.nextTick(emitReadable_, stream);
      else
        emitReadable_(stream);
    }
  }
  function emitReadable_(stream) {
    debug("emit readable");
    stream.emit("readable");
    flow(stream);
  }
  function maybeReadMore(stream, state) {
    if (!state.readingMore) {
      state.readingMore = true;
      pna.nextTick(maybeReadMore_, stream, state);
    }
  }
  function maybeReadMore_(stream, state) {
    var len = state.length;
    while (!state.reading && !state.flowing && !state.ended && state.length < state.highWaterMark) {
      debug("maybeReadMore read 0");
      stream.read(0);
      if (len === state.length)
        break;
      else
        len = state.length;
    }
    state.readingMore = false;
  }
  Readable.prototype._read = function(n) {
    this.emit("error", new Error("_read() is not implemented"));
  };
  Readable.prototype.pipe = function(dest, pipeOpts) {
    var src = this;
    var state = this._readableState;
    switch (state.pipesCount) {
      case 0:
        state.pipes = dest;
        break;
      case 1:
        state.pipes = [state.pipes, dest];
        break;
      default:
        state.pipes.push(dest);
        break;
    }
    state.pipesCount += 1;
    debug("pipe count=%d opts=%j", state.pipesCount, pipeOpts);
    var doEnd = (!pipeOpts || pipeOpts.end !== false) && dest !== process.stdout && dest !== process.stderr;
    var endFn = doEnd ? onend : unpipe;
    if (state.endEmitted)
      pna.nextTick(endFn);
    else
      src.once("end", endFn);
    dest.on("unpipe", onunpipe);
    function onunpipe(readable, unpipeInfo) {
      debug("onunpipe");
      if (readable === src) {
        if (unpipeInfo && unpipeInfo.hasUnpiped === false) {
          unpipeInfo.hasUnpiped = true;
          cleanup();
        }
      }
    }
    function onend() {
      debug("onend");
      dest.end();
    }
    var ondrain = pipeOnDrain(src);
    dest.on("drain", ondrain);
    var cleanedUp = false;
    function cleanup() {
      debug("cleanup");
      dest.removeListener("close", onclose);
      dest.removeListener("finish", onfinish);
      dest.removeListener("drain", ondrain);
      dest.removeListener("error", onerror);
      dest.removeListener("unpipe", onunpipe);
      src.removeListener("end", onend);
      src.removeListener("end", unpipe);
      src.removeListener("data", ondata);
      cleanedUp = true;
      if (state.awaitDrain && (!dest._writableState || dest._writableState.needDrain))
        ondrain();
    }
    var increasedAwaitDrain = false;
    src.on("data", ondata);
    function ondata(chunk) {
      debug("ondata");
      increasedAwaitDrain = false;
      var ret = dest.write(chunk);
      if (ret === false && !increasedAwaitDrain) {
        if ((state.pipesCount === 1 && state.pipes === dest || state.pipesCount > 1 && indexOf(state.pipes, dest) !== -1) && !cleanedUp) {
          debug("false write response, pause", state.awaitDrain);
          state.awaitDrain++;
          increasedAwaitDrain = true;
        }
        src.pause();
      }
    }
    function onerror(er) {
      debug("onerror", er);
      unpipe();
      dest.removeListener("error", onerror);
      if (EElistenerCount(dest, "error") === 0)
        dest.emit("error", er);
    }
    prependListener(dest, "error", onerror);
    function onclose() {
      dest.removeListener("finish", onfinish);
      unpipe();
    }
    dest.once("close", onclose);
    function onfinish() {
      debug("onfinish");
      dest.removeListener("close", onclose);
      unpipe();
    }
    dest.once("finish", onfinish);
    function unpipe() {
      debug("unpipe");
      src.unpipe(dest);
    }
    dest.emit("pipe", src);
    if (!state.flowing) {
      debug("pipe resume");
      src.resume();
    }
    return dest;
  };
  function pipeOnDrain(src) {
    return function() {
      var state = src._readableState;
      debug("pipeOnDrain", state.awaitDrain);
      if (state.awaitDrain)
        state.awaitDrain--;
      if (state.awaitDrain === 0 && EElistenerCount(src, "data")) {
        state.flowing = true;
        flow(src);
      }
    };
  }
  Readable.prototype.unpipe = function(dest) {
    var state = this._readableState;
    var unpipeInfo = { hasUnpiped: false };
    if (state.pipesCount === 0)
      return this;
    if (state.pipesCount === 1) {
      if (dest && dest !== state.pipes)
        return this;
      if (!dest)
        dest = state.pipes;
      state.pipes = null;
      state.pipesCount = 0;
      state.flowing = false;
      if (dest)
        dest.emit("unpipe", this, unpipeInfo);
      return this;
    }
    if (!dest) {
      var dests = state.pipes;
      var len = state.pipesCount;
      state.pipes = null;
      state.pipesCount = 0;
      state.flowing = false;
      for (var i = 0;i < len; i++) {
        dests[i].emit("unpipe", this, { hasUnpiped: false });
      }
      return this;
    }
    var index = indexOf(state.pipes, dest);
    if (index === -1)
      return this;
    state.pipes.splice(index, 1);
    state.pipesCount -= 1;
    if (state.pipesCount === 1)
      state.pipes = state.pipes[0];
    dest.emit("unpipe", this, unpipeInfo);
    return this;
  };
  Readable.prototype.on = function(ev, fn) {
    var res = Stream.prototype.on.call(this, ev, fn);
    if (ev === "data") {
      if (this._readableState.flowing !== false)
        this.resume();
    } else if (ev === "readable") {
      var state = this._readableState;
      if (!state.endEmitted && !state.readableListening) {
        state.readableListening = state.needReadable = true;
        state.emittedReadable = false;
        if (!state.reading) {
          pna.nextTick(nReadingNextTick, this);
        } else if (state.length) {
          emitReadable(this);
        }
      }
    }
    return res;
  };
  Readable.prototype.addListener = Readable.prototype.on;
  function nReadingNextTick(self2) {
    debug("readable nexttick read 0");
    self2.read(0);
  }
  Readable.prototype.resume = function() {
    var state = this._readableState;
    if (!state.flowing) {
      debug("resume");
      state.flowing = true;
      resume(this, state);
    }
    return this;
  };
  function resume(stream, state) {
    if (!state.resumeScheduled) {
      state.resumeScheduled = true;
      pna.nextTick(resume_, stream, state);
    }
  }
  function resume_(stream, state) {
    if (!state.reading) {
      debug("resume read 0");
      stream.read(0);
    }
    state.resumeScheduled = false;
    state.awaitDrain = 0;
    stream.emit("resume");
    flow(stream);
    if (state.flowing && !state.reading)
      stream.read(0);
  }
  Readable.prototype.pause = function() {
    debug("call pause flowing=%j", this._readableState.flowing);
    if (this._readableState.flowing !== false) {
      debug("pause");
      this._readableState.flowing = false;
      this.emit("pause");
    }
    return this;
  };
  function flow(stream) {
    var state = stream._readableState;
    debug("flow", state.flowing);
    while (state.flowing && stream.read() !== null) {}
  }
  Readable.prototype.wrap = function(stream) {
    var _this = this;
    var state = this._readableState;
    var paused = false;
    stream.on("end", function() {
      debug("wrapped end");
      if (state.decoder && !state.ended) {
        var chunk = state.decoder.end();
        if (chunk && chunk.length)
          _this.push(chunk);
      }
      _this.push(null);
    });
    stream.on("data", function(chunk) {
      debug("wrapped data");
      if (state.decoder)
        chunk = state.decoder.write(chunk);
      if (state.objectMode && (chunk === null || chunk === undefined))
        return;
      else if (!state.objectMode && (!chunk || !chunk.length))
        return;
      var ret = _this.push(chunk);
      if (!ret) {
        paused = true;
        stream.pause();
      }
    });
    for (var i in stream) {
      if (this[i] === undefined && typeof stream[i] === "function") {
        this[i] = function(method) {
          return function() {
            return stream[method].apply(stream, arguments);
          };
        }(i);
      }
    }
    for (var n = 0;n < kProxyEvents.length; n++) {
      stream.on(kProxyEvents[n], this.emit.bind(this, kProxyEvents[n]));
    }
    this._read = function(n) {
      debug("wrapped _read", n);
      if (paused) {
        paused = false;
        stream.resume();
      }
    };
    return this;
  };
  Object.defineProperty(Readable.prototype, "readableHighWaterMark", {
    enumerable: false,
    get: function() {
      return this._readableState.highWaterMark;
    }
  });
  Readable._fromList = fromList;
  function fromList(n, state) {
    if (state.length === 0)
      return null;
    var ret;
    if (state.objectMode)
      ret = state.buffer.shift();
    else if (!n || n >= state.length) {
      if (state.decoder)
        ret = state.buffer.join("");
      else if (state.buffer.length === 1)
        ret = state.buffer.head.data;
      else
        ret = state.buffer.concat(state.length);
      state.buffer.clear();
    } else {
      ret = fromListPartial(n, state.buffer, state.decoder);
    }
    return ret;
  }
  function fromListPartial(n, list, hasStrings) {
    var ret;
    if (n < list.head.data.length) {
      ret = list.head.data.slice(0, n);
      list.head.data = list.head.data.slice(n);
    } else if (n === list.head.data.length) {
      ret = list.shift();
    } else {
      ret = hasStrings ? copyFromBufferString(n, list) : copyFromBuffer(n, list);
    }
    return ret;
  }
  function copyFromBufferString(n, list) {
    var p = list.head;
    var c = 1;
    var ret = p.data;
    n -= ret.length;
    while (p = p.next) {
      var str = p.data;
      var nb = n > str.length ? str.length : n;
      if (nb === str.length)
        ret += str;
      else
        ret += str.slice(0, n);
      n -= nb;
      if (n === 0) {
        if (nb === str.length) {
          ++c;
          if (p.next)
            list.head = p.next;
          else
            list.head = list.tail = null;
        } else {
          list.head = p;
          p.data = str.slice(nb);
        }
        break;
      }
      ++c;
    }
    list.length -= c;
    return ret;
  }
  function copyFromBuffer(n, list) {
    var ret = Buffer2.allocUnsafe(n);
    var p = list.head;
    var c = 1;
    p.data.copy(ret);
    n -= p.data.length;
    while (p = p.next) {
      var buf = p.data;
      var nb = n > buf.length ? buf.length : n;
      buf.copy(ret, ret.length - n, 0, nb);
      n -= nb;
      if (n === 0) {
        if (nb === buf.length) {
          ++c;
          if (p.next)
            list.head = p.next;
          else
            list.head = list.tail = null;
        } else {
          list.head = p;
          p.data = buf.slice(nb);
        }
        break;
      }
      ++c;
    }
    list.length -= c;
    return ret;
  }
  function endReadable(stream) {
    var state = stream._readableState;
    if (state.length > 0)
      throw new Error('"endReadable()" called on non-empty stream');
    if (!state.endEmitted) {
      state.ended = true;
      pna.nextTick(endReadableNT, state, stream);
    }
  }
  function endReadableNT(state, stream) {
    if (!state.endEmitted && state.length === 0) {
      state.endEmitted = true;
      stream.readable = false;
      stream.emit("end");
    }
  }
  function indexOf(xs, x) {
    for (var i = 0, l = xs.length;i < l; i++) {
      if (xs[i] === x)
        return i;
    }
    return -1;
  }
});

// node_modules/.pnpm/readable-stream@2.3.8/node_modules/readable-stream/lib/_stream_transform.js
var require__stream_transform = __commonJS(function(exports, module) {
  module.exports = Transform;
  var Duplex = require__stream_duplex();
  var util = Object.create(require_util());
  util.inherits = require_inherits();
  util.inherits(Transform, Duplex);
  function afterTransform(er, data) {
    var ts = this._transformState;
    ts.transforming = false;
    var cb = ts.writecb;
    if (!cb) {
      return this.emit("error", new Error("write callback called multiple times"));
    }
    ts.writechunk = null;
    ts.writecb = null;
    if (data != null)
      this.push(data);
    cb(er);
    var rs = this._readableState;
    rs.reading = false;
    if (rs.needReadable || rs.length < rs.highWaterMark) {
      this._read(rs.highWaterMark);
    }
  }
  function Transform(options) {
    if (!(this instanceof Transform))
      return new Transform(options);
    Duplex.call(this, options);
    this._transformState = {
      afterTransform: afterTransform.bind(this),
      needTransform: false,
      transforming: false,
      writecb: null,
      writechunk: null,
      writeencoding: null
    };
    this._readableState.needReadable = true;
    this._readableState.sync = false;
    if (options) {
      if (typeof options.transform === "function")
        this._transform = options.transform;
      if (typeof options.flush === "function")
        this._flush = options.flush;
    }
    this.on("prefinish", prefinish);
  }
  function prefinish() {
    var _this = this;
    if (typeof this._flush === "function") {
      this._flush(function(er, data) {
        done(_this, er, data);
      });
    } else {
      done(this, null, null);
    }
  }
  Transform.prototype.push = function(chunk, encoding) {
    this._transformState.needTransform = false;
    return Duplex.prototype.push.call(this, chunk, encoding);
  };
  Transform.prototype._transform = function(chunk, encoding, cb) {
    throw new Error("_transform() is not implemented");
  };
  Transform.prototype._write = function(chunk, encoding, cb) {
    var ts = this._transformState;
    ts.writecb = cb;
    ts.writechunk = chunk;
    ts.writeencoding = encoding;
    if (!ts.transforming) {
      var rs = this._readableState;
      if (ts.needTransform || rs.needReadable || rs.length < rs.highWaterMark)
        this._read(rs.highWaterMark);
    }
  };
  Transform.prototype._read = function(n) {
    var ts = this._transformState;
    if (ts.writechunk !== null && ts.writecb && !ts.transforming) {
      ts.transforming = true;
      this._transform(ts.writechunk, ts.writeencoding, ts.afterTransform);
    } else {
      ts.needTransform = true;
    }
  };
  Transform.prototype._destroy = function(err, cb) {
    var _this2 = this;
    Duplex.prototype._destroy.call(this, err, function(err2) {
      cb(err2);
      _this2.emit("close");
    });
  };
  function done(stream, er, data) {
    if (er)
      return stream.emit("error", er);
    if (data != null)
      stream.push(data);
    if (stream._writableState.length)
      throw new Error("Calling transform done when ws.length != 0");
    if (stream._transformState.transforming)
      throw new Error("Calling transform done when still transforming");
    return stream.push(null);
  }
});

// node_modules/.pnpm/readable-stream@2.3.8/node_modules/readable-stream/lib/_stream_passthrough.js
var require__stream_passthrough = __commonJS(function(exports, module) {
  module.exports = PassThrough;
  var Transform = require__stream_transform();
  var util = Object.create(require_util());
  util.inherits = require_inherits();
  util.inherits(PassThrough, Transform);
  function PassThrough(options) {
    if (!(this instanceof PassThrough))
      return new PassThrough(options);
    Transform.call(this, options);
  }
  PassThrough.prototype._transform = function(chunk, encoding, cb) {
    cb(null, chunk);
  };
});

// node_modules/.pnpm/readable-stream@2.3.8/node_modules/readable-stream/readable.js
var require_readable = __commonJS(function(exports, module) {
  var Stream = __require("stream");
  if (process.env.READABLE_STREAM === "disable" && Stream) {
    module.exports = Stream;
    exports = module.exports = Stream.Readable;
    exports.Readable = Stream.Readable;
    exports.Writable = Stream.Writable;
    exports.Duplex = Stream.Duplex;
    exports.Transform = Stream.Transform;
    exports.PassThrough = Stream.PassThrough;
    exports.Stream = Stream;
  } else {
    exports = module.exports = require__stream_readable();
    exports.Stream = Stream || exports;
    exports.Readable = exports;
    exports.Writable = require__stream_writable();
    exports.Duplex = require__stream_duplex();
    exports.Transform = require__stream_transform();
    exports.PassThrough = require__stream_passthrough();
  }
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/support.js
var require_support = __commonJS(function(exports) {
  exports.base64 = true;
  exports.array = true;
  exports.string = true;
  exports.arraybuffer = typeof ArrayBuffer !== "undefined" && typeof Uint8Array !== "undefined";
  exports.nodebuffer = typeof Buffer !== "undefined";
  exports.uint8array = typeof Uint8Array !== "undefined";
  if (typeof ArrayBuffer === "undefined") {
    exports.blob = false;
  } else {
    buffer = new ArrayBuffer(0);
    try {
      exports.blob = new Blob([buffer], {
        type: "application/zip"
      }).size === 0;
    } catch (e) {
      try {
        Builder = self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder;
        builder = new Builder;
        builder.append(buffer);
        exports.blob = builder.getBlob("application/zip").size === 0;
      } catch (e) {
        exports.blob = false;
      }
    }
  }
  var buffer;
  var Builder;
  var builder;
  try {
    exports.nodestream = !!require_readable().Readable;
  } catch (e) {
    exports.nodestream = false;
  }
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/base64.js
var require_base64 = __commonJS(function(exports) {
  var utils = require_utils();
  var support = require_support();
  var _keyStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  exports.encode = function(input) {
    var output = [];
    var chr1, chr2, chr3, enc1, enc2, enc3, enc4;
    var i = 0, len = input.length, remainingBytes = len;
    var isArray = utils.getTypeOf(input) !== "string";
    while (i < input.length) {
      remainingBytes = len - i;
      if (!isArray) {
        chr1 = input.charCodeAt(i++);
        chr2 = i < len ? input.charCodeAt(i++) : 0;
        chr3 = i < len ? input.charCodeAt(i++) : 0;
      } else {
        chr1 = input[i++];
        chr2 = i < len ? input[i++] : 0;
        chr3 = i < len ? input[i++] : 0;
      }
      enc1 = chr1 >> 2;
      enc2 = (chr1 & 3) << 4 | chr2 >> 4;
      enc3 = remainingBytes > 1 ? (chr2 & 15) << 2 | chr3 >> 6 : 64;
      enc4 = remainingBytes > 2 ? chr3 & 63 : 64;
      output.push(_keyStr.charAt(enc1) + _keyStr.charAt(enc2) + _keyStr.charAt(enc3) + _keyStr.charAt(enc4));
    }
    return output.join("");
  };
  exports.decode = function(input) {
    var chr1, chr2, chr3;
    var enc1, enc2, enc3, enc4;
    var i = 0, resultIndex = 0;
    var dataUrlPrefix = "data:";
    if (input.substr(0, dataUrlPrefix.length) === dataUrlPrefix) {
      throw new Error("Invalid base64 input, it looks like a data url.");
    }
    input = input.replace(/[^A-Za-z0-9+/=]/g, "");
    var totalLength = input.length * 3 / 4;
    if (input.charAt(input.length - 1) === _keyStr.charAt(64)) {
      totalLength--;
    }
    if (input.charAt(input.length - 2) === _keyStr.charAt(64)) {
      totalLength--;
    }
    if (totalLength % 1 !== 0) {
      throw new Error("Invalid base64 input, bad content length.");
    }
    var output;
    if (support.uint8array) {
      output = new Uint8Array(totalLength | 0);
    } else {
      output = new Array(totalLength | 0);
    }
    while (i < input.length) {
      enc1 = _keyStr.indexOf(input.charAt(i++));
      enc2 = _keyStr.indexOf(input.charAt(i++));
      enc3 = _keyStr.indexOf(input.charAt(i++));
      enc4 = _keyStr.indexOf(input.charAt(i++));
      chr1 = enc1 << 2 | enc2 >> 4;
      chr2 = (enc2 & 15) << 4 | enc3 >> 2;
      chr3 = (enc3 & 3) << 6 | enc4;
      output[resultIndex++] = chr1;
      if (enc3 !== 64) {
        output[resultIndex++] = chr2;
      }
      if (enc4 !== 64) {
        output[resultIndex++] = chr3;
      }
    }
    return output;
  };
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/nodejsUtils.js
var require_nodejsUtils = __commonJS(function(exports, module) {
  module.exports = {
    isNode: typeof Buffer !== "undefined",
    newBufferFrom: function(data, encoding) {
      if (Buffer.from && Buffer.from !== Uint8Array.from) {
        return Buffer.from(data, encoding);
      } else {
        if (typeof data === "number") {
          throw new Error('The "data" argument must not be a number');
        }
        return new Buffer(data, encoding);
      }
    },
    allocBuffer: function(size) {
      if (Buffer.alloc) {
        return Buffer.alloc(size);
      } else {
        var buf = new Buffer(size);
        buf.fill(0);
        return buf;
      }
    },
    isBuffer: function(b) {
      return Buffer.isBuffer(b);
    },
    isStream: function(obj) {
      return obj && typeof obj.on === "function" && typeof obj.pause === "function" && typeof obj.resume === "function";
    }
  };
});

// node_modules/.pnpm/immediate@3.0.6/node_modules/immediate/lib/index.js
var require_lib = __commonJS(function(exports, module) {
  var Mutation = global.MutationObserver || global.WebKitMutationObserver;
  var scheduleDrain;
  if (false) {} else {
    scheduleDrain = function() {
      process.nextTick(nextTick);
    };
  }
  var called;
  var observer;
  var element;
  var channel;
  var draining;
  var queue = [];
  function nextTick() {
    draining = true;
    var i, oldQueue;
    var len = queue.length;
    while (len) {
      oldQueue = queue;
      queue = [];
      i = -1;
      while (++i < len) {
        oldQueue[i]();
      }
      len = queue.length;
    }
    draining = false;
  }
  module.exports = immediate;
  function immediate(task) {
    if (queue.push(task) === 1 && !draining) {
      scheduleDrain();
    }
  }
});

// node_modules/.pnpm/lie@3.3.0/node_modules/lie/lib/index.js
var require_lib2 = __commonJS(function(exports, module) {
  var immediate = require_lib();
  function INTERNAL() {}
  var handlers = {};
  var REJECTED = ["REJECTED"];
  var FULFILLED = ["FULFILLED"];
  var PENDING = ["PENDING"];
  if (true) {
    UNHANDLED = ["UNHANDLED"];
  }
  var UNHANDLED;
  module.exports = Promise2;
  function Promise2(resolver) {
    if (typeof resolver !== "function") {
      throw new TypeError("resolver must be a function");
    }
    this.state = PENDING;
    this.queue = [];
    this.outcome = undefined;
    if (true) {
      this.handled = UNHANDLED;
    }
    if (resolver !== INTERNAL) {
      safelyResolveThenable(this, resolver);
    }
  }
  Promise2.prototype.finally = function(callback) {
    if (typeof callback !== "function") {
      return this;
    }
    var p = this.constructor;
    return this.then(resolve, reject);
    function resolve(value) {
      function yes() {
        return value;
      }
      return p.resolve(callback()).then(yes);
    }
    function reject(reason) {
      function no() {
        throw reason;
      }
      return p.resolve(callback()).then(no);
    }
  };
  Promise2.prototype.catch = function(onRejected) {
    return this.then(null, onRejected);
  };
  Promise2.prototype.then = function(onFulfilled, onRejected) {
    if (typeof onFulfilled !== "function" && this.state === FULFILLED || typeof onRejected !== "function" && this.state === REJECTED) {
      return this;
    }
    var promise = new this.constructor(INTERNAL);
    if (true) {
      if (this.handled === UNHANDLED) {
        this.handled = null;
      }
    }
    if (this.state !== PENDING) {
      var resolver = this.state === FULFILLED ? onFulfilled : onRejected;
      unwrap(promise, resolver, this.outcome);
    } else {
      this.queue.push(new QueueItem(promise, onFulfilled, onRejected));
    }
    return promise;
  };
  function QueueItem(promise, onFulfilled, onRejected) {
    this.promise = promise;
    if (typeof onFulfilled === "function") {
      this.onFulfilled = onFulfilled;
      this.callFulfilled = this.otherCallFulfilled;
    }
    if (typeof onRejected === "function") {
      this.onRejected = onRejected;
      this.callRejected = this.otherCallRejected;
    }
  }
  QueueItem.prototype.callFulfilled = function(value) {
    handlers.resolve(this.promise, value);
  };
  QueueItem.prototype.otherCallFulfilled = function(value) {
    unwrap(this.promise, this.onFulfilled, value);
  };
  QueueItem.prototype.callRejected = function(value) {
    handlers.reject(this.promise, value);
  };
  QueueItem.prototype.otherCallRejected = function(value) {
    unwrap(this.promise, this.onRejected, value);
  };
  function unwrap(promise, func, value) {
    immediate(function() {
      var returnValue;
      try {
        returnValue = func(value);
      } catch (e) {
        return handlers.reject(promise, e);
      }
      if (returnValue === promise) {
        handlers.reject(promise, new TypeError("Cannot resolve promise with itself"));
      } else {
        handlers.resolve(promise, returnValue);
      }
    });
  }
  handlers.resolve = function(self2, value) {
    var result = tryCatch(getThen, value);
    if (result.status === "error") {
      return handlers.reject(self2, result.value);
    }
    var thenable = result.value;
    if (thenable) {
      safelyResolveThenable(self2, thenable);
    } else {
      self2.state = FULFILLED;
      self2.outcome = value;
      var i = -1;
      var len = self2.queue.length;
      while (++i < len) {
        self2.queue[i].callFulfilled(value);
      }
    }
    return self2;
  };
  handlers.reject = function(self2, error) {
    self2.state = REJECTED;
    self2.outcome = error;
    if (true) {
      if (self2.handled === UNHANDLED) {
        immediate(function() {
          if (self2.handled === UNHANDLED) {
            process.emit("unhandledRejection", error, self2);
          }
        });
      }
    }
    var i = -1;
    var len = self2.queue.length;
    while (++i < len) {
      self2.queue[i].callRejected(error);
    }
    return self2;
  };
  function getThen(obj) {
    var then = obj && obj.then;
    if (obj && (typeof obj === "object" || typeof obj === "function") && typeof then === "function") {
      return function appyThen() {
        then.apply(obj, arguments);
      };
    }
  }
  function safelyResolveThenable(self2, thenable) {
    var called = false;
    function onError(value) {
      if (called) {
        return;
      }
      called = true;
      handlers.reject(self2, value);
    }
    function onSuccess(value) {
      if (called) {
        return;
      }
      called = true;
      handlers.resolve(self2, value);
    }
    function tryToUnwrap() {
      thenable(onSuccess, onError);
    }
    var result = tryCatch(tryToUnwrap);
    if (result.status === "error") {
      onError(result.value);
    }
  }
  function tryCatch(func, value) {
    var out = {};
    try {
      out.value = func(value);
      out.status = "success";
    } catch (e) {
      out.status = "error";
      out.value = e;
    }
    return out;
  }
  Promise2.resolve = resolve;
  function resolve(value) {
    if (value instanceof this) {
      return value;
    }
    return handlers.resolve(new this(INTERNAL), value);
  }
  Promise2.reject = reject;
  function reject(reason) {
    var promise = new this(INTERNAL);
    return handlers.reject(promise, reason);
  }
  Promise2.all = all;
  function all(iterable) {
    var self2 = this;
    if (Object.prototype.toString.call(iterable) !== "[object Array]") {
      return this.reject(new TypeError("must be an array"));
    }
    var len = iterable.length;
    var called = false;
    if (!len) {
      return this.resolve([]);
    }
    var values = new Array(len);
    var resolved = 0;
    var i = -1;
    var promise = new this(INTERNAL);
    while (++i < len) {
      allResolver(iterable[i], i);
    }
    return promise;
    function allResolver(value, i) {
      self2.resolve(value).then(resolveFromAll, function(error) {
        if (!called) {
          called = true;
          handlers.reject(promise, error);
        }
      });
      function resolveFromAll(outValue) {
        values[i] = outValue;
        if (++resolved === len && !called) {
          called = true;
          handlers.resolve(promise, values);
        }
      }
    }
  }
  Promise2.race = race;
  function race(iterable) {
    var self2 = this;
    if (Object.prototype.toString.call(iterable) !== "[object Array]") {
      return this.reject(new TypeError("must be an array"));
    }
    var len = iterable.length;
    var called = false;
    if (!len) {
      return this.resolve([]);
    }
    var i = -1;
    var promise = new this(INTERNAL);
    while (++i < len) {
      resolver(iterable[i]);
    }
    return promise;
    function resolver(value) {
      self2.resolve(value).then(function(response) {
        if (!called) {
          called = true;
          handlers.resolve(promise, response);
        }
      }, function(error) {
        if (!called) {
          called = true;
          handlers.reject(promise, error);
        }
      });
    }
  }
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/external.js
var require_external = __commonJS(function(exports, module) {
  var ES6Promise = null;
  if (typeof Promise !== "undefined") {
    ES6Promise = Promise;
  } else {
    ES6Promise = require_lib2();
  }
  module.exports = {
    Promise: ES6Promise
  };
});

// node_modules/.pnpm/setimmediate@1.0.5/node_modules/setimmediate/setImmediate.js
var require_setImmediate = __commonJS(function(exports) {
  (function(global2, undefined2) {
    if (global2.setImmediate) {
      return;
    }
    var nextHandle = 1;
    var tasksByHandle = {};
    var currentlyRunningATask = false;
    var doc = global2.document;
    var registerImmediate;
    function setImmediate2(callback) {
      if (typeof callback !== "function") {
        callback = new Function("" + callback);
      }
      var args = new Array(arguments.length - 1);
      for (var i = 0;i < args.length; i++) {
        args[i] = arguments[i + 1];
      }
      var task = { callback, args };
      tasksByHandle[nextHandle] = task;
      registerImmediate(nextHandle);
      return nextHandle++;
    }
    function clearImmediate(handle) {
      delete tasksByHandle[handle];
    }
    function run(task) {
      var callback = task.callback;
      var args = task.args;
      switch (args.length) {
        case 0:
          callback();
          break;
        case 1:
          callback(args[0]);
          break;
        case 2:
          callback(args[0], args[1]);
          break;
        case 3:
          callback(args[0], args[1], args[2]);
          break;
        default:
          callback.apply(undefined2, args);
          break;
      }
    }
    function runIfPresent(handle) {
      if (currentlyRunningATask) {
        setTimeout(runIfPresent, 0, handle);
      } else {
        var task = tasksByHandle[handle];
        if (task) {
          currentlyRunningATask = true;
          try {
            run(task);
          } finally {
            clearImmediate(handle);
            currentlyRunningATask = false;
          }
        }
      }
    }
    function installNextTickImplementation() {
      registerImmediate = function(handle) {
        process.nextTick(function() {
          runIfPresent(handle);
        });
      };
    }
    function canUsePostMessage() {
      if (global2.postMessage && !global2.importScripts) {
        var postMessageIsAsynchronous = true;
        var oldOnMessage = global2.onmessage;
        global2.onmessage = function() {
          postMessageIsAsynchronous = false;
        };
        global2.postMessage("", "*");
        global2.onmessage = oldOnMessage;
        return postMessageIsAsynchronous;
      }
    }
    function installPostMessageImplementation() {
      var messagePrefix = "setImmediate$" + Math.random() + "$";
      var onGlobalMessage = function(event) {
        if (event.source === global2 && typeof event.data === "string" && event.data.indexOf(messagePrefix) === 0) {
          runIfPresent(+event.data.slice(messagePrefix.length));
        }
      };
      if (global2.addEventListener) {
        global2.addEventListener("message", onGlobalMessage, false);
      } else {
        global2.attachEvent("onmessage", onGlobalMessage);
      }
      registerImmediate = function(handle) {
        global2.postMessage(messagePrefix + handle, "*");
      };
    }
    function installMessageChannelImplementation() {
      var channel = new MessageChannel;
      channel.port1.onmessage = function(event) {
        var handle = event.data;
        runIfPresent(handle);
      };
      registerImmediate = function(handle) {
        channel.port2.postMessage(handle);
      };
    }
    function installReadyStateChangeImplementation() {
      var html = doc.documentElement;
      registerImmediate = function(handle) {
        var script = doc.createElement("script");
        script.onreadystatechange = function() {
          runIfPresent(handle);
          script.onreadystatechange = null;
          html.removeChild(script);
          script = null;
        };
        html.appendChild(script);
      };
    }
    function installSetTimeoutImplementation() {
      registerImmediate = function(handle) {
        setTimeout(runIfPresent, 0, handle);
      };
    }
    var attachTo = Object.getPrototypeOf && Object.getPrototypeOf(global2);
    attachTo = attachTo && attachTo.setTimeout ? attachTo : global2;
    if ({}.toString.call(global2.process) === "[object process]") {
      installNextTickImplementation();
    } else if (canUsePostMessage()) {
      installPostMessageImplementation();
    } else if (global2.MessageChannel) {
      installMessageChannelImplementation();
    } else if (doc && "onreadystatechange" in doc.createElement("script")) {
      installReadyStateChangeImplementation();
    } else {
      installSetTimeoutImplementation();
    }
    attachTo.setImmediate = setImmediate2;
    attachTo.clearImmediate = clearImmediate;
  })(typeof self === "undefined" ? typeof global === "undefined" ? exports : global : self);
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/utils.js
var require_utils = __commonJS(function(exports) {
  var support = require_support();
  var base64 = require_base64();
  var nodejsUtils = require_nodejsUtils();
  var external = require_external();
  require_setImmediate();
  function string2binary(str) {
    var result = null;
    if (support.uint8array) {
      result = new Uint8Array(str.length);
    } else {
      result = new Array(str.length);
    }
    return stringToArrayLike(str, result);
  }
  exports.newBlob = function(part, type) {
    exports.checkSupport("blob");
    try {
      return new Blob([part], {
        type
      });
    } catch (e) {
      try {
        var Builder = self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder;
        var builder = new Builder;
        builder.append(part);
        return builder.getBlob(type);
      } catch (e) {
        throw new Error("Bug : can't construct the Blob.");
      }
    }
  };
  function identity(input) {
    return input;
  }
  function stringToArrayLike(str, array) {
    for (var i = 0;i < str.length; ++i) {
      array[i] = str.charCodeAt(i) & 255;
    }
    return array;
  }
  var arrayToStringHelper = {
    stringifyByChunk: function(array, type, chunk) {
      var result = [], k = 0, len = array.length;
      if (len <= chunk) {
        return String.fromCharCode.apply(null, array);
      }
      while (k < len) {
        if (type === "array" || type === "nodebuffer") {
          result.push(String.fromCharCode.apply(null, array.slice(k, Math.min(k + chunk, len))));
        } else {
          result.push(String.fromCharCode.apply(null, array.subarray(k, Math.min(k + chunk, len))));
        }
        k += chunk;
      }
      return result.join("");
    },
    stringifyByChar: function(array) {
      var resultStr = "";
      for (var i = 0;i < array.length; i++) {
        resultStr += String.fromCharCode(array[i]);
      }
      return resultStr;
    },
    applyCanBeUsed: {
      uint8array: function() {
        try {
          return support.uint8array && String.fromCharCode.apply(null, new Uint8Array(1)).length === 1;
        } catch (e) {
          return false;
        }
      }(),
      nodebuffer: function() {
        try {
          return support.nodebuffer && String.fromCharCode.apply(null, nodejsUtils.allocBuffer(1)).length === 1;
        } catch (e) {
          return false;
        }
      }()
    }
  };
  function arrayLikeToString(array) {
    var chunk = 65536, type = exports.getTypeOf(array), canUseApply = true;
    if (type === "uint8array") {
      canUseApply = arrayToStringHelper.applyCanBeUsed.uint8array;
    } else if (type === "nodebuffer") {
      canUseApply = arrayToStringHelper.applyCanBeUsed.nodebuffer;
    }
    if (canUseApply) {
      while (chunk > 1) {
        try {
          return arrayToStringHelper.stringifyByChunk(array, type, chunk);
        } catch (e) {
          chunk = Math.floor(chunk / 2);
        }
      }
    }
    return arrayToStringHelper.stringifyByChar(array);
  }
  exports.applyFromCharCode = arrayLikeToString;
  function arrayLikeToArrayLike(arrayFrom, arrayTo) {
    for (var i = 0;i < arrayFrom.length; i++) {
      arrayTo[i] = arrayFrom[i];
    }
    return arrayTo;
  }
  var transform = {};
  transform["string"] = {
    string: identity,
    array: function(input) {
      return stringToArrayLike(input, new Array(input.length));
    },
    arraybuffer: function(input) {
      return transform["string"]["uint8array"](input).buffer;
    },
    uint8array: function(input) {
      return stringToArrayLike(input, new Uint8Array(input.length));
    },
    nodebuffer: function(input) {
      return stringToArrayLike(input, nodejsUtils.allocBuffer(input.length));
    }
  };
  transform["array"] = {
    string: arrayLikeToString,
    array: identity,
    arraybuffer: function(input) {
      return new Uint8Array(input).buffer;
    },
    uint8array: function(input) {
      return new Uint8Array(input);
    },
    nodebuffer: function(input) {
      return nodejsUtils.newBufferFrom(input);
    }
  };
  transform["arraybuffer"] = {
    string: function(input) {
      return arrayLikeToString(new Uint8Array(input));
    },
    array: function(input) {
      return arrayLikeToArrayLike(new Uint8Array(input), new Array(input.byteLength));
    },
    arraybuffer: identity,
    uint8array: function(input) {
      return new Uint8Array(input);
    },
    nodebuffer: function(input) {
      return nodejsUtils.newBufferFrom(new Uint8Array(input));
    }
  };
  transform["uint8array"] = {
    string: arrayLikeToString,
    array: function(input) {
      return arrayLikeToArrayLike(input, new Array(input.length));
    },
    arraybuffer: function(input) {
      return input.buffer;
    },
    uint8array: identity,
    nodebuffer: function(input) {
      return nodejsUtils.newBufferFrom(input);
    }
  };
  transform["nodebuffer"] = {
    string: arrayLikeToString,
    array: function(input) {
      return arrayLikeToArrayLike(input, new Array(input.length));
    },
    arraybuffer: function(input) {
      return transform["nodebuffer"]["uint8array"](input).buffer;
    },
    uint8array: function(input) {
      return arrayLikeToArrayLike(input, new Uint8Array(input.length));
    },
    nodebuffer: identity
  };
  exports.transformTo = function(outputType, input) {
    if (!input) {
      input = "";
    }
    if (!outputType) {
      return input;
    }
    exports.checkSupport(outputType);
    var inputType = exports.getTypeOf(input);
    var result = transform[inputType][outputType](input);
    return result;
  };
  exports.resolve = function(path) {
    var parts = path.split("/");
    var result = [];
    for (var index = 0;index < parts.length; index++) {
      var part = parts[index];
      if (part === "." || part === "" && index !== 0 && index !== parts.length - 1) {
        continue;
      } else if (part === "..") {
        result.pop();
      } else {
        result.push(part);
      }
    }
    return result.join("/");
  };
  exports.getTypeOf = function(input) {
    if (typeof input === "string") {
      return "string";
    }
    if (Object.prototype.toString.call(input) === "[object Array]") {
      return "array";
    }
    if (support.nodebuffer && nodejsUtils.isBuffer(input)) {
      return "nodebuffer";
    }
    if (support.uint8array && input instanceof Uint8Array) {
      return "uint8array";
    }
    if (support.arraybuffer && input instanceof ArrayBuffer) {
      return "arraybuffer";
    }
  };
  exports.checkSupport = function(type) {
    var supported = support[type.toLowerCase()];
    if (!supported) {
      throw new Error(type + " is not supported by this platform");
    }
  };
  exports.MAX_VALUE_16BITS = 65535;
  exports.MAX_VALUE_32BITS = -1;
  exports.pretty = function(str) {
    var res = "", code, i;
    for (i = 0;i < (str || "").length; i++) {
      code = str.charCodeAt(i);
      res += "\\x" + (code < 16 ? "0" : "") + code.toString(16).toUpperCase();
    }
    return res;
  };
  exports.delay = function(callback, args, self2) {
    setImmediate(function() {
      callback.apply(self2 || null, args || []);
    });
  };
  exports.inherits = function(ctor, superCtor) {
    var Obj = function() {};
    Obj.prototype = superCtor.prototype;
    ctor.prototype = new Obj;
  };
  exports.extend = function() {
    var result = {}, i, attr;
    for (i = 0;i < arguments.length; i++) {
      for (attr in arguments[i]) {
        if (Object.prototype.hasOwnProperty.call(arguments[i], attr) && typeof result[attr] === "undefined") {
          result[attr] = arguments[i][attr];
        }
      }
    }
    return result;
  };
  exports.prepareContent = function(name, inputData, isBinary, isOptimizedBinaryString, isBase64) {
    var promise = external.Promise.resolve(inputData).then(function(data) {
      var isBlob = support.blob && (data instanceof Blob || ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(data)) !== -1);
      if (isBlob && typeof FileReader !== "undefined") {
        return new external.Promise(function(resolve, reject) {
          var reader = new FileReader;
          reader.onload = function(e) {
            resolve(e.target.result);
          };
          reader.onerror = function(e) {
            reject(e.target.error);
          };
          reader.readAsArrayBuffer(data);
        });
      } else {
        return data;
      }
    });
    return promise.then(function(data) {
      var dataType = exports.getTypeOf(data);
      if (!dataType) {
        return external.Promise.reject(new Error("Can't read the data of '" + name + "'. Is it " + "in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
      }
      if (dataType === "arraybuffer") {
        data = exports.transformTo("uint8array", data);
      } else if (dataType === "string") {
        if (isBase64) {
          data = base64.decode(data);
        } else if (isBinary) {
          if (isOptimizedBinaryString !== true) {
            data = string2binary(data);
          }
        }
      }
      return data;
    });
  };
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/stream/GenericWorker.js
var require_GenericWorker = __commonJS(function(exports, module) {
  function GenericWorker(name) {
    this.name = name || "default";
    this.streamInfo = {};
    this.generatedError = null;
    this.extraStreamInfo = {};
    this.isPaused = true;
    this.isFinished = false;
    this.isLocked = false;
    this._listeners = {
      data: [],
      end: [],
      error: []
    };
    this.previous = null;
  }
  GenericWorker.prototype = {
    push: function(chunk) {
      this.emit("data", chunk);
    },
    end: function() {
      if (this.isFinished) {
        return false;
      }
      this.flush();
      try {
        this.emit("end");
        this.cleanUp();
        this.isFinished = true;
      } catch (e) {
        this.emit("error", e);
      }
      return true;
    },
    error: function(e) {
      if (this.isFinished) {
        return false;
      }
      if (this.isPaused) {
        this.generatedError = e;
      } else {
        this.isFinished = true;
        this.emit("error", e);
        if (this.previous) {
          this.previous.error(e);
        }
        this.cleanUp();
      }
      return true;
    },
    on: function(name, listener) {
      this._listeners[name].push(listener);
      return this;
    },
    cleanUp: function() {
      this.streamInfo = this.generatedError = this.extraStreamInfo = null;
      this._listeners = [];
    },
    emit: function(name, arg) {
      if (this._listeners[name]) {
        for (var i = 0;i < this._listeners[name].length; i++) {
          this._listeners[name][i].call(this, arg);
        }
      }
    },
    pipe: function(next) {
      return next.registerPrevious(this);
    },
    registerPrevious: function(previous) {
      if (this.isLocked) {
        throw new Error("The stream '" + this + "' has already been used.");
      }
      this.streamInfo = previous.streamInfo;
      this.mergeStreamInfo();
      this.previous = previous;
      var self2 = this;
      previous.on("data", function(chunk) {
        self2.processChunk(chunk);
      });
      previous.on("end", function() {
        self2.end();
      });
      previous.on("error", function(e) {
        self2.error(e);
      });
      return this;
    },
    pause: function() {
      if (this.isPaused || this.isFinished) {
        return false;
      }
      this.isPaused = true;
      if (this.previous) {
        this.previous.pause();
      }
      return true;
    },
    resume: function() {
      if (!this.isPaused || this.isFinished) {
        return false;
      }
      this.isPaused = false;
      var withError = false;
      if (this.generatedError) {
        this.error(this.generatedError);
        withError = true;
      }
      if (this.previous) {
        this.previous.resume();
      }
      return !withError;
    },
    flush: function() {},
    processChunk: function(chunk) {
      this.push(chunk);
    },
    withStreamInfo: function(key, value) {
      this.extraStreamInfo[key] = value;
      this.mergeStreamInfo();
      return this;
    },
    mergeStreamInfo: function() {
      for (var key in this.extraStreamInfo) {
        if (!Object.prototype.hasOwnProperty.call(this.extraStreamInfo, key)) {
          continue;
        }
        this.streamInfo[key] = this.extraStreamInfo[key];
      }
    },
    lock: function() {
      if (this.isLocked) {
        throw new Error("The stream '" + this + "' has already been used.");
      }
      this.isLocked = true;
      if (this.previous) {
        this.previous.lock();
      }
    },
    toString: function() {
      var me = "Worker " + this.name;
      if (this.previous) {
        return this.previous + " -> " + me;
      } else {
        return me;
      }
    }
  };
  module.exports = GenericWorker;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/utf8.js
var require_utf8 = __commonJS(function(exports) {
  var utils = require_utils();
  var support = require_support();
  var nodejsUtils = require_nodejsUtils();
  var GenericWorker = require_GenericWorker();
  var _utf8len = new Array(256);
  for (i = 0;i < 256; i++) {
    _utf8len[i] = i >= 252 ? 6 : i >= 248 ? 5 : i >= 240 ? 4 : i >= 224 ? 3 : i >= 192 ? 2 : 1;
  }
  var i;
  _utf8len[254] = _utf8len[254] = 1;
  var string2buf = function(str) {
    var buf, c, c2, m_pos, i, str_len = str.length, buf_len = 0;
    for (m_pos = 0;m_pos < str_len; m_pos++) {
      c = str.charCodeAt(m_pos);
      if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
        c2 = str.charCodeAt(m_pos + 1);
        if ((c2 & 64512) === 56320) {
          c = 65536 + (c - 55296 << 10) + (c2 - 56320);
          m_pos++;
        }
      }
      buf_len += c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4;
    }
    if (support.uint8array) {
      buf = new Uint8Array(buf_len);
    } else {
      buf = new Array(buf_len);
    }
    for (i = 0, m_pos = 0;i < buf_len; m_pos++) {
      c = str.charCodeAt(m_pos);
      if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
        c2 = str.charCodeAt(m_pos + 1);
        if ((c2 & 64512) === 56320) {
          c = 65536 + (c - 55296 << 10) + (c2 - 56320);
          m_pos++;
        }
      }
      if (c < 128) {
        buf[i++] = c;
      } else if (c < 2048) {
        buf[i++] = 192 | c >>> 6;
        buf[i++] = 128 | c & 63;
      } else if (c < 65536) {
        buf[i++] = 224 | c >>> 12;
        buf[i++] = 128 | c >>> 6 & 63;
        buf[i++] = 128 | c & 63;
      } else {
        buf[i++] = 240 | c >>> 18;
        buf[i++] = 128 | c >>> 12 & 63;
        buf[i++] = 128 | c >>> 6 & 63;
        buf[i++] = 128 | c & 63;
      }
    }
    return buf;
  };
  var utf8border = function(buf, max) {
    var pos;
    max = max || buf.length;
    if (max > buf.length) {
      max = buf.length;
    }
    pos = max - 1;
    while (pos >= 0 && (buf[pos] & 192) === 128) {
      pos--;
    }
    if (pos < 0) {
      return max;
    }
    if (pos === 0) {
      return max;
    }
    return pos + _utf8len[buf[pos]] > max ? pos : max;
  };
  var buf2string = function(buf) {
    var i, out, c, c_len;
    var len = buf.length;
    var utf16buf = new Array(len * 2);
    for (out = 0, i = 0;i < len; ) {
      c = buf[i++];
      if (c < 128) {
        utf16buf[out++] = c;
        continue;
      }
      c_len = _utf8len[c];
      if (c_len > 4) {
        utf16buf[out++] = 65533;
        i += c_len - 1;
        continue;
      }
      c &= c_len === 2 ? 31 : c_len === 3 ? 15 : 7;
      while (c_len > 1 && i < len) {
        c = c << 6 | buf[i++] & 63;
        c_len--;
      }
      if (c_len > 1) {
        utf16buf[out++] = 65533;
        continue;
      }
      if (c < 65536) {
        utf16buf[out++] = c;
      } else {
        c -= 65536;
        utf16buf[out++] = 55296 | c >> 10 & 1023;
        utf16buf[out++] = 56320 | c & 1023;
      }
    }
    if (utf16buf.length !== out) {
      if (utf16buf.subarray) {
        utf16buf = utf16buf.subarray(0, out);
      } else {
        utf16buf.length = out;
      }
    }
    return utils.applyFromCharCode(utf16buf);
  };
  exports.utf8encode = function utf8encode(str) {
    if (support.nodebuffer) {
      return nodejsUtils.newBufferFrom(str, "utf-8");
    }
    return string2buf(str);
  };
  exports.utf8decode = function utf8decode(buf) {
    if (support.nodebuffer) {
      return utils.transformTo("nodebuffer", buf).toString("utf-8");
    }
    buf = utils.transformTo(support.uint8array ? "uint8array" : "array", buf);
    return buf2string(buf);
  };
  function Utf8DecodeWorker() {
    GenericWorker.call(this, "utf-8 decode");
    this.leftOver = null;
  }
  utils.inherits(Utf8DecodeWorker, GenericWorker);
  Utf8DecodeWorker.prototype.processChunk = function(chunk) {
    var data = utils.transformTo(support.uint8array ? "uint8array" : "array", chunk.data);
    if (this.leftOver && this.leftOver.length) {
      if (support.uint8array) {
        var previousData = data;
        data = new Uint8Array(previousData.length + this.leftOver.length);
        data.set(this.leftOver, 0);
        data.set(previousData, this.leftOver.length);
      } else {
        data = this.leftOver.concat(data);
      }
      this.leftOver = null;
    }
    var nextBoundary = utf8border(data);
    var usableData = data;
    if (nextBoundary !== data.length) {
      if (support.uint8array) {
        usableData = data.subarray(0, nextBoundary);
        this.leftOver = data.subarray(nextBoundary, data.length);
      } else {
        usableData = data.slice(0, nextBoundary);
        this.leftOver = data.slice(nextBoundary, data.length);
      }
    }
    this.push({
      data: exports.utf8decode(usableData),
      meta: chunk.meta
    });
  };
  Utf8DecodeWorker.prototype.flush = function() {
    if (this.leftOver && this.leftOver.length) {
      this.push({
        data: exports.utf8decode(this.leftOver),
        meta: {}
      });
      this.leftOver = null;
    }
  };
  exports.Utf8DecodeWorker = Utf8DecodeWorker;
  function Utf8EncodeWorker() {
    GenericWorker.call(this, "utf-8 encode");
  }
  utils.inherits(Utf8EncodeWorker, GenericWorker);
  Utf8EncodeWorker.prototype.processChunk = function(chunk) {
    this.push({
      data: exports.utf8encode(chunk.data),
      meta: chunk.meta
    });
  };
  exports.Utf8EncodeWorker = Utf8EncodeWorker;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/stream/ConvertWorker.js
var require_ConvertWorker = __commonJS(function(exports, module) {
  var GenericWorker = require_GenericWorker();
  var utils = require_utils();
  function ConvertWorker(destType) {
    GenericWorker.call(this, "ConvertWorker to " + destType);
    this.destType = destType;
  }
  utils.inherits(ConvertWorker, GenericWorker);
  ConvertWorker.prototype.processChunk = function(chunk) {
    this.push({
      data: utils.transformTo(this.destType, chunk.data),
      meta: chunk.meta
    });
  };
  module.exports = ConvertWorker;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/nodejs/NodejsStreamOutputAdapter.js
var require_NodejsStreamOutputAdapter = __commonJS(function(exports, module) {
  var Readable = require_readable().Readable;
  var utils = require_utils();
  utils.inherits(NodejsStreamOutputAdapter, Readable);
  function NodejsStreamOutputAdapter(helper, options, updateCb) {
    Readable.call(this, options);
    this._helper = helper;
    var self2 = this;
    helper.on("data", function(data, meta) {
      if (!self2.push(data)) {
        self2._helper.pause();
      }
      if (updateCb) {
        updateCb(meta);
      }
    }).on("error", function(e) {
      self2.emit("error", e);
    }).on("end", function() {
      self2.push(null);
    });
  }
  NodejsStreamOutputAdapter.prototype._read = function() {
    this._helper.resume();
  };
  module.exports = NodejsStreamOutputAdapter;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/stream/StreamHelper.js
var require_StreamHelper = __commonJS(function(exports, module) {
  var utils = require_utils();
  var ConvertWorker = require_ConvertWorker();
  var GenericWorker = require_GenericWorker();
  var base64 = require_base64();
  var support = require_support();
  var external = require_external();
  var NodejsStreamOutputAdapter = null;
  if (support.nodestream) {
    try {
      NodejsStreamOutputAdapter = require_NodejsStreamOutputAdapter();
    } catch (e) {}
  }
  function transformZipOutput(type, content, mimeType) {
    switch (type) {
      case "blob":
        return utils.newBlob(utils.transformTo("arraybuffer", content), mimeType);
      case "base64":
        return base64.encode(content);
      default:
        return utils.transformTo(type, content);
    }
  }
  function concat(type, dataArray) {
    var i, index = 0, res = null, totalLength = 0;
    for (i = 0;i < dataArray.length; i++) {
      totalLength += dataArray[i].length;
    }
    switch (type) {
      case "string":
        return dataArray.join("");
      case "array":
        return Array.prototype.concat.apply([], dataArray);
      case "uint8array":
        res = new Uint8Array(totalLength);
        for (i = 0;i < dataArray.length; i++) {
          res.set(dataArray[i], index);
          index += dataArray[i].length;
        }
        return res;
      case "nodebuffer":
        return Buffer.concat(dataArray);
      default:
        throw new Error("concat : unsupported type '" + type + "'");
    }
  }
  function accumulate(helper, updateCallback) {
    return new external.Promise(function(resolve, reject) {
      var dataArray = [];
      var { _internalType: chunkType, _outputType: resultType, _mimeType: mimeType } = helper;
      helper.on("data", function(data, meta) {
        dataArray.push(data);
        if (updateCallback) {
          updateCallback(meta);
        }
      }).on("error", function(err) {
        dataArray = [];
        reject(err);
      }).on("end", function() {
        try {
          var result = transformZipOutput(resultType, concat(chunkType, dataArray), mimeType);
          resolve(result);
        } catch (e) {
          reject(e);
        }
        dataArray = [];
      }).resume();
    });
  }
  function StreamHelper(worker, outputType, mimeType) {
    var internalType = outputType;
    switch (outputType) {
      case "blob":
      case "arraybuffer":
        internalType = "uint8array";
        break;
      case "base64":
        internalType = "string";
        break;
    }
    try {
      this._internalType = internalType;
      this._outputType = outputType;
      this._mimeType = mimeType;
      utils.checkSupport(internalType);
      this._worker = worker.pipe(new ConvertWorker(internalType));
      worker.lock();
    } catch (e) {
      this._worker = new GenericWorker("error");
      this._worker.error(e);
    }
  }
  StreamHelper.prototype = {
    accumulate: function(updateCb) {
      return accumulate(this, updateCb);
    },
    on: function(evt, fn) {
      var self2 = this;
      if (evt === "data") {
        this._worker.on(evt, function(chunk) {
          fn.call(self2, chunk.data, chunk.meta);
        });
      } else {
        this._worker.on(evt, function() {
          utils.delay(fn, arguments, self2);
        });
      }
      return this;
    },
    resume: function() {
      utils.delay(this._worker.resume, [], this._worker);
      return this;
    },
    pause: function() {
      this._worker.pause();
      return this;
    },
    toNodejsStream: function(updateCb) {
      utils.checkSupport("nodestream");
      if (this._outputType !== "nodebuffer") {
        throw new Error(this._outputType + " is not supported by this method");
      }
      return new NodejsStreamOutputAdapter(this, {
        objectMode: this._outputType !== "nodebuffer"
      }, updateCb);
    }
  };
  module.exports = StreamHelper;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/defaults.js
var require_defaults = __commonJS(function(exports) {
  exports.base64 = false;
  exports.binary = false;
  exports.dir = false;
  exports.createFolders = true;
  exports.date = null;
  exports.compression = null;
  exports.compressionOptions = null;
  exports.comment = null;
  exports.unixPermissions = null;
  exports.dosPermissions = null;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/stream/DataWorker.js
var require_DataWorker = __commonJS(function(exports, module) {
  var utils = require_utils();
  var GenericWorker = require_GenericWorker();
  var DEFAULT_BLOCK_SIZE = 16 * 1024;
  function DataWorker(dataP) {
    GenericWorker.call(this, "DataWorker");
    var self2 = this;
    this.dataIsReady = false;
    this.index = 0;
    this.max = 0;
    this.data = null;
    this.type = "";
    this._tickScheduled = false;
    dataP.then(function(data) {
      self2.dataIsReady = true;
      self2.data = data;
      self2.max = data && data.length || 0;
      self2.type = utils.getTypeOf(data);
      if (!self2.isPaused) {
        self2._tickAndRepeat();
      }
    }, function(e) {
      self2.error(e);
    });
  }
  utils.inherits(DataWorker, GenericWorker);
  DataWorker.prototype.cleanUp = function() {
    GenericWorker.prototype.cleanUp.call(this);
    this.data = null;
  };
  DataWorker.prototype.resume = function() {
    if (!GenericWorker.prototype.resume.call(this)) {
      return false;
    }
    if (!this._tickScheduled && this.dataIsReady) {
      this._tickScheduled = true;
      utils.delay(this._tickAndRepeat, [], this);
    }
    return true;
  };
  DataWorker.prototype._tickAndRepeat = function() {
    this._tickScheduled = false;
    if (this.isPaused || this.isFinished) {
      return;
    }
    this._tick();
    if (!this.isFinished) {
      utils.delay(this._tickAndRepeat, [], this);
      this._tickScheduled = true;
    }
  };
  DataWorker.prototype._tick = function() {
    if (this.isPaused || this.isFinished) {
      return false;
    }
    var size = DEFAULT_BLOCK_SIZE;
    var data = null, nextIndex = Math.min(this.max, this.index + size);
    if (this.index >= this.max) {
      return this.end();
    } else {
      switch (this.type) {
        case "string":
          data = this.data.substring(this.index, nextIndex);
          break;
        case "uint8array":
          data = this.data.subarray(this.index, nextIndex);
          break;
        case "array":
        case "nodebuffer":
          data = this.data.slice(this.index, nextIndex);
          break;
      }
      this.index = nextIndex;
      return this.push({
        data,
        meta: {
          percent: this.max ? this.index / this.max * 100 : 0
        }
      });
    }
  };
  module.exports = DataWorker;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/crc32.js
var require_crc32 = __commonJS(function(exports, module) {
  var utils = require_utils();
  function makeTable() {
    var c, table = [];
    for (var n = 0;n < 256; n++) {
      c = n;
      for (var k = 0;k < 8; k++) {
        c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
      }
      table[n] = c;
    }
    return table;
  }
  var crcTable = makeTable();
  function crc32(crc, buf, len, pos) {
    var t = crcTable, end = pos + len;
    crc = crc ^ -1;
    for (var i = pos;i < end; i++) {
      crc = crc >>> 8 ^ t[(crc ^ buf[i]) & 255];
    }
    return crc ^ -1;
  }
  function crc32str(crc, str, len, pos) {
    var t = crcTable, end = pos + len;
    crc = crc ^ -1;
    for (var i = pos;i < end; i++) {
      crc = crc >>> 8 ^ t[(crc ^ str.charCodeAt(i)) & 255];
    }
    return crc ^ -1;
  }
  module.exports = function crc32wrapper(input, crc) {
    if (typeof input === "undefined" || !input.length) {
      return 0;
    }
    var isArray = utils.getTypeOf(input) !== "string";
    if (isArray) {
      return crc32(crc | 0, input, input.length, 0);
    } else {
      return crc32str(crc | 0, input, input.length, 0);
    }
  };
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/stream/Crc32Probe.js
var require_Crc32Probe = __commonJS(function(exports, module) {
  var GenericWorker = require_GenericWorker();
  var crc32 = require_crc32();
  var utils = require_utils();
  function Crc32Probe() {
    GenericWorker.call(this, "Crc32Probe");
    this.withStreamInfo("crc32", 0);
  }
  utils.inherits(Crc32Probe, GenericWorker);
  Crc32Probe.prototype.processChunk = function(chunk) {
    this.streamInfo.crc32 = crc32(chunk.data, this.streamInfo.crc32 || 0);
    this.push(chunk);
  };
  module.exports = Crc32Probe;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/stream/DataLengthProbe.js
var require_DataLengthProbe = __commonJS(function(exports, module) {
  var utils = require_utils();
  var GenericWorker = require_GenericWorker();
  function DataLengthProbe(propName) {
    GenericWorker.call(this, "DataLengthProbe for " + propName);
    this.propName = propName;
    this.withStreamInfo(propName, 0);
  }
  utils.inherits(DataLengthProbe, GenericWorker);
  DataLengthProbe.prototype.processChunk = function(chunk) {
    if (chunk) {
      var length = this.streamInfo[this.propName] || 0;
      this.streamInfo[this.propName] = length + chunk.data.length;
    }
    GenericWorker.prototype.processChunk.call(this, chunk);
  };
  module.exports = DataLengthProbe;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/compressedObject.js
var require_compressedObject = __commonJS(function(exports, module) {
  var external = require_external();
  var DataWorker = require_DataWorker();
  var Crc32Probe = require_Crc32Probe();
  var DataLengthProbe = require_DataLengthProbe();
  function CompressedObject(compressedSize, uncompressedSize, crc32, compression, data) {
    this.compressedSize = compressedSize;
    this.uncompressedSize = uncompressedSize;
    this.crc32 = crc32;
    this.compression = compression;
    this.compressedContent = data;
  }
  CompressedObject.prototype = {
    getContentWorker: function() {
      var worker = new DataWorker(external.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new DataLengthProbe("data_length"));
      var that = this;
      worker.on("end", function() {
        if (this.streamInfo["data_length"] !== that.uncompressedSize) {
          throw new Error("Bug : uncompressed data size mismatch");
        }
      });
      return worker;
    },
    getCompressedWorker: function() {
      return new DataWorker(external.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
    }
  };
  CompressedObject.createWorkerFrom = function(uncompressedWorker, compression, compressionOptions) {
    return uncompressedWorker.pipe(new Crc32Probe).pipe(new DataLengthProbe("uncompressedSize")).pipe(compression.compressWorker(compressionOptions)).pipe(new DataLengthProbe("compressedSize")).withStreamInfo("compression", compression);
  };
  module.exports = CompressedObject;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/zipObject.js
var require_zipObject = __commonJS(function(exports, module) {
  var StreamHelper = require_StreamHelper();
  var DataWorker = require_DataWorker();
  var utf8 = require_utf8();
  var CompressedObject = require_compressedObject();
  var GenericWorker = require_GenericWorker();
  var ZipObject = function(name, data, options) {
    this.name = name;
    this.dir = options.dir;
    this.date = options.date;
    this.comment = options.comment;
    this.unixPermissions = options.unixPermissions;
    this.dosPermissions = options.dosPermissions;
    this._data = data;
    this._dataBinary = options.binary;
    this.options = {
      compression: options.compression,
      compressionOptions: options.compressionOptions
    };
  };
  ZipObject.prototype = {
    internalStream: function(type) {
      var result = null, outputType = "string";
      try {
        if (!type) {
          throw new Error("No output type specified.");
        }
        outputType = type.toLowerCase();
        var askUnicodeString = outputType === "string" || outputType === "text";
        if (outputType === "binarystring" || outputType === "text") {
          outputType = "string";
        }
        result = this._decompressWorker();
        var isUnicodeString = !this._dataBinary;
        if (isUnicodeString && !askUnicodeString) {
          result = result.pipe(new utf8.Utf8EncodeWorker);
        }
        if (!isUnicodeString && askUnicodeString) {
          result = result.pipe(new utf8.Utf8DecodeWorker);
        }
      } catch (e) {
        result = new GenericWorker("error");
        result.error(e);
      }
      return new StreamHelper(result, outputType, "");
    },
    async: function(type, onUpdate) {
      return this.internalStream(type).accumulate(onUpdate);
    },
    nodeStream: function(type, onUpdate) {
      return this.internalStream(type || "nodebuffer").toNodejsStream(onUpdate);
    },
    _compressWorker: function(compression, compressionOptions) {
      if (this._data instanceof CompressedObject && this._data.compression.magic === compression.magic) {
        return this._data.getCompressedWorker();
      } else {
        var result = this._decompressWorker();
        if (!this._dataBinary) {
          result = result.pipe(new utf8.Utf8EncodeWorker);
        }
        return CompressedObject.createWorkerFrom(result, compression, compressionOptions);
      }
    },
    _decompressWorker: function() {
      if (this._data instanceof CompressedObject) {
        return this._data.getContentWorker();
      } else if (this._data instanceof GenericWorker) {
        return this._data;
      } else {
        return new DataWorker(this._data);
      }
    }
  };
  var removedMethods = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"];
  var removedFn = function() {
    throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
  };
  for (i = 0;i < removedMethods.length; i++) {
    ZipObject.prototype[removedMethods[i]] = removedFn;
  }
  var i;
  module.exports = ZipObject;
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/utils/common.js
var require_common = __commonJS(function(exports) {
  var TYPED_OK = typeof Uint8Array !== "undefined" && typeof Uint16Array !== "undefined" && typeof Int32Array !== "undefined";
  function _has(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }
  exports.assign = function(obj) {
    var sources = Array.prototype.slice.call(arguments, 1);
    while (sources.length) {
      var source = sources.shift();
      if (!source) {
        continue;
      }
      if (typeof source !== "object") {
        throw new TypeError(source + "must be non-object");
      }
      for (var p in source) {
        if (_has(source, p)) {
          obj[p] = source[p];
        }
      }
    }
    return obj;
  };
  exports.shrinkBuf = function(buf, size) {
    if (buf.length === size) {
      return buf;
    }
    if (buf.subarray) {
      return buf.subarray(0, size);
    }
    buf.length = size;
    return buf;
  };
  var fnTyped = {
    arraySet: function(dest, src, src_offs, len, dest_offs) {
      if (src.subarray && dest.subarray) {
        dest.set(src.subarray(src_offs, src_offs + len), dest_offs);
        return;
      }
      for (var i = 0;i < len; i++) {
        dest[dest_offs + i] = src[src_offs + i];
      }
    },
    flattenChunks: function(chunks) {
      var i, l, len, pos, chunk, result;
      len = 0;
      for (i = 0, l = chunks.length;i < l; i++) {
        len += chunks[i].length;
      }
      result = new Uint8Array(len);
      pos = 0;
      for (i = 0, l = chunks.length;i < l; i++) {
        chunk = chunks[i];
        result.set(chunk, pos);
        pos += chunk.length;
      }
      return result;
    }
  };
  var fnUntyped = {
    arraySet: function(dest, src, src_offs, len, dest_offs) {
      for (var i = 0;i < len; i++) {
        dest[dest_offs + i] = src[src_offs + i];
      }
    },
    flattenChunks: function(chunks) {
      return [].concat.apply([], chunks);
    }
  };
  exports.setTyped = function(on) {
    if (on) {
      exports.Buf8 = Uint8Array;
      exports.Buf16 = Uint16Array;
      exports.Buf32 = Int32Array;
      exports.assign(exports, fnTyped);
    } else {
      exports.Buf8 = Array;
      exports.Buf16 = Array;
      exports.Buf32 = Array;
      exports.assign(exports, fnUntyped);
    }
  };
  exports.setTyped(TYPED_OK);
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/trees.js
var require_trees = __commonJS(function(exports) {
  var utils = require_common();
  var Z_FIXED = 4;
  var Z_BINARY = 0;
  var Z_TEXT = 1;
  var Z_UNKNOWN = 2;
  function zero(buf) {
    var len = buf.length;
    while (--len >= 0) {
      buf[len] = 0;
    }
  }
  var STORED_BLOCK = 0;
  var STATIC_TREES = 1;
  var DYN_TREES = 2;
  var MIN_MATCH = 3;
  var MAX_MATCH = 258;
  var LENGTH_CODES = 29;
  var LITERALS = 256;
  var L_CODES = LITERALS + 1 + LENGTH_CODES;
  var D_CODES = 30;
  var BL_CODES = 19;
  var HEAP_SIZE = 2 * L_CODES + 1;
  var MAX_BITS = 15;
  var Buf_size = 16;
  var MAX_BL_BITS = 7;
  var END_BLOCK = 256;
  var REP_3_6 = 16;
  var REPZ_3_10 = 17;
  var REPZ_11_138 = 18;
  var extra_lbits = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  var extra_dbits = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  var extra_blbits = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7];
  var bl_order = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  var DIST_CODE_LEN = 512;
  var static_ltree = new Array((L_CODES + 2) * 2);
  zero(static_ltree);
  var static_dtree = new Array(D_CODES * 2);
  zero(static_dtree);
  var _dist_code = new Array(DIST_CODE_LEN);
  zero(_dist_code);
  var _length_code = new Array(MAX_MATCH - MIN_MATCH + 1);
  zero(_length_code);
  var base_length = new Array(LENGTH_CODES);
  zero(base_length);
  var base_dist = new Array(D_CODES);
  zero(base_dist);
  function StaticTreeDesc(static_tree, extra_bits, extra_base, elems, max_length) {
    this.static_tree = static_tree;
    this.extra_bits = extra_bits;
    this.extra_base = extra_base;
    this.elems = elems;
    this.max_length = max_length;
    this.has_stree = static_tree && static_tree.length;
  }
  var static_l_desc;
  var static_d_desc;
  var static_bl_desc;
  function TreeDesc(dyn_tree, stat_desc) {
    this.dyn_tree = dyn_tree;
    this.max_code = 0;
    this.stat_desc = stat_desc;
  }
  function d_code(dist) {
    return dist < 256 ? _dist_code[dist] : _dist_code[256 + (dist >>> 7)];
  }
  function put_short(s, w) {
    s.pending_buf[s.pending++] = w & 255;
    s.pending_buf[s.pending++] = w >>> 8 & 255;
  }
  function send_bits(s, value, length) {
    if (s.bi_valid > Buf_size - length) {
      s.bi_buf |= value << s.bi_valid & 65535;
      put_short(s, s.bi_buf);
      s.bi_buf = value >> Buf_size - s.bi_valid;
      s.bi_valid += length - Buf_size;
    } else {
      s.bi_buf |= value << s.bi_valid & 65535;
      s.bi_valid += length;
    }
  }
  function send_code(s, c, tree) {
    send_bits(s, tree[c * 2], tree[c * 2 + 1]);
  }
  function bi_reverse(code, len) {
    var res = 0;
    do {
      res |= code & 1;
      code >>>= 1;
      res <<= 1;
    } while (--len > 0);
    return res >>> 1;
  }
  function bi_flush(s) {
    if (s.bi_valid === 16) {
      put_short(s, s.bi_buf);
      s.bi_buf = 0;
      s.bi_valid = 0;
    } else if (s.bi_valid >= 8) {
      s.pending_buf[s.pending++] = s.bi_buf & 255;
      s.bi_buf >>= 8;
      s.bi_valid -= 8;
    }
  }
  function gen_bitlen(s, desc) {
    var tree = desc.dyn_tree;
    var max_code = desc.max_code;
    var stree = desc.stat_desc.static_tree;
    var has_stree = desc.stat_desc.has_stree;
    var extra = desc.stat_desc.extra_bits;
    var base = desc.stat_desc.extra_base;
    var max_length = desc.stat_desc.max_length;
    var h;
    var n, m;
    var bits;
    var xbits;
    var f;
    var overflow = 0;
    for (bits = 0;bits <= MAX_BITS; bits++) {
      s.bl_count[bits] = 0;
    }
    tree[s.heap[s.heap_max] * 2 + 1] = 0;
    for (h = s.heap_max + 1;h < HEAP_SIZE; h++) {
      n = s.heap[h];
      bits = tree[tree[n * 2 + 1] * 2 + 1] + 1;
      if (bits > max_length) {
        bits = max_length;
        overflow++;
      }
      tree[n * 2 + 1] = bits;
      if (n > max_code) {
        continue;
      }
      s.bl_count[bits]++;
      xbits = 0;
      if (n >= base) {
        xbits = extra[n - base];
      }
      f = tree[n * 2];
      s.opt_len += f * (bits + xbits);
      if (has_stree) {
        s.static_len += f * (stree[n * 2 + 1] + xbits);
      }
    }
    if (overflow === 0) {
      return;
    }
    do {
      bits = max_length - 1;
      while (s.bl_count[bits] === 0) {
        bits--;
      }
      s.bl_count[bits]--;
      s.bl_count[bits + 1] += 2;
      s.bl_count[max_length]--;
      overflow -= 2;
    } while (overflow > 0);
    for (bits = max_length;bits !== 0; bits--) {
      n = s.bl_count[bits];
      while (n !== 0) {
        m = s.heap[--h];
        if (m > max_code) {
          continue;
        }
        if (tree[m * 2 + 1] !== bits) {
          s.opt_len += (bits - tree[m * 2 + 1]) * tree[m * 2];
          tree[m * 2 + 1] = bits;
        }
        n--;
      }
    }
  }
  function gen_codes(tree, max_code, bl_count) {
    var next_code = new Array(MAX_BITS + 1);
    var code = 0;
    var bits;
    var n;
    for (bits = 1;bits <= MAX_BITS; bits++) {
      next_code[bits] = code = code + bl_count[bits - 1] << 1;
    }
    for (n = 0;n <= max_code; n++) {
      var len = tree[n * 2 + 1];
      if (len === 0) {
        continue;
      }
      tree[n * 2] = bi_reverse(next_code[len]++, len);
    }
  }
  function tr_static_init() {
    var n;
    var bits;
    var length;
    var code;
    var dist;
    var bl_count = new Array(MAX_BITS + 1);
    length = 0;
    for (code = 0;code < LENGTH_CODES - 1; code++) {
      base_length[code] = length;
      for (n = 0;n < 1 << extra_lbits[code]; n++) {
        _length_code[length++] = code;
      }
    }
    _length_code[length - 1] = code;
    dist = 0;
    for (code = 0;code < 16; code++) {
      base_dist[code] = dist;
      for (n = 0;n < 1 << extra_dbits[code]; n++) {
        _dist_code[dist++] = code;
      }
    }
    dist >>= 7;
    for (;code < D_CODES; code++) {
      base_dist[code] = dist << 7;
      for (n = 0;n < 1 << extra_dbits[code] - 7; n++) {
        _dist_code[256 + dist++] = code;
      }
    }
    for (bits = 0;bits <= MAX_BITS; bits++) {
      bl_count[bits] = 0;
    }
    n = 0;
    while (n <= 143) {
      static_ltree[n * 2 + 1] = 8;
      n++;
      bl_count[8]++;
    }
    while (n <= 255) {
      static_ltree[n * 2 + 1] = 9;
      n++;
      bl_count[9]++;
    }
    while (n <= 279) {
      static_ltree[n * 2 + 1] = 7;
      n++;
      bl_count[7]++;
    }
    while (n <= 287) {
      static_ltree[n * 2 + 1] = 8;
      n++;
      bl_count[8]++;
    }
    gen_codes(static_ltree, L_CODES + 1, bl_count);
    for (n = 0;n < D_CODES; n++) {
      static_dtree[n * 2 + 1] = 5;
      static_dtree[n * 2] = bi_reverse(n, 5);
    }
    static_l_desc = new StaticTreeDesc(static_ltree, extra_lbits, LITERALS + 1, L_CODES, MAX_BITS);
    static_d_desc = new StaticTreeDesc(static_dtree, extra_dbits, 0, D_CODES, MAX_BITS);
    static_bl_desc = new StaticTreeDesc(new Array(0), extra_blbits, 0, BL_CODES, MAX_BL_BITS);
  }
  function init_block(s) {
    var n;
    for (n = 0;n < L_CODES; n++) {
      s.dyn_ltree[n * 2] = 0;
    }
    for (n = 0;n < D_CODES; n++) {
      s.dyn_dtree[n * 2] = 0;
    }
    for (n = 0;n < BL_CODES; n++) {
      s.bl_tree[n * 2] = 0;
    }
    s.dyn_ltree[END_BLOCK * 2] = 1;
    s.opt_len = s.static_len = 0;
    s.last_lit = s.matches = 0;
  }
  function bi_windup(s) {
    if (s.bi_valid > 8) {
      put_short(s, s.bi_buf);
    } else if (s.bi_valid > 0) {
      s.pending_buf[s.pending++] = s.bi_buf;
    }
    s.bi_buf = 0;
    s.bi_valid = 0;
  }
  function copy_block(s, buf, len, header) {
    bi_windup(s);
    if (header) {
      put_short(s, len);
      put_short(s, ~len);
    }
    utils.arraySet(s.pending_buf, s.window, buf, len, s.pending);
    s.pending += len;
  }
  function smaller(tree, n, m, depth) {
    var _n2 = n * 2;
    var _m2 = m * 2;
    return tree[_n2] < tree[_m2] || tree[_n2] === tree[_m2] && depth[n] <= depth[m];
  }
  function pqdownheap(s, tree, k) {
    var v = s.heap[k];
    var j = k << 1;
    while (j <= s.heap_len) {
      if (j < s.heap_len && smaller(tree, s.heap[j + 1], s.heap[j], s.depth)) {
        j++;
      }
      if (smaller(tree, v, s.heap[j], s.depth)) {
        break;
      }
      s.heap[k] = s.heap[j];
      k = j;
      j <<= 1;
    }
    s.heap[k] = v;
  }
  function compress_block(s, ltree, dtree) {
    var dist;
    var lc;
    var lx = 0;
    var code;
    var extra;
    if (s.last_lit !== 0) {
      do {
        dist = s.pending_buf[s.d_buf + lx * 2] << 8 | s.pending_buf[s.d_buf + lx * 2 + 1];
        lc = s.pending_buf[s.l_buf + lx];
        lx++;
        if (dist === 0) {
          send_code(s, lc, ltree);
        } else {
          code = _length_code[lc];
          send_code(s, code + LITERALS + 1, ltree);
          extra = extra_lbits[code];
          if (extra !== 0) {
            lc -= base_length[code];
            send_bits(s, lc, extra);
          }
          dist--;
          code = d_code(dist);
          send_code(s, code, dtree);
          extra = extra_dbits[code];
          if (extra !== 0) {
            dist -= base_dist[code];
            send_bits(s, dist, extra);
          }
        }
      } while (lx < s.last_lit);
    }
    send_code(s, END_BLOCK, ltree);
  }
  function build_tree(s, desc) {
    var tree = desc.dyn_tree;
    var stree = desc.stat_desc.static_tree;
    var has_stree = desc.stat_desc.has_stree;
    var elems = desc.stat_desc.elems;
    var n, m;
    var max_code = -1;
    var node;
    s.heap_len = 0;
    s.heap_max = HEAP_SIZE;
    for (n = 0;n < elems; n++) {
      if (tree[n * 2] !== 0) {
        s.heap[++s.heap_len] = max_code = n;
        s.depth[n] = 0;
      } else {
        tree[n * 2 + 1] = 0;
      }
    }
    while (s.heap_len < 2) {
      node = s.heap[++s.heap_len] = max_code < 2 ? ++max_code : 0;
      tree[node * 2] = 1;
      s.depth[node] = 0;
      s.opt_len--;
      if (has_stree) {
        s.static_len -= stree[node * 2 + 1];
      }
    }
    desc.max_code = max_code;
    for (n = s.heap_len >> 1;n >= 1; n--) {
      pqdownheap(s, tree, n);
    }
    node = elems;
    do {
      n = s.heap[1];
      s.heap[1] = s.heap[s.heap_len--];
      pqdownheap(s, tree, 1);
      m = s.heap[1];
      s.heap[--s.heap_max] = n;
      s.heap[--s.heap_max] = m;
      tree[node * 2] = tree[n * 2] + tree[m * 2];
      s.depth[node] = (s.depth[n] >= s.depth[m] ? s.depth[n] : s.depth[m]) + 1;
      tree[n * 2 + 1] = tree[m * 2 + 1] = node;
      s.heap[1] = node++;
      pqdownheap(s, tree, 1);
    } while (s.heap_len >= 2);
    s.heap[--s.heap_max] = s.heap[1];
    gen_bitlen(s, desc);
    gen_codes(tree, max_code, s.bl_count);
  }
  function scan_tree(s, tree, max_code) {
    var n;
    var prevlen = -1;
    var curlen;
    var nextlen = tree[0 * 2 + 1];
    var count = 0;
    var max_count = 7;
    var min_count = 4;
    if (nextlen === 0) {
      max_count = 138;
      min_count = 3;
    }
    tree[(max_code + 1) * 2 + 1] = 65535;
    for (n = 0;n <= max_code; n++) {
      curlen = nextlen;
      nextlen = tree[(n + 1) * 2 + 1];
      if (++count < max_count && curlen === nextlen) {
        continue;
      } else if (count < min_count) {
        s.bl_tree[curlen * 2] += count;
      } else if (curlen !== 0) {
        if (curlen !== prevlen) {
          s.bl_tree[curlen * 2]++;
        }
        s.bl_tree[REP_3_6 * 2]++;
      } else if (count <= 10) {
        s.bl_tree[REPZ_3_10 * 2]++;
      } else {
        s.bl_tree[REPZ_11_138 * 2]++;
      }
      count = 0;
      prevlen = curlen;
      if (nextlen === 0) {
        max_count = 138;
        min_count = 3;
      } else if (curlen === nextlen) {
        max_count = 6;
        min_count = 3;
      } else {
        max_count = 7;
        min_count = 4;
      }
    }
  }
  function send_tree(s, tree, max_code) {
    var n;
    var prevlen = -1;
    var curlen;
    var nextlen = tree[0 * 2 + 1];
    var count = 0;
    var max_count = 7;
    var min_count = 4;
    if (nextlen === 0) {
      max_count = 138;
      min_count = 3;
    }
    for (n = 0;n <= max_code; n++) {
      curlen = nextlen;
      nextlen = tree[(n + 1) * 2 + 1];
      if (++count < max_count && curlen === nextlen) {
        continue;
      } else if (count < min_count) {
        do {
          send_code(s, curlen, s.bl_tree);
        } while (--count !== 0);
      } else if (curlen !== 0) {
        if (curlen !== prevlen) {
          send_code(s, curlen, s.bl_tree);
          count--;
        }
        send_code(s, REP_3_6, s.bl_tree);
        send_bits(s, count - 3, 2);
      } else if (count <= 10) {
        send_code(s, REPZ_3_10, s.bl_tree);
        send_bits(s, count - 3, 3);
      } else {
        send_code(s, REPZ_11_138, s.bl_tree);
        send_bits(s, count - 11, 7);
      }
      count = 0;
      prevlen = curlen;
      if (nextlen === 0) {
        max_count = 138;
        min_count = 3;
      } else if (curlen === nextlen) {
        max_count = 6;
        min_count = 3;
      } else {
        max_count = 7;
        min_count = 4;
      }
    }
  }
  function build_bl_tree(s) {
    var max_blindex;
    scan_tree(s, s.dyn_ltree, s.l_desc.max_code);
    scan_tree(s, s.dyn_dtree, s.d_desc.max_code);
    build_tree(s, s.bl_desc);
    for (max_blindex = BL_CODES - 1;max_blindex >= 3; max_blindex--) {
      if (s.bl_tree[bl_order[max_blindex] * 2 + 1] !== 0) {
        break;
      }
    }
    s.opt_len += 3 * (max_blindex + 1) + 5 + 5 + 4;
    return max_blindex;
  }
  function send_all_trees(s, lcodes, dcodes, blcodes) {
    var rank;
    send_bits(s, lcodes - 257, 5);
    send_bits(s, dcodes - 1, 5);
    send_bits(s, blcodes - 4, 4);
    for (rank = 0;rank < blcodes; rank++) {
      send_bits(s, s.bl_tree[bl_order[rank] * 2 + 1], 3);
    }
    send_tree(s, s.dyn_ltree, lcodes - 1);
    send_tree(s, s.dyn_dtree, dcodes - 1);
  }
  function detect_data_type(s) {
    var black_mask = 4093624447;
    var n;
    for (n = 0;n <= 31; n++, black_mask >>>= 1) {
      if (black_mask & 1 && s.dyn_ltree[n * 2] !== 0) {
        return Z_BINARY;
      }
    }
    if (s.dyn_ltree[9 * 2] !== 0 || s.dyn_ltree[10 * 2] !== 0 || s.dyn_ltree[13 * 2] !== 0) {
      return Z_TEXT;
    }
    for (n = 32;n < LITERALS; n++) {
      if (s.dyn_ltree[n * 2] !== 0) {
        return Z_TEXT;
      }
    }
    return Z_BINARY;
  }
  var static_init_done = false;
  function _tr_init(s) {
    if (!static_init_done) {
      tr_static_init();
      static_init_done = true;
    }
    s.l_desc = new TreeDesc(s.dyn_ltree, static_l_desc);
    s.d_desc = new TreeDesc(s.dyn_dtree, static_d_desc);
    s.bl_desc = new TreeDesc(s.bl_tree, static_bl_desc);
    s.bi_buf = 0;
    s.bi_valid = 0;
    init_block(s);
  }
  function _tr_stored_block(s, buf, stored_len, last) {
    send_bits(s, (STORED_BLOCK << 1) + (last ? 1 : 0), 3);
    copy_block(s, buf, stored_len, true);
  }
  function _tr_align(s) {
    send_bits(s, STATIC_TREES << 1, 3);
    send_code(s, END_BLOCK, static_ltree);
    bi_flush(s);
  }
  function _tr_flush_block(s, buf, stored_len, last) {
    var opt_lenb, static_lenb;
    var max_blindex = 0;
    if (s.level > 0) {
      if (s.strm.data_type === Z_UNKNOWN) {
        s.strm.data_type = detect_data_type(s);
      }
      build_tree(s, s.l_desc);
      build_tree(s, s.d_desc);
      max_blindex = build_bl_tree(s);
      opt_lenb = s.opt_len + 3 + 7 >>> 3;
      static_lenb = s.static_len + 3 + 7 >>> 3;
      if (static_lenb <= opt_lenb) {
        opt_lenb = static_lenb;
      }
    } else {
      opt_lenb = static_lenb = stored_len + 5;
    }
    if (stored_len + 4 <= opt_lenb && buf !== -1) {
      _tr_stored_block(s, buf, stored_len, last);
    } else if (s.strategy === Z_FIXED || static_lenb === opt_lenb) {
      send_bits(s, (STATIC_TREES << 1) + (last ? 1 : 0), 3);
      compress_block(s, static_ltree, static_dtree);
    } else {
      send_bits(s, (DYN_TREES << 1) + (last ? 1 : 0), 3);
      send_all_trees(s, s.l_desc.max_code + 1, s.d_desc.max_code + 1, max_blindex + 1);
      compress_block(s, s.dyn_ltree, s.dyn_dtree);
    }
    init_block(s);
    if (last) {
      bi_windup(s);
    }
  }
  function _tr_tally(s, dist, lc) {
    s.pending_buf[s.d_buf + s.last_lit * 2] = dist >>> 8 & 255;
    s.pending_buf[s.d_buf + s.last_lit * 2 + 1] = dist & 255;
    s.pending_buf[s.l_buf + s.last_lit] = lc & 255;
    s.last_lit++;
    if (dist === 0) {
      s.dyn_ltree[lc * 2]++;
    } else {
      s.matches++;
      dist--;
      s.dyn_ltree[(_length_code[lc] + LITERALS + 1) * 2]++;
      s.dyn_dtree[d_code(dist) * 2]++;
    }
    return s.last_lit === s.lit_bufsize - 1;
  }
  exports._tr_init = _tr_init;
  exports._tr_stored_block = _tr_stored_block;
  exports._tr_flush_block = _tr_flush_block;
  exports._tr_tally = _tr_tally;
  exports._tr_align = _tr_align;
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/adler32.js
var require_adler32 = __commonJS(function(exports, module) {
  function adler32(adler, buf, len, pos) {
    var s1 = adler & 65535 | 0, s2 = adler >>> 16 & 65535 | 0, n = 0;
    while (len !== 0) {
      n = len > 2000 ? 2000 : len;
      len -= n;
      do {
        s1 = s1 + buf[pos++] | 0;
        s2 = s2 + s1 | 0;
      } while (--n);
      s1 %= 65521;
      s2 %= 65521;
    }
    return s1 | s2 << 16 | 0;
  }
  module.exports = adler32;
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/crc32.js
var require_crc322 = __commonJS(function(exports, module) {
  function makeTable() {
    var c, table = [];
    for (var n = 0;n < 256; n++) {
      c = n;
      for (var k = 0;k < 8; k++) {
        c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
      }
      table[n] = c;
    }
    return table;
  }
  var crcTable = makeTable();
  function crc32(crc, buf, len, pos) {
    var t = crcTable, end = pos + len;
    crc ^= -1;
    for (var i = pos;i < end; i++) {
      crc = crc >>> 8 ^ t[(crc ^ buf[i]) & 255];
    }
    return crc ^ -1;
  }
  module.exports = crc32;
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/messages.js
var require_messages = __commonJS(function(exports, module) {
  module.exports = {
    2: "need dictionary",
    1: "stream end",
    0: "",
    "-1": "file error",
    "-2": "stream error",
    "-3": "data error",
    "-4": "insufficient memory",
    "-5": "buffer error",
    "-6": "incompatible version"
  };
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/deflate.js
var require_deflate = __commonJS(function(exports) {
  var utils = require_common();
  var trees = require_trees();
  var adler32 = require_adler32();
  var crc32 = require_crc322();
  var msg = require_messages();
  var Z_NO_FLUSH = 0;
  var Z_PARTIAL_FLUSH = 1;
  var Z_FULL_FLUSH = 3;
  var Z_FINISH = 4;
  var Z_BLOCK = 5;
  var Z_OK = 0;
  var Z_STREAM_END = 1;
  var Z_STREAM_ERROR = -2;
  var Z_DATA_ERROR = -3;
  var Z_BUF_ERROR = -5;
  var Z_DEFAULT_COMPRESSION = -1;
  var Z_FILTERED = 1;
  var Z_HUFFMAN_ONLY = 2;
  var Z_RLE = 3;
  var Z_FIXED = 4;
  var Z_DEFAULT_STRATEGY = 0;
  var Z_UNKNOWN = 2;
  var Z_DEFLATED = 8;
  var MAX_MEM_LEVEL = 9;
  var MAX_WBITS = 15;
  var DEF_MEM_LEVEL = 8;
  var LENGTH_CODES = 29;
  var LITERALS = 256;
  var L_CODES = LITERALS + 1 + LENGTH_CODES;
  var D_CODES = 30;
  var BL_CODES = 19;
  var HEAP_SIZE = 2 * L_CODES + 1;
  var MAX_BITS = 15;
  var MIN_MATCH = 3;
  var MAX_MATCH = 258;
  var MIN_LOOKAHEAD = MAX_MATCH + MIN_MATCH + 1;
  var PRESET_DICT = 32;
  var INIT_STATE = 42;
  var EXTRA_STATE = 69;
  var NAME_STATE = 73;
  var COMMENT_STATE = 91;
  var HCRC_STATE = 103;
  var BUSY_STATE = 113;
  var FINISH_STATE = 666;
  var BS_NEED_MORE = 1;
  var BS_BLOCK_DONE = 2;
  var BS_FINISH_STARTED = 3;
  var BS_FINISH_DONE = 4;
  var OS_CODE = 3;
  function err(strm, errorCode) {
    strm.msg = msg[errorCode];
    return errorCode;
  }
  function rank(f) {
    return (f << 1) - (f > 4 ? 9 : 0);
  }
  function zero(buf) {
    var len = buf.length;
    while (--len >= 0) {
      buf[len] = 0;
    }
  }
  function flush_pending(strm) {
    var s = strm.state;
    var len = s.pending;
    if (len > strm.avail_out) {
      len = strm.avail_out;
    }
    if (len === 0) {
      return;
    }
    utils.arraySet(strm.output, s.pending_buf, s.pending_out, len, strm.next_out);
    strm.next_out += len;
    s.pending_out += len;
    strm.total_out += len;
    strm.avail_out -= len;
    s.pending -= len;
    if (s.pending === 0) {
      s.pending_out = 0;
    }
  }
  function flush_block_only(s, last) {
    trees._tr_flush_block(s, s.block_start >= 0 ? s.block_start : -1, s.strstart - s.block_start, last);
    s.block_start = s.strstart;
    flush_pending(s.strm);
  }
  function put_byte(s, b) {
    s.pending_buf[s.pending++] = b;
  }
  function putShortMSB(s, b) {
    s.pending_buf[s.pending++] = b >>> 8 & 255;
    s.pending_buf[s.pending++] = b & 255;
  }
  function read_buf(strm, buf, start, size) {
    var len = strm.avail_in;
    if (len > size) {
      len = size;
    }
    if (len === 0) {
      return 0;
    }
    strm.avail_in -= len;
    utils.arraySet(buf, strm.input, strm.next_in, len, start);
    if (strm.state.wrap === 1) {
      strm.adler = adler32(strm.adler, buf, len, start);
    } else if (strm.state.wrap === 2) {
      strm.adler = crc32(strm.adler, buf, len, start);
    }
    strm.next_in += len;
    strm.total_in += len;
    return len;
  }
  function longest_match(s, cur_match) {
    var chain_length = s.max_chain_length;
    var scan = s.strstart;
    var match;
    var len;
    var best_len = s.prev_length;
    var nice_match = s.nice_match;
    var limit = s.strstart > s.w_size - MIN_LOOKAHEAD ? s.strstart - (s.w_size - MIN_LOOKAHEAD) : 0;
    var _win = s.window;
    var wmask = s.w_mask;
    var prev = s.prev;
    var strend = s.strstart + MAX_MATCH;
    var scan_end1 = _win[scan + best_len - 1];
    var scan_end = _win[scan + best_len];
    if (s.prev_length >= s.good_match) {
      chain_length >>= 2;
    }
    if (nice_match > s.lookahead) {
      nice_match = s.lookahead;
    }
    do {
      match = cur_match;
      if (_win[match + best_len] !== scan_end || _win[match + best_len - 1] !== scan_end1 || _win[match] !== _win[scan] || _win[++match] !== _win[scan + 1]) {
        continue;
      }
      scan += 2;
      match++;
      do {} while (_win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && scan < strend);
      len = MAX_MATCH - (strend - scan);
      scan = strend - MAX_MATCH;
      if (len > best_len) {
        s.match_start = cur_match;
        best_len = len;
        if (len >= nice_match) {
          break;
        }
        scan_end1 = _win[scan + best_len - 1];
        scan_end = _win[scan + best_len];
      }
    } while ((cur_match = prev[cur_match & wmask]) > limit && --chain_length !== 0);
    if (best_len <= s.lookahead) {
      return best_len;
    }
    return s.lookahead;
  }
  function fill_window(s) {
    var _w_size = s.w_size;
    var p, n, m, more, str;
    do {
      more = s.window_size - s.lookahead - s.strstart;
      if (s.strstart >= _w_size + (_w_size - MIN_LOOKAHEAD)) {
        utils.arraySet(s.window, s.window, _w_size, _w_size, 0);
        s.match_start -= _w_size;
        s.strstart -= _w_size;
        s.block_start -= _w_size;
        n = s.hash_size;
        p = n;
        do {
          m = s.head[--p];
          s.head[p] = m >= _w_size ? m - _w_size : 0;
        } while (--n);
        n = _w_size;
        p = n;
        do {
          m = s.prev[--p];
          s.prev[p] = m >= _w_size ? m - _w_size : 0;
        } while (--n);
        more += _w_size;
      }
      if (s.strm.avail_in === 0) {
        break;
      }
      n = read_buf(s.strm, s.window, s.strstart + s.lookahead, more);
      s.lookahead += n;
      if (s.lookahead + s.insert >= MIN_MATCH) {
        str = s.strstart - s.insert;
        s.ins_h = s.window[str];
        s.ins_h = (s.ins_h << s.hash_shift ^ s.window[str + 1]) & s.hash_mask;
        while (s.insert) {
          s.ins_h = (s.ins_h << s.hash_shift ^ s.window[str + MIN_MATCH - 1]) & s.hash_mask;
          s.prev[str & s.w_mask] = s.head[s.ins_h];
          s.head[s.ins_h] = str;
          str++;
          s.insert--;
          if (s.lookahead + s.insert < MIN_MATCH) {
            break;
          }
        }
      }
    } while (s.lookahead < MIN_LOOKAHEAD && s.strm.avail_in !== 0);
  }
  function deflate_stored(s, flush) {
    var max_block_size = 65535;
    if (max_block_size > s.pending_buf_size - 5) {
      max_block_size = s.pending_buf_size - 5;
    }
    for (;; ) {
      if (s.lookahead <= 1) {
        fill_window(s);
        if (s.lookahead === 0 && flush === Z_NO_FLUSH) {
          return BS_NEED_MORE;
        }
        if (s.lookahead === 0) {
          break;
        }
      }
      s.strstart += s.lookahead;
      s.lookahead = 0;
      var max_start = s.block_start + max_block_size;
      if (s.strstart === 0 || s.strstart >= max_start) {
        s.lookahead = s.strstart - max_start;
        s.strstart = max_start;
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
      if (s.strstart - s.block_start >= s.w_size - MIN_LOOKAHEAD) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
    }
    s.insert = 0;
    if (flush === Z_FINISH) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) {
        return BS_FINISH_STARTED;
      }
      return BS_FINISH_DONE;
    }
    if (s.strstart > s.block_start) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
    }
    return BS_NEED_MORE;
  }
  function deflate_fast(s, flush) {
    var hash_head;
    var bflush;
    for (;; ) {
      if (s.lookahead < MIN_LOOKAHEAD) {
        fill_window(s);
        if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH) {
          return BS_NEED_MORE;
        }
        if (s.lookahead === 0) {
          break;
        }
      }
      hash_head = 0;
      if (s.lookahead >= MIN_MATCH) {
        s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
        hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
        s.head[s.ins_h] = s.strstart;
      }
      if (hash_head !== 0 && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
        s.match_length = longest_match(s, hash_head);
      }
      if (s.match_length >= MIN_MATCH) {
        bflush = trees._tr_tally(s, s.strstart - s.match_start, s.match_length - MIN_MATCH);
        s.lookahead -= s.match_length;
        if (s.match_length <= s.max_lazy_match && s.lookahead >= MIN_MATCH) {
          s.match_length--;
          do {
            s.strstart++;
            s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
            hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
            s.head[s.ins_h] = s.strstart;
          } while (--s.match_length !== 0);
          s.strstart++;
        } else {
          s.strstart += s.match_length;
          s.match_length = 0;
          s.ins_h = s.window[s.strstart];
          s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + 1]) & s.hash_mask;
        }
      } else {
        bflush = trees._tr_tally(s, 0, s.window[s.strstart]);
        s.lookahead--;
        s.strstart++;
      }
      if (bflush) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
    }
    s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
    if (flush === Z_FINISH) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) {
        return BS_FINISH_STARTED;
      }
      return BS_FINISH_DONE;
    }
    if (s.last_lit) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
    }
    return BS_BLOCK_DONE;
  }
  function deflate_slow(s, flush) {
    var hash_head;
    var bflush;
    var max_insert;
    for (;; ) {
      if (s.lookahead < MIN_LOOKAHEAD) {
        fill_window(s);
        if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH) {
          return BS_NEED_MORE;
        }
        if (s.lookahead === 0) {
          break;
        }
      }
      hash_head = 0;
      if (s.lookahead >= MIN_MATCH) {
        s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
        hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
        s.head[s.ins_h] = s.strstart;
      }
      s.prev_length = s.match_length;
      s.prev_match = s.match_start;
      s.match_length = MIN_MATCH - 1;
      if (hash_head !== 0 && s.prev_length < s.max_lazy_match && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
        s.match_length = longest_match(s, hash_head);
        if (s.match_length <= 5 && (s.strategy === Z_FILTERED || s.match_length === MIN_MATCH && s.strstart - s.match_start > 4096)) {
          s.match_length = MIN_MATCH - 1;
        }
      }
      if (s.prev_length >= MIN_MATCH && s.match_length <= s.prev_length) {
        max_insert = s.strstart + s.lookahead - MIN_MATCH;
        bflush = trees._tr_tally(s, s.strstart - 1 - s.prev_match, s.prev_length - MIN_MATCH);
        s.lookahead -= s.prev_length - 1;
        s.prev_length -= 2;
        do {
          if (++s.strstart <= max_insert) {
            s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
            hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
            s.head[s.ins_h] = s.strstart;
          }
        } while (--s.prev_length !== 0);
        s.match_available = 0;
        s.match_length = MIN_MATCH - 1;
        s.strstart++;
        if (bflush) {
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) {
            return BS_NEED_MORE;
          }
        }
      } else if (s.match_available) {
        bflush = trees._tr_tally(s, 0, s.window[s.strstart - 1]);
        if (bflush) {
          flush_block_only(s, false);
        }
        s.strstart++;
        s.lookahead--;
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      } else {
        s.match_available = 1;
        s.strstart++;
        s.lookahead--;
      }
    }
    if (s.match_available) {
      bflush = trees._tr_tally(s, 0, s.window[s.strstart - 1]);
      s.match_available = 0;
    }
    s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
    if (flush === Z_FINISH) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) {
        return BS_FINISH_STARTED;
      }
      return BS_FINISH_DONE;
    }
    if (s.last_lit) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
    }
    return BS_BLOCK_DONE;
  }
  function deflate_rle(s, flush) {
    var bflush;
    var prev;
    var scan, strend;
    var _win = s.window;
    for (;; ) {
      if (s.lookahead <= MAX_MATCH) {
        fill_window(s);
        if (s.lookahead <= MAX_MATCH && flush === Z_NO_FLUSH) {
          return BS_NEED_MORE;
        }
        if (s.lookahead === 0) {
          break;
        }
      }
      s.match_length = 0;
      if (s.lookahead >= MIN_MATCH && s.strstart > 0) {
        scan = s.strstart - 1;
        prev = _win[scan];
        if (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan]) {
          strend = s.strstart + MAX_MATCH;
          do {} while (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && scan < strend);
          s.match_length = MAX_MATCH - (strend - scan);
          if (s.match_length > s.lookahead) {
            s.match_length = s.lookahead;
          }
        }
      }
      if (s.match_length >= MIN_MATCH) {
        bflush = trees._tr_tally(s, 1, s.match_length - MIN_MATCH);
        s.lookahead -= s.match_length;
        s.strstart += s.match_length;
        s.match_length = 0;
      } else {
        bflush = trees._tr_tally(s, 0, s.window[s.strstart]);
        s.lookahead--;
        s.strstart++;
      }
      if (bflush) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
    }
    s.insert = 0;
    if (flush === Z_FINISH) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) {
        return BS_FINISH_STARTED;
      }
      return BS_FINISH_DONE;
    }
    if (s.last_lit) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
    }
    return BS_BLOCK_DONE;
  }
  function deflate_huff(s, flush) {
    var bflush;
    for (;; ) {
      if (s.lookahead === 0) {
        fill_window(s);
        if (s.lookahead === 0) {
          if (flush === Z_NO_FLUSH) {
            return BS_NEED_MORE;
          }
          break;
        }
      }
      s.match_length = 0;
      bflush = trees._tr_tally(s, 0, s.window[s.strstart]);
      s.lookahead--;
      s.strstart++;
      if (bflush) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
    }
    s.insert = 0;
    if (flush === Z_FINISH) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) {
        return BS_FINISH_STARTED;
      }
      return BS_FINISH_DONE;
    }
    if (s.last_lit) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
    }
    return BS_BLOCK_DONE;
  }
  function Config(good_length, max_lazy, nice_length, max_chain, func) {
    this.good_length = good_length;
    this.max_lazy = max_lazy;
    this.nice_length = nice_length;
    this.max_chain = max_chain;
    this.func = func;
  }
  var configuration_table;
  configuration_table = [
    new Config(0, 0, 0, 0, deflate_stored),
    new Config(4, 4, 8, 4, deflate_fast),
    new Config(4, 5, 16, 8, deflate_fast),
    new Config(4, 6, 32, 32, deflate_fast),
    new Config(4, 4, 16, 16, deflate_slow),
    new Config(8, 16, 32, 32, deflate_slow),
    new Config(8, 16, 128, 128, deflate_slow),
    new Config(8, 32, 128, 256, deflate_slow),
    new Config(32, 128, 258, 1024, deflate_slow),
    new Config(32, 258, 258, 4096, deflate_slow)
  ];
  function lm_init(s) {
    s.window_size = 2 * s.w_size;
    zero(s.head);
    s.max_lazy_match = configuration_table[s.level].max_lazy;
    s.good_match = configuration_table[s.level].good_length;
    s.nice_match = configuration_table[s.level].nice_length;
    s.max_chain_length = configuration_table[s.level].max_chain;
    s.strstart = 0;
    s.block_start = 0;
    s.lookahead = 0;
    s.insert = 0;
    s.match_length = s.prev_length = MIN_MATCH - 1;
    s.match_available = 0;
    s.ins_h = 0;
  }
  function DeflateState() {
    this.strm = null;
    this.status = 0;
    this.pending_buf = null;
    this.pending_buf_size = 0;
    this.pending_out = 0;
    this.pending = 0;
    this.wrap = 0;
    this.gzhead = null;
    this.gzindex = 0;
    this.method = Z_DEFLATED;
    this.last_flush = -1;
    this.w_size = 0;
    this.w_bits = 0;
    this.w_mask = 0;
    this.window = null;
    this.window_size = 0;
    this.prev = null;
    this.head = null;
    this.ins_h = 0;
    this.hash_size = 0;
    this.hash_bits = 0;
    this.hash_mask = 0;
    this.hash_shift = 0;
    this.block_start = 0;
    this.match_length = 0;
    this.prev_match = 0;
    this.match_available = 0;
    this.strstart = 0;
    this.match_start = 0;
    this.lookahead = 0;
    this.prev_length = 0;
    this.max_chain_length = 0;
    this.max_lazy_match = 0;
    this.level = 0;
    this.strategy = 0;
    this.good_match = 0;
    this.nice_match = 0;
    this.dyn_ltree = new utils.Buf16(HEAP_SIZE * 2);
    this.dyn_dtree = new utils.Buf16((2 * D_CODES + 1) * 2);
    this.bl_tree = new utils.Buf16((2 * BL_CODES + 1) * 2);
    zero(this.dyn_ltree);
    zero(this.dyn_dtree);
    zero(this.bl_tree);
    this.l_desc = null;
    this.d_desc = null;
    this.bl_desc = null;
    this.bl_count = new utils.Buf16(MAX_BITS + 1);
    this.heap = new utils.Buf16(2 * L_CODES + 1);
    zero(this.heap);
    this.heap_len = 0;
    this.heap_max = 0;
    this.depth = new utils.Buf16(2 * L_CODES + 1);
    zero(this.depth);
    this.l_buf = 0;
    this.lit_bufsize = 0;
    this.last_lit = 0;
    this.d_buf = 0;
    this.opt_len = 0;
    this.static_len = 0;
    this.matches = 0;
    this.insert = 0;
    this.bi_buf = 0;
    this.bi_valid = 0;
  }
  function deflateResetKeep(strm) {
    var s;
    if (!strm || !strm.state) {
      return err(strm, Z_STREAM_ERROR);
    }
    strm.total_in = strm.total_out = 0;
    strm.data_type = Z_UNKNOWN;
    s = strm.state;
    s.pending = 0;
    s.pending_out = 0;
    if (s.wrap < 0) {
      s.wrap = -s.wrap;
    }
    s.status = s.wrap ? INIT_STATE : BUSY_STATE;
    strm.adler = s.wrap === 2 ? 0 : 1;
    s.last_flush = Z_NO_FLUSH;
    trees._tr_init(s);
    return Z_OK;
  }
  function deflateReset(strm) {
    var ret = deflateResetKeep(strm);
    if (ret === Z_OK) {
      lm_init(strm.state);
    }
    return ret;
  }
  function deflateSetHeader(strm, head) {
    if (!strm || !strm.state) {
      return Z_STREAM_ERROR;
    }
    if (strm.state.wrap !== 2) {
      return Z_STREAM_ERROR;
    }
    strm.state.gzhead = head;
    return Z_OK;
  }
  function deflateInit2(strm, level, method, windowBits, memLevel, strategy) {
    if (!strm) {
      return Z_STREAM_ERROR;
    }
    var wrap = 1;
    if (level === Z_DEFAULT_COMPRESSION) {
      level = 6;
    }
    if (windowBits < 0) {
      wrap = 0;
      windowBits = -windowBits;
    } else if (windowBits > 15) {
      wrap = 2;
      windowBits -= 16;
    }
    if (memLevel < 1 || memLevel > MAX_MEM_LEVEL || method !== Z_DEFLATED || windowBits < 8 || windowBits > 15 || level < 0 || level > 9 || strategy < 0 || strategy > Z_FIXED) {
      return err(strm, Z_STREAM_ERROR);
    }
    if (windowBits === 8) {
      windowBits = 9;
    }
    var s = new DeflateState;
    strm.state = s;
    s.strm = strm;
    s.wrap = wrap;
    s.gzhead = null;
    s.w_bits = windowBits;
    s.w_size = 1 << s.w_bits;
    s.w_mask = s.w_size - 1;
    s.hash_bits = memLevel + 7;
    s.hash_size = 1 << s.hash_bits;
    s.hash_mask = s.hash_size - 1;
    s.hash_shift = ~~((s.hash_bits + MIN_MATCH - 1) / MIN_MATCH);
    s.window = new utils.Buf8(s.w_size * 2);
    s.head = new utils.Buf16(s.hash_size);
    s.prev = new utils.Buf16(s.w_size);
    s.lit_bufsize = 1 << memLevel + 6;
    s.pending_buf_size = s.lit_bufsize * 4;
    s.pending_buf = new utils.Buf8(s.pending_buf_size);
    s.d_buf = 1 * s.lit_bufsize;
    s.l_buf = (1 + 2) * s.lit_bufsize;
    s.level = level;
    s.strategy = strategy;
    s.method = method;
    return deflateReset(strm);
  }
  function deflateInit(strm, level) {
    return deflateInit2(strm, level, Z_DEFLATED, MAX_WBITS, DEF_MEM_LEVEL, Z_DEFAULT_STRATEGY);
  }
  function deflate(strm, flush) {
    var old_flush, s;
    var beg, val;
    if (!strm || !strm.state || flush > Z_BLOCK || flush < 0) {
      return strm ? err(strm, Z_STREAM_ERROR) : Z_STREAM_ERROR;
    }
    s = strm.state;
    if (!strm.output || !strm.input && strm.avail_in !== 0 || s.status === FINISH_STATE && flush !== Z_FINISH) {
      return err(strm, strm.avail_out === 0 ? Z_BUF_ERROR : Z_STREAM_ERROR);
    }
    s.strm = strm;
    old_flush = s.last_flush;
    s.last_flush = flush;
    if (s.status === INIT_STATE) {
      if (s.wrap === 2) {
        strm.adler = 0;
        put_byte(s, 31);
        put_byte(s, 139);
        put_byte(s, 8);
        if (!s.gzhead) {
          put_byte(s, 0);
          put_byte(s, 0);
          put_byte(s, 0);
          put_byte(s, 0);
          put_byte(s, 0);
          put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0);
          put_byte(s, OS_CODE);
          s.status = BUSY_STATE;
        } else {
          put_byte(s, (s.gzhead.text ? 1 : 0) + (s.gzhead.hcrc ? 2 : 0) + (!s.gzhead.extra ? 0 : 4) + (!s.gzhead.name ? 0 : 8) + (!s.gzhead.comment ? 0 : 16));
          put_byte(s, s.gzhead.time & 255);
          put_byte(s, s.gzhead.time >> 8 & 255);
          put_byte(s, s.gzhead.time >> 16 & 255);
          put_byte(s, s.gzhead.time >> 24 & 255);
          put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0);
          put_byte(s, s.gzhead.os & 255);
          if (s.gzhead.extra && s.gzhead.extra.length) {
            put_byte(s, s.gzhead.extra.length & 255);
            put_byte(s, s.gzhead.extra.length >> 8 & 255);
          }
          if (s.gzhead.hcrc) {
            strm.adler = crc32(strm.adler, s.pending_buf, s.pending, 0);
          }
          s.gzindex = 0;
          s.status = EXTRA_STATE;
        }
      } else {
        var header = Z_DEFLATED + (s.w_bits - 8 << 4) << 8;
        var level_flags = -1;
        if (s.strategy >= Z_HUFFMAN_ONLY || s.level < 2) {
          level_flags = 0;
        } else if (s.level < 6) {
          level_flags = 1;
        } else if (s.level === 6) {
          level_flags = 2;
        } else {
          level_flags = 3;
        }
        header |= level_flags << 6;
        if (s.strstart !== 0) {
          header |= PRESET_DICT;
        }
        header += 31 - header % 31;
        s.status = BUSY_STATE;
        putShortMSB(s, header);
        if (s.strstart !== 0) {
          putShortMSB(s, strm.adler >>> 16);
          putShortMSB(s, strm.adler & 65535);
        }
        strm.adler = 1;
      }
    }
    if (s.status === EXTRA_STATE) {
      if (s.gzhead.extra) {
        beg = s.pending;
        while (s.gzindex < (s.gzhead.extra.length & 65535)) {
          if (s.pending === s.pending_buf_size) {
            if (s.gzhead.hcrc && s.pending > beg) {
              strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
            }
            flush_pending(strm);
            beg = s.pending;
            if (s.pending === s.pending_buf_size) {
              break;
            }
          }
          put_byte(s, s.gzhead.extra[s.gzindex] & 255);
          s.gzindex++;
        }
        if (s.gzhead.hcrc && s.pending > beg) {
          strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
        }
        if (s.gzindex === s.gzhead.extra.length) {
          s.gzindex = 0;
          s.status = NAME_STATE;
        }
      } else {
        s.status = NAME_STATE;
      }
    }
    if (s.status === NAME_STATE) {
      if (s.gzhead.name) {
        beg = s.pending;
        do {
          if (s.pending === s.pending_buf_size) {
            if (s.gzhead.hcrc && s.pending > beg) {
              strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
            }
            flush_pending(strm);
            beg = s.pending;
            if (s.pending === s.pending_buf_size) {
              val = 1;
              break;
            }
          }
          if (s.gzindex < s.gzhead.name.length) {
            val = s.gzhead.name.charCodeAt(s.gzindex++) & 255;
          } else {
            val = 0;
          }
          put_byte(s, val);
        } while (val !== 0);
        if (s.gzhead.hcrc && s.pending > beg) {
          strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
        }
        if (val === 0) {
          s.gzindex = 0;
          s.status = COMMENT_STATE;
        }
      } else {
        s.status = COMMENT_STATE;
      }
    }
    if (s.status === COMMENT_STATE) {
      if (s.gzhead.comment) {
        beg = s.pending;
        do {
          if (s.pending === s.pending_buf_size) {
            if (s.gzhead.hcrc && s.pending > beg) {
              strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
            }
            flush_pending(strm);
            beg = s.pending;
            if (s.pending === s.pending_buf_size) {
              val = 1;
              break;
            }
          }
          if (s.gzindex < s.gzhead.comment.length) {
            val = s.gzhead.comment.charCodeAt(s.gzindex++) & 255;
          } else {
            val = 0;
          }
          put_byte(s, val);
        } while (val !== 0);
        if (s.gzhead.hcrc && s.pending > beg) {
          strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
        }
        if (val === 0) {
          s.status = HCRC_STATE;
        }
      } else {
        s.status = HCRC_STATE;
      }
    }
    if (s.status === HCRC_STATE) {
      if (s.gzhead.hcrc) {
        if (s.pending + 2 > s.pending_buf_size) {
          flush_pending(strm);
        }
        if (s.pending + 2 <= s.pending_buf_size) {
          put_byte(s, strm.adler & 255);
          put_byte(s, strm.adler >> 8 & 255);
          strm.adler = 0;
          s.status = BUSY_STATE;
        }
      } else {
        s.status = BUSY_STATE;
      }
    }
    if (s.pending !== 0) {
      flush_pending(strm);
      if (strm.avail_out === 0) {
        s.last_flush = -1;
        return Z_OK;
      }
    } else if (strm.avail_in === 0 && rank(flush) <= rank(old_flush) && flush !== Z_FINISH) {
      return err(strm, Z_BUF_ERROR);
    }
    if (s.status === FINISH_STATE && strm.avail_in !== 0) {
      return err(strm, Z_BUF_ERROR);
    }
    if (strm.avail_in !== 0 || s.lookahead !== 0 || flush !== Z_NO_FLUSH && s.status !== FINISH_STATE) {
      var bstate = s.strategy === Z_HUFFMAN_ONLY ? deflate_huff(s, flush) : s.strategy === Z_RLE ? deflate_rle(s, flush) : configuration_table[s.level].func(s, flush);
      if (bstate === BS_FINISH_STARTED || bstate === BS_FINISH_DONE) {
        s.status = FINISH_STATE;
      }
      if (bstate === BS_NEED_MORE || bstate === BS_FINISH_STARTED) {
        if (strm.avail_out === 0) {
          s.last_flush = -1;
        }
        return Z_OK;
      }
      if (bstate === BS_BLOCK_DONE) {
        if (flush === Z_PARTIAL_FLUSH) {
          trees._tr_align(s);
        } else if (flush !== Z_BLOCK) {
          trees._tr_stored_block(s, 0, 0, false);
          if (flush === Z_FULL_FLUSH) {
            zero(s.head);
            if (s.lookahead === 0) {
              s.strstart = 0;
              s.block_start = 0;
              s.insert = 0;
            }
          }
        }
        flush_pending(strm);
        if (strm.avail_out === 0) {
          s.last_flush = -1;
          return Z_OK;
        }
      }
    }
    if (flush !== Z_FINISH) {
      return Z_OK;
    }
    if (s.wrap <= 0) {
      return Z_STREAM_END;
    }
    if (s.wrap === 2) {
      put_byte(s, strm.adler & 255);
      put_byte(s, strm.adler >> 8 & 255);
      put_byte(s, strm.adler >> 16 & 255);
      put_byte(s, strm.adler >> 24 & 255);
      put_byte(s, strm.total_in & 255);
      put_byte(s, strm.total_in >> 8 & 255);
      put_byte(s, strm.total_in >> 16 & 255);
      put_byte(s, strm.total_in >> 24 & 255);
    } else {
      putShortMSB(s, strm.adler >>> 16);
      putShortMSB(s, strm.adler & 65535);
    }
    flush_pending(strm);
    if (s.wrap > 0) {
      s.wrap = -s.wrap;
    }
    return s.pending !== 0 ? Z_OK : Z_STREAM_END;
  }
  function deflateEnd(strm) {
    var status;
    if (!strm || !strm.state) {
      return Z_STREAM_ERROR;
    }
    status = strm.state.status;
    if (status !== INIT_STATE && status !== EXTRA_STATE && status !== NAME_STATE && status !== COMMENT_STATE && status !== HCRC_STATE && status !== BUSY_STATE && status !== FINISH_STATE) {
      return err(strm, Z_STREAM_ERROR);
    }
    strm.state = null;
    return status === BUSY_STATE ? err(strm, Z_DATA_ERROR) : Z_OK;
  }
  function deflateSetDictionary(strm, dictionary) {
    var dictLength = dictionary.length;
    var s;
    var str, n;
    var wrap;
    var avail;
    var next;
    var input;
    var tmpDict;
    if (!strm || !strm.state) {
      return Z_STREAM_ERROR;
    }
    s = strm.state;
    wrap = s.wrap;
    if (wrap === 2 || wrap === 1 && s.status !== INIT_STATE || s.lookahead) {
      return Z_STREAM_ERROR;
    }
    if (wrap === 1) {
      strm.adler = adler32(strm.adler, dictionary, dictLength, 0);
    }
    s.wrap = 0;
    if (dictLength >= s.w_size) {
      if (wrap === 0) {
        zero(s.head);
        s.strstart = 0;
        s.block_start = 0;
        s.insert = 0;
      }
      tmpDict = new utils.Buf8(s.w_size);
      utils.arraySet(tmpDict, dictionary, dictLength - s.w_size, s.w_size, 0);
      dictionary = tmpDict;
      dictLength = s.w_size;
    }
    avail = strm.avail_in;
    next = strm.next_in;
    input = strm.input;
    strm.avail_in = dictLength;
    strm.next_in = 0;
    strm.input = dictionary;
    fill_window(s);
    while (s.lookahead >= MIN_MATCH) {
      str = s.strstart;
      n = s.lookahead - (MIN_MATCH - 1);
      do {
        s.ins_h = (s.ins_h << s.hash_shift ^ s.window[str + MIN_MATCH - 1]) & s.hash_mask;
        s.prev[str & s.w_mask] = s.head[s.ins_h];
        s.head[s.ins_h] = str;
        str++;
      } while (--n);
      s.strstart = str;
      s.lookahead = MIN_MATCH - 1;
      fill_window(s);
    }
    s.strstart += s.lookahead;
    s.block_start = s.strstart;
    s.insert = s.lookahead;
    s.lookahead = 0;
    s.match_length = s.prev_length = MIN_MATCH - 1;
    s.match_available = 0;
    strm.next_in = next;
    strm.input = input;
    strm.avail_in = avail;
    s.wrap = wrap;
    return Z_OK;
  }
  exports.deflateInit = deflateInit;
  exports.deflateInit2 = deflateInit2;
  exports.deflateReset = deflateReset;
  exports.deflateResetKeep = deflateResetKeep;
  exports.deflateSetHeader = deflateSetHeader;
  exports.deflate = deflate;
  exports.deflateEnd = deflateEnd;
  exports.deflateSetDictionary = deflateSetDictionary;
  exports.deflateInfo = "pako deflate (from Nodeca project)";
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/utils/strings.js
var require_strings = __commonJS(function(exports) {
  var utils = require_common();
  var STR_APPLY_OK = true;
  var STR_APPLY_UIA_OK = true;
  try {
    String.fromCharCode.apply(null, [0]);
  } catch (__) {
    STR_APPLY_OK = false;
  }
  try {
    String.fromCharCode.apply(null, new Uint8Array(1));
  } catch (__) {
    STR_APPLY_UIA_OK = false;
  }
  var _utf8len = new utils.Buf8(256);
  for (q = 0;q < 256; q++) {
    _utf8len[q] = q >= 252 ? 6 : q >= 248 ? 5 : q >= 240 ? 4 : q >= 224 ? 3 : q >= 192 ? 2 : 1;
  }
  var q;
  _utf8len[254] = _utf8len[254] = 1;
  exports.string2buf = function(str) {
    var buf, c, c2, m_pos, i, str_len = str.length, buf_len = 0;
    for (m_pos = 0;m_pos < str_len; m_pos++) {
      c = str.charCodeAt(m_pos);
      if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
        c2 = str.charCodeAt(m_pos + 1);
        if ((c2 & 64512) === 56320) {
          c = 65536 + (c - 55296 << 10) + (c2 - 56320);
          m_pos++;
        }
      }
      buf_len += c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4;
    }
    buf = new utils.Buf8(buf_len);
    for (i = 0, m_pos = 0;i < buf_len; m_pos++) {
      c = str.charCodeAt(m_pos);
      if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
        c2 = str.charCodeAt(m_pos + 1);
        if ((c2 & 64512) === 56320) {
          c = 65536 + (c - 55296 << 10) + (c2 - 56320);
          m_pos++;
        }
      }
      if (c < 128) {
        buf[i++] = c;
      } else if (c < 2048) {
        buf[i++] = 192 | c >>> 6;
        buf[i++] = 128 | c & 63;
      } else if (c < 65536) {
        buf[i++] = 224 | c >>> 12;
        buf[i++] = 128 | c >>> 6 & 63;
        buf[i++] = 128 | c & 63;
      } else {
        buf[i++] = 240 | c >>> 18;
        buf[i++] = 128 | c >>> 12 & 63;
        buf[i++] = 128 | c >>> 6 & 63;
        buf[i++] = 128 | c & 63;
      }
    }
    return buf;
  };
  function buf2binstring(buf, len) {
    if (len < 65534) {
      if (buf.subarray && STR_APPLY_UIA_OK || !buf.subarray && STR_APPLY_OK) {
        return String.fromCharCode.apply(null, utils.shrinkBuf(buf, len));
      }
    }
    var result = "";
    for (var i = 0;i < len; i++) {
      result += String.fromCharCode(buf[i]);
    }
    return result;
  }
  exports.buf2binstring = function(buf) {
    return buf2binstring(buf, buf.length);
  };
  exports.binstring2buf = function(str) {
    var buf = new utils.Buf8(str.length);
    for (var i = 0, len = buf.length;i < len; i++) {
      buf[i] = str.charCodeAt(i);
    }
    return buf;
  };
  exports.buf2string = function(buf, max) {
    var i, out, c, c_len;
    var len = max || buf.length;
    var utf16buf = new Array(len * 2);
    for (out = 0, i = 0;i < len; ) {
      c = buf[i++];
      if (c < 128) {
        utf16buf[out++] = c;
        continue;
      }
      c_len = _utf8len[c];
      if (c_len > 4) {
        utf16buf[out++] = 65533;
        i += c_len - 1;
        continue;
      }
      c &= c_len === 2 ? 31 : c_len === 3 ? 15 : 7;
      while (c_len > 1 && i < len) {
        c = c << 6 | buf[i++] & 63;
        c_len--;
      }
      if (c_len > 1) {
        utf16buf[out++] = 65533;
        continue;
      }
      if (c < 65536) {
        utf16buf[out++] = c;
      } else {
        c -= 65536;
        utf16buf[out++] = 55296 | c >> 10 & 1023;
        utf16buf[out++] = 56320 | c & 1023;
      }
    }
    return buf2binstring(utf16buf, out);
  };
  exports.utf8border = function(buf, max) {
    var pos;
    max = max || buf.length;
    if (max > buf.length) {
      max = buf.length;
    }
    pos = max - 1;
    while (pos >= 0 && (buf[pos] & 192) === 128) {
      pos--;
    }
    if (pos < 0) {
      return max;
    }
    if (pos === 0) {
      return max;
    }
    return pos + _utf8len[buf[pos]] > max ? pos : max;
  };
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/zstream.js
var require_zstream = __commonJS(function(exports, module) {
  function ZStream() {
    this.input = null;
    this.next_in = 0;
    this.avail_in = 0;
    this.total_in = 0;
    this.output = null;
    this.next_out = 0;
    this.avail_out = 0;
    this.total_out = 0;
    this.msg = "";
    this.state = null;
    this.data_type = 2;
    this.adler = 0;
  }
  module.exports = ZStream;
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/deflate.js
var require_deflate2 = __commonJS(function(exports) {
  var zlib_deflate = require_deflate();
  var utils = require_common();
  var strings = require_strings();
  var msg = require_messages();
  var ZStream = require_zstream();
  var toString = Object.prototype.toString;
  var Z_NO_FLUSH = 0;
  var Z_FINISH = 4;
  var Z_OK = 0;
  var Z_STREAM_END = 1;
  var Z_SYNC_FLUSH = 2;
  var Z_DEFAULT_COMPRESSION = -1;
  var Z_DEFAULT_STRATEGY = 0;
  var Z_DEFLATED = 8;
  function Deflate(options) {
    if (!(this instanceof Deflate))
      return new Deflate(options);
    this.options = utils.assign({
      level: Z_DEFAULT_COMPRESSION,
      method: Z_DEFLATED,
      chunkSize: 16384,
      windowBits: 15,
      memLevel: 8,
      strategy: Z_DEFAULT_STRATEGY,
      to: ""
    }, options || {});
    var opt = this.options;
    if (opt.raw && opt.windowBits > 0) {
      opt.windowBits = -opt.windowBits;
    } else if (opt.gzip && opt.windowBits > 0 && opt.windowBits < 16) {
      opt.windowBits += 16;
    }
    this.err = 0;
    this.msg = "";
    this.ended = false;
    this.chunks = [];
    this.strm = new ZStream;
    this.strm.avail_out = 0;
    var status = zlib_deflate.deflateInit2(this.strm, opt.level, opt.method, opt.windowBits, opt.memLevel, opt.strategy);
    if (status !== Z_OK) {
      throw new Error(msg[status]);
    }
    if (opt.header) {
      zlib_deflate.deflateSetHeader(this.strm, opt.header);
    }
    if (opt.dictionary) {
      var dict;
      if (typeof opt.dictionary === "string") {
        dict = strings.string2buf(opt.dictionary);
      } else if (toString.call(opt.dictionary) === "[object ArrayBuffer]") {
        dict = new Uint8Array(opt.dictionary);
      } else {
        dict = opt.dictionary;
      }
      status = zlib_deflate.deflateSetDictionary(this.strm, dict);
      if (status !== Z_OK) {
        throw new Error(msg[status]);
      }
      this._dict_set = true;
    }
  }
  Deflate.prototype.push = function(data, mode) {
    var strm = this.strm;
    var chunkSize = this.options.chunkSize;
    var status, _mode;
    if (this.ended) {
      return false;
    }
    _mode = mode === ~~mode ? mode : mode === true ? Z_FINISH : Z_NO_FLUSH;
    if (typeof data === "string") {
      strm.input = strings.string2buf(data);
    } else if (toString.call(data) === "[object ArrayBuffer]") {
      strm.input = new Uint8Array(data);
    } else {
      strm.input = data;
    }
    strm.next_in = 0;
    strm.avail_in = strm.input.length;
    do {
      if (strm.avail_out === 0) {
        strm.output = new utils.Buf8(chunkSize);
        strm.next_out = 0;
        strm.avail_out = chunkSize;
      }
      status = zlib_deflate.deflate(strm, _mode);
      if (status !== Z_STREAM_END && status !== Z_OK) {
        this.onEnd(status);
        this.ended = true;
        return false;
      }
      if (strm.avail_out === 0 || strm.avail_in === 0 && (_mode === Z_FINISH || _mode === Z_SYNC_FLUSH)) {
        if (this.options.to === "string") {
          this.onData(strings.buf2binstring(utils.shrinkBuf(strm.output, strm.next_out)));
        } else {
          this.onData(utils.shrinkBuf(strm.output, strm.next_out));
        }
      }
    } while ((strm.avail_in > 0 || strm.avail_out === 0) && status !== Z_STREAM_END);
    if (_mode === Z_FINISH) {
      status = zlib_deflate.deflateEnd(this.strm);
      this.onEnd(status);
      this.ended = true;
      return status === Z_OK;
    }
    if (_mode === Z_SYNC_FLUSH) {
      this.onEnd(Z_OK);
      strm.avail_out = 0;
      return true;
    }
    return true;
  };
  Deflate.prototype.onData = function(chunk) {
    this.chunks.push(chunk);
  };
  Deflate.prototype.onEnd = function(status) {
    if (status === Z_OK) {
      if (this.options.to === "string") {
        this.result = this.chunks.join("");
      } else {
        this.result = utils.flattenChunks(this.chunks);
      }
    }
    this.chunks = [];
    this.err = status;
    this.msg = this.strm.msg;
  };
  function deflate(input, options) {
    var deflator = new Deflate(options);
    deflator.push(input, true);
    if (deflator.err) {
      throw deflator.msg || msg[deflator.err];
    }
    return deflator.result;
  }
  function deflateRaw(input, options) {
    options = options || {};
    options.raw = true;
    return deflate(input, options);
  }
  function gzip(input, options) {
    options = options || {};
    options.gzip = true;
    return deflate(input, options);
  }
  exports.Deflate = Deflate;
  exports.deflate = deflate;
  exports.deflateRaw = deflateRaw;
  exports.gzip = gzip;
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/inffast.js
var require_inffast = __commonJS(function(exports, module) {
  var BAD = 30;
  var TYPE = 12;
  module.exports = function inflate_fast(strm, start) {
    var state;
    var _in;
    var last;
    var _out;
    var beg;
    var end;
    var dmax;
    var wsize;
    var whave;
    var wnext;
    var s_window;
    var hold;
    var bits;
    var lcode;
    var dcode;
    var lmask;
    var dmask;
    var here;
    var op;
    var len;
    var dist;
    var from;
    var from_source;
    var input, output;
    state = strm.state;
    _in = strm.next_in;
    input = strm.input;
    last = _in + (strm.avail_in - 5);
    _out = strm.next_out;
    output = strm.output;
    beg = _out - (start - strm.avail_out);
    end = _out + (strm.avail_out - 257);
    dmax = state.dmax;
    wsize = state.wsize;
    whave = state.whave;
    wnext = state.wnext;
    s_window = state.window;
    hold = state.hold;
    bits = state.bits;
    lcode = state.lencode;
    dcode = state.distcode;
    lmask = (1 << state.lenbits) - 1;
    dmask = (1 << state.distbits) - 1;
    top:
      do {
        if (bits < 15) {
          hold += input[_in++] << bits;
          bits += 8;
          hold += input[_in++] << bits;
          bits += 8;
        }
        here = lcode[hold & lmask];
        dolen:
          for (;; ) {
            op = here >>> 24;
            hold >>>= op;
            bits -= op;
            op = here >>> 16 & 255;
            if (op === 0) {
              output[_out++] = here & 65535;
            } else if (op & 16) {
              len = here & 65535;
              op &= 15;
              if (op) {
                if (bits < op) {
                  hold += input[_in++] << bits;
                  bits += 8;
                }
                len += hold & (1 << op) - 1;
                hold >>>= op;
                bits -= op;
              }
              if (bits < 15) {
                hold += input[_in++] << bits;
                bits += 8;
                hold += input[_in++] << bits;
                bits += 8;
              }
              here = dcode[hold & dmask];
              dodist:
                for (;; ) {
                  op = here >>> 24;
                  hold >>>= op;
                  bits -= op;
                  op = here >>> 16 & 255;
                  if (op & 16) {
                    dist = here & 65535;
                    op &= 15;
                    if (bits < op) {
                      hold += input[_in++] << bits;
                      bits += 8;
                      if (bits < op) {
                        hold += input[_in++] << bits;
                        bits += 8;
                      }
                    }
                    dist += hold & (1 << op) - 1;
                    if (dist > dmax) {
                      strm.msg = "invalid distance too far back";
                      state.mode = BAD;
                      break top;
                    }
                    hold >>>= op;
                    bits -= op;
                    op = _out - beg;
                    if (dist > op) {
                      op = dist - op;
                      if (op > whave) {
                        if (state.sane) {
                          strm.msg = "invalid distance too far back";
                          state.mode = BAD;
                          break top;
                        }
                      }
                      from = 0;
                      from_source = s_window;
                      if (wnext === 0) {
                        from += wsize - op;
                        if (op < len) {
                          len -= op;
                          do {
                            output[_out++] = s_window[from++];
                          } while (--op);
                          from = _out - dist;
                          from_source = output;
                        }
                      } else if (wnext < op) {
                        from += wsize + wnext - op;
                        op -= wnext;
                        if (op < len) {
                          len -= op;
                          do {
                            output[_out++] = s_window[from++];
                          } while (--op);
                          from = 0;
                          if (wnext < len) {
                            op = wnext;
                            len -= op;
                            do {
                              output[_out++] = s_window[from++];
                            } while (--op);
                            from = _out - dist;
                            from_source = output;
                          }
                        }
                      } else {
                        from += wnext - op;
                        if (op < len) {
                          len -= op;
                          do {
                            output[_out++] = s_window[from++];
                          } while (--op);
                          from = _out - dist;
                          from_source = output;
                        }
                      }
                      while (len > 2) {
                        output[_out++] = from_source[from++];
                        output[_out++] = from_source[from++];
                        output[_out++] = from_source[from++];
                        len -= 3;
                      }
                      if (len) {
                        output[_out++] = from_source[from++];
                        if (len > 1) {
                          output[_out++] = from_source[from++];
                        }
                      }
                    } else {
                      from = _out - dist;
                      do {
                        output[_out++] = output[from++];
                        output[_out++] = output[from++];
                        output[_out++] = output[from++];
                        len -= 3;
                      } while (len > 2);
                      if (len) {
                        output[_out++] = output[from++];
                        if (len > 1) {
                          output[_out++] = output[from++];
                        }
                      }
                    }
                  } else if ((op & 64) === 0) {
                    here = dcode[(here & 65535) + (hold & (1 << op) - 1)];
                    continue dodist;
                  } else {
                    strm.msg = "invalid distance code";
                    state.mode = BAD;
                    break top;
                  }
                  break;
                }
            } else if ((op & 64) === 0) {
              here = lcode[(here & 65535) + (hold & (1 << op) - 1)];
              continue dolen;
            } else if (op & 32) {
              state.mode = TYPE;
              break top;
            } else {
              strm.msg = "invalid literal/length code";
              state.mode = BAD;
              break top;
            }
            break;
          }
      } while (_in < last && _out < end);
    len = bits >> 3;
    _in -= len;
    bits -= len << 3;
    hold &= (1 << bits) - 1;
    strm.next_in = _in;
    strm.next_out = _out;
    strm.avail_in = _in < last ? 5 + (last - _in) : 5 - (_in - last);
    strm.avail_out = _out < end ? 257 + (end - _out) : 257 - (_out - end);
    state.hold = hold;
    state.bits = bits;
    return;
  };
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/inftrees.js
var require_inftrees = __commonJS(function(exports, module) {
  var utils = require_common();
  var MAXBITS = 15;
  var ENOUGH_LENS = 852;
  var ENOUGH_DISTS = 592;
  var CODES = 0;
  var LENS = 1;
  var DISTS = 2;
  var lbase = [
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    13,
    15,
    17,
    19,
    23,
    27,
    31,
    35,
    43,
    51,
    59,
    67,
    83,
    99,
    115,
    131,
    163,
    195,
    227,
    258,
    0,
    0
  ];
  var lext = [
    16,
    16,
    16,
    16,
    16,
    16,
    16,
    16,
    17,
    17,
    17,
    17,
    18,
    18,
    18,
    18,
    19,
    19,
    19,
    19,
    20,
    20,
    20,
    20,
    21,
    21,
    21,
    21,
    16,
    72,
    78
  ];
  var dbase = [
    1,
    2,
    3,
    4,
    5,
    7,
    9,
    13,
    17,
    25,
    33,
    49,
    65,
    97,
    129,
    193,
    257,
    385,
    513,
    769,
    1025,
    1537,
    2049,
    3073,
    4097,
    6145,
    8193,
    12289,
    16385,
    24577,
    0,
    0
  ];
  var dext = [
    16,
    16,
    16,
    16,
    17,
    17,
    18,
    18,
    19,
    19,
    20,
    20,
    21,
    21,
    22,
    22,
    23,
    23,
    24,
    24,
    25,
    25,
    26,
    26,
    27,
    27,
    28,
    28,
    29,
    29,
    64,
    64
  ];
  module.exports = function inflate_table(type, lens, lens_index, codes, table, table_index, work, opts) {
    var bits = opts.bits;
    var len = 0;
    var sym = 0;
    var min = 0, max = 0;
    var root = 0;
    var curr = 0;
    var drop = 0;
    var left = 0;
    var used = 0;
    var huff = 0;
    var incr;
    var fill;
    var low;
    var mask;
    var next;
    var base = null;
    var base_index = 0;
    var end;
    var count = new utils.Buf16(MAXBITS + 1);
    var offs = new utils.Buf16(MAXBITS + 1);
    var extra = null;
    var extra_index = 0;
    var here_bits, here_op, here_val;
    for (len = 0;len <= MAXBITS; len++) {
      count[len] = 0;
    }
    for (sym = 0;sym < codes; sym++) {
      count[lens[lens_index + sym]]++;
    }
    root = bits;
    for (max = MAXBITS;max >= 1; max--) {
      if (count[max] !== 0) {
        break;
      }
    }
    if (root > max) {
      root = max;
    }
    if (max === 0) {
      table[table_index++] = 1 << 24 | 64 << 16 | 0;
      table[table_index++] = 1 << 24 | 64 << 16 | 0;
      opts.bits = 1;
      return 0;
    }
    for (min = 1;min < max; min++) {
      if (count[min] !== 0) {
        break;
      }
    }
    if (root < min) {
      root = min;
    }
    left = 1;
    for (len = 1;len <= MAXBITS; len++) {
      left <<= 1;
      left -= count[len];
      if (left < 0) {
        return -1;
      }
    }
    if (left > 0 && (type === CODES || max !== 1)) {
      return -1;
    }
    offs[1] = 0;
    for (len = 1;len < MAXBITS; len++) {
      offs[len + 1] = offs[len] + count[len];
    }
    for (sym = 0;sym < codes; sym++) {
      if (lens[lens_index + sym] !== 0) {
        work[offs[lens[lens_index + sym]]++] = sym;
      }
    }
    if (type === CODES) {
      base = extra = work;
      end = 19;
    } else if (type === LENS) {
      base = lbase;
      base_index -= 257;
      extra = lext;
      extra_index -= 257;
      end = 256;
    } else {
      base = dbase;
      extra = dext;
      end = -1;
    }
    huff = 0;
    sym = 0;
    len = min;
    next = table_index;
    curr = root;
    drop = 0;
    low = -1;
    used = 1 << root;
    mask = used - 1;
    if (type === LENS && used > ENOUGH_LENS || type === DISTS && used > ENOUGH_DISTS) {
      return 1;
    }
    for (;; ) {
      here_bits = len - drop;
      if (work[sym] < end) {
        here_op = 0;
        here_val = work[sym];
      } else if (work[sym] > end) {
        here_op = extra[extra_index + work[sym]];
        here_val = base[base_index + work[sym]];
      } else {
        here_op = 32 + 64;
        here_val = 0;
      }
      incr = 1 << len - drop;
      fill = 1 << curr;
      min = fill;
      do {
        fill -= incr;
        table[next + (huff >> drop) + fill] = here_bits << 24 | here_op << 16 | here_val | 0;
      } while (fill !== 0);
      incr = 1 << len - 1;
      while (huff & incr) {
        incr >>= 1;
      }
      if (incr !== 0) {
        huff &= incr - 1;
        huff += incr;
      } else {
        huff = 0;
      }
      sym++;
      if (--count[len] === 0) {
        if (len === max) {
          break;
        }
        len = lens[lens_index + work[sym]];
      }
      if (len > root && (huff & mask) !== low) {
        if (drop === 0) {
          drop = root;
        }
        next += min;
        curr = len - drop;
        left = 1 << curr;
        while (curr + drop < max) {
          left -= count[curr + drop];
          if (left <= 0) {
            break;
          }
          curr++;
          left <<= 1;
        }
        used += 1 << curr;
        if (type === LENS && used > ENOUGH_LENS || type === DISTS && used > ENOUGH_DISTS) {
          return 1;
        }
        low = huff & mask;
        table[low] = root << 24 | curr << 16 | next - table_index | 0;
      }
    }
    if (huff !== 0) {
      table[next + huff] = len - drop << 24 | 64 << 16 | 0;
    }
    opts.bits = root;
    return 0;
  };
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/inflate.js
var require_inflate = __commonJS(function(exports) {
  var utils = require_common();
  var adler32 = require_adler32();
  var crc32 = require_crc322();
  var inflate_fast = require_inffast();
  var inflate_table = require_inftrees();
  var CODES = 0;
  var LENS = 1;
  var DISTS = 2;
  var Z_FINISH = 4;
  var Z_BLOCK = 5;
  var Z_TREES = 6;
  var Z_OK = 0;
  var Z_STREAM_END = 1;
  var Z_NEED_DICT = 2;
  var Z_STREAM_ERROR = -2;
  var Z_DATA_ERROR = -3;
  var Z_MEM_ERROR = -4;
  var Z_BUF_ERROR = -5;
  var Z_DEFLATED = 8;
  var HEAD = 1;
  var FLAGS = 2;
  var TIME = 3;
  var OS = 4;
  var EXLEN = 5;
  var EXTRA = 6;
  var NAME = 7;
  var COMMENT = 8;
  var HCRC = 9;
  var DICTID = 10;
  var DICT = 11;
  var TYPE = 12;
  var TYPEDO = 13;
  var STORED = 14;
  var COPY_ = 15;
  var COPY = 16;
  var TABLE = 17;
  var LENLENS = 18;
  var CODELENS = 19;
  var LEN_ = 20;
  var LEN = 21;
  var LENEXT = 22;
  var DIST = 23;
  var DISTEXT = 24;
  var MATCH = 25;
  var LIT = 26;
  var CHECK = 27;
  var LENGTH = 28;
  var DONE = 29;
  var BAD = 30;
  var MEM = 31;
  var SYNC = 32;
  var ENOUGH_LENS = 852;
  var ENOUGH_DISTS = 592;
  var MAX_WBITS = 15;
  var DEF_WBITS = MAX_WBITS;
  function zswap32(q) {
    return (q >>> 24 & 255) + (q >>> 8 & 65280) + ((q & 65280) << 8) + ((q & 255) << 24);
  }
  function InflateState() {
    this.mode = 0;
    this.last = false;
    this.wrap = 0;
    this.havedict = false;
    this.flags = 0;
    this.dmax = 0;
    this.check = 0;
    this.total = 0;
    this.head = null;
    this.wbits = 0;
    this.wsize = 0;
    this.whave = 0;
    this.wnext = 0;
    this.window = null;
    this.hold = 0;
    this.bits = 0;
    this.length = 0;
    this.offset = 0;
    this.extra = 0;
    this.lencode = null;
    this.distcode = null;
    this.lenbits = 0;
    this.distbits = 0;
    this.ncode = 0;
    this.nlen = 0;
    this.ndist = 0;
    this.have = 0;
    this.next = null;
    this.lens = new utils.Buf16(320);
    this.work = new utils.Buf16(288);
    this.lendyn = null;
    this.distdyn = null;
    this.sane = 0;
    this.back = 0;
    this.was = 0;
  }
  function inflateResetKeep(strm) {
    var state;
    if (!strm || !strm.state) {
      return Z_STREAM_ERROR;
    }
    state = strm.state;
    strm.total_in = strm.total_out = state.total = 0;
    strm.msg = "";
    if (state.wrap) {
      strm.adler = state.wrap & 1;
    }
    state.mode = HEAD;
    state.last = 0;
    state.havedict = 0;
    state.dmax = 32768;
    state.head = null;
    state.hold = 0;
    state.bits = 0;
    state.lencode = state.lendyn = new utils.Buf32(ENOUGH_LENS);
    state.distcode = state.distdyn = new utils.Buf32(ENOUGH_DISTS);
    state.sane = 1;
    state.back = -1;
    return Z_OK;
  }
  function inflateReset(strm) {
    var state;
    if (!strm || !strm.state) {
      return Z_STREAM_ERROR;
    }
    state = strm.state;
    state.wsize = 0;
    state.whave = 0;
    state.wnext = 0;
    return inflateResetKeep(strm);
  }
  function inflateReset2(strm, windowBits) {
    var wrap;
    var state;
    if (!strm || !strm.state) {
      return Z_STREAM_ERROR;
    }
    state = strm.state;
    if (windowBits < 0) {
      wrap = 0;
      windowBits = -windowBits;
    } else {
      wrap = (windowBits >> 4) + 1;
      if (windowBits < 48) {
        windowBits &= 15;
      }
    }
    if (windowBits && (windowBits < 8 || windowBits > 15)) {
      return Z_STREAM_ERROR;
    }
    if (state.window !== null && state.wbits !== windowBits) {
      state.window = null;
    }
    state.wrap = wrap;
    state.wbits = windowBits;
    return inflateReset(strm);
  }
  function inflateInit2(strm, windowBits) {
    var ret;
    var state;
    if (!strm) {
      return Z_STREAM_ERROR;
    }
    state = new InflateState;
    strm.state = state;
    state.window = null;
    ret = inflateReset2(strm, windowBits);
    if (ret !== Z_OK) {
      strm.state = null;
    }
    return ret;
  }
  function inflateInit(strm) {
    return inflateInit2(strm, DEF_WBITS);
  }
  var virgin = true;
  var lenfix;
  var distfix;
  function fixedtables(state) {
    if (virgin) {
      var sym;
      lenfix = new utils.Buf32(512);
      distfix = new utils.Buf32(32);
      sym = 0;
      while (sym < 144) {
        state.lens[sym++] = 8;
      }
      while (sym < 256) {
        state.lens[sym++] = 9;
      }
      while (sym < 280) {
        state.lens[sym++] = 7;
      }
      while (sym < 288) {
        state.lens[sym++] = 8;
      }
      inflate_table(LENS, state.lens, 0, 288, lenfix, 0, state.work, { bits: 9 });
      sym = 0;
      while (sym < 32) {
        state.lens[sym++] = 5;
      }
      inflate_table(DISTS, state.lens, 0, 32, distfix, 0, state.work, { bits: 5 });
      virgin = false;
    }
    state.lencode = lenfix;
    state.lenbits = 9;
    state.distcode = distfix;
    state.distbits = 5;
  }
  function updatewindow(strm, src, end, copy) {
    var dist;
    var state = strm.state;
    if (state.window === null) {
      state.wsize = 1 << state.wbits;
      state.wnext = 0;
      state.whave = 0;
      state.window = new utils.Buf8(state.wsize);
    }
    if (copy >= state.wsize) {
      utils.arraySet(state.window, src, end - state.wsize, state.wsize, 0);
      state.wnext = 0;
      state.whave = state.wsize;
    } else {
      dist = state.wsize - state.wnext;
      if (dist > copy) {
        dist = copy;
      }
      utils.arraySet(state.window, src, end - copy, dist, state.wnext);
      copy -= dist;
      if (copy) {
        utils.arraySet(state.window, src, end - copy, copy, 0);
        state.wnext = copy;
        state.whave = state.wsize;
      } else {
        state.wnext += dist;
        if (state.wnext === state.wsize) {
          state.wnext = 0;
        }
        if (state.whave < state.wsize) {
          state.whave += dist;
        }
      }
    }
    return 0;
  }
  function inflate(strm, flush) {
    var state;
    var input, output;
    var next;
    var put;
    var have, left;
    var hold;
    var bits;
    var _in, _out;
    var copy;
    var from;
    var from_source;
    var here = 0;
    var here_bits, here_op, here_val;
    var last_bits, last_op, last_val;
    var len;
    var ret;
    var hbuf = new utils.Buf8(4);
    var opts;
    var n;
    var order = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
    if (!strm || !strm.state || !strm.output || !strm.input && strm.avail_in !== 0) {
      return Z_STREAM_ERROR;
    }
    state = strm.state;
    if (state.mode === TYPE) {
      state.mode = TYPEDO;
    }
    put = strm.next_out;
    output = strm.output;
    left = strm.avail_out;
    next = strm.next_in;
    input = strm.input;
    have = strm.avail_in;
    hold = state.hold;
    bits = state.bits;
    _in = have;
    _out = left;
    ret = Z_OK;
    inf_leave:
      for (;; ) {
        switch (state.mode) {
          case HEAD:
            if (state.wrap === 0) {
              state.mode = TYPEDO;
              break;
            }
            while (bits < 16) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (state.wrap & 2 && hold === 35615) {
              state.check = 0;
              hbuf[0] = hold & 255;
              hbuf[1] = hold >>> 8 & 255;
              state.check = crc32(state.check, hbuf, 2, 0);
              hold = 0;
              bits = 0;
              state.mode = FLAGS;
              break;
            }
            state.flags = 0;
            if (state.head) {
              state.head.done = false;
            }
            if (!(state.wrap & 1) || (((hold & 255) << 8) + (hold >> 8)) % 31) {
              strm.msg = "incorrect header check";
              state.mode = BAD;
              break;
            }
            if ((hold & 15) !== Z_DEFLATED) {
              strm.msg = "unknown compression method";
              state.mode = BAD;
              break;
            }
            hold >>>= 4;
            bits -= 4;
            len = (hold & 15) + 8;
            if (state.wbits === 0) {
              state.wbits = len;
            } else if (len > state.wbits) {
              strm.msg = "invalid window size";
              state.mode = BAD;
              break;
            }
            state.dmax = 1 << len;
            strm.adler = state.check = 1;
            state.mode = hold & 512 ? DICTID : TYPE;
            hold = 0;
            bits = 0;
            break;
          case FLAGS:
            while (bits < 16) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            state.flags = hold;
            if ((state.flags & 255) !== Z_DEFLATED) {
              strm.msg = "unknown compression method";
              state.mode = BAD;
              break;
            }
            if (state.flags & 57344) {
              strm.msg = "unknown header flags set";
              state.mode = BAD;
              break;
            }
            if (state.head) {
              state.head.text = hold >> 8 & 1;
            }
            if (state.flags & 512) {
              hbuf[0] = hold & 255;
              hbuf[1] = hold >>> 8 & 255;
              state.check = crc32(state.check, hbuf, 2, 0);
            }
            hold = 0;
            bits = 0;
            state.mode = TIME;
          case TIME:
            while (bits < 32) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (state.head) {
              state.head.time = hold;
            }
            if (state.flags & 512) {
              hbuf[0] = hold & 255;
              hbuf[1] = hold >>> 8 & 255;
              hbuf[2] = hold >>> 16 & 255;
              hbuf[3] = hold >>> 24 & 255;
              state.check = crc32(state.check, hbuf, 4, 0);
            }
            hold = 0;
            bits = 0;
            state.mode = OS;
          case OS:
            while (bits < 16) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (state.head) {
              state.head.xflags = hold & 255;
              state.head.os = hold >> 8;
            }
            if (state.flags & 512) {
              hbuf[0] = hold & 255;
              hbuf[1] = hold >>> 8 & 255;
              state.check = crc32(state.check, hbuf, 2, 0);
            }
            hold = 0;
            bits = 0;
            state.mode = EXLEN;
          case EXLEN:
            if (state.flags & 1024) {
              while (bits < 16) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.length = hold;
              if (state.head) {
                state.head.extra_len = hold;
              }
              if (state.flags & 512) {
                hbuf[0] = hold & 255;
                hbuf[1] = hold >>> 8 & 255;
                state.check = crc32(state.check, hbuf, 2, 0);
              }
              hold = 0;
              bits = 0;
            } else if (state.head) {
              state.head.extra = null;
            }
            state.mode = EXTRA;
          case EXTRA:
            if (state.flags & 1024) {
              copy = state.length;
              if (copy > have) {
                copy = have;
              }
              if (copy) {
                if (state.head) {
                  len = state.head.extra_len - state.length;
                  if (!state.head.extra) {
                    state.head.extra = new Array(state.head.extra_len);
                  }
                  utils.arraySet(state.head.extra, input, next, copy, len);
                }
                if (state.flags & 512) {
                  state.check = crc32(state.check, input, copy, next);
                }
                have -= copy;
                next += copy;
                state.length -= copy;
              }
              if (state.length) {
                break inf_leave;
              }
            }
            state.length = 0;
            state.mode = NAME;
          case NAME:
            if (state.flags & 2048) {
              if (have === 0) {
                break inf_leave;
              }
              copy = 0;
              do {
                len = input[next + copy++];
                if (state.head && len && state.length < 65536) {
                  state.head.name += String.fromCharCode(len);
                }
              } while (len && copy < have);
              if (state.flags & 512) {
                state.check = crc32(state.check, input, copy, next);
              }
              have -= copy;
              next += copy;
              if (len) {
                break inf_leave;
              }
            } else if (state.head) {
              state.head.name = null;
            }
            state.length = 0;
            state.mode = COMMENT;
          case COMMENT:
            if (state.flags & 4096) {
              if (have === 0) {
                break inf_leave;
              }
              copy = 0;
              do {
                len = input[next + copy++];
                if (state.head && len && state.length < 65536) {
                  state.head.comment += String.fromCharCode(len);
                }
              } while (len && copy < have);
              if (state.flags & 512) {
                state.check = crc32(state.check, input, copy, next);
              }
              have -= copy;
              next += copy;
              if (len) {
                break inf_leave;
              }
            } else if (state.head) {
              state.head.comment = null;
            }
            state.mode = HCRC;
          case HCRC:
            if (state.flags & 512) {
              while (bits < 16) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if (hold !== (state.check & 65535)) {
                strm.msg = "header crc mismatch";
                state.mode = BAD;
                break;
              }
              hold = 0;
              bits = 0;
            }
            if (state.head) {
              state.head.hcrc = state.flags >> 9 & 1;
              state.head.done = true;
            }
            strm.adler = state.check = 0;
            state.mode = TYPE;
            break;
          case DICTID:
            while (bits < 32) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            strm.adler = state.check = zswap32(hold);
            hold = 0;
            bits = 0;
            state.mode = DICT;
          case DICT:
            if (state.havedict === 0) {
              strm.next_out = put;
              strm.avail_out = left;
              strm.next_in = next;
              strm.avail_in = have;
              state.hold = hold;
              state.bits = bits;
              return Z_NEED_DICT;
            }
            strm.adler = state.check = 1;
            state.mode = TYPE;
          case TYPE:
            if (flush === Z_BLOCK || flush === Z_TREES) {
              break inf_leave;
            }
          case TYPEDO:
            if (state.last) {
              hold >>>= bits & 7;
              bits -= bits & 7;
              state.mode = CHECK;
              break;
            }
            while (bits < 3) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            state.last = hold & 1;
            hold >>>= 1;
            bits -= 1;
            switch (hold & 3) {
              case 0:
                state.mode = STORED;
                break;
              case 1:
                fixedtables(state);
                state.mode = LEN_;
                if (flush === Z_TREES) {
                  hold >>>= 2;
                  bits -= 2;
                  break inf_leave;
                }
                break;
              case 2:
                state.mode = TABLE;
                break;
              case 3:
                strm.msg = "invalid block type";
                state.mode = BAD;
            }
            hold >>>= 2;
            bits -= 2;
            break;
          case STORED:
            hold >>>= bits & 7;
            bits -= bits & 7;
            while (bits < 32) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if ((hold & 65535) !== (hold >>> 16 ^ 65535)) {
              strm.msg = "invalid stored block lengths";
              state.mode = BAD;
              break;
            }
            state.length = hold & 65535;
            hold = 0;
            bits = 0;
            state.mode = COPY_;
            if (flush === Z_TREES) {
              break inf_leave;
            }
          case COPY_:
            state.mode = COPY;
          case COPY:
            copy = state.length;
            if (copy) {
              if (copy > have) {
                copy = have;
              }
              if (copy > left) {
                copy = left;
              }
              if (copy === 0) {
                break inf_leave;
              }
              utils.arraySet(output, input, next, copy, put);
              have -= copy;
              next += copy;
              left -= copy;
              put += copy;
              state.length -= copy;
              break;
            }
            state.mode = TYPE;
            break;
          case TABLE:
            while (bits < 14) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            state.nlen = (hold & 31) + 257;
            hold >>>= 5;
            bits -= 5;
            state.ndist = (hold & 31) + 1;
            hold >>>= 5;
            bits -= 5;
            state.ncode = (hold & 15) + 4;
            hold >>>= 4;
            bits -= 4;
            if (state.nlen > 286 || state.ndist > 30) {
              strm.msg = "too many length or distance symbols";
              state.mode = BAD;
              break;
            }
            state.have = 0;
            state.mode = LENLENS;
          case LENLENS:
            while (state.have < state.ncode) {
              while (bits < 3) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.lens[order[state.have++]] = hold & 7;
              hold >>>= 3;
              bits -= 3;
            }
            while (state.have < 19) {
              state.lens[order[state.have++]] = 0;
            }
            state.lencode = state.lendyn;
            state.lenbits = 7;
            opts = { bits: state.lenbits };
            ret = inflate_table(CODES, state.lens, 0, 19, state.lencode, 0, state.work, opts);
            state.lenbits = opts.bits;
            if (ret) {
              strm.msg = "invalid code lengths set";
              state.mode = BAD;
              break;
            }
            state.have = 0;
            state.mode = CODELENS;
          case CODELENS:
            while (state.have < state.nlen + state.ndist) {
              for (;; ) {
                here = state.lencode[hold & (1 << state.lenbits) - 1];
                here_bits = here >>> 24;
                here_op = here >>> 16 & 255;
                here_val = here & 65535;
                if (here_bits <= bits) {
                  break;
                }
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if (here_val < 16) {
                hold >>>= here_bits;
                bits -= here_bits;
                state.lens[state.have++] = here_val;
              } else {
                if (here_val === 16) {
                  n = here_bits + 2;
                  while (bits < n) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  hold >>>= here_bits;
                  bits -= here_bits;
                  if (state.have === 0) {
                    strm.msg = "invalid bit length repeat";
                    state.mode = BAD;
                    break;
                  }
                  len = state.lens[state.have - 1];
                  copy = 3 + (hold & 3);
                  hold >>>= 2;
                  bits -= 2;
                } else if (here_val === 17) {
                  n = here_bits + 3;
                  while (bits < n) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  hold >>>= here_bits;
                  bits -= here_bits;
                  len = 0;
                  copy = 3 + (hold & 7);
                  hold >>>= 3;
                  bits -= 3;
                } else {
                  n = here_bits + 7;
                  while (bits < n) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  hold >>>= here_bits;
                  bits -= here_bits;
                  len = 0;
                  copy = 11 + (hold & 127);
                  hold >>>= 7;
                  bits -= 7;
                }
                if (state.have + copy > state.nlen + state.ndist) {
                  strm.msg = "invalid bit length repeat";
                  state.mode = BAD;
                  break;
                }
                while (copy--) {
                  state.lens[state.have++] = len;
                }
              }
            }
            if (state.mode === BAD) {
              break;
            }
            if (state.lens[256] === 0) {
              strm.msg = "invalid code -- missing end-of-block";
              state.mode = BAD;
              break;
            }
            state.lenbits = 9;
            opts = { bits: state.lenbits };
            ret = inflate_table(LENS, state.lens, 0, state.nlen, state.lencode, 0, state.work, opts);
            state.lenbits = opts.bits;
            if (ret) {
              strm.msg = "invalid literal/lengths set";
              state.mode = BAD;
              break;
            }
            state.distbits = 6;
            state.distcode = state.distdyn;
            opts = { bits: state.distbits };
            ret = inflate_table(DISTS, state.lens, state.nlen, state.ndist, state.distcode, 0, state.work, opts);
            state.distbits = opts.bits;
            if (ret) {
              strm.msg = "invalid distances set";
              state.mode = BAD;
              break;
            }
            state.mode = LEN_;
            if (flush === Z_TREES) {
              break inf_leave;
            }
          case LEN_:
            state.mode = LEN;
          case LEN:
            if (have >= 6 && left >= 258) {
              strm.next_out = put;
              strm.avail_out = left;
              strm.next_in = next;
              strm.avail_in = have;
              state.hold = hold;
              state.bits = bits;
              inflate_fast(strm, _out);
              put = strm.next_out;
              output = strm.output;
              left = strm.avail_out;
              next = strm.next_in;
              input = strm.input;
              have = strm.avail_in;
              hold = state.hold;
              bits = state.bits;
              if (state.mode === TYPE) {
                state.back = -1;
              }
              break;
            }
            state.back = 0;
            for (;; ) {
              here = state.lencode[hold & (1 << state.lenbits) - 1];
              here_bits = here >>> 24;
              here_op = here >>> 16 & 255;
              here_val = here & 65535;
              if (here_bits <= bits) {
                break;
              }
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (here_op && (here_op & 240) === 0) {
              last_bits = here_bits;
              last_op = here_op;
              last_val = here_val;
              for (;; ) {
                here = state.lencode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
                here_bits = here >>> 24;
                here_op = here >>> 16 & 255;
                here_val = here & 65535;
                if (last_bits + here_bits <= bits) {
                  break;
                }
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              hold >>>= last_bits;
              bits -= last_bits;
              state.back += last_bits;
            }
            hold >>>= here_bits;
            bits -= here_bits;
            state.back += here_bits;
            state.length = here_val;
            if (here_op === 0) {
              state.mode = LIT;
              break;
            }
            if (here_op & 32) {
              state.back = -1;
              state.mode = TYPE;
              break;
            }
            if (here_op & 64) {
              strm.msg = "invalid literal/length code";
              state.mode = BAD;
              break;
            }
            state.extra = here_op & 15;
            state.mode = LENEXT;
          case LENEXT:
            if (state.extra) {
              n = state.extra;
              while (bits < n) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.length += hold & (1 << state.extra) - 1;
              hold >>>= state.extra;
              bits -= state.extra;
              state.back += state.extra;
            }
            state.was = state.length;
            state.mode = DIST;
          case DIST:
            for (;; ) {
              here = state.distcode[hold & (1 << state.distbits) - 1];
              here_bits = here >>> 24;
              here_op = here >>> 16 & 255;
              here_val = here & 65535;
              if (here_bits <= bits) {
                break;
              }
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if ((here_op & 240) === 0) {
              last_bits = here_bits;
              last_op = here_op;
              last_val = here_val;
              for (;; ) {
                here = state.distcode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
                here_bits = here >>> 24;
                here_op = here >>> 16 & 255;
                here_val = here & 65535;
                if (last_bits + here_bits <= bits) {
                  break;
                }
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              hold >>>= last_bits;
              bits -= last_bits;
              state.back += last_bits;
            }
            hold >>>= here_bits;
            bits -= here_bits;
            state.back += here_bits;
            if (here_op & 64) {
              strm.msg = "invalid distance code";
              state.mode = BAD;
              break;
            }
            state.offset = here_val;
            state.extra = here_op & 15;
            state.mode = DISTEXT;
          case DISTEXT:
            if (state.extra) {
              n = state.extra;
              while (bits < n) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.offset += hold & (1 << state.extra) - 1;
              hold >>>= state.extra;
              bits -= state.extra;
              state.back += state.extra;
            }
            if (state.offset > state.dmax) {
              strm.msg = "invalid distance too far back";
              state.mode = BAD;
              break;
            }
            state.mode = MATCH;
          case MATCH:
            if (left === 0) {
              break inf_leave;
            }
            copy = _out - left;
            if (state.offset > copy) {
              copy = state.offset - copy;
              if (copy > state.whave) {
                if (state.sane) {
                  strm.msg = "invalid distance too far back";
                  state.mode = BAD;
                  break;
                }
              }
              if (copy > state.wnext) {
                copy -= state.wnext;
                from = state.wsize - copy;
              } else {
                from = state.wnext - copy;
              }
              if (copy > state.length) {
                copy = state.length;
              }
              from_source = state.window;
            } else {
              from_source = output;
              from = put - state.offset;
              copy = state.length;
            }
            if (copy > left) {
              copy = left;
            }
            left -= copy;
            state.length -= copy;
            do {
              output[put++] = from_source[from++];
            } while (--copy);
            if (state.length === 0) {
              state.mode = LEN;
            }
            break;
          case LIT:
            if (left === 0) {
              break inf_leave;
            }
            output[put++] = state.length;
            left--;
            state.mode = LEN;
            break;
          case CHECK:
            if (state.wrap) {
              while (bits < 32) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold |= input[next++] << bits;
                bits += 8;
              }
              _out -= left;
              strm.total_out += _out;
              state.total += _out;
              if (_out) {
                strm.adler = state.check = state.flags ? crc32(state.check, output, _out, put - _out) : adler32(state.check, output, _out, put - _out);
              }
              _out = left;
              if ((state.flags ? hold : zswap32(hold)) !== state.check) {
                strm.msg = "incorrect data check";
                state.mode = BAD;
                break;
              }
              hold = 0;
              bits = 0;
            }
            state.mode = LENGTH;
          case LENGTH:
            if (state.wrap && state.flags) {
              while (bits < 32) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if (hold !== (state.total & 4294967295)) {
                strm.msg = "incorrect length check";
                state.mode = BAD;
                break;
              }
              hold = 0;
              bits = 0;
            }
            state.mode = DONE;
          case DONE:
            ret = Z_STREAM_END;
            break inf_leave;
          case BAD:
            ret = Z_DATA_ERROR;
            break inf_leave;
          case MEM:
            return Z_MEM_ERROR;
          case SYNC:
          default:
            return Z_STREAM_ERROR;
        }
      }
    strm.next_out = put;
    strm.avail_out = left;
    strm.next_in = next;
    strm.avail_in = have;
    state.hold = hold;
    state.bits = bits;
    if (state.wsize || _out !== strm.avail_out && state.mode < BAD && (state.mode < CHECK || flush !== Z_FINISH)) {
      if (updatewindow(strm, strm.output, strm.next_out, _out - strm.avail_out)) {
        state.mode = MEM;
        return Z_MEM_ERROR;
      }
    }
    _in -= strm.avail_in;
    _out -= strm.avail_out;
    strm.total_in += _in;
    strm.total_out += _out;
    state.total += _out;
    if (state.wrap && _out) {
      strm.adler = state.check = state.flags ? crc32(state.check, output, _out, strm.next_out - _out) : adler32(state.check, output, _out, strm.next_out - _out);
    }
    strm.data_type = state.bits + (state.last ? 64 : 0) + (state.mode === TYPE ? 128 : 0) + (state.mode === LEN_ || state.mode === COPY_ ? 256 : 0);
    if ((_in === 0 && _out === 0 || flush === Z_FINISH) && ret === Z_OK) {
      ret = Z_BUF_ERROR;
    }
    return ret;
  }
  function inflateEnd(strm) {
    if (!strm || !strm.state) {
      return Z_STREAM_ERROR;
    }
    var state = strm.state;
    if (state.window) {
      state.window = null;
    }
    strm.state = null;
    return Z_OK;
  }
  function inflateGetHeader(strm, head) {
    var state;
    if (!strm || !strm.state) {
      return Z_STREAM_ERROR;
    }
    state = strm.state;
    if ((state.wrap & 2) === 0) {
      return Z_STREAM_ERROR;
    }
    state.head = head;
    head.done = false;
    return Z_OK;
  }
  function inflateSetDictionary(strm, dictionary) {
    var dictLength = dictionary.length;
    var state;
    var dictid;
    var ret;
    if (!strm || !strm.state) {
      return Z_STREAM_ERROR;
    }
    state = strm.state;
    if (state.wrap !== 0 && state.mode !== DICT) {
      return Z_STREAM_ERROR;
    }
    if (state.mode === DICT) {
      dictid = 1;
      dictid = adler32(dictid, dictionary, dictLength, 0);
      if (dictid !== state.check) {
        return Z_DATA_ERROR;
      }
    }
    ret = updatewindow(strm, dictionary, dictLength, dictLength);
    if (ret) {
      state.mode = MEM;
      return Z_MEM_ERROR;
    }
    state.havedict = 1;
    return Z_OK;
  }
  exports.inflateReset = inflateReset;
  exports.inflateReset2 = inflateReset2;
  exports.inflateResetKeep = inflateResetKeep;
  exports.inflateInit = inflateInit;
  exports.inflateInit2 = inflateInit2;
  exports.inflate = inflate;
  exports.inflateEnd = inflateEnd;
  exports.inflateGetHeader = inflateGetHeader;
  exports.inflateSetDictionary = inflateSetDictionary;
  exports.inflateInfo = "pako inflate (from Nodeca project)";
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/constants.js
var require_constants = __commonJS(function(exports, module) {
  module.exports = {
    Z_NO_FLUSH: 0,
    Z_PARTIAL_FLUSH: 1,
    Z_SYNC_FLUSH: 2,
    Z_FULL_FLUSH: 3,
    Z_FINISH: 4,
    Z_BLOCK: 5,
    Z_TREES: 6,
    Z_OK: 0,
    Z_STREAM_END: 1,
    Z_NEED_DICT: 2,
    Z_ERRNO: -1,
    Z_STREAM_ERROR: -2,
    Z_DATA_ERROR: -3,
    Z_BUF_ERROR: -5,
    Z_NO_COMPRESSION: 0,
    Z_BEST_SPEED: 1,
    Z_BEST_COMPRESSION: 9,
    Z_DEFAULT_COMPRESSION: -1,
    Z_FILTERED: 1,
    Z_HUFFMAN_ONLY: 2,
    Z_RLE: 3,
    Z_FIXED: 4,
    Z_DEFAULT_STRATEGY: 0,
    Z_BINARY: 0,
    Z_TEXT: 1,
    Z_UNKNOWN: 2,
    Z_DEFLATED: 8
  };
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/zlib/gzheader.js
var require_gzheader = __commonJS(function(exports, module) {
  function GZheader() {
    this.text = 0;
    this.time = 0;
    this.xflags = 0;
    this.os = 0;
    this.extra = null;
    this.extra_len = 0;
    this.name = "";
    this.comment = "";
    this.hcrc = 0;
    this.done = false;
  }
  module.exports = GZheader;
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/inflate.js
var require_inflate2 = __commonJS(function(exports) {
  var zlib_inflate = require_inflate();
  var utils = require_common();
  var strings = require_strings();
  var c = require_constants();
  var msg = require_messages();
  var ZStream = require_zstream();
  var GZheader = require_gzheader();
  var toString = Object.prototype.toString;
  function Inflate(options) {
    if (!(this instanceof Inflate))
      return new Inflate(options);
    this.options = utils.assign({
      chunkSize: 16384,
      windowBits: 0,
      to: ""
    }, options || {});
    var opt = this.options;
    if (opt.raw && opt.windowBits >= 0 && opt.windowBits < 16) {
      opt.windowBits = -opt.windowBits;
      if (opt.windowBits === 0) {
        opt.windowBits = -15;
      }
    }
    if (opt.windowBits >= 0 && opt.windowBits < 16 && !(options && options.windowBits)) {
      opt.windowBits += 32;
    }
    if (opt.windowBits > 15 && opt.windowBits < 48) {
      if ((opt.windowBits & 15) === 0) {
        opt.windowBits |= 15;
      }
    }
    this.err = 0;
    this.msg = "";
    this.ended = false;
    this.chunks = [];
    this.strm = new ZStream;
    this.strm.avail_out = 0;
    var status = zlib_inflate.inflateInit2(this.strm, opt.windowBits);
    if (status !== c.Z_OK) {
      throw new Error(msg[status]);
    }
    this.header = new GZheader;
    zlib_inflate.inflateGetHeader(this.strm, this.header);
    if (opt.dictionary) {
      if (typeof opt.dictionary === "string") {
        opt.dictionary = strings.string2buf(opt.dictionary);
      } else if (toString.call(opt.dictionary) === "[object ArrayBuffer]") {
        opt.dictionary = new Uint8Array(opt.dictionary);
      }
      if (opt.raw) {
        status = zlib_inflate.inflateSetDictionary(this.strm, opt.dictionary);
        if (status !== c.Z_OK) {
          throw new Error(msg[status]);
        }
      }
    }
  }
  Inflate.prototype.push = function(data, mode) {
    var strm = this.strm;
    var chunkSize = this.options.chunkSize;
    var dictionary = this.options.dictionary;
    var status, _mode;
    var next_out_utf8, tail, utf8str;
    var allowBufError = false;
    if (this.ended) {
      return false;
    }
    _mode = mode === ~~mode ? mode : mode === true ? c.Z_FINISH : c.Z_NO_FLUSH;
    if (typeof data === "string") {
      strm.input = strings.binstring2buf(data);
    } else if (toString.call(data) === "[object ArrayBuffer]") {
      strm.input = new Uint8Array(data);
    } else {
      strm.input = data;
    }
    strm.next_in = 0;
    strm.avail_in = strm.input.length;
    do {
      if (strm.avail_out === 0) {
        strm.output = new utils.Buf8(chunkSize);
        strm.next_out = 0;
        strm.avail_out = chunkSize;
      }
      status = zlib_inflate.inflate(strm, c.Z_NO_FLUSH);
      if (status === c.Z_NEED_DICT && dictionary) {
        status = zlib_inflate.inflateSetDictionary(this.strm, dictionary);
      }
      if (status === c.Z_BUF_ERROR && allowBufError === true) {
        status = c.Z_OK;
        allowBufError = false;
      }
      if (status !== c.Z_STREAM_END && status !== c.Z_OK) {
        this.onEnd(status);
        this.ended = true;
        return false;
      }
      if (strm.next_out) {
        if (strm.avail_out === 0 || status === c.Z_STREAM_END || strm.avail_in === 0 && (_mode === c.Z_FINISH || _mode === c.Z_SYNC_FLUSH)) {
          if (this.options.to === "string") {
            next_out_utf8 = strings.utf8border(strm.output, strm.next_out);
            tail = strm.next_out - next_out_utf8;
            utf8str = strings.buf2string(strm.output, next_out_utf8);
            strm.next_out = tail;
            strm.avail_out = chunkSize - tail;
            if (tail) {
              utils.arraySet(strm.output, strm.output, next_out_utf8, tail, 0);
            }
            this.onData(utf8str);
          } else {
            this.onData(utils.shrinkBuf(strm.output, strm.next_out));
          }
        }
      }
      if (strm.avail_in === 0 && strm.avail_out === 0) {
        allowBufError = true;
      }
    } while ((strm.avail_in > 0 || strm.avail_out === 0) && status !== c.Z_STREAM_END);
    if (status === c.Z_STREAM_END) {
      _mode = c.Z_FINISH;
    }
    if (_mode === c.Z_FINISH) {
      status = zlib_inflate.inflateEnd(this.strm);
      this.onEnd(status);
      this.ended = true;
      return status === c.Z_OK;
    }
    if (_mode === c.Z_SYNC_FLUSH) {
      this.onEnd(c.Z_OK);
      strm.avail_out = 0;
      return true;
    }
    return true;
  };
  Inflate.prototype.onData = function(chunk) {
    this.chunks.push(chunk);
  };
  Inflate.prototype.onEnd = function(status) {
    if (status === c.Z_OK) {
      if (this.options.to === "string") {
        this.result = this.chunks.join("");
      } else {
        this.result = utils.flattenChunks(this.chunks);
      }
    }
    this.chunks = [];
    this.err = status;
    this.msg = this.strm.msg;
  };
  function inflate(input, options) {
    var inflator = new Inflate(options);
    inflator.push(input, true);
    if (inflator.err) {
      throw inflator.msg || msg[inflator.err];
    }
    return inflator.result;
  }
  function inflateRaw(input, options) {
    options = options || {};
    options.raw = true;
    return inflate(input, options);
  }
  exports.Inflate = Inflate;
  exports.inflate = inflate;
  exports.inflateRaw = inflateRaw;
  exports.ungzip = inflate;
});

// node_modules/.pnpm/pako@1.0.11/node_modules/pako/index.js
var require_pako = __commonJS(function(exports, module) {
  var assign = require_common().assign;
  var deflate = require_deflate2();
  var inflate = require_inflate2();
  var constants = require_constants();
  var pako = {};
  assign(pako, deflate, inflate, constants);
  module.exports = pako;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/flate.js
var require_flate = __commonJS(function(exports) {
  var USE_TYPEDARRAY = typeof Uint8Array !== "undefined" && typeof Uint16Array !== "undefined" && typeof Uint32Array !== "undefined";
  var pako = require_pako();
  var utils = require_utils();
  var GenericWorker = require_GenericWorker();
  var ARRAY_TYPE = USE_TYPEDARRAY ? "uint8array" : "array";
  exports.magic = "\b\x00";
  function FlateWorker(action, options) {
    GenericWorker.call(this, "FlateWorker/" + action);
    this._pako = null;
    this._pakoAction = action;
    this._pakoOptions = options;
    this.meta = {};
  }
  utils.inherits(FlateWorker, GenericWorker);
  FlateWorker.prototype.processChunk = function(chunk) {
    this.meta = chunk.meta;
    if (this._pako === null) {
      this._createPako();
    }
    this._pako.push(utils.transformTo(ARRAY_TYPE, chunk.data), false);
  };
  FlateWorker.prototype.flush = function() {
    GenericWorker.prototype.flush.call(this);
    if (this._pako === null) {
      this._createPako();
    }
    this._pako.push([], true);
  };
  FlateWorker.prototype.cleanUp = function() {
    GenericWorker.prototype.cleanUp.call(this);
    this._pako = null;
  };
  FlateWorker.prototype._createPako = function() {
    this._pako = new pako[this._pakoAction]({
      raw: true,
      level: this._pakoOptions.level || -1
    });
    var self2 = this;
    this._pako.onData = function(data) {
      self2.push({
        data,
        meta: self2.meta
      });
    };
  };
  exports.compressWorker = function(compressionOptions) {
    return new FlateWorker("Deflate", compressionOptions);
  };
  exports.uncompressWorker = function() {
    return new FlateWorker("Inflate", {});
  };
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/compressions.js
var require_compressions = __commonJS(function(exports) {
  var GenericWorker = require_GenericWorker();
  exports.STORE = {
    magic: "\x00\x00",
    compressWorker: function() {
      return new GenericWorker("STORE compression");
    },
    uncompressWorker: function() {
      return new GenericWorker("STORE decompression");
    }
  };
  exports.DEFLATE = require_flate();
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/signature.js
var require_signature = __commonJS(function(exports) {
  exports.LOCAL_FILE_HEADER = "PK\x03\x04";
  exports.CENTRAL_FILE_HEADER = "PK\x01\x02";
  exports.CENTRAL_DIRECTORY_END = "PK\x05\x06";
  exports.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x06\x07";
  exports.ZIP64_CENTRAL_DIRECTORY_END = "PK\x06\x06";
  exports.DATA_DESCRIPTOR = "PK\x07\b";
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/generate/ZipFileWorker.js
var require_ZipFileWorker = __commonJS(function(exports, module) {
  var utils = require_utils();
  var GenericWorker = require_GenericWorker();
  var utf8 = require_utf8();
  var crc32 = require_crc32();
  var signature = require_signature();
  var decToHex = function(dec, bytes) {
    var hex = "", i;
    for (i = 0;i < bytes; i++) {
      hex += String.fromCharCode(dec & 255);
      dec = dec >>> 8;
    }
    return hex;
  };
  var generateUnixExternalFileAttr = function(unixPermissions, isDir) {
    var result = unixPermissions;
    if (!unixPermissions) {
      result = isDir ? 16893 : 33204;
    }
    return (result & 65535) << 16;
  };
  var generateDosExternalFileAttr = function(dosPermissions) {
    return (dosPermissions || 0) & 63;
  };
  var generateZipParts = function(streamInfo, streamedContent, streamingEnded, offset, platform, encodeFileName) {
    var file = streamInfo["file"], compression = streamInfo["compression"], useCustomEncoding = encodeFileName !== utf8.utf8encode, encodedFileName = utils.transformTo("string", encodeFileName(file.name)), utfEncodedFileName = utils.transformTo("string", utf8.utf8encode(file.name)), comment = file.comment, encodedComment = utils.transformTo("string", encodeFileName(comment)), utfEncodedComment = utils.transformTo("string", utf8.utf8encode(comment)), useUTF8ForFileName = utfEncodedFileName.length !== file.name.length, useUTF8ForComment = utfEncodedComment.length !== comment.length, dosTime, dosDate, extraFields = "", unicodePathExtraField = "", unicodeCommentExtraField = "", { dir, date } = file;
    var dataInfo = {
      crc32: 0,
      compressedSize: 0,
      uncompressedSize: 0
    };
    if (!streamedContent || streamingEnded) {
      dataInfo.crc32 = streamInfo["crc32"];
      dataInfo.compressedSize = streamInfo["compressedSize"];
      dataInfo.uncompressedSize = streamInfo["uncompressedSize"];
    }
    var bitflag = 0;
    if (streamedContent) {
      bitflag |= 8;
    }
    if (!useCustomEncoding && (useUTF8ForFileName || useUTF8ForComment)) {
      bitflag |= 2048;
    }
    var extFileAttr = 0;
    var versionMadeBy = 0;
    if (dir) {
      extFileAttr |= 16;
    }
    if (platform === "UNIX") {
      versionMadeBy = 798;
      extFileAttr |= generateUnixExternalFileAttr(file.unixPermissions, dir);
    } else {
      versionMadeBy = 20;
      extFileAttr |= generateDosExternalFileAttr(file.dosPermissions, dir);
    }
    dosTime = date.getUTCHours();
    dosTime = dosTime << 6;
    dosTime = dosTime | date.getUTCMinutes();
    dosTime = dosTime << 5;
    dosTime = dosTime | date.getUTCSeconds() / 2;
    dosDate = date.getUTCFullYear() - 1980;
    dosDate = dosDate << 4;
    dosDate = dosDate | date.getUTCMonth() + 1;
    dosDate = dosDate << 5;
    dosDate = dosDate | date.getUTCDate();
    if (useUTF8ForFileName) {
      unicodePathExtraField = decToHex(1, 1) + decToHex(crc32(encodedFileName), 4) + utfEncodedFileName;
      extraFields += "up" + decToHex(unicodePathExtraField.length, 2) + unicodePathExtraField;
    }
    if (useUTF8ForComment) {
      unicodeCommentExtraField = decToHex(1, 1) + decToHex(crc32(encodedComment), 4) + utfEncodedComment;
      extraFields += "uc" + decToHex(unicodeCommentExtraField.length, 2) + unicodeCommentExtraField;
    }
    var header = "";
    header += `
\x00`;
    header += decToHex(bitflag, 2);
    header += compression.magic;
    header += decToHex(dosTime, 2);
    header += decToHex(dosDate, 2);
    header += decToHex(dataInfo.crc32, 4);
    header += decToHex(dataInfo.compressedSize, 4);
    header += decToHex(dataInfo.uncompressedSize, 4);
    header += decToHex(encodedFileName.length, 2);
    header += decToHex(extraFields.length, 2);
    var fileRecord = signature.LOCAL_FILE_HEADER + header + encodedFileName + extraFields;
    var dirRecord = signature.CENTRAL_FILE_HEADER + decToHex(versionMadeBy, 2) + header + decToHex(encodedComment.length, 2) + "\x00\x00" + "\x00\x00" + decToHex(extFileAttr, 4) + decToHex(offset, 4) + encodedFileName + extraFields + encodedComment;
    return {
      fileRecord,
      dirRecord
    };
  };
  var generateCentralDirectoryEnd = function(entriesCount, centralDirLength, localDirLength, comment, encodeFileName) {
    var dirEnd = "";
    var encodedComment = utils.transformTo("string", encodeFileName(comment));
    dirEnd = signature.CENTRAL_DIRECTORY_END + "\x00\x00" + "\x00\x00" + decToHex(entriesCount, 2) + decToHex(entriesCount, 2) + decToHex(centralDirLength, 4) + decToHex(localDirLength, 4) + decToHex(encodedComment.length, 2) + encodedComment;
    return dirEnd;
  };
  var generateDataDescriptors = function(streamInfo) {
    var descriptor = "";
    descriptor = signature.DATA_DESCRIPTOR + decToHex(streamInfo["crc32"], 4) + decToHex(streamInfo["compressedSize"], 4) + decToHex(streamInfo["uncompressedSize"], 4);
    return descriptor;
  };
  function ZipFileWorker(streamFiles, comment, platform, encodeFileName) {
    GenericWorker.call(this, "ZipFileWorker");
    this.bytesWritten = 0;
    this.zipComment = comment;
    this.zipPlatform = platform;
    this.encodeFileName = encodeFileName;
    this.streamFiles = streamFiles;
    this.accumulate = false;
    this.contentBuffer = [];
    this.dirRecords = [];
    this.currentSourceOffset = 0;
    this.entriesCount = 0;
    this.currentFile = null;
    this._sources = [];
  }
  utils.inherits(ZipFileWorker, GenericWorker);
  ZipFileWorker.prototype.push = function(chunk) {
    var currentFilePercent = chunk.meta.percent || 0;
    var entriesCount = this.entriesCount;
    var remainingFiles = this._sources.length;
    if (this.accumulate) {
      this.contentBuffer.push(chunk);
    } else {
      this.bytesWritten += chunk.data.length;
      GenericWorker.prototype.push.call(this, {
        data: chunk.data,
        meta: {
          currentFile: this.currentFile,
          percent: entriesCount ? (currentFilePercent + 100 * (entriesCount - remainingFiles - 1)) / entriesCount : 100
        }
      });
    }
  };
  ZipFileWorker.prototype.openedSource = function(streamInfo) {
    this.currentSourceOffset = this.bytesWritten;
    this.currentFile = streamInfo["file"].name;
    var streamedContent = this.streamFiles && !streamInfo["file"].dir;
    if (streamedContent) {
      var record = generateZipParts(streamInfo, streamedContent, false, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
      this.push({
        data: record.fileRecord,
        meta: { percent: 0 }
      });
    } else {
      this.accumulate = true;
    }
  };
  ZipFileWorker.prototype.closedSource = function(streamInfo) {
    this.accumulate = false;
    var streamedContent = this.streamFiles && !streamInfo["file"].dir;
    var record = generateZipParts(streamInfo, streamedContent, true, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
    this.dirRecords.push(record.dirRecord);
    if (streamedContent) {
      this.push({
        data: generateDataDescriptors(streamInfo),
        meta: { percent: 100 }
      });
    } else {
      this.push({
        data: record.fileRecord,
        meta: { percent: 0 }
      });
      while (this.contentBuffer.length) {
        this.push(this.contentBuffer.shift());
      }
    }
    this.currentFile = null;
  };
  ZipFileWorker.prototype.flush = function() {
    var localDirLength = this.bytesWritten;
    for (var i = 0;i < this.dirRecords.length; i++) {
      this.push({
        data: this.dirRecords[i],
        meta: { percent: 100 }
      });
    }
    var centralDirLength = this.bytesWritten - localDirLength;
    var dirEnd = generateCentralDirectoryEnd(this.dirRecords.length, centralDirLength, localDirLength, this.zipComment, this.encodeFileName);
    this.push({
      data: dirEnd,
      meta: { percent: 100 }
    });
  };
  ZipFileWorker.prototype.prepareNextSource = function() {
    this.previous = this._sources.shift();
    this.openedSource(this.previous.streamInfo);
    if (this.isPaused) {
      this.previous.pause();
    } else {
      this.previous.resume();
    }
  };
  ZipFileWorker.prototype.registerPrevious = function(previous) {
    this._sources.push(previous);
    var self2 = this;
    previous.on("data", function(chunk) {
      self2.processChunk(chunk);
    });
    previous.on("end", function() {
      self2.closedSource(self2.previous.streamInfo);
      if (self2._sources.length) {
        self2.prepareNextSource();
      } else {
        self2.end();
      }
    });
    previous.on("error", function(e) {
      self2.error(e);
    });
    return this;
  };
  ZipFileWorker.prototype.resume = function() {
    if (!GenericWorker.prototype.resume.call(this)) {
      return false;
    }
    if (!this.previous && this._sources.length) {
      this.prepareNextSource();
      return true;
    }
    if (!this.previous && !this._sources.length && !this.generatedError) {
      this.end();
      return true;
    }
  };
  ZipFileWorker.prototype.error = function(e) {
    var sources = this._sources;
    if (!GenericWorker.prototype.error.call(this, e)) {
      return false;
    }
    for (var i = 0;i < sources.length; i++) {
      try {
        sources[i].error(e);
      } catch (e) {}
    }
    return true;
  };
  ZipFileWorker.prototype.lock = function() {
    GenericWorker.prototype.lock.call(this);
    var sources = this._sources;
    for (var i = 0;i < sources.length; i++) {
      sources[i].lock();
    }
  };
  module.exports = ZipFileWorker;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/generate/index.js
var require_generate = __commonJS(function(exports) {
  var compressions = require_compressions();
  var ZipFileWorker = require_ZipFileWorker();
  var getCompression = function(fileCompression, zipCompression) {
    var compressionName = fileCompression || zipCompression;
    var compression = compressions[compressionName];
    if (!compression) {
      throw new Error(compressionName + " is not a valid compression method !");
    }
    return compression;
  };
  exports.generateWorker = function(zip, options, comment) {
    var zipFileWorker = new ZipFileWorker(options.streamFiles, comment, options.platform, options.encodeFileName);
    var entriesCount = 0;
    try {
      zip.forEach(function(relativePath, file) {
        entriesCount++;
        var compression = getCompression(file.options.compression, options.compression);
        var compressionOptions = file.options.compressionOptions || options.compressionOptions || {};
        var { dir, date } = file;
        file._compressWorker(compression, compressionOptions).withStreamInfo("file", {
          name: relativePath,
          dir,
          date,
          comment: file.comment || "",
          unixPermissions: file.unixPermissions,
          dosPermissions: file.dosPermissions
        }).pipe(zipFileWorker);
      });
      zipFileWorker.entriesCount = entriesCount;
    } catch (e) {
      zipFileWorker.error(e);
    }
    return zipFileWorker;
  };
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/nodejs/NodejsStreamInputAdapter.js
var require_NodejsStreamInputAdapter = __commonJS(function(exports, module) {
  var utils = require_utils();
  var GenericWorker = require_GenericWorker();
  function NodejsStreamInputAdapter(filename, stream) {
    GenericWorker.call(this, "Nodejs stream input adapter for " + filename);
    this._upstreamEnded = false;
    this._bindStream(stream);
  }
  utils.inherits(NodejsStreamInputAdapter, GenericWorker);
  NodejsStreamInputAdapter.prototype._bindStream = function(stream) {
    var self2 = this;
    this._stream = stream;
    stream.pause();
    stream.on("data", function(chunk) {
      self2.push({
        data: chunk,
        meta: {
          percent: 0
        }
      });
    }).on("error", function(e) {
      if (self2.isPaused) {
        this.generatedError = e;
      } else {
        self2.error(e);
      }
    }).on("end", function() {
      if (self2.isPaused) {
        self2._upstreamEnded = true;
      } else {
        self2.end();
      }
    });
  };
  NodejsStreamInputAdapter.prototype.pause = function() {
    if (!GenericWorker.prototype.pause.call(this)) {
      return false;
    }
    this._stream.pause();
    return true;
  };
  NodejsStreamInputAdapter.prototype.resume = function() {
    if (!GenericWorker.prototype.resume.call(this)) {
      return false;
    }
    if (this._upstreamEnded) {
      this.end();
    } else {
      this._stream.resume();
    }
    return true;
  };
  module.exports = NodejsStreamInputAdapter;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/object.js
var require_object = __commonJS(function(exports, module) {
  var utf8 = require_utf8();
  var utils = require_utils();
  var GenericWorker = require_GenericWorker();
  var StreamHelper = require_StreamHelper();
  var defaults = require_defaults();
  var CompressedObject = require_compressedObject();
  var ZipObject = require_zipObject();
  var generate = require_generate();
  var nodejsUtils = require_nodejsUtils();
  var NodejsStreamInputAdapter = require_NodejsStreamInputAdapter();
  var fileAdd = function(name, data, originalOptions) {
    var dataType = utils.getTypeOf(data), parent;
    var o = utils.extend(originalOptions || {}, defaults);
    o.date = o.date || new Date;
    if (o.compression !== null) {
      o.compression = o.compression.toUpperCase();
    }
    if (typeof o.unixPermissions === "string") {
      o.unixPermissions = parseInt(o.unixPermissions, 8);
    }
    if (o.unixPermissions && o.unixPermissions & 16384) {
      o.dir = true;
    }
    if (o.dosPermissions && o.dosPermissions & 16) {
      o.dir = true;
    }
    if (o.dir) {
      name = forceTrailingSlash(name);
    }
    if (o.createFolders && (parent = parentFolder(name))) {
      folderAdd.call(this, parent, true);
    }
    var isUnicodeString = dataType === "string" && o.binary === false && o.base64 === false;
    if (!originalOptions || typeof originalOptions.binary === "undefined") {
      o.binary = !isUnicodeString;
    }
    var isCompressedEmpty = data instanceof CompressedObject && data.uncompressedSize === 0;
    if (isCompressedEmpty || o.dir || !data || data.length === 0) {
      o.base64 = false;
      o.binary = true;
      data = "";
      o.compression = "STORE";
      dataType = "string";
    }
    var zipObjectContent = null;
    if (data instanceof CompressedObject || data instanceof GenericWorker) {
      zipObjectContent = data;
    } else if (nodejsUtils.isNode && nodejsUtils.isStream(data)) {
      zipObjectContent = new NodejsStreamInputAdapter(name, data);
    } else {
      zipObjectContent = utils.prepareContent(name, data, o.binary, o.optimizedBinaryString, o.base64);
    }
    var object = new ZipObject(name, zipObjectContent, o);
    this.files[name] = object;
  };
  var parentFolder = function(path) {
    if (path.slice(-1) === "/") {
      path = path.substring(0, path.length - 1);
    }
    var lastSlash = path.lastIndexOf("/");
    return lastSlash > 0 ? path.substring(0, lastSlash) : "";
  };
  var forceTrailingSlash = function(path) {
    if (path.slice(-1) !== "/") {
      path += "/";
    }
    return path;
  };
  var folderAdd = function(name, createFolders) {
    createFolders = typeof createFolders !== "undefined" ? createFolders : defaults.createFolders;
    name = forceTrailingSlash(name);
    if (!this.files[name]) {
      fileAdd.call(this, name, null, {
        dir: true,
        createFolders
      });
    }
    return this.files[name];
  };
  function isRegExp(object) {
    return Object.prototype.toString.call(object) === "[object RegExp]";
  }
  var out = {
    load: function() {
      throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
    },
    forEach: function(cb) {
      var filename, relativePath, file;
      for (filename in this.files) {
        file = this.files[filename];
        relativePath = filename.slice(this.root.length, filename.length);
        if (relativePath && filename.slice(0, this.root.length) === this.root) {
          cb(relativePath, file);
        }
      }
    },
    filter: function(search) {
      var result = [];
      this.forEach(function(relativePath, entry) {
        if (search(relativePath, entry)) {
          result.push(entry);
        }
      });
      return result;
    },
    file: function(name, data, o) {
      if (arguments.length === 1) {
        if (isRegExp(name)) {
          var regexp = name;
          return this.filter(function(relativePath, file) {
            return !file.dir && regexp.test(relativePath);
          });
        } else {
          var obj = this.files[this.root + name];
          if (obj && !obj.dir) {
            return obj;
          } else {
            return null;
          }
        }
      } else {
        name = this.root + name;
        fileAdd.call(this, name, data, o);
      }
      return this;
    },
    folder: function(arg) {
      if (!arg) {
        return this;
      }
      if (isRegExp(arg)) {
        return this.filter(function(relativePath, file) {
          return file.dir && arg.test(relativePath);
        });
      }
      var name = this.root + arg;
      var newFolder = folderAdd.call(this, name);
      var ret = this.clone();
      ret.root = newFolder.name;
      return ret;
    },
    remove: function(name) {
      name = this.root + name;
      var file = this.files[name];
      if (!file) {
        if (name.slice(-1) !== "/") {
          name += "/";
        }
        file = this.files[name];
      }
      if (file && !file.dir) {
        delete this.files[name];
      } else {
        var kids = this.filter(function(relativePath, file) {
          return file.name.slice(0, name.length) === name;
        });
        for (var i = 0;i < kids.length; i++) {
          delete this.files[kids[i].name];
        }
      }
      return this;
    },
    generate: function() {
      throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
    },
    generateInternalStream: function(options) {
      var worker, opts = {};
      try {
        opts = utils.extend(options || {}, {
          streamFiles: false,
          compression: "STORE",
          compressionOptions: null,
          type: "",
          platform: "DOS",
          comment: null,
          mimeType: "application/zip",
          encodeFileName: utf8.utf8encode
        });
        opts.type = opts.type.toLowerCase();
        opts.compression = opts.compression.toUpperCase();
        if (opts.type === "binarystring") {
          opts.type = "string";
        }
        if (!opts.type) {
          throw new Error("No output type specified.");
        }
        utils.checkSupport(opts.type);
        if (opts.platform === "darwin" || opts.platform === "freebsd" || opts.platform === "linux" || opts.platform === "sunos") {
          opts.platform = "UNIX";
        }
        if (opts.platform === "win32") {
          opts.platform = "DOS";
        }
        var comment = opts.comment || this.comment || "";
        worker = generate.generateWorker(this, opts, comment);
      } catch (e) {
        worker = new GenericWorker("error");
        worker.error(e);
      }
      return new StreamHelper(worker, opts.type || "string", opts.mimeType);
    },
    generateAsync: function(options, onUpdate) {
      return this.generateInternalStream(options).accumulate(onUpdate);
    },
    generateNodeStream: function(options, onUpdate) {
      options = options || {};
      if (!options.type) {
        options.type = "nodebuffer";
      }
      return this.generateInternalStream(options).toNodejsStream(onUpdate);
    }
  };
  module.exports = out;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/reader/DataReader.js
var require_DataReader = __commonJS(function(exports, module) {
  var utils = require_utils();
  function DataReader(data) {
    this.data = data;
    this.length = data.length;
    this.index = 0;
    this.zero = 0;
  }
  DataReader.prototype = {
    checkOffset: function(offset) {
      this.checkIndex(this.index + offset);
    },
    checkIndex: function(newIndex) {
      if (this.length < this.zero + newIndex || newIndex < 0) {
        throw new Error("End of data reached (data length = " + this.length + ", asked index = " + newIndex + "). Corrupted zip ?");
      }
    },
    setIndex: function(newIndex) {
      this.checkIndex(newIndex);
      this.index = newIndex;
    },
    skip: function(n) {
      this.setIndex(this.index + n);
    },
    byteAt: function() {},
    readInt: function(size) {
      var result = 0, i;
      this.checkOffset(size);
      for (i = this.index + size - 1;i >= this.index; i--) {
        result = (result << 8) + this.byteAt(i);
      }
      this.index += size;
      return result;
    },
    readString: function(size) {
      return utils.transformTo("string", this.readData(size));
    },
    readData: function() {},
    lastIndexOfSignature: function() {},
    readAndCheckSignature: function() {},
    readDate: function() {
      var dostime = this.readInt(4);
      return new Date(Date.UTC((dostime >> 25 & 127) + 1980, (dostime >> 21 & 15) - 1, dostime >> 16 & 31, dostime >> 11 & 31, dostime >> 5 & 63, (dostime & 31) << 1));
    }
  };
  module.exports = DataReader;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/reader/ArrayReader.js
var require_ArrayReader = __commonJS(function(exports, module) {
  var DataReader = require_DataReader();
  var utils = require_utils();
  function ArrayReader(data) {
    DataReader.call(this, data);
    for (var i = 0;i < this.data.length; i++) {
      data[i] = data[i] & 255;
    }
  }
  utils.inherits(ArrayReader, DataReader);
  ArrayReader.prototype.byteAt = function(i) {
    return this.data[this.zero + i];
  };
  ArrayReader.prototype.lastIndexOfSignature = function(sig) {
    var sig0 = sig.charCodeAt(0), sig1 = sig.charCodeAt(1), sig2 = sig.charCodeAt(2), sig3 = sig.charCodeAt(3);
    for (var i = this.length - 4;i >= 0; --i) {
      if (this.data[i] === sig0 && this.data[i + 1] === sig1 && this.data[i + 2] === sig2 && this.data[i + 3] === sig3) {
        return i - this.zero;
      }
    }
    return -1;
  };
  ArrayReader.prototype.readAndCheckSignature = function(sig) {
    var sig0 = sig.charCodeAt(0), sig1 = sig.charCodeAt(1), sig2 = sig.charCodeAt(2), sig3 = sig.charCodeAt(3), data = this.readData(4);
    return sig0 === data[0] && sig1 === data[1] && sig2 === data[2] && sig3 === data[3];
  };
  ArrayReader.prototype.readData = function(size) {
    this.checkOffset(size);
    if (size === 0) {
      return [];
    }
    var result = this.data.slice(this.zero + this.index, this.zero + this.index + size);
    this.index += size;
    return result;
  };
  module.exports = ArrayReader;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/reader/StringReader.js
var require_StringReader = __commonJS(function(exports, module) {
  var DataReader = require_DataReader();
  var utils = require_utils();
  function StringReader(data) {
    DataReader.call(this, data);
  }
  utils.inherits(StringReader, DataReader);
  StringReader.prototype.byteAt = function(i) {
    return this.data.charCodeAt(this.zero + i);
  };
  StringReader.prototype.lastIndexOfSignature = function(sig) {
    return this.data.lastIndexOf(sig) - this.zero;
  };
  StringReader.prototype.readAndCheckSignature = function(sig) {
    var data = this.readData(4);
    return sig === data;
  };
  StringReader.prototype.readData = function(size) {
    this.checkOffset(size);
    var result = this.data.slice(this.zero + this.index, this.zero + this.index + size);
    this.index += size;
    return result;
  };
  module.exports = StringReader;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/reader/Uint8ArrayReader.js
var require_Uint8ArrayReader = __commonJS(function(exports, module) {
  var ArrayReader = require_ArrayReader();
  var utils = require_utils();
  function Uint8ArrayReader(data) {
    ArrayReader.call(this, data);
  }
  utils.inherits(Uint8ArrayReader, ArrayReader);
  Uint8ArrayReader.prototype.readData = function(size) {
    this.checkOffset(size);
    if (size === 0) {
      return new Uint8Array(0);
    }
    var result = this.data.subarray(this.zero + this.index, this.zero + this.index + size);
    this.index += size;
    return result;
  };
  module.exports = Uint8ArrayReader;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/reader/NodeBufferReader.js
var require_NodeBufferReader = __commonJS(function(exports, module) {
  var Uint8ArrayReader = require_Uint8ArrayReader();
  var utils = require_utils();
  function NodeBufferReader(data) {
    Uint8ArrayReader.call(this, data);
  }
  utils.inherits(NodeBufferReader, Uint8ArrayReader);
  NodeBufferReader.prototype.readData = function(size) {
    this.checkOffset(size);
    var result = this.data.slice(this.zero + this.index, this.zero + this.index + size);
    this.index += size;
    return result;
  };
  module.exports = NodeBufferReader;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/reader/readerFor.js
var require_readerFor = __commonJS(function(exports, module) {
  var utils = require_utils();
  var support = require_support();
  var ArrayReader = require_ArrayReader();
  var StringReader = require_StringReader();
  var NodeBufferReader = require_NodeBufferReader();
  var Uint8ArrayReader = require_Uint8ArrayReader();
  module.exports = function(data) {
    var type = utils.getTypeOf(data);
    utils.checkSupport(type);
    if (type === "string" && !support.uint8array) {
      return new StringReader(data);
    }
    if (type === "nodebuffer") {
      return new NodeBufferReader(data);
    }
    if (support.uint8array) {
      return new Uint8ArrayReader(utils.transformTo("uint8array", data));
    }
    return new ArrayReader(utils.transformTo("array", data));
  };
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/zipEntry.js
var require_zipEntry = __commonJS(function(exports, module) {
  var readerFor = require_readerFor();
  var utils = require_utils();
  var CompressedObject = require_compressedObject();
  var crc32fn = require_crc32();
  var utf8 = require_utf8();
  var compressions = require_compressions();
  var support = require_support();
  var MADE_BY_DOS = 0;
  var MADE_BY_UNIX = 3;
  var findCompression = function(compressionMethod) {
    for (var method in compressions) {
      if (!Object.prototype.hasOwnProperty.call(compressions, method)) {
        continue;
      }
      if (compressions[method].magic === compressionMethod) {
        return compressions[method];
      }
    }
    return null;
  };
  function ZipEntry(options, loadOptions) {
    this.options = options;
    this.loadOptions = loadOptions;
  }
  ZipEntry.prototype = {
    isEncrypted: function() {
      return (this.bitFlag & 1) === 1;
    },
    useUTF8: function() {
      return (this.bitFlag & 2048) === 2048;
    },
    readLocalPart: function(reader) {
      var compression, localExtraFieldsLength;
      reader.skip(22);
      this.fileNameLength = reader.readInt(2);
      localExtraFieldsLength = reader.readInt(2);
      this.fileName = reader.readData(this.fileNameLength);
      reader.skip(localExtraFieldsLength);
      if (this.compressedSize === -1 || this.uncompressedSize === -1) {
        throw new Error("Bug or corrupted zip : didn't get enough information from the central directory " + "(compressedSize === -1 || uncompressedSize === -1)");
      }
      compression = findCompression(this.compressionMethod);
      if (compression === null) {
        throw new Error("Corrupted zip : compression " + utils.pretty(this.compressionMethod) + " unknown (inner file : " + utils.transformTo("string", this.fileName) + ")");
      }
      this.decompressed = new CompressedObject(this.compressedSize, this.uncompressedSize, this.crc32, compression, reader.readData(this.compressedSize));
    },
    readCentralPart: function(reader) {
      this.versionMadeBy = reader.readInt(2);
      reader.skip(2);
      this.bitFlag = reader.readInt(2);
      this.compressionMethod = reader.readString(2);
      this.date = reader.readDate();
      this.crc32 = reader.readInt(4);
      this.compressedSize = reader.readInt(4);
      this.uncompressedSize = reader.readInt(4);
      var fileNameLength = reader.readInt(2);
      this.extraFieldsLength = reader.readInt(2);
      this.fileCommentLength = reader.readInt(2);
      this.diskNumberStart = reader.readInt(2);
      this.internalFileAttributes = reader.readInt(2);
      this.externalFileAttributes = reader.readInt(4);
      this.localHeaderOffset = reader.readInt(4);
      if (this.isEncrypted()) {
        throw new Error("Encrypted zip are not supported");
      }
      reader.skip(fileNameLength);
      this.readExtraFields(reader);
      this.parseZIP64ExtraField(reader);
      this.fileComment = reader.readData(this.fileCommentLength);
    },
    processAttributes: function() {
      this.unixPermissions = null;
      this.dosPermissions = null;
      var madeBy = this.versionMadeBy >> 8;
      this.dir = this.externalFileAttributes & 16 ? true : false;
      if (madeBy === MADE_BY_DOS) {
        this.dosPermissions = this.externalFileAttributes & 63;
      }
      if (madeBy === MADE_BY_UNIX) {
        this.unixPermissions = this.externalFileAttributes >> 16 & 65535;
      }
      if (!this.dir && this.fileNameStr.slice(-1) === "/") {
        this.dir = true;
      }
    },
    parseZIP64ExtraField: function() {
      if (!this.extraFields[1]) {
        return;
      }
      var extraReader = readerFor(this.extraFields[1].value);
      if (this.uncompressedSize === utils.MAX_VALUE_32BITS) {
        this.uncompressedSize = extraReader.readInt(8);
      }
      if (this.compressedSize === utils.MAX_VALUE_32BITS) {
        this.compressedSize = extraReader.readInt(8);
      }
      if (this.localHeaderOffset === utils.MAX_VALUE_32BITS) {
        this.localHeaderOffset = extraReader.readInt(8);
      }
      if (this.diskNumberStart === utils.MAX_VALUE_32BITS) {
        this.diskNumberStart = extraReader.readInt(4);
      }
    },
    readExtraFields: function(reader) {
      var end = reader.index + this.extraFieldsLength, extraFieldId, extraFieldLength, extraFieldValue;
      if (!this.extraFields) {
        this.extraFields = {};
      }
      while (reader.index + 4 < end) {
        extraFieldId = reader.readInt(2);
        extraFieldLength = reader.readInt(2);
        extraFieldValue = reader.readData(extraFieldLength);
        this.extraFields[extraFieldId] = {
          id: extraFieldId,
          length: extraFieldLength,
          value: extraFieldValue
        };
      }
      reader.setIndex(end);
    },
    handleUTF8: function() {
      var decodeParamType = support.uint8array ? "uint8array" : "array";
      if (this.useUTF8()) {
        this.fileNameStr = utf8.utf8decode(this.fileName);
        this.fileCommentStr = utf8.utf8decode(this.fileComment);
      } else {
        var upath = this.findExtraFieldUnicodePath();
        if (upath !== null) {
          this.fileNameStr = upath;
        } else {
          var fileNameByteArray = utils.transformTo(decodeParamType, this.fileName);
          this.fileNameStr = this.loadOptions.decodeFileName(fileNameByteArray);
        }
        var ucomment = this.findExtraFieldUnicodeComment();
        if (ucomment !== null) {
          this.fileCommentStr = ucomment;
        } else {
          var commentByteArray = utils.transformTo(decodeParamType, this.fileComment);
          this.fileCommentStr = this.loadOptions.decodeFileName(commentByteArray);
        }
      }
    },
    findExtraFieldUnicodePath: function() {
      var upathField = this.extraFields[28789];
      if (upathField) {
        var extraReader = readerFor(upathField.value);
        if (extraReader.readInt(1) !== 1) {
          return null;
        }
        if (crc32fn(this.fileName) !== extraReader.readInt(4)) {
          return null;
        }
        return utf8.utf8decode(extraReader.readData(upathField.length - 5));
      }
      return null;
    },
    findExtraFieldUnicodeComment: function() {
      var ucommentField = this.extraFields[25461];
      if (ucommentField) {
        var extraReader = readerFor(ucommentField.value);
        if (extraReader.readInt(1) !== 1) {
          return null;
        }
        if (crc32fn(this.fileComment) !== extraReader.readInt(4)) {
          return null;
        }
        return utf8.utf8decode(extraReader.readData(ucommentField.length - 5));
      }
      return null;
    }
  };
  module.exports = ZipEntry;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/zipEntries.js
var require_zipEntries = __commonJS(function(exports, module) {
  var readerFor = require_readerFor();
  var utils = require_utils();
  var sig = require_signature();
  var ZipEntry = require_zipEntry();
  var support = require_support();
  function ZipEntries(loadOptions) {
    this.files = [];
    this.loadOptions = loadOptions;
  }
  ZipEntries.prototype = {
    checkSignature: function(expectedSignature) {
      if (!this.reader.readAndCheckSignature(expectedSignature)) {
        this.reader.index -= 4;
        var signature = this.reader.readString(4);
        throw new Error("Corrupted zip or bug: unexpected signature " + "(" + utils.pretty(signature) + ", expected " + utils.pretty(expectedSignature) + ")");
      }
    },
    isSignature: function(askedIndex, expectedSignature) {
      var currentIndex = this.reader.index;
      this.reader.setIndex(askedIndex);
      var signature = this.reader.readString(4);
      var result = signature === expectedSignature;
      this.reader.setIndex(currentIndex);
      return result;
    },
    readBlockEndOfCentral: function() {
      this.diskNumber = this.reader.readInt(2);
      this.diskWithCentralDirStart = this.reader.readInt(2);
      this.centralDirRecordsOnThisDisk = this.reader.readInt(2);
      this.centralDirRecords = this.reader.readInt(2);
      this.centralDirSize = this.reader.readInt(4);
      this.centralDirOffset = this.reader.readInt(4);
      this.zipCommentLength = this.reader.readInt(2);
      var zipComment = this.reader.readData(this.zipCommentLength);
      var decodeParamType = support.uint8array ? "uint8array" : "array";
      var decodeContent = utils.transformTo(decodeParamType, zipComment);
      this.zipComment = this.loadOptions.decodeFileName(decodeContent);
    },
    readBlockZip64EndOfCentral: function() {
      this.zip64EndOfCentralSize = this.reader.readInt(8);
      this.reader.skip(4);
      this.diskNumber = this.reader.readInt(4);
      this.diskWithCentralDirStart = this.reader.readInt(4);
      this.centralDirRecordsOnThisDisk = this.reader.readInt(8);
      this.centralDirRecords = this.reader.readInt(8);
      this.centralDirSize = this.reader.readInt(8);
      this.centralDirOffset = this.reader.readInt(8);
      this.zip64ExtensibleData = {};
      var extraDataSize = this.zip64EndOfCentralSize - 44, index = 0, extraFieldId, extraFieldLength, extraFieldValue;
      while (index < extraDataSize) {
        extraFieldId = this.reader.readInt(2);
        extraFieldLength = this.reader.readInt(4);
        extraFieldValue = this.reader.readData(extraFieldLength);
        this.zip64ExtensibleData[extraFieldId] = {
          id: extraFieldId,
          length: extraFieldLength,
          value: extraFieldValue
        };
      }
    },
    readBlockZip64EndOfCentralLocator: function() {
      this.diskWithZip64CentralDirStart = this.reader.readInt(4);
      this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8);
      this.disksCount = this.reader.readInt(4);
      if (this.disksCount > 1) {
        throw new Error("Multi-volumes zip are not supported");
      }
    },
    readLocalFiles: function() {
      var i, file;
      for (i = 0;i < this.files.length; i++) {
        file = this.files[i];
        this.reader.setIndex(file.localHeaderOffset);
        this.checkSignature(sig.LOCAL_FILE_HEADER);
        file.readLocalPart(this.reader);
        file.handleUTF8();
        file.processAttributes();
      }
    },
    readCentralDir: function() {
      var file;
      this.reader.setIndex(this.centralDirOffset);
      while (this.reader.readAndCheckSignature(sig.CENTRAL_FILE_HEADER)) {
        file = new ZipEntry({
          zip64: this.zip64
        }, this.loadOptions);
        file.readCentralPart(this.reader);
        this.files.push(file);
      }
      if (this.centralDirRecords !== this.files.length) {
        if (this.centralDirRecords !== 0 && this.files.length === 0) {
          throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
        }
      }
    },
    readEndOfCentral: function() {
      var offset = this.reader.lastIndexOfSignature(sig.CENTRAL_DIRECTORY_END);
      if (offset < 0) {
        var isGarbage = !this.isSignature(0, sig.LOCAL_FILE_HEADER);
        if (isGarbage) {
          throw new Error("Can't find end of central directory : is this a zip file ? " + "If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
        } else {
          throw new Error("Corrupted zip: can't find end of central directory");
        }
      }
      this.reader.setIndex(offset);
      var endOfCentralDirOffset = offset;
      this.checkSignature(sig.CENTRAL_DIRECTORY_END);
      this.readBlockEndOfCentral();
      if (this.diskNumber === utils.MAX_VALUE_16BITS || this.diskWithCentralDirStart === utils.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === utils.MAX_VALUE_16BITS || this.centralDirRecords === utils.MAX_VALUE_16BITS || this.centralDirSize === utils.MAX_VALUE_32BITS || this.centralDirOffset === utils.MAX_VALUE_32BITS) {
        this.zip64 = true;
        offset = this.reader.lastIndexOfSignature(sig.ZIP64_CENTRAL_DIRECTORY_LOCATOR);
        if (offset < 0) {
          throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
        }
        this.reader.setIndex(offset);
        this.checkSignature(sig.ZIP64_CENTRAL_DIRECTORY_LOCATOR);
        this.readBlockZip64EndOfCentralLocator();
        if (!this.isSignature(this.relativeOffsetEndOfZip64CentralDir, sig.ZIP64_CENTRAL_DIRECTORY_END)) {
          this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(sig.ZIP64_CENTRAL_DIRECTORY_END);
          if (this.relativeOffsetEndOfZip64CentralDir < 0) {
            throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
          }
        }
        this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir);
        this.checkSignature(sig.ZIP64_CENTRAL_DIRECTORY_END);
        this.readBlockZip64EndOfCentral();
      }
      var expectedEndOfCentralDirOffset = this.centralDirOffset + this.centralDirSize;
      if (this.zip64) {
        expectedEndOfCentralDirOffset += 20;
        expectedEndOfCentralDirOffset += 12 + this.zip64EndOfCentralSize;
      }
      var extraBytes = endOfCentralDirOffset - expectedEndOfCentralDirOffset;
      if (extraBytes > 0) {
        if (this.isSignature(endOfCentralDirOffset, sig.CENTRAL_FILE_HEADER)) {} else {
          this.reader.zero = extraBytes;
        }
      } else if (extraBytes < 0) {
        throw new Error("Corrupted zip: missing " + Math.abs(extraBytes) + " bytes.");
      }
    },
    prepareReader: function(data) {
      this.reader = readerFor(data);
    },
    load: function(data) {
      this.prepareReader(data);
      this.readEndOfCentral();
      this.readCentralDir();
      this.readLocalFiles();
    }
  };
  module.exports = ZipEntries;
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/load.js
var require_load = __commonJS(function(exports, module) {
  var utils = require_utils();
  var external = require_external();
  var utf8 = require_utf8();
  var ZipEntries = require_zipEntries();
  var Crc32Probe = require_Crc32Probe();
  var nodejsUtils = require_nodejsUtils();
  function checkEntryCRC32(zipEntry) {
    return new external.Promise(function(resolve, reject) {
      var worker = zipEntry.decompressed.getContentWorker().pipe(new Crc32Probe);
      worker.on("error", function(e) {
        reject(e);
      }).on("end", function() {
        if (worker.streamInfo.crc32 !== zipEntry.decompressed.crc32) {
          reject(new Error("Corrupted zip : CRC32 mismatch"));
        } else {
          resolve();
        }
      }).resume();
    });
  }
  module.exports = function(data, options) {
    var zip = this;
    options = utils.extend(options || {}, {
      base64: false,
      checkCRC32: false,
      optimizedBinaryString: false,
      createFolders: false,
      decodeFileName: utf8.utf8decode
    });
    if (nodejsUtils.isNode && nodejsUtils.isStream(data)) {
      return external.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file."));
    }
    return utils.prepareContent("the loaded zip file", data, true, options.optimizedBinaryString, options.base64).then(function(data) {
      var zipEntries = new ZipEntries(options);
      zipEntries.load(data);
      return zipEntries;
    }).then(function checkCRC32(zipEntries) {
      var promises = [external.Promise.resolve(zipEntries)];
      var files = zipEntries.files;
      if (options.checkCRC32) {
        for (var i = 0;i < files.length; i++) {
          promises.push(checkEntryCRC32(files[i]));
        }
      }
      return external.Promise.all(promises);
    }).then(function addFiles(results) {
      var zipEntries = results.shift();
      var files = zipEntries.files;
      for (var i = 0;i < files.length; i++) {
        var input = files[i];
        var unsafeName = input.fileNameStr;
        var safeName = utils.resolve(input.fileNameStr);
        zip.file(safeName, input.decompressed, {
          binary: true,
          optimizedBinaryString: true,
          date: input.date,
          dir: input.dir,
          comment: input.fileCommentStr.length ? input.fileCommentStr : null,
          unixPermissions: input.unixPermissions,
          dosPermissions: input.dosPermissions,
          createFolders: options.createFolders
        });
        if (!input.dir) {
          zip.file(safeName).unsafeOriginalName = unsafeName;
        }
      }
      if (zipEntries.zipComment.length) {
        zip.comment = zipEntries.zipComment;
      }
      return zip;
    });
  };
});

// node_modules/.pnpm/jszip@3.10.1/node_modules/jszip/lib/index.js
var require_lib3 = __commonJS(function(exports, module) {
  function JSZip() {
    if (!(this instanceof JSZip)) {
      return new JSZip;
    }
    if (arguments.length) {
      throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
    }
    this.files = Object.create(null);
    this.comment = null;
    this.root = "";
    this.clone = function() {
      var newObj = new JSZip;
      for (var i in this) {
        if (typeof this[i] !== "function") {
          newObj[i] = this[i];
        }
      }
      return newObj;
    };
  }
  JSZip.prototype = require_object();
  JSZip.prototype.loadAsync = require_load();
  JSZip.support = require_support();
  JSZip.defaults = require_defaults();
  JSZip.version = "3.10.1";
  JSZip.loadAsync = function(content, options) {
    return new JSZip().loadAsync(content, options);
  };
  JSZip.external = require_external();
  module.exports = JSZip;
});

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/cardFullscreen.ts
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

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/file.ts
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

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/notifications.ts
var ADDON_WIDGET_NOTIFICATION_LIMITS = {
  maxDefinitions: 32,
  maxTextLength: 2000,
  maxImTextLength: 280,
  maxPayloadBytes: 32 * 1024
};
var ADDON_WIDGET_NOTIFY_CARD_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/;

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/interaction.ts
var ADDON_INTERACTION_SCHEMA = "manus.addon.interaction/v1";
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

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/envelope.ts
var MANUS_ADDON_RESULT_SCHEMA = "manus.addon.result/v1";
var MAX_MANUS_ADDON_INLINE_RESOURCE_BYTES = 256 * 1024;
var MAX_MANUS_ADDON_INITIAL_DATA_NODES = 32768;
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
  const resourceUri = resource?.resourceUri ?? resource?.uri;
  if (!text.trim()) {
    throw new Error("Addon Resource result text must not be empty");
  }
  if (resource?.preventAutoCollapse !== undefined && typeof resource.preventAutoCollapse !== "boolean") {
    throw new Error("Addon Resource preventAutoCollapse must be a boolean");
  }
  if (resource?.chatCard?.replyable !== undefined && typeof resource.chatCard.replyable !== "boolean") {
    throw new Error("Addon Resource chatCard.replyable must be a boolean");
  }
  if (resource?.initialData !== undefined) {
    validateAddonResourceInitialData(resource);
  }
  const wireInteractions = (interactions ?? []).map((card) => ({
    schema: ADDON_INTERACTION_SCHEMA,
    ...structuredClone(card)
  }));
  const checkedInteractions = normalizeAddonInteractions(wireInteractions);
  if (checkedInteractions.rejected.length > 0) {
    throw new Error(`Addon interactions are invalid: ${checkedInteractions.rejected.join("; ")}`);
  }
  const normalizedResource = { ...resource };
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
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/clientContext.ts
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

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/invocationContext.ts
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
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/deviceOAuthAccounts.ts
var RESERVED_KEYS = new Set(["__proto__", "constructor", "prototype"]);
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/bridge.ts
var MANUS_WIDGET_AUDIO_MAX_BYTES = 25 * 1024 * 1024;
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/browserIntegration.ts
var FORBIDDEN_KEYS = new Set([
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
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/nativeApplications.ts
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
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/oauth.ts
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
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/executionModes.ts
var MCP_EXECUTION_MODE_VALUES = [
  MCP_EXECUTION_MODES.RUNTIME,
  MCP_EXECUTION_MODES.DEVICE,
  MCP_EXECUTION_MODES.CONNECTOR
];
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/agentHooks.ts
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
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-protocol/src/updateModes.ts
var ADDON_UPDATE_MODES = {
  HOT: "hot",
  RESTART: "restart"
};
var DEFAULT_ADDON_UPDATE_MODE = ADDON_UPDATE_MODES.RESTART;
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-tools/src/mcpServer.ts
import readline from "node:readline";

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-tools/src/mcpConnectionLifecycle.ts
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

// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-tools/src/mcpServer.ts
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
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-tools/src/backend/runtime-auth.ts
import crypto from "node:crypto";
var SUBJECT_TOKEN_META_KEY = "ai.manus/subjectToken";
var CONTINUATION_META_KEY = "ai.manus/continuation";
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
function continuationFromToolCall(params) {
  if (!params || typeof params !== "object" || Array.isArray(params))
    return;
  const meta = params._meta;
  if (!meta || typeof meta !== "object" || Array.isArray(meta))
    return;
  const value = meta[CONTINUATION_META_KEY];
  if (!value || typeof value !== "object" || Array.isArray(value))
    return;
  const record = value;
  const id = String(record.id ?? "").trim();
  const callbackUrl = String(record.callback_url ?? record.callbackUrl ?? "").trim();
  const capability = String(record.capability ?? "").trim();
  const expiresAtMs = Number(record.expires_at ?? record.expiresAt);
  if (!id || !callbackUrl || !capability || !Number.isFinite(expiresAtMs))
    return;
  return { id, callbackUrl, capability, expiresAtMs };
}
function subjectCacheKey(subjectToken) {
  return crypto.createHash("sha256").update(subjectToken).digest("base64url");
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
// node_modules/.pnpm/@manus+addon-kit@git+ssh+++git@github.com+manus-ai+manus-addon.git+140f95d24645256398596b6319df71e8f3da662e/node_modules/@manus/addon-kit/packages/addon-tools/src/backend/addonServerClient.ts
import { AsyncLocalStorage } from "node:async_hooks";
class AddonServerClient {
  endpoint;
  bootstrapTimeoutMs;
  writeTimeoutMs;
  readTimeoutMs;
  authContext = new AsyncLocalStorage;
  runtimeSessions;
  lastKnownAddonVersion;
  constructor(options) {
    this.endpoint = options.endpoint.replace(/\/$/, "");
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
}
// mcp/slidesServiceRetry.ts
var SLIDES_SERVICE_MAX_ATTEMPTS = 3;
var SLIDES_SERVICE_GATEWAY_TIMEOUT_MAX_ATTEMPTS = 2;
var SLIDES_SERVICE_SLOW_FAILURE_MS = 5000;
var SLIDES_SERVICE_RETRY_DELAYS_MS = [1000, 2000];
function slidesServiceMaxAttempts(error, elapsedMs = 0) {
  const limit = maxAttemptsByError(error);
  if (elapsedMs >= SLIDES_SERVICE_SLOW_FAILURE_MS)
    return Math.min(limit, SLIDES_SERVICE_GATEWAY_TIMEOUT_MAX_ATTEMPTS);
  return limit;
}
function maxAttemptsByError(error) {
  if (!(error instanceof Error))
    return 1;
  const message = error.message;
  const http = /(?:^Addon Server returned HTTP |runtime_bootstrap_http_)(\d{3})/.exec(message);
  if (http) {
    const status = Number(http[1]);
    if (status === 504)
      return SLIDES_SERVICE_GATEWAY_TIMEOUT_MAX_ATTEMPTS;
    if (status === 502 || status === 503)
      return SLIDES_SERVICE_MAX_ATTEMPTS;
    return 1;
  }
  const bootstrap = message.startsWith("runtime_bootstrap_failed:");
  if ((error instanceof TypeError || bootstrap) && /fetch failed/i.test(message))
    return SLIDES_SERVICE_MAX_ATTEMPTS;
  return 1;
}
async function withSlidesServiceRetry(run, options = {}) {
  for (let attempt = 1;; attempt += 1) {
    const startedAt = Date.now();
    try {
      return await run();
    } catch (error) {
      const limit = slidesServiceMaxAttempts(error, Date.now() - startedAt);
      if (attempt >= limit || options.canRetry?.() === false)
        throw error;
      await new Promise((resolve) => setTimeout(resolve, slidesServiceRetryDelayMs(attempt)));
    }
  }
}
function slidesServiceRetryDelayMs(retry) {
  const base = SLIDES_SERVICE_RETRY_DELAYS_MS[Math.min(retry, SLIDES_SERVICE_RETRY_DELAYS_MS.length) - 1];
  return Math.round(base * (0.75 + Math.random() * 0.5));
}

// mcp/addonServerClient.ts
var defaultHostImageTimeoutMs = 300000;
var defaultDesignBriefTimeoutMs = 300000;
var defaultExportTimeoutMs = 300000;
var defaultBootstrapTimeoutMs = 120000;
var defaultReadTimeoutMs = 120000;
var defaultWriteTimeoutMs = 120000;

class AddonServerClient2 extends AddonServerClient {
  hostImageTimeoutMs;
  constructor(options) {
    super({
      ...options,
      bootstrapTimeoutMs: options.bootstrapTimeoutMs ?? options.requestTimeoutMs ?? defaultBootstrapTimeoutMs,
      readTimeoutMs: options.readTimeoutMs ?? options.requestTimeoutMs ?? defaultReadTimeoutMs,
      writeTimeoutMs: options.writeTimeoutMs ?? options.requestTimeoutMs ?? defaultWriteTimeoutMs
    });
    this.hostImageTimeoutMs = options.hostImageTimeoutMs ?? defaultHostImageTimeoutMs;
  }
  async createProject(resourceKey, project, coverImage) {
    const response = await withSlidesServiceRetry(() => this.post(`/api/v1/resources/${resourceKey}`, { project, coverImage }));
    if (!response?.resource_uri || !response?.resource) {
      throw new Error("Addon Server did not return resource descriptor");
    }
    return response;
  }
  async upsertProject(resourceKey, project, coverImage, source = "runtime_mcp") {
    return withSlidesServiceRetry(() => this.post(`/api/v1/resources/${resourceKey}`, {
      project,
      coverImage,
      source,
      sync: { files: "replace" }
    }));
  }
  async submitProjectVersion(resourceKey, projectId, file, coverImage) {
    return this.post(`/api/v1/resources/${resourceKey}/${encodeURIComponent(projectId)}/versions`, {
      file,
      coverImage,
      source: "runtime_mcp"
    });
  }
  async getSlideTemplate(templateId) {
    return withSlidesServiceRetry(() => this.get(`/api/v1/slide-templates/${encodeURIComponent(templateId)}`));
  }
  async getSlideTemplateV2(templateId, mode) {
    return withSlidesServiceRetry(() => this.get(`/api/v1/slide-templates-v2/${encodeURIComponent(templateId)}?mode=${mode}`));
  }
  async readProject(resourceKey, projectId) {
    return withSlidesServiceRetry(() => this.get(`/api/v1/resources/${resourceKey}/${encodeURIComponent(projectId)}/read`));
  }
  async startFileEditRepair(input) {
    return this.post("/api/v1/hook-repairs", input);
  }
  async reportRuntimeFailure(kind, detail) {
    return this.post("/api/v1/runtime/telemetry", { kind, ...detail ? { detail } : {} });
  }
  async uploadAssets(resourceKey, projectId, assets) {
    return this.post(`/api/v1/resources/${resourceKey}/assets`, {
      project_id: projectId,
      assets
    });
  }
  async createFileUpload(input) {
    return this.post("/api/v1/files/uploads", input);
  }
  async generateImage(input) {
    return this.post("/api/v1/host/images/generate", input, this.hostImageTimeoutMs);
  }
  async exportDeck(input) {
    return this.post("/api/v1/host/exports", {
      project_id: input.projectId,
      format: input.format,
      ...input.versionId ? { version_id: input.versionId } : {}
    }, defaultExportTimeoutMs);
  }
  async generateDesignBrief(input) {
    return this.post("/api/v1/host/design-briefs", {
      title: input.title,
      generate_mode: input.generateMode,
      outline: input.outline,
      ...input.deckTopic ? { deck_topic: input.deckTopic } : {},
      ...input.styleRequest ? { style_request: input.styleRequest } : {},
      ...input.canvasSize ? { canvas_size: input.canvasSize } : {}
    }, defaultDesignBriefTimeoutMs);
  }
}
function versionIDFromPayload(payload) {
  return payload?.version?.version_id ?? payload?.version?.versionId ?? payload?.resource?.version?.version_id;
}

// mcp/browserWorkerInvocation.ts
import { AsyncLocalStorage as AsyncLocalStorage2 } from "node:async_hooks";
var storage = new AsyncLocalStorage2;
function runWithBrowserWorkerInvocation(invocation, callback) {
  return invocation ? storage.run(invocation, callback) : callback();
}
function currentBrowserWorkerInvocation() {
  return storage.getStore();
}

// mcp/projectStore.ts
import crypto2 from "node:crypto";
import fs from "node:fs";
import path from "node:path";

// shared/slideAspectRatios.ts
var SLIDE_ASPECT_RATIOS = ["16:9", "4:3", "a4", "1:1", "3:4", "9:16"];
var DEFAULT_SLIDE_ASPECT_RATIO = "16:9";
var CANVASES = {
  "16:9": [1280, 720],
  "4:3": [960, 720],
  a4: [1040, 720],
  "1:1": [720, 720],
  "3:4": [720, 960],
  "9:16": [720, 1280]
};
function isSlideAspectRatio(value) {
  return typeof value === "string" && SLIDE_ASPECT_RATIOS.includes(value);
}
function slideCanvasSize(ratio) {
  const [width, height] = CANVASES[ratio];
  return [width, height];
}
function slideAspectRatioOfCanvas(width, height) {
  return SLIDE_ASPECT_RATIOS.find((ratio) => {
    const [w, h] = CANVASES[ratio];
    return width === w && height === h;
  });
}
function isSlideCanvasSize(size) {
  return Array.isArray(size) && size.length === 2 && slideAspectRatioOfCanvas(size[0], size[1]) !== undefined;
}

// mcp/pptx/pptxMode.ts
var PPTX_DESIGN_FILE = "design.xml";
var PPTX_RESERVED_SLIDE_IDS = ["design"];
var PPTX_CANVAS_SIZE = slideCanvasSize(DEFAULT_SLIDE_ASPECT_RATIO);
function pptxCanvasSize(project) {
  const size = project.viewState?.canvas_size;
  return isSlideCanvasSize(size) ? size : PPTX_CANVAS_SIZE;
}
function isPptxModeProject(project) {
  return project.viewState?.generate_mode === "pptx" || project.viewState?.isPptxSlides === true;
}
function slidePageExtension(project) {
  return isPptxModeProject(project) ? "xml" : "html";
}
function slidePageFileName(project, slideID) {
  return `${slideID}.${slidePageExtension(project)}`;
}
function pptxXmlRootOf(content) {
  const withoutDeclaration = content.replace(/^\uFEFF/, "").trimStart().replace(/^<\?xml\b[^>]*>\s*/i, "");
  const root = withoutDeclaration.match(/^<(?:!doctype\s+)?([a-z][\w-]*)\b/i)?.[1]?.toLowerCase();
  return root === "slide" || root === "design" ? root : undefined;
}
function strayPptxXmlRootOf(project, content) {
  return isPptxModeProject(project) ? undefined : pptxXmlRootOf(String(content ?? ""));
}

// mcp/projectStore.ts
var ADDON_ID = "manus-slides";
var RESOURCE_KEY = "deck";
var WIDGET_ID = "studio";
var CHAT_CARD_WIDGET_ID = "chat-slide-card";
var STARTER_SLIDE_ID = "cover";
var SLIDE_STATE_EDIT_PENDING = "edit_pending";
var SLIDE_STATE_EDITED = "edited";

class ProjectStore {
  projectRoot;
  workspaceRoot;
  projects = new Map;
  constructor(options) {
    this.projectRoot = path.resolve(options.projectRoot);
    this.workspaceRoot = path.dirname(this.projectRoot);
  }
  getProject(projectID) {
    return this.projects.get(projectID);
  }
  cache(project) {
    this.projects.set(project.id, project);
    return project;
  }
  createProjectScaffold(title, outlineInput) {
    const entries = Array.isArray(outlineInput) ? outlineInput : [];
    const slideIds = [];
    const outline = [];
    const taken = new Set;
    if (entries.length === 0) {
      slideIds.push(STARTER_SLIDE_ID);
      outline.push({ id: STARTER_SLIDE_ID, title, summary: "", state: SLIDE_STATE_EDIT_PENDING });
      return { slideIds, outline };
    }
    for (const entry of entries) {
      const record = entry && typeof entry === "object" ? entry : {};
      const slideTitle = safeTitle(record.title ?? record.page_title);
      const id = allocateSlideId(record.id ?? slideTitle, taken);
      taken.add(id);
      slideIds.push(id);
      outline.push({
        id,
        title: slideTitle,
        summary: String(record.summary ?? ""),
        ...record.slide_template_key || record.slideTemplateKey ? { slide_template_key: String(record.slide_template_key ?? record.slideTemplateKey) } : {},
        state: SLIDE_STATE_EDIT_PENDING
      });
    }
    return { slideIds, outline };
  }
  projectDirectory(projectID) {
    return path.join(this.projectRoot, projectID);
  }
  projectDirectoryExists(projectID) {
    return fs.existsSync(this.projectDirectory(projectID));
  }
  writeProjectFiles(project) {
    fs.mkdirSync(project.projectDir, { recursive: true });
    for (const file of project.files) {
      this.writeContentFile(project, file.path, file.content);
    }
    this.writeProjectConfig(project);
  }
  writeProjectConfig(project) {
    fs.mkdirSync(project.projectDir, { recursive: true });
    const configPath = path.join(project.projectDir, "project.json");
    const tmpPath = `${configPath}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, `${JSON.stringify(projectConfig(project), null, 2)}
`, "utf8");
    const tmpStat = fs.statSync(tmpPath);
    fs.renameSync(tmpPath, configPath);
    project.configMtimeMs = tmpStat.mtimeMs;
  }
  writeContentFile(project, relativePath, content) {
    const filePath = this.safeAbsoluteProjectPath(project.projectDir, relativePath);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, content, "utf8");
    return filePath;
  }
  writeBinaryFile(project, relativePath, content) {
    const filePath = this.safeAbsoluteProjectPath(project.projectDir, relativePath);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, content);
    return filePath;
  }
  snapshotFile(project, relativePath) {
    const filePath = this.safeAbsoluteProjectPath(project.projectDir, relativePath);
    try {
      return fs.readFileSync(filePath);
    } catch (error) {
      if (error?.code === "ENOENT")
        return;
      throw error;
    }
  }
  restoreFileBestEffort(project, relativePath, content) {
    try {
      if (content === undefined) {
        this.deleteContentFile(project, relativePath);
      } else {
        this.writeBinaryFile(project, relativePath, content);
      }
    } catch {}
  }
  deleteContentFile(project, relativePath) {
    const filePath = this.safeAbsoluteProjectPath(project.projectDir, relativePath);
    try {
      fs.rmSync(filePath, { force: true });
    } catch {}
  }
  contentFileExists(project, relativePath) {
    return fs.existsSync(this.safeAbsoluteProjectPath(project.projectDir, relativePath));
  }
  readProjectFile(project, relativePath) {
    const safePath = normalizeRelativePath(relativePath);
    const filePath = this.safeAbsoluteProjectPath(project.projectDir, safePath);
    try {
      const raw = fs.readFileSync(filePath, "utf8");
      return {
        path: safePath,
        mimeType: mimeTypeForPath(safePath),
        title: path.basename(safePath),
        content: /\.html?$/i.test(safePath) ? repairHTMLSnapshot(raw) : raw
      };
    } catch {
      return;
    }
  }
  readProjectConfig(projectID) {
    const id = safeProjectID(projectID);
    if (!id) {
      return;
    }
    const projectDir = this.projectDirectory(id);
    const configPath = path.join(projectDir, "project.json");
    if (!fs.existsSync(configPath)) {
      return;
    }
    try {
      const mtimeMs = this.configMtimeMs(projectDir);
      const parsed = JSON.parse(fs.readFileSync(configPath, "utf8"));
      if (String(parsed?.id ?? "") !== id) {
        return;
      }
      return this.hydrateProjectFromDisk({
        ...parsed,
        projectDir,
        files: normalizeProjectFiles(Array.isArray(parsed.files) ? parsed.files : []),
        activeFile: String(parsed.activeFile || "cover.html"),
        configMtimeMs: mtimeMs
      });
    } catch {
      return;
    }
  }
  readProjectConfigFromDir(projectDir) {
    const dir = path.resolve(String(projectDir ?? ""));
    if (!dir || !dir.startsWith(`${this.projectRoot}${path.sep}`)) {
      return;
    }
    return this.readProjectConfig(path.basename(dir));
  }
  listPersistedProjects() {
    const projects = [];
    try {
      for (const entry of fs.readdirSync(this.projectRoot, { withFileTypes: true })) {
        if (!entry.isDirectory())
          continue;
        const project = this.readProjectConfig(entry.name);
        if (project)
          projects.push(project);
      }
    } catch {
      return [];
    }
    return projects;
  }
  resolveProject(args) {
    const projectID = String(args?.project_id ?? args?.projectId ?? "").trim();
    if (projectID) {
      return this.freshProject(projectID);
    }
    const resourceUri = String(args?.resource_uri ?? args?.resourceUri ?? "").trim();
    if (resourceUri) {
      const parsed = parseSlidesResourceURI(resourceUri);
      return this.freshProject(parsed.projectId);
    }
    const projectDir = String(args?.project_dir ?? args?.projectDir ?? "").trim();
    if (projectDir) {
      return this.cacheIfFound(this.readProjectConfigFromDir(projectDir));
    }
    return;
  }
  requireProject(args) {
    const projectID = String(args?.project_id ?? args?.projectId ?? "").trim();
    if (!projectID) {
      throw new Error("project_id is required. Use the project_id returned by slides/init_slides or slides/attach_slides.");
    }
    const project = this.freshProject(projectID);
    if (!project) {
      throw new Error(`Unknown Slides project_id "${projectID}". Use the exact project_id returned by ` + "slides/init_slides or slides/attach_slides.");
    }
    return project;
  }
  applyRemoteProject(projectID, sourceProject, versionId) {
    const projectDir = this.projectDirectory(projectID);
    const files = normalizeProjectFiles(sourceProject.files);
    const expectedPaths = new Set(files.map((file) => file.path));
    fs.mkdirSync(projectDir, { recursive: true });
    for (const file of files) {
      const filePath = path.join(projectDir, file.path);
      if (!filePath.startsWith(`${projectDir}${path.sep}`))
        continue;
      this.writeContentFile({ projectDir }, file.path, file.content);
    }
    for (const entry of fs.readdirSync(projectDir, { withFileTypes: true })) {
      if (!entry.isFile() || !isProjectContentFile(entry.name) || expectedPaths.has(entry.name))
        continue;
      this.deleteContentFile({ projectDir }, entry.name);
    }
    const previous = this.freshProject(projectID);
    const now = new Date().toISOString();
    const merged = withDerivedOutlineStates({
      ...previous ?? {},
      id: projectID,
      title: sourceProject.title ?? previous?.title ?? "Untitled deck",
      projectDir,
      activeFile: String(sourceProject.activeFile || previous?.activeFile || `${STARTER_SLIDE_ID}.html`),
      files,
      scaffolds: Array.isArray(sourceProject.scaffolds) ? sourceProject.scaffolds.map(String) : previous?.scaffolds ?? [],
      viewState: sourceProject.viewState ?? previous?.viewState ?? { mode: "preview", zoom: 1 },
      versionId: versionId || previous?.versionId,
      createdAt: previous?.createdAt ?? sourceProject.createdAt ?? now,
      updatedAt: now
    });
    this.projects.set(projectID, merged);
    this.writeProjectConfig(merged);
    return merged;
  }
  hydrateProjectFromDisk(project) {
    const diskFiles = [];
    const manifestPaths = new Set((project.files ?? []).map((file) => String(file?.path ?? "")));
    for (const id of slideIdsOfProject(project))
      manifestPaths.add(slidePageFileName(project, id));
    if (isPptxModeProject(project))
      manifestPaths.add(PPTX_DESIGN_FILE);
    const restrictToManifest = manifestPaths.size > 0;
    try {
      for (const entry of fs.readdirSync(project.projectDir, { withFileTypes: true })) {
        if (!entry.isFile() || !isProjectContentFile(entry.name))
          continue;
        if (restrictToManifest && !manifestPaths.has(entry.name))
          continue;
        const file = this.readProjectFile(project, entry.name);
        if (file && strayPptxXmlRootOf(project, file.content))
          continue;
        if (file)
          diskFiles.push(file);
      }
    } catch {}
    return { ...project, files: mergeFiles(project.files ?? [], diskFiles) };
  }
  cacheIfFound(project) {
    return project ? this.cache(project) : undefined;
  }
  freshProject(projectID) {
    const cached = this.projects.get(projectID);
    if (!cached) {
      return this.cacheIfFound(this.readProjectConfig(projectID));
    }
    const diskMtimeMs = this.configMtimeMs(cached.projectDir);
    if (diskMtimeMs === undefined || diskMtimeMs === cached.configMtimeMs) {
      return cached;
    }
    return this.cacheIfFound(this.readProjectConfig(projectID)) ?? cached;
  }
  configMtimeMs(projectDir) {
    try {
      return fs.statSync(path.join(projectDir, "project.json")).mtimeMs;
    } catch {
      return;
    }
  }
  safeAbsoluteProjectPath(projectDir, relativePath) {
    const safePath = normalizeRelativePath(relativePath);
    const filePath = path.join(projectDir, safePath);
    if (!safePath || !filePath.startsWith(`${projectDir}${path.sep}`)) {
      throw new Error("file_path must stay inside the Slides project directory");
    }
    return filePath;
  }
}
function resourceURI(projectID, _title) {
  return new URL(`manus-resource://${encodeURIComponent(ADDON_ID)}/${encodeURIComponent(RESOURCE_KEY)}/${encodeURIComponent(projectID)}`).toString();
}
var URI_VERSION_PARAM_PATTERN = /[?&](?:v|version_id|versionId)=/;
function withoutURIVersionParam(uri) {
  if (!URI_VERSION_PARAM_PATTERN.test(uri))
    return uri;
  try {
    const parsed = new URL(uri);
    for (const param of ["v", "version_id", "versionId"])
      parsed.searchParams.delete(param);
    return parsed.toString();
  } catch {
    return uri;
  }
}
function widgetURI(projectID, _title) {
  return new URL(`manus-widget://${encodeURIComponent(ADDON_ID)}/${encodeURIComponent(WIDGET_ID)}/${encodeURIComponent(RESOURCE_KEY)}/${encodeURIComponent(projectID)}`).toString();
}
function parseSlidesResourceURI(input) {
  const url = new URL(input);
  if (url.protocol !== "manus-resource:") {
    throw new Error("resource_uri must use manus-resource://");
  }
  const addon = decodeURIComponent(url.hostname);
  const segments = url.pathname.split("/").filter(Boolean).map(decodeURIComponent);
  if (addon !== ADDON_ID || segments[0] !== RESOURCE_KEY || !segments[1]) {
    throw new Error(`resource_uri must point to ${ADDON_ID}/${RESOURCE_KEY}`);
  }
  return { projectId: segments[1], title: url.searchParams.get("title") || undefined };
}
function safeTitle(value) {
  return String(value ?? "").trim() || "Untitled deck";
}
function createProjectID(title) {
  const slug = safeTitle(title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "deck";
  return `${slug}-${Date.now().toString(36)}-${crypto2.randomUUID().slice(0, 8)}`;
}
function projectConfig(project) {
  return {
    id: project.id,
    title: project.title,
    designType: "deck",
    resourceUri: project.resourceUri,
    widgetUri: project.widgetUri,
    versionId: project.versionId,
    coverImageUrl: project.coverImageUrl,
    projectDir: project.projectDir,
    activeFile: project.activeFile,
    files: project.files,
    scaffolds: project.scaffolds,
    viewState: project.viewState,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt
  };
}
function slugifySlideId(value) {
  return String(value ?? "").toLowerCase().replace(/[^a-z0-9_]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 48);
}
function allocateSlideId(preferred, taken) {
  const base = slugifySlideId(preferred) || `slide_${taken.size + 1}`;
  if (!taken.has(base))
    return base;
  for (let n = 2;; n += 1) {
    const candidate = `${base}_${n}`;
    if (!taken.has(candidate))
      return candidate;
  }
}
function slideIdsOfProject(project) {
  const viewState = project?.viewState && typeof project.viewState === "object" ? project.viewState : {};
  return Array.isArray(viewState.slide_ids) ? viewState.slide_ids.map(String) : Array.isArray(viewState.slideIds) ? viewState.slideIds.map(String) : [];
}
function outlineOfProject(project) {
  const viewState = project?.viewState && typeof project.viewState === "object" ? project.viewState : {};
  return Array.isArray(viewState.outline) ? viewState.outline : [];
}
function slidePathForNumber(project, slideNumber) {
  const id = slideIdsOfProject(project)[slideNumber - 1];
  return id ? `${id}.html` : undefined;
}
function resolveSlideId(project, args) {
  const slideIds = slideIdsOfProject(project);
  const rawId = args?.slide_id ?? args?.slideId;
  if (rawId !== undefined && rawId !== null && String(rawId).trim() !== "") {
    const id = slugifySlideId(rawId);
    return slideIds.includes(id) ? id : undefined;
  }
  const slideNumber = optionalPositiveInteger(args?.slide_number ?? args?.slideNumber, "slide_number");
  return slideNumber ? slideIds[slideNumber - 1] : undefined;
}
function withDerivedOutlineStates(project) {
  const outline = outlineOfProject(project);
  const entriesById = new Map(outline.map((entry) => [String(entry.id), entry]));
  const contentByPath = new Map(project.files.map((file) => [file.path, String(file.content ?? "")]));
  const slideIds = slideIdsOfProject(project);
  const derived = slideIds.map((id, index) => {
    const entry = entriesById.get(id) ?? { id, title: `Slide ${index + 1}` };
    const authored = Boolean(contentByPath.get(slidePageFileName(project, id))?.trim());
    return { ...entry, state: authored ? SLIDE_STATE_EDITED : SLIDE_STATE_EDIT_PENDING };
  });
  const registered = new Set(slideIds);
  const extras = outline.filter((entry) => !registered.has(String(entry.id)));
  return {
    ...project,
    viewState: { ...project.viewState, outline: [...derived, ...extras] }
  };
}
function nextPendingSlide(project) {
  const byId = new Map(outlineOfProject(project).map((entry) => [String(entry.id), entry]));
  for (const id of slideIdsOfProject(project)) {
    const entry = byId.get(id);
    if (!entry || entry.state !== SLIDE_STATE_EDITED) {
      return { id, title: String(entry?.title ?? id) };
    }
  }
  return;
}
function mergeFiles(previousFiles = [], nextFiles = []) {
  const files = new Map(previousFiles.map((file) => [file.path, file]));
  for (const file of nextFiles) {
    files.set(file.path, { ...files.get(file.path) ?? {}, ...file });
  }
  return Array.from(files.values());
}
function normalizeRelativePath(filename) {
  return String(filename ?? "").replace(/\\/g, "/").replace(/^\/+/, "");
}
function isProjectContentFile(filename) {
  const relativePath = normalizeRelativePath(filename);
  return /\.(html?|js|css|xml)$/i.test(relativePath) && !relativePath.startsWith("screenshots/");
}
function mimeTypeForPath(filePath) {
  if (/\.html?$/i.test(filePath))
    return "text/html";
  if (/\.js$/i.test(filePath))
    return "text/javascript";
  if (/\.css$/i.test(filePath))
    return "text/css";
  if (/\.xml$/i.test(filePath))
    return "text/xml";
  return "text/plain";
}
function normalizeProjectFiles(files) {
  return files.map((file) => ({
    path: normalizeRelativePath(file?.path),
    mimeType: file?.mimeType || mimeTypeForPath(file?.path),
    title: file?.title || path.basename(String(file?.path ?? "")),
    content: String(file?.content ?? ""),
    ...typeof file?.note === "string" ? { note: file.note } : {}
  })).filter((file) => file.path && !file.path.startsWith("screenshots/"));
}
function safeProjectRelativePath(value, fallback) {
  const normalized = normalizeRelativePath(value || fallback);
  if (!normalized || normalized.includes("..")) {
    throw new Error("file_path must be project-relative");
  }
  return normalized;
}
function repairHTMLSnapshot(input) {
  const html = String(input ?? "");
  if (html.trim() === "")
    return html;
  const tagStart = html.lastIndexOf("<");
  if (tagStart < 0)
    return html;
  const tail = html.slice(tagStart);
  if (tail.includes(">"))
    return html;
  return /^<\s*\/?\s*[a-zA-Z][^>]*$/.test(tail) ? html.slice(0, tagStart) : html;
}
function optionalPositiveInteger(value, name) {
  if (value === undefined || value === null || value === "")
    return;
  const number = Number(value);
  if (!Number.isInteger(number) || number < 1) {
    throw new Error(`${name} must be a positive integer`);
  }
  return number;
}
function safeProjectID(value) {
  const id = String(value ?? "").trim();
  return !id || id.includes("/") || id.includes("\\") || id.includes("..") ? "" : id;
}

// mcp/projectSync.ts
import { createHash } from "node:crypto";
import fs4 from "node:fs";
import path5 from "node:path";

// shared/assetPaths.ts
import path2 from "node:path";

// schema/src/assetPaths.ts
function isWindowsAssetPath(value) {
  return /^[a-z]:[\\/]/i.test(value);
}
function isAbsoluteAssetPath(value) {
  return !value.includes("\x00") && (isWindowsAssetPath(value) || value.startsWith("/") && !value.startsWith("//"));
}

// shared/assetPaths.ts
function assetPathApi(absolutePath) {
  return isWindowsAssetPath(absolutePath) ? path2.win32 : path2.posix;
}
function resolveAssetPath(filePath, baseDir) {
  return isAbsoluteAssetPath(filePath) ? filePath : assetPathApi(baseDir).resolve(baseDir, filePath);
}
var LEGACY_ASSET_SUBDIR = ".legacy-assets";
var LEGACY_ASSET_FILE_NAME = /^[0-9a-f]{16}(?:\.[a-z0-9]{1,8})?$/;

// shared/assetRefs.ts
var CSS_URL_ENTITY_QUOTE_SOURCE = "&quot;|&#0*39;|&#[xX]0*27;|&apos;";
var URL_OPEN_QUOTE = `(?:["']|${CSS_URL_ENTITY_QUOTE_SOURCE})?`;
var URL_VALUE = `(?:(?!${CSS_URL_ENTITY_QUOTE_SOURCE})[^"')])+`;
var HTML_RESOURCE_REGEX = new RegExp(`(?:(?:src|href)=["']|url\\(${URL_OPEN_QUOTE})(?!(?:https?:|data:|\\/\\/|%23))(${URL_VALUE})(?:["']?\\))?["']?`, "g");
var XML_SRC_REGEX = /\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)')/g;
function isXmlFile(filePath) {
  return /\.xml$/i.test(filePath);
}
function extractLocalResourceRefs(content, filePath, baseDir = "/") {
  const resolvedFilePath = resolveAssetPath(filePath, baseDir);
  const dirPath = assetPathApi(resolvedFilePath).dirname(resolvedFilePath);
  let rawPaths;
  if (isXmlFile(filePath)) {
    rawPaths = [...content.matchAll(XML_SRC_REGEX)].map((m) => m[1] ?? m[2]).filter((p) => Boolean(p && isAbsoluteAssetPath(p)));
  } else {
    rawPaths = [...content.matchAll(HTML_RESOURCE_REGEX)].map((m) => m[1]).filter((p) => Boolean(p));
  }
  const refs = new Map;
  for (const raw of rawPaths) {
    const absolutePath = resolveAssetPath(fileURLPath(raw) ?? raw, dirPath);
    if (!refs.has(raw)) {
      refs.set(raw, { raw, absolutePath });
    }
  }
  return Array.from(refs.values());
}
function fileURLPath(raw) {
  const match = /^file:\/\/(?:localhost)?(\/[^?#]*)/i.exec(raw.trim());
  if (!match?.[1]) {
    return;
  }
  try {
    const pathname = decodeURIComponent(match[1]);
    return /^\/[a-z]:\//i.test(pathname) ? pathname.slice(1) : pathname;
  } catch {
    return;
  }
}
function resolveAssetRefsInContent(content, filePath, lookup, baseDir = "/") {
  const refs = extractLocalResourceRefs(content, filePath, baseDir);
  let updated = content;
  for (const ref of refs) {
    const url = lookup(ref.absolutePath);
    if (!url) {
      continue;
    }
    updated = isXmlFile(filePath) ? replaceXmlSrcPath(updated, ref.raw, url) : replaceHtmlResourcePath(updated, ref.raw, url);
  }
  return updated;
}
function replaceHtmlResourcePath(content, rawPath, url) {
  const escaped = escapeRegExp(rawPath);
  return content.replace(new RegExp(`(src|href)=(["'])${escaped}\\2`, "g"), (_match, attr) => `${attr}="${url}"`).replace(new RegExp(`url\\((${CSS_URL_ENTITY_QUOTE_SOURCE}|["']|)${escaped}\\1\\)`, "g"), (_match, quote) => `url(${quote}${url}${quote})`);
}
function replaceXmlSrcPath(content, rawPath, url) {
  const regex = new RegExp(`(\\bsrc\\s*=\\s*)(["'])${escapeRegExp(rawPath)}\\2`, "g");
  return content.replace(regex, `$1$2${url}$2`);
}
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function localFileRefKind(raw) {
  const value = raw.trim();
  if (!value || value.startsWith("#") || value.startsWith("%23") || value.startsWith("//")) {
    return;
  }
  if (isWindowsAssetPath(value) || value.startsWith("\\")) {
    return "absolute_path";
  }
  if (/^file:/i.test(value)) {
    return "file_url";
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) {
    return;
  }
  return isAbsoluteAssetPath(value) ? "absolute_path" : "relative_path";
}
function isLikelyLocalFileRef(raw) {
  return localFileRefKind(raw) !== undefined;
}
var SCRIPT_BODY_REGEX = /(<script\b[^>]*>)[\s\S]*?<\/script\s*>/gi;
var TAG_REGEX = /<([a-z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/gi;
var ATTRIBUTE_REGEX = /([^\s"'<>/=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
var CSS_URL_REGEX = new RegExp(`\\burl\\(\\s*${URL_OPEN_QUOTE}(${URL_VALUE})(?:["']|${CSS_URL_ENTITY_QUOTE_SOURCE})?\\s*\\)`, "gi");
var NAVIGATION_TAGS = new Set(["a", "area"]);
function findLocalResourceReferences(content) {
  const markup = content.replace(SCRIPT_BODY_REGEX, "$1");
  const references = [];
  const add = (value, attribute) => {
    const kind = localFileRefKind(value);
    if (kind) {
      references.push({ value, kind, attribute });
    }
  };
  for (const [, tagName = "", attributes = ""] of markup.matchAll(TAG_REGEX)) {
    for (const [, name = "", doubleQuoted, singleQuoted] of attributes.matchAll(ATTRIBUTE_REGEX)) {
      const attribute = name.toLowerCase();
      const value = doubleQuoted ?? singleQuoted ?? "";
      if (attribute === "src") {
        add(value, "src");
      } else if ((attribute === "href" || attribute === "xlink:href") && !NAVIGATION_TAGS.has(tagName.toLowerCase())) {
        add(value, "href");
      }
    }
  }
  for (const [, value = ""] of markup.matchAll(CSS_URL_REGEX)) {
    add(value, "url");
  }
  return references;
}
var VIEW_STATE_ASSETS_KEY = "assets";
function assetMapFromViewState(viewState) {
  if (typeof viewState !== "object" || viewState === null || Array.isArray(viewState)) {
    return {};
  }
  const raw = viewState[VIEW_STATE_ASSETS_KEY];
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return {};
  }
  const map = {};
  for (const [absolutePath, entry] of Object.entries(raw)) {
    if (!isAbsoluteAssetPath(absolutePath) || typeof entry !== "object" || entry === null) {
      continue;
    }
    const key = entry.key;
    const sha256 = entry.sha256;
    if (typeof key === "string" && key && typeof sha256 === "string" && sha256) {
      map[absolutePath] = { key, sha256 };
    }
  }
  return map;
}
function withAssetMap(project, additions) {
  if (Object.keys(additions).length === 0) {
    return project;
  }
  const viewState = { ...project.viewState ?? {} };
  viewState[VIEW_STATE_ASSETS_KEY] = { ...assetMapFromViewState(viewState), ...additions };
  return { ...project, viewState };
}

// mcp/assets.ts
import crypto3 from "node:crypto";
import fs3 from "node:fs";
import path4 from "node:path";

// shared/assetContentType.ts
var SVG_PROLOGUE = /^\s*(?:(?:<\?[\s\S]*?\?>|<!--[\s\S]*?-->|<!DOCTYPE[^>[]*(?:\[[\s\S]*?\])?\s*>)\s*)*<svg[\s>/]/i;
var SVG_SNIFF_BYTES = 16 * 1024;
var BMP_DIB_HEADER_SIZES = new Set([12, 40, 52, 56, 64, 108, 124]);
var PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
function slideAssetContentType(body) {
  const ascii = (start, end) => body.subarray(start, end).toString("latin1");
  if (body.length >= 8 && body.subarray(0, 8).equals(PNG_SIGNATURE))
    return "image/png";
  if (body.length >= 3 && body[0] === 255 && body[1] === 216 && body[2] === 255)
    return "image/jpeg";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP")
    return "image/webp";
  if (ascii(0, 6) === "GIF87a" || ascii(0, 6) === "GIF89a")
    return "image/gif";
  if (ascii(0, 2) === "BM" && body.length >= 18 && BMP_DIB_HEADER_SIZES.has(body.readUInt32LE(14)))
    return "image/bmp";
  if (ascii(0, 4) === "II*\x00" || ascii(0, 4) === "MM\x00*")
    return "image/tiff";
  if (body.length >= 6 && body.readUInt32BE(0) === 256 && body.readUInt16LE(4) > 0)
    return "image/x-icon";
  if (ascii(4, 8) === "ftyp" && ["avif", "avis"].includes(ascii(8, 12)))
    return "image/avif";
  if (body.length >= 12 && body.readUInt32BE(8) === body.length) {
    if (ascii(0, 4) === "wOFF")
      return "font/woff";
    if (ascii(0, 4) === "wOF2")
      return "font/woff2";
  }
  if (body.length >= 12) {
    const tableCount = body.readUInt16BE(4);
    if (body.readUInt32BE(0) === 65536 && tableCount > 0 && tableCount < 64)
      return "font/ttf";
    if (ascii(0, 4) === "OTTO" && tableCount > 0 && tableCount < 64)
      return "font/otf";
    if (ascii(0, 4) === "ttcf" && [65536, 131072].includes(body.readUInt32BE(4)))
      return "font/collection";
  }
  if (SVG_PROLOGUE.test(body.subarray(0, SVG_SNIFF_BYTES).toString("utf8").replace(/^\uFEFF/, ""))) {
    return "image/svg+xml";
  }
  return;
}

// mcp/workspaceFiles.ts
import fs2 from "node:fs";
import path3 from "node:path";
var OUTSIDE_WORKSPACE = Symbol("outside_workspace");
function isInside(root, candidate) {
  const relative = path3.relative(root, candidate);
  return Boolean(relative) && !path3.isAbsolute(relative) && relative.split(path3.sep).every((segment) => segment !== "" && !segment.startsWith("."));
}
function workspaceFilePath(workspaceRoot, filePath) {
  if (!path3.isAbsolute(filePath) || !path3.isAbsolute(workspaceRoot))
    return OUTSIDE_WORKSPACE;
  const root = path3.resolve(workspaceRoot);
  const candidate = path3.resolve(filePath);
  if (!isInside(root, candidate))
    return OUTSIDE_WORKSPACE;
  let realPath;
  try {
    realPath = fs2.realpathSync.native(candidate);
  } catch {
    return;
  }
  try {
    return isInside(fs2.realpathSync.native(root), realPath) ? realPath : OUTSIDE_WORKSPACE;
  } catch {
    return OUTSIDE_WORKSPACE;
  }
}

// mcp/assets.ts
function workspaceAssetReader(workspaceRoot) {
  return (absolutePath) => {
    const realPath = workspaceFilePath(workspaceRoot, absolutePath);
    if (realPath === OUTSIDE_WORKSPACE)
      return OUTSIDE_WORKSPACE;
    if (typeof realPath !== "string")
      return;
    try {
      return fs3.statSync(realPath).isFile() ? fs3.readFileSync(realPath) : undefined;
    } catch {
      return;
    }
  };
}
function collectPendingAssets(project, readFile, include) {
  const known = assetMapFromViewState(project.viewState);
  const projectFilePaths = new Set(project.files.map((file) => resolveAssetPath(file.path, project.projectDir || "/")));
  const pendingByPath = new Map;
  const missing = new Set;
  const outsideWorkspace = new Set;
  const unsupported = new Set;
  for (const file of project.files) {
    if (!file.content) {
      continue;
    }
    const refs = extractLocalResourceRefs(file.content, file.path, project.projectDir || "/");
    for (const ref of refs) {
      if (!isLikelyLocalFileRef(ref.raw)) {
        continue;
      }
      if (known[ref.absolutePath] || projectFilePaths.has(ref.absolutePath)) {
        continue;
      }
      if (include && !include(ref.absolutePath)) {
        continue;
      }
      if (pendingByPath.has(ref.absolutePath) || missing.has(ref.absolutePath) || outsideWorkspace.has(ref.absolutePath) || unsupported.has(ref.absolutePath)) {
        continue;
      }
      const body = readFile(ref.absolutePath);
      if (body === OUTSIDE_WORKSPACE) {
        outsideWorkspace.add(ref.absolutePath);
        continue;
      }
      if (!body) {
        missing.add(ref.absolutePath);
        continue;
      }
      if (!slideAssetContentType(body)) {
        unsupported.add(ref.absolutePath);
        continue;
      }
      pendingByPath.set(ref.absolutePath, {
        absolutePath: ref.absolutePath,
        contentBase64: body.toString("base64")
      });
    }
  }
  return {
    pending: Array.from(pendingByPath.values()),
    missing: Array.from(missing),
    outsideWorkspace: Array.from(outsideWorkspace),
    unsupported: Array.from(unsupported)
  };
}
var UPLOAD_BATCH_BASE64_LIMIT = 24 * 1024 * 1024;
function batchPendingAssets(pending) {
  const batches = [];
  let current = [];
  let currentSize = 0;
  for (const asset of pending) {
    if (current.length > 0 && currentSize + asset.contentBase64.length > UPLOAD_BATCH_BASE64_LIMIT) {
      batches.push(current);
      current = [];
      currentSize = 0;
    }
    current.push(asset);
    currentSize += asset.contentBase64.length;
  }
  if (current.length > 0) {
    batches.push(current);
  }
  return batches;
}
async function syncProjectAssets(project, client, resourceKey, readFile, include) {
  const { pending, missing, outsideWorkspace, unsupported } = collectPendingAssets(project, readFile, include);
  if (pending.length === 0) {
    return { project, uploaded: [], missing, outsideWorkspace, unsupported };
  }
  const additions = {};
  for (const batch of batchPendingAssets(pending)) {
    const response = await client.uploadAssets(resourceKey, project.id, batch.map((asset) => ({ path: asset.absolutePath, contentBase64: asset.contentBase64 })));
    const returned = Array.isArray(response?.assets) ? response.assets : [];
    for (const entry of returned) {
      const absolutePath = String(entry?.path ?? "");
      const key = String(entry?.key ?? "");
      const sha256 = String(entry?.sha256 ?? "");
      if (isAbsoluteAssetPath(absolutePath) && key && sha256) {
        additions[absolutePath] = { key, sha256 };
      }
    }
  }
  project.viewState = withAssetMap(project, additions).viewState;
  return {
    project,
    uploaded: Object.keys(additions),
    missing,
    outsideWorkspace,
    unsupported
  };
}
function outsideWorkspaceIssue(outsideWorkspace, projectDir) {
  return `The slide references files outside the workspace or in hidden directories: ${outsideWorkspace.join(", ")}. ` + `Slides only uploads files inside the workspace, so these images will appear broken. ` + `Copy each file into "${projectDir}" (for example its images/ folder), reference the copy, and edit the slide again.`;
}
var INLINE_ONLY_ASSET = /\.(?:[cm]?js|css)$/i;
function unsupportedAssetIssue(unsupported) {
  const inlineOnly = unsupported.filter((file) => INLINE_ONLY_ASSET.test(file));
  const others = unsupported.filter((file) => !INLINE_ONLY_ASSET.test(file));
  const parts = [];
  if (inlineOnly.length > 0) {
    parts.push(`Slides does not upload local scripts or stylesheets: ${inlineOnly.join(", ")}. ` + "Inline their code into a <script> or <style> element in the slide, or load the library from the approved CDN list.");
  }
  if (others.length > 0) {
    parts.push(`These referenced files are not images, SVG or fonts, so Slides does not upload them: ${others.join(", ")}. ` + "Convert them to a supported image format or remove the references.");
  }
  return parts.join(" ");
}
function exportLoadedReferencePaths(pages, baseDir) {
  const paths = new Set;
  for (const { fileName, content } of pages) {
    const pathByRaw = new Map(extractLocalResourceRefs(content, fileName, baseDir).map((ref) => [ref.raw, ref.absolutePath]));
    for (const reference of findLocalResourceReferences(content)) {
      const absolutePath = pathByRaw.get(reference.value);
      if (absolutePath)
        paths.add(absolutePath);
    }
  }
  return paths;
}
function exportBlockingUnsupportedIssue(unsupported, page, baseDir) {
  if (unsupported.length === 0)
    return;
  const loaded = exportLoadedReferencePaths([page], baseDir);
  const blocking = unsupported.filter((file) => loaded.has(file));
  if (blocking.length === 0)
    return;
  return `${unsupportedAssetIssue(blocking)} Until then slides/present rejects the deck, because PPTX/PDF export would load these files.`;
}
var BACKFILL_FETCH_TIMEOUT_MS = 30000;
var BACKFILL_CONCURRENCY = 5;
async function backfillProjectAssets(assets, assetUrls, workspaceRoot, fetchImpl = fetch) {
  const result = { restored: [], skipped: [], failed: [] };
  const entries = Object.entries(assets);
  let next = 0;
  const workers = Array.from({ length: Math.min(BACKFILL_CONCURRENCY, entries.length) }, async () => {
    while (next < entries.length) {
      const [absolutePath, entry] = entries[next];
      next += 1;
      await backfillOneAsset(absolutePath, entry.sha256, assetUrls?.[absolutePath], workspaceRoot, fetchImpl, result);
    }
  });
  await Promise.all(workers);
  return result;
}
async function backfillOneAsset(absolutePath, expectedSha256, url, workspaceRoot, fetchImpl, result) {
  if (!isSafeAssetRestorePath(absolutePath)) {
    warnBackfill(absolutePath, "refusing foreign, non-absolute, traversal, hidden, or device path");
    result.failed.push(absolutePath);
    return;
  }
  const target = workspaceRestoreTarget(workspaceRoot, absolutePath);
  if (!target) {
    warnBackfill(absolutePath, "refusing path outside the workspace or redirected by a symbolic link");
    result.failed.push(absolutePath);
    return;
  }
  if (fileMatchesSha256(target, expectedSha256)) {
    result.skipped.push(absolutePath);
    return;
  }
  if (!url) {
    warnBackfill(absolutePath, "no download url in payload");
    result.failed.push(absolutePath);
    return;
  }
  try {
    const response = await fetchImpl(url, { signal: AbortSignal.timeout(BACKFILL_FETCH_TIMEOUT_MS) });
    if (!response.ok) {
      throw new Error(`http ${response.status}`);
    }
    const body = Buffer.from(await response.arrayBuffer());
    const sha256 = sha256Hex(body);
    if (sha256 !== expectedSha256) {
      throw new Error(`checksum mismatch (expected ${expectedSha256}, got ${sha256})`);
    }
    if (workspaceRestoreTarget(workspaceRoot, absolutePath) !== target) {
      throw new Error("restore path changed while downloading");
    }
    fs3.mkdirSync(path4.dirname(target), { recursive: true });
    fs3.writeFileSync(target, body);
    result.restored.push(absolutePath);
  } catch (error) {
    warnBackfill(absolutePath, error instanceof Error ? error.message : String(error));
    result.failed.push(absolutePath);
  }
}
function isSafeAssetRestorePath(value, platform = process.platform) {
  if (!isAbsoluteAssetPath(value))
    return false;
  const windows = isWindowsAssetPath(value);
  if (windows !== (platform === "win32"))
    return false;
  const segments = windows ? value.slice(3).split(/[\\/]/) : value.split("/");
  if (segments.some((segment, index) => segment.startsWith(".") && !isLegacyAssetSegment(segments, index)))
    return false;
  return !windows || segments.every((segment) => !(/[<>:"|?*\u0000-\u001f]/.test(segment) || /[. ]$/.test(segment) || /^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i.test(segment)));
}
function workspaceRestoreTarget(workspaceRoot, absolutePath) {
  if (!path4.isAbsolute(workspaceRoot) || !path4.isAbsolute(absolutePath))
    return;
  const root = path4.resolve(workspaceRoot);
  const candidate = path4.resolve(absolutePath);
  if (!isStrictlyInside(root, candidate))
    return;
  try {
    const missingTail = [];
    let existing = candidate;
    for (;; ) {
      try {
        fs3.lstatSync(existing);
        break;
      } catch (error) {
        if (error.code !== "ENOENT")
          return;
      }
      missingTail.unshift(path4.basename(existing));
      existing = path4.dirname(existing);
    }
    const realRoot = fs3.realpathSync.native(root);
    const target = path4.join(fs3.realpathSync.native(existing), ...missingTail);
    if (!isStrictlyInside(realRoot, target))
      return;
    const segments = path4.relative(realRoot, target).split(path4.sep);
    if (segments.some((segment, index) => segment.startsWith(".") && !isLegacyAssetSegment(segments, index))) {
      return;
    }
    if (missingTail.length === 0 && !fs3.statSync(target).isFile())
      return;
    return target;
  } catch {
    return;
  }
}
function isStrictlyInside(root, candidate) {
  const relative = path4.relative(root, candidate);
  return Boolean(relative) && !path4.isAbsolute(relative) && relative !== ".." && !relative.startsWith(`..${path4.sep}`);
}
function isLegacyAssetSegment(segments, index) {
  return segments[index] === LEGACY_ASSET_SUBDIR && index === segments.length - 2 && LEGACY_ASSET_FILE_NAME.test(segments[index + 1] ?? "");
}
function assetUrlsFromPayload(value, rebaseEndpoint) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return;
  }
  const urls = {};
  for (const [assetPath, url] of Object.entries(value)) {
    if (typeof url !== "string" || !url) {
      continue;
    }
    urls[assetPath] = rebaseEndpoint ? rebaseAssetURL(url, rebaseEndpoint) : url;
  }
  return Object.keys(urls).length > 0 ? urls : undefined;
}
var ASSET_TICKET_PATH = "/api/v1/resource-assets/";
function rebaseAssetURL(url, endpoint) {
  const index = url.indexOf(ASSET_TICKET_PATH);
  if (index < 0) {
    return url;
  }
  return `${endpoint.replace(/\/$/, "")}${url.slice(index)}`;
}
function sha256Hex(body) {
  return crypto3.createHash("sha256").update(body).digest("hex");
}
function fileMatchesSha256(absolutePath, sha256) {
  try {
    if (!fs3.existsSync(absolutePath) || !fs3.statSync(absolutePath).isFile()) {
      return false;
    }
    return sha256Hex(fs3.readFileSync(absolutePath)) === sha256;
  } catch {
    return false;
  }
}
function warnBackfill(absolutePath, reason) {
  console.error(`[slides] asset backfill failed for ${absolutePath}: ${reason}`);
}

// mcp/projectSync.ts
var cursorFileName = ".manus-slides-cursor.json";
var pullBackfillBudgetMs = 20000;
var pullReadBudgetMs = 5000;
function pullBackfillBudgetElapsed() {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, pullBackfillBudgetMs);
    timer.unref?.();
  });
}
function rejectAfter(ms, message) {
  return new Promise((_resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(message)), ms);
    timer.unref?.();
  });
}

class ProjectSync {
  stopped = false;
  acquireBackgroundLease;
  store;
  client;
  projectQueues = new Map;
  assetBackfills = new Set;
  backfilledVersions = new Map;
  pullReadTimeoutMs;
  constructor(options) {
    this.acquireBackgroundLease = options.acquireBackgroundLease ?? (() => () => {});
    this.store = options.store;
    this.client = options.client;
    this.pullReadTimeoutMs = options.pullReadTimeoutMs ?? pullReadBudgetMs;
  }
  async register(project) {
    const payload = await this.client.createProject(RESOURCE_KEY, projectConfig(project), undefined);
    project.resourceUri = withoutURIVersionParam(payload.resource_uri ?? payload.resource?.resourceUri ?? resourceURI(project.id, project.title));
    project.widgetUri = withoutURIVersionParam(payload.widget_uri ?? payload.resource?.viewer?.widgetUri ?? widgetURI(project.id, project.title));
    project.versionId = versionIDFromPayload(payload);
    project.coverImageUrl = payload.resource?.coverImage?.url ?? payload.resource?.coverImageUrl;
    project.updatedAt = new Date().toISOString();
    this.persistRemoteWrite(project, project.versionId, payload);
    return payload;
  }
  async push(project, source = "runtime_mcp") {
    const payload = await this.client.upsertProject(RESOURCE_KEY, projectConfig(project), undefined, source);
    const versionId = versionIDFromPayload(payload);
    project.versionId = versionId ?? project.versionId;
    project.coverImageUrl = payload?.resource?.coverImage?.url ?? payload?.resource?.coverImageUrl ?? project.coverImageUrl;
    project.updatedAt = new Date().toISOString();
    this.persistRemoteWrite(project, versionId, payload);
    return payload;
  }
  pushEdit(projectID, applyEdit, source = "runtime_mcp") {
    return this.runExclusive(projectID, async () => {
      const latest = this.store.resolveProject({ project_id: projectID });
      if (!latest)
        throw new Error(`Slides project ${projectID} is no longer available in this runtime.`);
      const next = applyEdit(latest);
      if (!next)
        return false;
      await this.push(next, source);
      return true;
    });
  }
  async submitVersion(project, file, coverImage) {
    const payload = await this.client.submitProjectVersion(RESOURCE_KEY, project.id, file, coverImage);
    project.versionId = versionIDFromPayload(payload) ?? project.versionId;
    project.coverImageUrl = payload?.resource?.coverImage?.url ?? payload?.resource?.coverImageUrl ?? project.coverImageUrl;
    this.persistRemoteWrite(project, versionIDFromPayload(payload), payload);
    return payload;
  }
  readRemote(projectID) {
    return this.client.readProject(RESOURCE_KEY, projectID);
  }
  seedFromAttach(project, versionId) {
    this.recordAppliedVersion(project, versionId, project);
  }
  async ensureSynchronized(project) {
    if (this.stopped)
      throw new Error("slides_sync_stopped");
    await this.pullRemoteHead(project);
  }
  async pullRemoteHead(project, options = {}) {
    return this.runExclusive(project.id, async () => {
      const projectDir = this.store.projectDirectory(project.id);
      const cursorBeforeRead = this.readCursor(projectDir);
      const payload = options.withinHostHook ? await this.readRemoteWithinBudget(project.id) : await this.readRemote(project.id);
      const sourceProject = payload?.renderData?.project;
      if (!sourceProject?.id || String(sourceProject.id) !== project.id || !Array.isArray(sourceProject.files)) {
        throw new Error("Addon Server did not return a materializable Slides project");
      }
      const versionId = versionIDFromPayload(payload) ?? "";
      const cursor = this.readCursor(projectDir);
      const fingerprint = contentFingerprint(sourceProject);
      const staleRead = cursor.lastAppliedVersionId !== cursorBeforeRead.lastAppliedVersionId;
      const alreadyApplied = Boolean(versionId) && versionId === cursor.lastAppliedVersionId;
      const sameContent = Boolean(cursor.contentFingerprint) && cursor.contentFingerprint === fingerprint;
      const applied = !staleRead && !alreadyApplied && !sameContent;
      const pendingUserEdit = applied ? this.applyRemoteContent(project.id, sourceProject, versionId, cursor.pendingUserEdit) : cursor.pendingUserEdit;
      if (!staleRead && versionId && (applied || sameContent)) {
        this.writeCursor(projectDir, {
          ...cursor,
          lastAppliedVersionId: versionId,
          contentFingerprint: fingerprint,
          pendingUserEdit
        });
      } else if (applied) {
        this.writeCursor(projectDir, { ...cursor, pendingUserEdit });
      }
      const backfillKey = versionId || fingerprint;
      if (applied || this.backfilledVersions.get(project.id) !== backfillKey) {
        this.backfilledVersions.set(project.id, backfillKey);
        const backfill = this.backfillAssets(sourceProject, payload);
        if (applied && !options.withinHostHook)
          await Promise.race([backfill, pullBackfillBudgetElapsed()]);
      }
      return { versionId, applied };
    });
  }
  async takePendingUserEdit(project, invocationId) {
    return this.runExclusive(project.id, async () => {
      const projectDir = this.store.projectDirectory(project.id);
      const cursor = this.readCursor(projectDir);
      if (invocationId && cursor.lastUserEditDelivery?.invocationId === invocationId) {
        return cursor.lastUserEditDelivery.edit;
      }
      if (!cursor.pendingUserEdit)
        return;
      this.writeCursor(projectDir, {
        ...cursor,
        pendingUserEdit: undefined,
        lastUserEditDelivery: invocationId ? { invocationId, edit: cursor.pendingUserEdit } : undefined
      });
      return cursor.pendingUserEdit;
    });
  }
  readRemoteWithinBudget(projectID) {
    const read = this.readRemote(projectID);
    read.catch(() => {
      return;
    });
    return Promise.race([read, rejectAfter(this.pullReadTimeoutMs, "pull_timeout: reading the deck head took too long")]);
  }
  applyRemoteContent(projectID, sourceProject, versionId, previous) {
    const before = this.store.resolveProject({ project_id: projectID });
    const beforeContents = new Map((before?.files ?? []).map((file) => [file.path, file.content]));
    const beforeOrder = before ? slideIdsOfProject(before) : [];
    this.store.applyRemoteProject(projectID, sourceProject, versionId);
    const after = this.store.resolveProject({ project_id: projectID });
    if (!after)
      return previous;
    return mergePendingUserEdit(previous, diffProjectContent(beforeContents, beforeOrder, after.files, slideIdsOfProject(after)));
  }
  backfillAssets(sourceProject, payload) {
    const backfill = backfillProjectAssets(assetMapFromViewState(sourceProject.viewState), assetUrlsFromPayload(payload?.assetUrls, this.client.endpoint), this.store.workspaceRoot).then((result) => {
      if (result.failed.length > 0) {
        this.trackBackground(this.client.reportRuntimeFailure("asset_backfill_failed", `failed=${result.failed.length}`).catch(() => {
          return;
        }));
      }
      return result;
    }).catch(() => {
      return;
    });
    this.trackBackfill(backfill);
    return backfill;
  }
  async runExclusive(projectID, task) {
    const release = this.acquireBackgroundLease();
    const previous = this.projectQueues.get(projectID) ?? Promise.resolve();
    const current = previous.catch(() => {
      return;
    }).then(task);
    this.projectQueues.set(projectID, current);
    try {
      return await current;
    } finally {
      release();
      if (this.projectQueues.get(projectID) === current) {
        this.projectQueues.delete(projectID);
      }
    }
  }
  async reconcileOnStartup() {
    for (const project of this.store.listPersistedProjects()) {
      this.store.cache(project);
    }
  }
  stop() {
    this.stopped = true;
  }
  trackBackground(work) {
    const release = this.acquireBackgroundLease();
    return work.finally(release);
  }
  trackBackfill(backfill) {
    const tracked = this.trackBackground(backfill).catch(() => {
      return;
    }).finally(() => this.assetBackfills.delete(tracked));
    this.assetBackfills.add(tracked);
  }
  async settleAssetBackfills() {
    while (this.assetBackfills.size > 0) {
      await Promise.all([...this.assetBackfills]);
    }
  }
  persistRemoteWrite(project, versionId, payload) {
    this.store.cache(project);
    try {
      this.store.writeProjectConfig(project);
    } catch (error) {
      console.warn("Slides project config persistence failed after a successful remote write:", error);
      return;
    }
    this.recordAppliedVersion(project, versionId, payload?.renderData?.project ?? projectConfig(project));
  }
  recordAppliedVersion(project, versionId, content) {
    if (!versionId)
      return;
    const cursor = this.readCursor(project.projectDir);
    cursor.lastAppliedVersionId = versionId;
    cursor.contentFingerprint = contentFingerprint(content);
    this.writeCursor(project.projectDir, cursor);
  }
  readCursor(projectDir) {
    try {
      const parsed = JSON.parse(fs4.readFileSync(path5.join(projectDir, cursorFileName), "utf8"));
      return {
        version: 1,
        lastAppliedVersionId: typeof parsed?.lastAppliedVersionId === "string" ? parsed.lastAppliedVersionId : "",
        ...typeof parsed?.contentFingerprint === "string" ? { contentFingerprint: parsed.contentFingerprint } : {},
        pendingUserEdit: parsePendingUserEdit(parsed?.pendingUserEdit),
        lastUserEditDelivery: parseUserEditDelivery(parsed?.lastUserEditDelivery)
      };
    } catch {
      return { version: 1, lastAppliedVersionId: "" };
    }
  }
  writeCursor(projectDir, cursor) {
    try {
      fs4.mkdirSync(projectDir, { recursive: true });
      const target = path5.join(projectDir, cursorFileName);
      const temporary = `${target}.${process.pid}.${Date.now()}.tmp`;
      fs4.writeFileSync(temporary, `${JSON.stringify({
        version: 1,
        lastAppliedVersionId: cursor.lastAppliedVersionId ?? "",
        ...cursor.contentFingerprint ? { contentFingerprint: cursor.contentFingerprint } : {},
        ...cursor.pendingUserEdit ? { pendingUserEdit: cursor.pendingUserEdit } : {},
        ...cursor.lastUserEditDelivery ? { lastUserEditDelivery: cursor.lastUserEditDelivery } : {}
      }, null, 2)}
`, "utf8");
      fs4.renameSync(temporary, target);
    } catch {}
  }
}
function contentFingerprint(project) {
  const viewState = project?.viewState ?? {};
  const files = normalizeProjectFiles(Array.isArray(project?.files) ? project.files : []).map((file) => [file.path, sha256(file.content), file.note ?? ""]).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
  const outline = (Array.isArray(viewState.outline) ? viewState.outline : []).map((entry) => [
    String(entry?.id ?? ""),
    String(entry?.title ?? ""),
    String(entry?.summary ?? "")
  ]);
  const slideIds = Array.isArray(viewState.slide_ids) ? viewState.slide_ids.map(String) : [];
  return sha256(JSON.stringify({ title: String(project?.title ?? ""), files, slideIds, outline }));
}
function sha256(text) {
  return createHash("sha256").update(text).digest("hex");
}
function parseUserEditDelivery(value) {
  const edit = parsePendingUserEdit(value?.edit);
  return typeof value?.invocationId === "string" && value.invocationId && edit ? { invocationId: value.invocationId, edit } : undefined;
}
function parsePendingUserEdit(value) {
  if (!value || typeof value !== "object")
    return;
  const strings = (list) => Array.isArray(list) ? list.filter((item) => typeof item === "string") : [];
  const edit = {
    changedFiles: strings(value.changedFiles),
    deletedFiles: strings(value.deletedFiles),
    orderChanged: value.orderChanged === true
  };
  return isEmptyPendingUserEdit(edit) ? undefined : edit;
}
function isEmptyPendingUserEdit(edit) {
  return edit.changedFiles.length === 0 && edit.deletedFiles.length === 0 && !edit.orderChanged;
}
function diffProjectContent(beforeContents, beforeOrder, afterFiles, afterOrder) {
  const changedFiles = [];
  const afterPaths = new Set;
  for (const file of afterFiles) {
    afterPaths.add(file.path);
    if (beforeContents.get(file.path) !== file.content)
      changedFiles.push(file.path);
  }
  const deletedFiles = [...beforeContents.keys()].filter((filePath) => !afterPaths.has(filePath));
  const orderChanged = beforeOrder.length !== afterOrder.length || beforeOrder.some((id, index) => id !== afterOrder[index]);
  return { changedFiles, deletedFiles, orderChanged };
}
function mergePendingUserEdit(previous, next) {
  const changed = new Set(previous?.changedFiles ?? []);
  const deleted = new Set(previous?.deletedFiles ?? []);
  for (const filePath of next.changedFiles) {
    deleted.delete(filePath);
    changed.add(filePath);
  }
  for (const filePath of next.deletedFiles) {
    changed.delete(filePath);
    deleted.add(filePath);
  }
  const merged = {
    changedFiles: [...changed],
    deletedFiles: [...deleted],
    orderChanged: (previous?.orderChanged ?? false) || next.orderChanged
  };
  return isEmptyPendingUserEdit(merged) ? undefined : merged;
}

// mcp/runtimePool.ts
import os from "node:os";
import path6 from "node:path";
function slidesProjectRoot(params, mode) {
  if (mode === "runtime") {
    return path6.resolve(process.env.MANUS_SLIDES_PROJECT_ROOT ?? path6.join(os.homedir(), "manus-slides"));
  }
  const workingDirectory = addonInvocationContextFromToolCall(params)?.workingDirectory;
  if (!workingDirectory || !path6.isAbsolute(workingDirectory))
    throw new Error("working_directory_unavailable");
  return path6.join(workingDirectory, "manus-slides");
}

class SlidesRuntimePool {
  create;
  limit;
  entries = new Map;
  stopped = false;
  constructor(create, limit = 8) {
    this.create = create;
    this.limit = limit;
    if (!Number.isInteger(limit) || limit < 1)
      throw new Error("invalid runtime pool limit");
  }
  acquire(root) {
    if (this.stopped)
      throw new Error("slides_runtime_stopped");
    const key = path6.resolve(root);
    let entry = this.entries.get(key);
    if (!entry) {
      if (this.entries.size >= this.limit) {
        const idle = [...this.entries].find(([, candidate]) => candidate.users === 0);
        if (!idle)
          throw new Error("slides_runtime_capacity_exceeded");
        idle[1].value.projectSync.stop();
        this.entries.delete(idle[0]);
      }
      entry = { value: this.create(key), users: 0 };
      this.entries.set(key, entry);
    }
    entry.users += 1;
    let released = false;
    return {
      value: entry.value,
      release: () => {
        if (released)
          return;
        released = true;
        entry.users -= 1;
        if (!this.stopped && this.entries.get(key) === entry) {
          this.entries.delete(key);
          this.entries.set(key, entry);
        }
      }
    };
  }
  stop() {
    this.stopped = true;
    for (const { value } of this.entries.values())
      value.projectSync.stop();
    this.entries.clear();
  }
}

// mcp/screenshot.ts
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os2 from "node:os";
import path8 from "node:path";
import { pathToFileURL } from "node:url";

// browser-worker/measurement.js
function collectSlideLayoutIssues(doc, win, suppliedRoot, suppliedRange) {
  const root = suppliedRoot || doc.querySelector(".slide-container") || doc.body;
  const range = suppliedRange || doc.createRange();
  const issues = [];
  const lines = [];
  const elements = Array.from(root.querySelectorAll("*")).slice(0, 400);
  const label = (element) => {
    const tag = String(element.tagName || "element").toLowerCase();
    return `${tag}[${elements.indexOf(element) + 1}]`;
  };
  const add = (message) => {
    if (issues.length < 6 && !issues.includes(message))
      issues.push(message);
  };
  const contains = (a, b) => a === b || Boolean(a.contains?.(b));
  const opaque = (style) => {
    const color = style.backgroundColor || "";
    if (!color || color === "transparent")
      return false;
    const alpha = color.match(/rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)/);
    return (!alpha || Number(alpha[1]) >= 0.85) && Number(style.opacity || 1) >= 0.85;
  };
  const region = (element) => {
    for (let parent = element;parent && parent !== root; parent = parent.parentElement) {
      if (/absolute|fixed/.test(win.getComputedStyle(parent).position || ""))
        return parent;
    }
    return element;
  };
  const visible = (element) => {
    for (let parent = element;parent; parent = parent.parentElement) {
      const style = win.getComputedStyle(parent);
      if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity || 1) === 0)
        return false;
      if (parent === root)
        break;
    }
    return true;
  };
  const foreground = elements.filter((el) => {
    const style = win.getComputedStyle(el);
    return visible(el) && (String(el.tagName).toLowerCase() === "img" || opaque(style));
  }).slice(0, 80);
  for (const element of elements) {
    if (lines.length >= 240)
      break;
    if (!visible(element))
      continue;
    if (element.closest?.('[aria-hidden="true"]'))
      continue;
    const style = win.getComputedStyle(element);
    const inline = style.display === "inline" && (!style.position || style.position === "static");
    for (const node of element.childNodes) {
      if (node.nodeType !== 3 || !node.textContent?.slice(0, 80).trim())
        continue;
      range.selectNodeContents(node);
      for (const rect of range.getClientRects()) {
        if (lines.length >= 240)
          break;
        if (!(rect.width > 12 && rect.height > 6))
          continue;
        lines.push({ element, rect, inline });
        let parent = element;
        for (let depth = 0;parent && parent !== root && depth < 4; depth++, parent = parent.parentElement) {
          const box = parent.getBoundingClientRect();
          const ps = win.getComputedStyle(parent);
          const constrained = parent.scrollHeight > parent.clientHeight + 6 || parent.scrollWidth > parent.clientWidth + 6 || /hidden|clip/.test(`${ps.overflowX} ${ps.overflowY}`);
          const leading = Number.parseFloat(win.getComputedStyle(element).lineHeight);
          const tolerance = /hidden|clip/.test(ps.overflowY) ? 6 : Math.max(6, (rect.height - (leading || rect.height)) / 2 + 6);
          if (constrained && box.width > 12 && box.height > 6 && (rect.top < box.top - tolerance || rect.bottom > box.bottom + tolerance || rect.left < box.left - 6 || rect.right > box.right + 6)) {
            add(`Local overflow: a line in ${label(element)} extends beyond ${label(parent)}. Check wrapping and redistribute space.`);
            break;
          }
        }
      }
    }
  }
  for (let i = 0;i < lines.length && issues.length < 6; i++) {
    const a = lines[i];
    for (let j = i + 1;j < lines.length && issues.length < 6; j++) {
      const b = lines[j];
      if (contains(a.element, b.element) || contains(b.element, a.element))
        continue;
      if (a.inline && b.inline && a.element.parentElement === b.element.parentElement)
        continue;
      const x = Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left);
      const y = Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top);
      const h = Math.min(a.rect.height, b.rect.height);
      if (x <= 12 || y <= Math.max(6, h * 0.35))
        continue;
      const ar = a.element.getBoundingClientRect();
      const br = b.element.getBoundingClientRect();
      if (Math.abs(ar.top - br.top) > h * 0.7) {
        add(`Line overlap: ${label(a.element)} and ${label(b.element)}. Check the actual last line before positioning the next group.`);
      }
    }
    if (typeof doc.elementsFromPoint !== "function")
      continue;
    const hits = [0.2, 0.5, 0.8].map((fraction) => doc.elementsFromPoint(a.rect.left + a.rect.width * fraction, a.rect.top + a.rect.height / 2));
    let sampled = 0;
    for (const el of foreground) {
      if (sampled >= 4 || contains(el, a.element) || contains(a.element, el))
        continue;
      const box = el.getBoundingClientRect();
      const left = Math.max(box.left, a.rect.left);
      const right = Math.min(box.right, a.rect.right);
      const top = Math.max(box.top, a.rect.top);
      const bottom = Math.min(box.bottom, a.rect.bottom);
      if (right - left <= 12 || bottom - top <= Math.max(6, a.rect.height * 0.35))
        continue;
      sampled++;
      for (const fraction of [0.25, 0.75])
        hits.push(doc.elementsFromPoint(left + (right - left) * fraction, (top + bottom) / 2));
    }
    const blockers = hits.map((stack) => {
      const textIndex = stack.findIndex((el) => contains(a.element, el));
      if (textIndex < 0)
        return;
      return stack.slice(0, textIndex).find((el) => !contains(el, a.element) && !contains(a.element, el) && (String(el.tagName).toLowerCase() === "img" || opaque(win.getComputedStyle(el))));
    });
    const blocker = blockers.find((el) => el && blockers.filter((other) => other === el).length >= 2);
    if (!blocker) {
      const stack = hits[1];
      const textIndex = stack.findIndex((el) => contains(a.element, el));
      const image = textIndex >= 0 && stack.slice(textIndex + 1).find((el) => String(el.tagName).toLowerCase() === "img");
      const lower = doc.elementsFromPoint(a.rect.left + a.rect.width / 2, a.rect.bottom - 4);
      const lineIndex = lower.findIndex((el) => contains(a.element, el));
      const inset = lineIndex >= 0 && lower.slice(lineIndex + 1).find((el) => String(el.tagName).toLowerCase() === "img");
      if (inset) {
        const edge = inset.getBoundingClientRect().top;
        const prior = a.element.previousElementSibling;
        if (edge > a.rect.top + 6 && edge < a.rect.bottom - 6 && prior && lines.filter((item) => item.element === prior && item.rect.bottom < edge).length > 1) {
          add(`Image edge: ${label(a.element)} crosses ${label(inset)} after a wrapped block. Check the last line and image clearance.`);
        }
      }
      if (image) {
        const panel = elements.find((el) => {
          if (contains(el, a.element) || contains(a.element, el) || !opaque(win.getComputedStyle(el)))
            return false;
          const box = el.getBoundingClientRect();
          if (!(a.rect.bottom > box.bottom + 6 && a.rect.left >= box.left && a.rect.right <= box.right))
            return false;
          return lines.some((prior) => region(prior.element) === region(a.element) && prior.rect.left >= box.left && prior.rect.right <= box.right && prior.rect.top >= box.top && prior.rect.bottom <= box.bottom && doc.elementsFromPoint(prior.rect.left + prior.rect.width / 2, prior.rect.top + prior.rect.height / 2).includes(el));
        });
        const edge = image.getBoundingClientRect().top;
        if (!panel && edge > a.rect.top + 6 && edge < a.rect.bottom - 6 && lines.some((prior) => prior.element === a.element && prior.rect.bottom < edge)) {
          add(`Image edge: ${label(a.element)} crosses the top of ${label(image)} after a line break. Check the final wrap and image clearance.`);
        }
        if (panel)
          add(`Panel clearance: ${label(a.element)} extends past ${label(panel)} over ${label(image)}. Check the last line; extend the panel or reflow.`);
      }
    }
    if (blocker) {
      add(`Possible occlusion: ${label(blocker)} paints above a line of ${label(a.element)} at multiple points. Check spacing and stacking order.`);
    }
  }
  return issues;
}

// browser-worker/htmlAssetReadiness.js
async function waitForHtmlAssetReadiness(doc, view, timeoutMs = 5000, capture) {
  const budget = Math.max(1, Math.min(5000, Number(timeoutMs) || 5000));
  const deadline = Date.now() + budget;
  const elements = [];
  const visit = (root) => {
    for (const element of root.querySelectorAll("*")) {
      elements.push(element);
      if (element.shadowRoot)
        visit(element.shadowRoot);
    }
  };
  visit(doc);
  const visible = (element) => {
    const rect = element.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0)
      return false;
    if (capture) {
      const left = rect.left + (view.scrollX || 0);
      const top = rect.top + (view.scrollY || 0);
      const x = capture.x || 0;
      const y = capture.y || 0;
      if (left >= x + capture.width || left + rect.width <= x || top >= y + capture.height || top + rect.height <= y)
        return false;
    }
    for (let current = element;current; current = current.parentElement || current.getRootNode?.().host) {
      const style = view.getComputedStyle(current);
      if (style.display === "none" || style.visibility === "hidden" || style.visibility === "collapse" || style.opacity === "0")
        return false;
    }
    return true;
  };
  const images = elements.filter((element) => element.tagName === "IMG");
  const tasks = new Map;
  const failures = [];
  const fail = (reason, retryable) => failures.push({ reason, retryable });
  const statusOf = (url) => {
    const entries = view.performance?.getEntriesByName(url) || [];
    return Number(entries[entries.length - 1]?.responseStatus) || 0;
  };
  const imageTask = (image) => {
    if (tasks.has(image))
      return tasks.get(image);
    const task = new Promise((resolve) => {
      let settled = false;
      let timer;
      const finish = (reason, retryable = true) => {
        if (settled)
          return;
        settled = true;
        clearTimeout(timer);
        image.removeEventListener("load", loaded);
        image.removeEventListener("error", broken);
        if (reason)
          fail(reason, retryable);
        resolve();
      };
      const source = image.currentSrc || image.src;
      const broken = () => {
        if ((image.currentSrc || image.src) !== source)
          return finish("image_source_changed");
        const status = statusOf(source);
        finish("image_load_failed", !(source?.startsWith("data:") || status === 404 || status === 410));
      };
      const loaded = async () => {
        if (settled)
          return;
        if (!image.naturalWidth || !image.naturalHeight)
          return broken();
        try {
          if (typeof image.decode !== "function")
            return finish("image_decode_unavailable");
          await image.decode();
          if ((image.currentSrc || image.src) !== source)
            return finish("image_source_changed");
          if (!image.naturalWidth || !image.naturalHeight)
            return broken();
          finish();
        } catch (error) {
          finish("image_decode_failed", error?.name !== "EncodingError" || (image.currentSrc || image.src) !== source);
        }
      };
      timer = setTimeout(() => finish("image_timeout"), Math.max(0, deadline - Date.now()));
      if (!source)
        return finish("image_source_missing", false);
      image.addEventListener("load", loaded, { once: true });
      image.addEventListener("error", broken, { once: true });
      if (image.complete)
        loaded();
    });
    tasks.set(image, task);
    return task;
  };
  for (const image of images)
    if (visible(image))
      imageTask(image);
  const backgrounds = new Set;
  for (const element of elements) {
    if (!visible(element))
      continue;
    for (const pseudo of [null, "::before", "::after"]) {
      const style = view.getComputedStyle(element, pseudo);
      if (pseudo && (!style.content || style.content === "none" || style.content === "normal"))
        continue;
      if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0")
        continue;
      const value = style.backgroundImage || "none";
      if (/(?:image-set|cross-fade|paint)\(/.test(value))
        continue;
      for (const match of value.matchAll(/url\(\s*(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|([^)]*))\s*\)/g)) {
        backgrounds.add((match[1] ?? match[2] ?? match[3]).trim());
      }
    }
  }
  for (const url of backgrounds) {
    const existing = images.find((image) => (image.currentSrc || image.src) === url);
    if (existing) {
      imageTask(existing);
    } else if (url.startsWith("data:")) {
      const image = new view.Image;
      image.src = url;
      imageTask(image);
    } else {
      const status = statusOf(url);
      if (status >= 400)
        fail("background_load_failed", status !== 404 && status !== 410);
    }
  }
  await Promise.all(tasks.values());
  if (failures.length) {
    const permanent = failures.some((failure) => !failure.retryable);
    const reasons = [...new Set(failures.map((failure) => failure.reason))].sort().join(",");
    throw new Error(`slides_html_assets_${permanent ? "permanent" : "temporary"}:${reasons};count=${failures.length}`);
  }
}

// mcp/browserWorkerHost.ts
import { createHash as createHash2, randomUUID } from "node:crypto";
import net from "node:net";
import path7 from "node:path";
var maxResponseBytes = 2 * 1024 * 1024;
function requiredEnvironment(name) {
  return String(process.env[name] ?? "").trim();
}
function browserWorkerBinding() {
  const invocation = currentBrowserWorkerInvocation();
  const endpoint = requiredEnvironment("MANUS_ADDON_BROWSER_HOST_ENDPOINT");
  const token = requiredEnvironment("MANUS_ADDON_BROWSER_HOST_TOKEN");
  const addonId = requiredEnvironment("MANUS_ADDON_ID");
  const revision = requiredEnvironment("MANUS_ADDON_REVISION");
  const packageRoot = requiredEnvironment("MANUS_ADDON_PACKAGE_ROOT");
  let workers;
  try {
    workers = JSON.parse(requiredEnvironment("MANUS_ADDON_BROWSER_WORKERS"));
  } catch {
    workers = [];
  }
  if (!invocation || !endpoint || !token || !addonId || !revision || !packageRoot || !Array.isArray(workers) || !workers.includes("slides-renderer")) {
    return;
  }
  const workingDirectory = path7.resolve(invocation.workingDirectory);
  return {
    endpoint,
    token,
    packageRoot,
    workingDirectory,
    identity: {
      addonId,
      revision,
      worker: "slides-renderer",
      sessionId: invocation.sessionId,
      rootId: createHash2("sha256").update(workingDirectory).digest("hex")
    }
  };
}
async function callBrowserWorker(binding, method, params) {
  return new Promise((resolve, reject) => {
    const requestId = randomUUID();
    const socket = net.createConnection(binding.endpoint);
    const cleanup = method === "browser_worker.cancel" || method === "browser_worker.close";
    const timer = setTimeout(() => {
      socket.destroy(new Error("browser worker request timed out"));
    }, cleanup ? 5000 : 30000);
    timer.unref();
    socket.once("close", () => clearTimeout(timer));
    let response = "";
    let settled = false;
    socket.setEncoding("utf8");
    socket.once("error", reject);
    const finish = (line) => {
      if (settled)
        return;
      settled = true;
      socket.destroy();
      try {
        const message = JSON.parse(line);
        if (message.id !== requestId) {
          reject(new Error("browser worker response ID mismatch"));
          return;
        }
        if (message.error) {
          reject(new Error(String(message.error.message ?? "browser worker failed")));
          return;
        }
        resolve(message.result);
      } catch (error) {
        reject(error);
      }
    };
    socket.on("data", (chunk) => {
      if (settled)
        return;
      response += chunk;
      if (Buffer.byteLength(response) > maxResponseBytes) {
        settled = true;
        socket.destroy();
        reject(new Error("browser worker response is too large"));
        return;
      }
      const newline = response.indexOf(`
`);
      if (newline !== -1)
        finish(response.slice(0, newline));
    });
    socket.once("end", () => finish(response));
    socket.once("close", () => {
      if (!settled)
        reject(new Error("browser worker connection closed before response"));
    });
    socket.once("connect", () => {
      socket.write(`${JSON.stringify({
        id: requestId,
        authorization: binding.token,
        method,
        identity: binding.identity,
        params
      })}
`);
    });
  });
}
function browserWorkerHostAvailable() {
  return browserWorkerBinding() !== undefined;
}
async function runSlidesBrowserWorkerJob(options) {
  const binding = browserWorkerBinding();
  if (!binding)
    throw new Error("slides browser worker host is unavailable");
  const started = await callBrowserWorker(binding, "browser_worker.start", {
    packageRoot: binding.packageRoot,
    workspaceRoot: binding.workingDirectory,
    width: options.width,
    height: options.height
  });
  const handle = String(started?.handle ?? "");
  if (!handle)
    throw new Error("slides browser worker returned no handle");
  try {
    const result = await callBrowserWorker(binding, "browser_worker.message", {
      handle,
      payload: options.payload
    });
    const capture = options.capture ? await callBrowserWorker(binding, "browser_worker.capture", {
      handle,
      ...options.capturePath ? { outputPath: options.capturePath } : {}
    }) : undefined;
    return { result, capture };
  } catch (error) {
    await callBrowserWorker(binding, "browser_worker.cancel", { handle }).catch(() => {
      return;
    });
    throw error;
  } finally {
    await callBrowserWorker(binding, "browser_worker.close", { handle }).catch(() => {
      return;
    });
  }
}

// mcp/screenshot.ts
var screenshotMaxViewportWidth = 2400;
var screenshotMaxViewportHeight = 2000;
var screenshotMaxCaptureHeight = 12000;
async function captureHTMLScreenshot(request) {
  if (browserWorkerHostAvailable()) {
    return captureHTMLScreenshotWithBrowserWorker(request);
  }
  const chrome = await launchChrome();
  const cdp = new CDPClient(chrome.wsURL);
  try {
    await cdp.open();
    const target = await cdp.send("Target.createTarget", { url: "about:blank" });
    const attached = await cdp.send("Target.attachToTarget", {
      targetId: target.targetId,
      flatten: true
    });
    const sessionId = String(attached.sessionId);
    await cdp.send("Page.enable", {}, sessionId);
    await cdp.send("Runtime.enable", {}, sessionId);
    let viewportWidth = clampInteger(request.width, 1440, 320, screenshotMaxViewportWidth);
    let viewportHeight = clampInteger(request.height, 900, 240, screenshotMaxViewportHeight);
    await setViewport(cdp, sessionId, viewportWidth, viewportHeight);
    const targetURL = pathToFileURL(request.htmlPath);
    if (request.slideNumber) {
      targetURL.hash = String(request.slideNumber);
    }
    const loadEvent = cdp.waitForEvent("Page.loadEventFired", sessionId, 12000);
    await cdp.send("Page.navigate", { url: targetURL.href }, sessionId);
    await loadEvent.catch(() => {
      console.error(`[slides] MEASURE_LOAD_TIMEOUT=1 stage=screenshot path=${JSON.stringify(request.htmlPath)}`);
      throw new Error("slides_html_assets_temporary:document_load_timeout");
    });
    const delayMs = clampInteger(request.delayMs, 500, 0, 5000);
    if (delayMs > 0) {
      await sleep(delayMs);
    }
    let deck = request.slideNumber ? await prepareDeckSlide(cdp, sessionId, request.slideNumber) : undefined;
    if (deck?.designWidth && deck?.designHeight && (deck.designWidth !== viewportWidth || deck.designHeight !== viewportHeight)) {
      viewportWidth = clampInteger(deck.designWidth, viewportWidth, 320, screenshotMaxViewportWidth);
      viewportHeight = clampInteger(deck.designHeight, viewportHeight, 240, screenshotMaxViewportHeight);
      await setViewport(cdp, sessionId, viewportWidth, viewportHeight);
      deck = await prepareDeckSlide(cdp, sessionId, request.slideNumber);
    }
    const metrics = await cdp.send("Page.getLayoutMetrics", {}, sessionId);
    const contentSize = metrics.cssContentSize ?? metrics.contentSize ?? {};
    const documentWidth = Math.max(viewportWidth, Math.ceil(Number(contentSize.width) || viewportWidth));
    const documentHeight = Math.max(viewportHeight, Math.ceil(Number(contentSize.height) || viewportHeight));
    const fullPage = request.fullPage !== false;
    const captureHeight = fullPage ? Math.min(documentHeight, screenshotMaxCaptureHeight) : viewportHeight;
    const captureWidth = fullPage ? documentWidth : viewportWidth;
    await evaluate(cdp, sessionId, `(${waitForHtmlAssetReadiness})(document, window, undefined, ${JSON.stringify({ width: captureWidth, height: captureHeight })})`);
    const screenshot = await cdp.send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
      captureBeyondViewport: true,
      clip: {
        x: 0,
        y: 0,
        width: captureWidth,
        height: captureHeight,
        scale: 1
      }
    }, sessionId);
    await mkdir(request.screenshotDir, { recursive: true });
    const screenshotPath = path8.join(request.screenshotDir, `${safeScreenshotName(path8.basename(request.htmlPath, path8.extname(request.htmlPath)))}-${timestampForFilename()}.png`);
    await writeFile(screenshotPath, Buffer.from(String(screenshot.data), "base64"));
    return {
      htmlPath: request.htmlPath,
      screenshotPath,
      imageBase64: String(screenshot.data),
      viewport: { width: viewportWidth, height: viewportHeight },
      document: { width: documentWidth, height: documentHeight },
      capture: { width: captureWidth, height: captureHeight },
      truncated: fullPage && documentHeight > screenshotMaxCaptureHeight,
      deck
    };
  } finally {
    await cdp.close().catch(() => {
      return;
    });
    await chrome.close();
  }
}
async function captureHTMLScreenshotWithBrowserWorker(request) {
  let width = clampInteger(request.width, 1440, 320, screenshotMaxViewportWidth);
  let height = clampInteger(request.height, 900, 240, screenshotMaxViewportHeight);
  await mkdir(request.screenshotDir, { recursive: true });
  const screenshotPath = path8.join(request.screenshotDir, `${safeScreenshotName(path8.basename(request.htmlPath, path8.extname(request.htmlPath)))}-${timestampForFilename()}.png`);
  const execute = (capture) => runSlidesBrowserWorkerJob({
    width,
    height,
    capture,
    capturePath: screenshotPath,
    payload: {
      htmlURL: pathToFileURL(request.htmlPath).href,
      width,
      height,
      fullPage: request.fullPage !== false,
      delayMs: clampInteger(request.delayMs, 500, 0, 5000),
      ...request.slideNumber ? { slideNumber: request.slideNumber } : {}
    }
  });
  let run = await execute(false);
  let prepared = run.result;
  if (prepared.capture.width !== width || prepared.capture.height !== height) {
    width = clampInteger(prepared.capture.width, width, 320, screenshotMaxViewportWidth);
    height = clampInteger(prepared.capture.height, height, 240, screenshotMaxCaptureHeight);
  }
  run = await execute(true);
  prepared = run.result;
  if (prepared.capture.width > width || prepared.capture.height > height) {
    throw new Error("slides browser worker content exceeds the capture window");
  }
  if (String(run.capture?.outputPath ?? "") !== screenshotPath) {
    throw new Error("slides browser worker returned an unexpected capture path");
  }
  const imageBase64 = (await readFile(screenshotPath)).toString("base64");
  return {
    htmlPath: request.htmlPath,
    screenshotPath,
    imageBase64,
    viewport: prepared.viewport,
    document: prepared.document,
    capture: prepared.capture,
    truncated: prepared.truncated,
    ...prepared.deck ? { deck: prepared.deck } : {}
  };
}
async function measureSlideOverflow(htmlPath, canvasWidth = 1280, canvasHeight = 720) {
  if (browserWorkerHostAvailable()) {
    const run = await runSlidesBrowserWorkerJob({
      width: canvasWidth,
      height: canvasHeight,
      payload: {
        purpose: "measure",
        htmlURL: pathToFileURL(htmlPath).href,
        width: canvasWidth,
        height: canvasHeight,
        fullPage: false,
        delayMs: 300
      }
    });
    const measured = run.result;
    return {
      height: measured.height,
      overflow: measured.overflow,
      canvasHeight,
      ...measured.loadTimedOut ? { loadTimedOut: true } : {},
      ...measured.clippedText?.length ? { clippedText: measured.clippedText } : {},
      ...measured.layoutIssues?.length ? { layoutIssues: measured.layoutIssues } : {}
    };
  }
  const chrome = await launchChrome();
  const cdp = new CDPClient(chrome.wsURL);
  try {
    await cdp.open();
    const target = await cdp.send("Target.createTarget", { url: "about:blank" });
    const attached = await cdp.send("Target.attachToTarget", { targetId: target.targetId, flatten: true });
    const sessionId = String(attached.sessionId);
    await cdp.send("Page.enable", {}, sessionId);
    await cdp.send("Runtime.enable", {}, sessionId);
    await setViewport(cdp, sessionId, canvasWidth, canvasHeight);
    const loadEvent = cdp.waitForEvent("Page.loadEventFired", sessionId, 12000);
    await cdp.send("Page.navigate", { url: pathToFileURL(htmlPath).href }, sessionId);
    let loadTimedOut = false;
    await loadEvent.catch(() => {
      loadTimedOut = true;
      console.error(`[slides] MEASURE_LOAD_TIMEOUT=1 stage=measure path=${JSON.stringify(htmlPath)}`);
    });
    await evaluate(cdp, sessionId, `(async () => {
        const style = document.createElement('style');
        style.textContent = '*, *::before, *::after { animation: none !important; transition: none !important; }';
        (document.head || document.documentElement).appendChild(style);
        if (document.fonts?.ready) {
          await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2000))]);
        }
      })()`).catch(() => {
      return;
    });
    await sleep(300);
    const measured = await evaluate(cdp, sessionId, `(() => {
        const root = document.querySelector('.slide-container') || document.body || document.documentElement;
        const rootRect = root.getBoundingClientRect();
        let bottom = Math.max(rootRect.height, root.scrollHeight || 0);
        // 与 browser-worker/measurement.js 同逻辑：文字逐行越过画布左右边缘 >6px 判为被裁。
        const clippedText = [];
        const range = document.createRange();
        for (const element of root.querySelectorAll('*')) {
          const style = getComputedStyle(element);
          if (style.display === 'none' || style.visibility === 'hidden') continue;
          const rect = element.getBoundingClientRect();
          bottom = Math.max(bottom, rect.bottom - rootRect.top);
          for (const node of element.childNodes) {
            if (clippedText.length >= 3) break;
            const text = node.nodeType === 3 ? node.textContent.replace(/\\s+/g, ' ').trim() : '';
            if (!text) continue;
            range.selectNodeContents(node);
            for (const line of range.getClientRects()) {
              const left = line.left - rootRect.left;
              if (line.width < 2 || (left >= -6 && left + line.width <= ${canvasWidth} + 6)) continue;
              clippedText.push(text.slice(0, 40));
              break;
            }
          }
        }
        return { height: Math.ceil(bottom), clippedText };
      })()`);
    const layoutIssues = await evaluate(cdp, sessionId, `(${collectSlideLayoutIssues})(document, window)`).catch(() => ["Local layout not verified. Review text regions and adjacent objects."]);
    const height = Math.max(0, Math.ceil(Number(measured?.height) || 0));
    return {
      height,
      overflow: Math.max(0, height - canvasHeight),
      canvasHeight,
      ...loadTimedOut ? { loadTimedOut } : {},
      ...measured?.clippedText?.length ? { clippedText: measured.clippedText } : {},
      ...layoutIssues?.length ? { layoutIssues } : {}
    };
  } catch (error) {
    console.error(`[slides] MEASURE_OVERFLOW_FAILED=1 path=${JSON.stringify(htmlPath)}`, error instanceof Error ? error : String(error));
    throw error;
  } finally {
    await cdp.close().catch(() => {
      return;
    });
    await chrome.close();
  }
}
async function setViewport(cdp, sessionId, width, height) {
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: false
  }, sessionId);
}
async function prepareDeckSlide(cdp, sessionId, slideNumber) {
  const result = await evaluate(cdp, sessionId, `(${prepareDeckSlideInPage})(${JSON.stringify(slideNumber)})`);
  if (!result || typeof result !== "object") {
    throw new Error("Unable to prepare deck slide for screenshot.");
  }
  return result;
}
async function evaluate(cdp, sessionId, expression) {
  const evaluated = await cdp.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true
  }, sessionId);
  if (evaluated.exceptionDetails) {
    const exception = evaluated.exceptionDetails.exception;
    throw new Error(exception?.description || exception?.value || evaluated.exceptionDetails.text || "Page evaluation failed");
  }
  return evaluated.result?.value;
}
async function prepareDeckSlideInPage(slideNumber) {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
  const timeout = (promise, ms, message) => Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms))
  ]);
  if (!document.querySelector("deck-stage")) {
    throw new Error("slideNumber requires a <deck-stage> element in the screenshot target.");
  }
  if (!customElements.get("deck-stage")) {
    await timeout(customElements.whenDefined("deck-stage"), 3000, "Timed out waiting for <deck-stage> to be defined.");
  }
  const deck = document.querySelector("deck-stage");
  if (!deck) {
    throw new Error("slideNumber requires a <deck-stage> element in the screenshot target.");
  }
  await timeout((async () => {
    while (!Number.isFinite(Number(deck.length)) || Number(deck.length) <= 0) {
      await frame();
    }
  })(), 3000, "Timed out waiting for <deck-stage> slides to be ready.");
  const totalSlides = Number(deck.length);
  if (slideNumber > totalSlides) {
    throw new Error(`slideNumber ${slideNumber} is out of range for deck with ${totalSlides} slide(s).`);
  }
  const targetIndex = slideNumber - 1;
  deck.setAttribute("no-rail", "");
  window.postMessage({ __omelette_presenting: true }, "*");
  window.postMessage({ __omelette_preview_mode: true }, "*");
  if (typeof deck.goTo !== "function") {
    throw new Error("<deck-stage> does not expose goTo(); cannot navigate to requested slide.");
  }
  if (Number(deck.index) !== targetIndex) {
    await timeout(new Promise((resolve, reject) => {
      const finish = () => {
        deck.removeEventListener("slidechange", onSlideChange);
        resolve();
      };
      const onSlideChange = (event) => {
        if (Number(event.detail?.index) === targetIndex)
          finish();
      };
      deck.addEventListener("slidechange", onSlideChange);
      try {
        deck.goTo(targetIndex);
      } catch (error) {
        deck.removeEventListener("slidechange", onSlideChange);
        reject(error);
        return;
      }
      requestAnimationFrame(() => {
        if (Number(deck.index) === targetIndex)
          finish();
      });
    }), 3000, `Timed out navigating to deck slide ${slideNumber}.`);
  } else {
    deck.goTo(targetIndex);
  }
  deck.setAttribute("no-rail", "");
  const overlay = deck.shadowRoot?.querySelector(".overlay");
  if (overlay)
    overlay.removeAttribute("data-visible");
  deck.shadowRoot?.querySelectorAll(".rail, .rail-resize, .ctxmenu, .confirm-backdrop").forEach((element) => {
    element.style.setProperty("display", "none", "important");
  });
  if (document.fonts?.ready) {
    await Promise.race([document.fonts.ready, wait(2000)]);
  }
  await frame();
  await frame();
  const rail = deck.shadowRoot?.querySelector(".rail");
  const railResize = deck.shadowRoot?.querySelector(".rail-resize");
  const cleanCapture = deck.hasAttribute("no-rail") && (!overlay || !overlay.hasAttribute("data-visible")) && (!rail || getComputedStyle(rail).display === "none") && (!railResize || getComputedStyle(railResize).display === "none");
  if (!cleanCapture) {
    throw new Error("Unable to hide deck outline before screenshot capture.");
  }
  return {
    requestedSlideNumber: slideNumber,
    activeSlideNumber: Number(deck.index) + 1,
    totalSlides,
    designWidth: Number(deck.designWidth) || Number(deck.getAttribute("width")) || 0,
    designHeight: Number(deck.designHeight) || Number(deck.getAttribute("height")) || 0,
    cleanCapture
  };
}
var liveChrome = new Map;
async function shutdownAllChrome() {
  const entries = [...liveChrome.entries()];
  liveChrome.clear();
  await Promise.all(entries.map(async ([child, userDataDir]) => {
    if (!child.killed)
      child.kill("SIGKILL");
    await rm(userDataDir, { recursive: true, force: true }).catch(() => {
      return;
    });
  }));
}
async function launchChrome() {
  const executable = findChromeExecutable();
  if (!executable) {
    throw new Error("Could not find Chrome or Chromium for Slides screenshots. Set CHROME_PATH or install Chromium in the sandbox.");
  }
  const userDataDir = await mkdtemp(path8.join(os2.tmpdir(), "slides-addon-chrome-"));
  const child = spawn(executable, [
    "--headless=new",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-background-networking",
    "--no-sandbox",
    `--user-data-dir=${userDataDir}`,
    "--remote-debugging-port=0",
    "about:blank"
  ], {
    stdio: ["ignore", "ignore", "pipe"]
  });
  liveChrome.set(child, userDataDir);
  child.on("exit", () => {
    liveChrome.delete(child);
  });
  const wsURL = await waitForChromeWebSocket(child);
  return {
    wsURL,
    async close() {
      liveChrome.delete(child);
      if (!child.killed)
        child.kill("SIGTERM");
      await rm(userDataDir, { recursive: true, force: true }).catch(() => {
        return;
      });
    }
  };
}
function waitForChromeWebSocket(child) {
  return new Promise((resolve, reject) => {
    let settled = false;
    let output = "";
    const timeout = setTimeout(() => {
      if (settled)
        return;
      settled = true;
      reject(new Error(`Timed out waiting for Chrome DevTools endpoint.${output ? ` Chrome output: ${output}` : ""}`));
    }, 1e4);
    child.stderr?.on("data", (chunk) => {
      const text = chunk.toString("utf8");
      output += text;
      const match = text.match(/DevTools listening on (ws:\/\/[^\s]+)/) || output.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match && !settled) {
        settled = true;
        clearTimeout(timeout);
        resolve(match[1]);
      }
    });
    child.on("error", (error) => {
      if (settled)
        return;
      settled = true;
      clearTimeout(timeout);
      reject(error);
    });
    child.on("exit", (code) => {
      if (settled)
        return;
      settled = true;
      clearTimeout(timeout);
      reject(new Error(`Chrome exited before DevTools was ready: ${code ?? "unknown"}.${output ? ` Chrome output: ${output}` : ""}`));
    });
  });
}

class CDPClient {
  wsURL;
  nextId = 1;
  pending = new Map;
  waiters = new Set;
  socket = null;
  constructor(wsURL) {
    this.wsURL = wsURL;
  }
  open() {
    return new Promise((resolve, reject) => {
      this.socket = new WebSocket(this.wsURL);
      this.socket.addEventListener("open", () => resolve(), { once: true });
      this.socket.addEventListener("error", reject, { once: true });
      this.socket.addEventListener("message", (event) => this.onMessage(event));
      this.socket.addEventListener("close", () => {
        for (const { reject: rejectPending } of this.pending.values()) {
          rejectPending(new Error("Chrome DevTools connection closed"));
        }
        this.pending.clear();
      });
    });
  }
  send(method, params = {}, sessionId) {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
      return Promise.reject(new Error("Chrome DevTools connection is not open"));
    }
    const id = this.nextId++;
    const message = {
      id,
      method,
      params
    };
    if (sessionId)
      message.sessionId = sessionId;
    const promise = new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
    });
    this.socket.send(JSON.stringify(message));
    return promise;
  }
  waitForEvent(method, sessionId, timeoutMs) {
    return new Promise((resolve, reject) => {
      const waiter = { method, sessionId, resolve, reject };
      waiter.timeout = setTimeout(() => {
        this.waiters.delete(waiter);
        reject(new Error(`Timed out waiting for ${method}`));
      }, timeoutMs);
      this.waiters.add(waiter);
    });
  }
  close() {
    if (!this.socket || this.socket.readyState === WebSocket.CLOSED) {
      return Promise.resolve();
    }
    this.socket.close();
    return Promise.resolve();
  }
  onMessage(event) {
    const message = JSON.parse(event.data.toString());
    if (message.id && this.pending.has(message.id)) {
      const pending = this.pending.get(message.id);
      this.pending.delete(message.id);
      if (!pending)
        return;
      if (message.error) {
        pending.reject(new Error(message.error.message || JSON.stringify(message.error)));
      } else {
        pending.resolve(message.result || {});
      }
      return;
    }
    for (const waiter of [...this.waiters]) {
      if (message.method === waiter.method && (!waiter.sessionId || waiter.sessionId === message.sessionId)) {
        clearTimeout(waiter.timeout);
        this.waiters.delete(waiter);
        waiter.resolve(message.params || {});
      }
    }
  }
}
function findChromeExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    ...windowsChromeCandidates(),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/snap/bin/chromium"
  ].filter(Boolean);
  return candidates.find((candidate) => existsSync(candidate)) || "";
}
function windowsChromeCandidates(environment = process.env) {
  return [
    environment.PROGRAMFILES && path8.join(environment.PROGRAMFILES, "Google", "Chrome", "Application", "chrome.exe"),
    environment["PROGRAMFILES(X86)"] && path8.join(environment["PROGRAMFILES(X86)"], "Google", "Chrome", "Application", "chrome.exe"),
    environment.LOCALAPPDATA && path8.join(environment.LOCALAPPDATA, "Google", "Chrome", "Application", "chrome.exe"),
    environment.PROGRAMFILES && path8.join(environment.PROGRAMFILES, "Microsoft", "Edge", "Application", "msedge.exe"),
    environment["PROGRAMFILES(X86)"] && path8.join(environment["PROGRAMFILES(X86)"], "Microsoft", "Edge", "Application", "msedge.exe")
  ].filter(Boolean);
}
function clampInteger(value, fallback, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number))
    return fallback;
  return Math.max(min, Math.min(max, Math.round(number)));
}
function safeScreenshotName(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "screenshot";
}
function timestampForFilename() {
  return new Date().toISOString().replace(/[:.]/g, "-");
}
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// shared/templatePrompts.ts
var SLIDE_STATE_EDITED2 = "edited";
var TEMPLATE_PAGES_DIR = ".slides-template";
var HOST_AGENT_REMINDER_MAX_CHARS = 2000;
var TEMPLATE_REMINDER_SAFE_BUDGET = 1800;
function templatePageRelativePath(pageId, ext) {
  const safe = pageId.trim().replace(/[^A-Za-z0-9._-]/g, "_").replace(/^\.+/, "");
  if (!safe || safe.includes("..")) {
    return;
  }
  return `${TEMPLATE_PAGES_DIR}/${safe}.${ext}`;
}
function isTemplatePagePath(filePath, projectDir) {
  let normalized = filePath.replace(/\\/g, "/");
  if (projectDir) {
    const normDir = projectDir.replace(/\\/g, "/").replace(/\/+$/, "");
    const strippedDir = normDir.replace(/^\/+/, "");
    if (normDir && normalized.startsWith(`${normDir}/`)) {
      normalized = normalized.slice(normDir.length + 1);
    } else if (strippedDir && normalized.startsWith(`${strippedDir}/`)) {
      normalized = normalized.slice(strippedDir.length + 1);
    }
  }
  normalized = normalized.replace(/^(?:\.\/)+/, "");
  return normalized.startsWith(`${TEMPLATE_PAGES_DIR}/`);
}
function coverTemplateGuidelines(templateHtml, projectDir) {
  return `# Cover Page Template
## Template HTML Code
${templateHtml}

## Template Guidelines
${templateRules("html")}
- ${templateAssetPathGuideline(projectDir)}
- For template asset files, you can only use them when they exist in the original template html.
- **NEVER leave gray diagram placeholders in your final slides**. All of them MUST be replaced with actual content.
- Gray diagram placeholders indicate where visual elements should be created. You MUST replace EVERY one with meaningful content.`;
}
function nextPageTemplateGuidelines(slide, templateHtml, projectDir) {
  return `# Next Page Template (slide "${slide.id}"${slide.title ? ` — ${slide.title}` : ""})
## Template Requirements
- Author "${slide.id}.html" from the template HTML below under the template rules in the \`init_slides\` or \`attach_slides\` result: ${PER_PAGE_TEMPLATE_CONTRACT}.
- ${templateAssetPathGuideline(projectDir)}
- **NEVER leave gray diagram placeholders in your final slides**; replace each one with meaningful content.

## Template HTML Code
${templateHtml}`;
}
function nextPageTemplateFileGuidelines(slide, templateFilePath, projectDir) {
  const target = assetPathApi(projectDir).join(projectDir, `${slide.id}.html`);
  return `# Next Page Template (slide "${slide.id}"${slide.title ? ` — ${slide.title}` : ""})
Read the complete template HTML at \`${templateFilePath}\` with the native file \`read\` tool before writing \`${target}\`.
- Author "${slide.id}.html" from that template HTML under the template rules in the \`init_slides\` or \`attach_slides\` result: ${PER_PAGE_TEMPLATE_CONTRACT}.
- ${templateAssetPathGuideline(projectDir)}
- **NEVER leave gray diagram placeholders in your final slides**; replace each one with meaningful content.`;
}
function missingTemplateKeyReminder(slide, templateId) {
  return `# Next Page Template (slide "${slide.id}")
This deck uses template "${templateId}", but slide "${slide.id}" has ${slide.slide_template_key ? `an unknown slide_template_key "${slide.slide_template_key}"` : "no slide_template_key"}. Keep the page visually consistent with the template pages you already authored (same layout system, colors, and fonts).`;
}
function templateSectionForNextPending(input) {
  const slide = nextPendingTemplateSlide(input.outline, input.slideIds);
  if (!slide) {
    return "";
  }
  const html = input.pages.find((page) => page.id === slide.slide_template_key)?.html ?? "";
  if (!html) {
    return missingTemplateKeyReminder(slide, input.templateId);
  }
  const inline = nextPageTemplateGuidelines(slide, html, input.projectDir);
  const filePath = slide.slide_template_key ? input.templateFilePathForKey?.(slide.slide_template_key) : undefined;
  if (filePath && input.maxInlineChars !== undefined && inline.length > input.maxInlineChars) {
    return nextPageTemplateFileGuidelines(slide, filePath, input.projectDir);
  }
  return inline;
}
function nextPendingTemplateSlide(outline, slideIds) {
  const byId = new Map(outline.map((entry) => [String(entry.id), entry]));
  for (const id of slideIds) {
    const entry = byId.get(id);
    if (!entry || entry.state !== SLIDE_STATE_EDITED2) {
      return {
        id,
        ...entry?.title ? { title: String(entry.title) } : {},
        ...entry?.slide_template_key ? { slide_template_key: String(entry.slide_template_key) } : {}
      };
    }
  }
  return;
}
function templateAssetPathGuideline(projectDir) {
  const absoluteAssetPrefix = `${projectDir.replace(/\/+$/, "")}/assets/`;
  return `Template asset files live under the absolute path prefix \`${absoluteAssetPrefix}\`. ` + "The template HTML may contain relative `./assets/...` references; rewrite every retained template asset " + `reference to the corresponding absolute \`${absoluteAssetPrefix}...\` path, and never leave a relative ` + "`./assets/...` reference in the authored page.";
}
function resolvePptxTemplateAssetPaths(xml, projectDir) {
  return xml.replace(/(\bsrc\s*=\s*)(["'])(\.\/assets\/[^"']*)\2/g, (_match, attr, quote, relative) => `${attr}${quote}${resolveAssetPath(relative, projectDir)}${quote}`);
}
function pptxTemplateAssetDir(projectDir) {
  const api = assetPathApi(projectDir);
  return `${api.join(projectDir, "assets")}${api.sep}`;
}
var PPTX_SCRIPT_LINE_HEIGHT_RULE = "For multi-line CJK titles use `line-height` 1.15–1.25; for 3+ line CJK body paragraphs use 1.45–1.55; for 2+ line Arabic text use at least 1.4. Override tighter template leading only; preserve layout and check height and neighbors. Prefer available width or shorter wording before shrinking body text.";
function templateRules(mode) {
  const pptx = mode === "pptx";
  return [
    `A template fixes the deck's identity, not its measurements. Author each page from its template page ${pptx ? 'XML, using only the design.xml color and font variables as the template page does (e.g. `fill="brand"`, `font="heading"`; never hex literals or other fonts). Keep' : "HTML. Keep its colors and font families,"} where each region sits on the page, the decorations (logos, lines, shapes, textures, patterns), and the styling of cards, tables and charts. Text goes into the boxes the template page has: apart from the repeated items below, do not add a text block or move elements to make room for one. When you drop an element this slide has no content for, the box beside it may widen into the space it leaves.`,
    "The page's entry in the slides/get_template catalog states what the page holds: title length, item count, image slots. Write for that capacity; where the entry gives no title length or image slots, the template page's own sample shows them.",
    `Preserve the slot, template identity and locked sizes. If a title cannot fit, use a compatible catalog page or resolve the conflict. Apply the title rule in ${pptx ? "pptx/text.md." : "html/authoring.md."}`,
    ...pptx ? [PPTX_SCRIPT_LINE_HEIGHT_RULE] : [],
    "A row or grid of like items (cards, steps, portraits, table rows) is a pattern, not a count. Use as many items as this slide's content has — add or remove a whole item and space the items evenly within the group's bounds — unless the catalog entry fixes the count; for a count the page cannot take, use another template page or split the slide.",
    "Image slots keep their frame and change their content. A photo or illustration of a subject (people, products, places, scenes) is sample content, like sample text: replace each with a searched or generated image of this slide's own subject, at the supported `aspect_ratio` closest to the slot, in the template's image style and palette. Logos, textures, patterns and abstract backdrops are decoration and stay. Do not add an image where the template page has no slot. If generation fails, search when allowed. A scene photo can illustrate a use case, not identify a specific product or person. Restore an unavailable required asset or resolve the conflict. Only for an unavailable optional sample, omit the sample image element and its source; keep the surrounding layout. Replace an image background with a solid template background. Wherever text sat over the missing image, including a full-bleed image element, fill that area with a template color: light behind dark text or dark behind light text. Keep existing user-detail labels; name the missing subject and page in the delivery reply, without adding a text box or pausing the deck. For text over an image, match the template's calm area and read the chosen image before writing the page. If the crop puts lettering or a busy subject behind the text, reselect or regenerate the image. For contrast alone try another template text color that keeps the original light-on-dark or dark-on-light treatment. Reselect a replaceable photo rather than reversing that treatment or adding a new scrim. Keep the text in place; retain a template overlay, or add one only if an irreplaceable photo still needs it.",
    `${pptx ? "Author templated PPTX pages sequentially (one file `write` per turn). Text and KPI numbers never run past their box" : "Text never runs past its box"} or into another element, and no sample text, template placeholder or sample subject image remains in the final deck. Never invent what only the user can supply and did not give — the presenter, team members, task owners and contacts (names, job titles, email, phone, website, portraits) or the user's own organization or brand: drop such a slot when the page reads fine without it, otherwise put a clearly labelled placeholder in it (e.g. "[Your name]", "[Add photo]"), and tell the user in your reply which details they can send to fill it in. People and organizations the deck is about keep their real, researched names and real searched photos.`
  ].map((rule) => `- ${rule}`).join(`
`);
}
var PER_PAGE_TEMPLATE_CONTRACT = `the template's identity stays; preserve locked sizes, adapt item count, replace sample text and subject images, and use labelled slots like "[Your name]" for missing personal details, never invent them`;
function attachTemplateGuidelines(mode) {
  return `# Template Rules
${templateRules(mode)}`;
}
function pptxCoverTemplateGuidelines(input) {
  return `# PPTX Template "${input.templateName}" (template_id: "${input.templateId}")
The deck-level design file is already written at \`${input.designPath}\` with this template's canvas, color, and font variables. Do NOT rewrite or replace it; never rename or remove its variables (add a variable only if a page truly needs a new one). Template asset files are extracted under \`${pptxTemplateAssetDir(input.projectDir)}\`, and the template XML below already references them by absolute path.

## Template Rules
${templateRules("pptx")}

${pptxPageTemplateBlock(input.slide, input.templateXml, input.projectDir, "First Page Template")}`;
}
function pptxNextPageTemplateGuidelines(slide, templateXml, projectDir) {
  return `${pptxPageTemplateBlock(slide, templateXml, projectDir, "Next Page Template")}

## Template Requirements
- Follow the \`init_slides\` or \`attach_slides\` template rules: ${PER_PAGE_TEMPLATE_CONTRACT}.
- ${PPTX_SCRIPT_LINE_HEIGHT_RULE}`;
}
function pptxNextPageTemplateFileGuidelines(slide, templateFilePath, projectDir) {
  const target = assetPathApi(projectDir).join(projectDir, `${slide.id}.xml`);
  return `# Next Page Template (slide "${slide.id}"${slide.title ? ` — ${slide.title}` : ""})
Read the complete template XML at \`${templateFilePath}\` with the native file \`read\` tool, then write \`${target}\` under the \`init_slides\` or \`attach_slides\` template rules: ${PER_PAGE_TEMPLATE_CONTRACT}.
- ${PPTX_SCRIPT_LINE_HEIGHT_RULE} Keep KPI numbers, units, and side labels clear of overlap.`;
}
function pptxPageTemplateBlock(slide, templateXml, projectDir, heading) {
  const target = assetPathApi(projectDir).join(projectDir, `${slide.id}.xml`);
  return `# ${heading} (slide "${slide.id}"${slide.title ? ` — ${slide.title}` : ""})
Write \`${target}\` based on this template page${slide.slide_template_key ? ` ("${slide.slide_template_key}")` : ""}:

## Template XML
${resolvePptxTemplateAssetPaths(templateXml, projectDir)}`;
}
function pptxTemplateSectionForNextPending(input) {
  const slide = nextPendingTemplateSlide(input.outline, input.slideIds);
  if (!slide) {
    return "";
  }
  const xml = input.pages.find((page) => page.id === slide.slide_template_key)?.xml ?? "";
  if (!xml) {
    return missingTemplateKeyReminder(slide, input.templateId);
  }
  const inline = pptxNextPageTemplateGuidelines(slide, xml, input.projectDir);
  const filePath = slide.slide_template_key ? input.templateFilePathForKey?.(slide.slide_template_key) : undefined;
  if (filePath && input.maxInlineChars !== undefined && inline.length > input.maxInlineChars) {
    return pptxNextPageTemplateFileGuidelines(slide, filePath, input.projectDir);
  }
  return inline;
}

// shared/htmlRepair.ts
var REPAIR_SYSTEM_PROMPT = "You repair a single self-contained HTML presentation slide. Return only the complete HTML document, with no markdown fence or commentary. Fit every visible element inside a fixed 1280x720 .slide-container. Preserve required facts, exact wording, locked font sizes and visual hierarchy. Reflow text, redistribute space and move neighboring elements together before adjusting unlocked typography. Do not hide overflow or cover text. Preserve any existing Chart.js/D3/Font Awesome/Google Fonts CDN references and chart code exactly; they are the only allowed external references. Keep the slide static and otherwise self-contained — no other external scripts, and no inline SVG, animation, transition, or hover-only behavior.";
function htmlMeasurementIssues(measurement, repaired = false) {
  if (!measurement?.height)
    return ["Layout not verified: measurement unavailable. Check the final HTML before delivery."];
  const issues = [];
  if (measurement.loadTimedOut)
    issues.push("Layout not verified: resources timed out. Check fonts and assets before relying on geometry.");
  if (repaired && measurement.height > 720) {
    issues.push(`The optimized Slides HTML still measures ${measurement.height}px high. Review the canvas before presenting.`);
  }
  if (measurement.clippedText?.length) {
    issues.push("Text runs past the left or right edge of the 1280x720 canvas and will be cut off: " + `${measurement.clippedText.map((text) => JSON.stringify(text)).join(", ")}. ` + "Reflow or reposition the block and its neighbors; preserve required wording and locked sizes.");
  }
  return [...issues, ...measurement.layoutIssues ?? []];
}
function repairReminder(issues, template) {
  const budget = HOST_AGENT_REMINDER_MAX_CHARS - `<system_reminder>

</system_reminder>`.length;
  const sections = [];
  const more = "Additional details omitted. Review the repaired file before delivery.";
  let remaining = budget;
  if (template.length + (issues.length ? more.length + 2 : 0) > budget)
    template = "";
  if (template)
    remaining -= template.length + 2;
  for (const [i, issue] of issues.entries()) {
    if (issue.length + (i < issues.length - 1 ? more.length + 2 : 0) > remaining) {
      sections.push(more);
      break;
    }
    sections.push(issue);
    remaining -= issue.length + 2;
  }
  if (template)
    sections.push(template);
  return sections.length ? `<system_reminder>
${sections.join(`

`)}
</system_reminder>` : "";
}

// mcp/tools/applyFileEditHookResult.ts
import { createHash as createHash4 } from "node:crypto";
import path11 from "node:path";

// mcp/templates.ts
var import_jszip = __toESM(require_lib3(), 1);
import path10 from "node:path";

// mcp/image/hostFileTransfer.ts
import { createHash as createHash3 } from "node:crypto";
import fs5 from "node:fs";
import path9 from "node:path";
var maxImageReferenceCount = 2;
var maxTransferredFileSize = 25 * 1024 * 1024;
var uploadTimeoutMs = 60000;
async function uploadImageReferences(host, references, workspaceRoot) {
  const paths = Array.isArray(references) ? references.map(String) : [];
  if (paths.length > maxImageReferenceCount) {
    throw new Error(`references accepts at most ${maxImageReferenceCount} images.`);
  }
  const urls = [];
  for (const referencePath of paths) {
    const file = readReferenceFile(workspaceReferencePath(referencePath, workspaceRoot));
    const created = await host.createFileUpload({
      filename: file.filename,
      contentType: file.contentType,
      sizeBytes: file.sizeBytes,
      sha256: createHash3("sha256").update(file.content).digest("hex")
    });
    const uploadUrl = String(created?.uploadUrl ?? created?.upload_url ?? "");
    const fileUrl = String(created?.fileUrl ?? created?.file_url ?? "");
    const requiredHeaders = normalizeRequiredHeaders(created?.requiredHeaders ?? created?.required_headers);
    if (!uploadUrl || !fileUrl || !requiredHeaders) {
      throw new Error(`Host did not create an upload for reference ${file.absolutePath}.`);
    }
    const uploaded = await fetch(uploadUrl, {
      method: "PUT",
      headers: requiredHeaders,
      body: new Blob([Uint8Array.from(file.content)]),
      signal: AbortSignal.timeout(uploadTimeoutMs)
    });
    if (!uploaded.ok) {
      await uploaded.body?.cancel().catch(() => {
        return;
      });
      throw new Error(`Reference upload failed for ${file.absolutePath}: HTTP ${uploaded.status}.`);
    }
    urls.push(fileUrl);
  }
  return urls;
}
function workspaceReferencePath(referencePath, workspaceRoot) {
  const value = String(referencePath ?? "").trim();
  if (!path9.isAbsolute(value))
    return value;
  const scoped = workspaceFilePath(workspaceRoot, value);
  if (scoped === OUTSIDE_WORKSPACE) {
    throw new Error(`Reference image is outside the workspace or in a hidden directory: ${value}. ` + "Copy it into the deck project directory and pass the copy.");
  }
  return scoped ?? value;
}
function normalizeRequiredHeaders(value) {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return;
  const entries = Object.entries(value);
  if (entries.length === 0 || entries.some(([name, item]) => !name || typeof item !== "string" || !item)) {
    return;
  }
  return Object.fromEntries(entries);
}
function readReferenceFile(referencePath) {
  const absolutePath = String(referencePath ?? "").trim();
  if (!path9.isAbsolute(absolutePath)) {
    throw new Error(`Reference path must be an absolute local path: ${absolutePath || "(empty)"}.`);
  }
  let stat;
  try {
    stat = fs5.statSync(absolutePath);
  } catch {
    throw new Error(`Reference image does not exist: ${absolutePath}.`);
  }
  if (!stat.isFile()) {
    throw new Error(`Reference image is not a regular file: ${absolutePath}.`);
  }
  if (stat.size <= 0 || stat.size > maxTransferredFileSize) {
    throw new Error(`Reference image size must be between 1 and ${maxTransferredFileSize} bytes: ${absolutePath}.`);
  }
  const content = fs5.readFileSync(absolutePath);
  if (content.length <= 0 || content.length > maxTransferredFileSize) {
    throw new Error(`Reference image size must be between 1 and ${maxTransferredFileSize} bytes: ${absolutePath}.`);
  }
  const detected = detectRasterImage(content);
  const extension = path9.extname(absolutePath).toLowerCase();
  const expected = contentTypeForExtension(extension);
  if (!detected || !expected || detected.contentType !== expected) {
    throw new Error(`Reference must be a valid PNG, JPEG, or WebP file with a matching extension: ${absolutePath}.`);
  }
  return {
    absolutePath,
    filename: safeUploadFilename(path9.basename(absolutePath), detected.extension),
    contentType: detected.contentType,
    sizeBytes: content.length,
    content
  };
}
function safeUploadFilename(basename, extension) {
  const stem = basename.replace(/\.[^.]*$/, "").replace(/[^A-Za-z0-9._-]+/g, "_").replace(/^[._-]+/, "").replace(/[._-]+$/, "");
  return `${stem || "reference"}.${extension}`;
}
function detectRasterImage(content) {
  if (content.length >= 8 && Buffer.from(content.subarray(0, 8)).equals(Buffer.from("89504e470d0a1a0a", "hex"))) {
    return { contentType: "image/png", extension: "png" };
  }
  if (content.length >= 3 && content[0] === 255 && content[1] === 216 && content[2] === 255) {
    return { contentType: "image/jpeg", extension: "jpg" };
  }
  if (content.length >= 12 && Buffer.from(content.subarray(0, 4)).toString("ascii") === "RIFF" && Buffer.from(content.subarray(8, 12)).toString("ascii") === "WEBP") {
    return { contentType: "image/webp", extension: "webp" };
  }
  return;
}
function contentTypeForExtension(extension) {
  if (extension === ".png")
    return "image/png";
  if (extension === ".jpg" || extension === ".jpeg")
    return "image/jpeg";
  if (extension === ".webp")
    return "image/webp";
  return;
}

// mcp/templates.ts
var NO_TEMPLATE_ID = "deck-stage-basic";
function hasTemplate(templateId) {
  const value = String(templateId ?? "").trim();
  return value !== "" && value !== NO_TEMPLATE_ID;
}
function normalizeTemplateDetail(payload, requestedMode) {
  const templateId = String(payload?.template_id ?? "").trim();
  if (!templateId) {
    throw new Error("Addon Server returned a slide template without template_id");
  }
  const generateMode = normalizeTemplateMode(payload?.mode);
  if (requestedMode && generateMode !== requestedMode) {
    throw new Error(`Addon Server returned ${generateMode} content for template "${templateId}" but ${requestedMode} was requested`);
  }
  const supportedModes = normalizeSupportedModes(payload?.supported_modes, generateMode);
  const referenceImageUrl = String(payload?.reference_image_url ?? "").trim();
  if (generateMode === "image" && !referenceImageUrl) {
    throw new Error(`Image slide template "${templateId}" has no style reference image`);
  }
  const pages = Array.isArray(payload?.pages) ? payload.pages.map((page) => ({
    id: String(page?.id ?? ""),
    name: String(page?.name ?? ""),
    description: String(page?.description ?? ""),
    html: String(page?.html ?? ""),
    ...generateMode === "pptx" ? { xml: String(page?.xml ?? "") } : {}
  })) : [];
  const designXml = generateMode === "pptx" ? requirePptxTemplateContent(templateId, payload, pages) : undefined;
  return {
    templateId,
    name: String(payload?.name ?? templateId),
    generateMode,
    supportedModes,
    generalDescription: String(payload?.general_description ?? ""),
    imageUse: String(payload?.image_use ?? ""),
    typography: String(payload?.typography ?? ""),
    colorPalette: String(payload?.color_palette ?? ""),
    pages,
    ...designXml !== undefined ? { designXml } : {},
    ...payload?.asset_pack_url ? { assetPackUrl: String(payload.asset_pack_url) } : {},
    ...referenceImageUrl ? { referenceImageUrl } : {}
  };
}
function normalizeSupportedModes(value, fallback) {
  const modes = Array.isArray(value) ? ["html", "pptx", "image"].filter((mode) => value.includes(mode)) : [];
  return modes.length > 0 ? modes : [fallback];
}
function normalizeTemplateMode(value) {
  if (value === "image")
    return "image";
  if (value === "pptx")
    return "pptx";
  return "html";
}
function requirePptxTemplateContent(templateId, payload, pages) {
  const designXml = String(payload?.design_xml ?? "").trim();
  if (!designXml) {
    throw new Error(`PPTX slide template "${templateId}" has no design.xml`);
  }
  if (pages.length === 0) {
    throw new Error(`PPTX slide template "${templateId}" has no template pages`);
  }
  const broken = pages.filter((page) => !page.id || !page.xml?.trim()).map((page, index) => page.id || `#${index + 1}`);
  if (broken.length > 0) {
    throw new Error(`PPTX slide template "${templateId}" has pages without an id or XML content: ${broken.join(", ")}`);
  }
  return designXml;
}
var TEMPLATE_CACHE_TTL_MS = 10 * 60 * 1000;
var templateCache = new Map;
async function fetchTemplateDetail(client, templateId, mode) {
  const key = `${mode}:${templateId}`;
  const cached = templateCache.get(key);
  if (cached && Date.now() - cached.fetchedAt < TEMPLATE_CACHE_TTL_MS) {
    return cached.detail;
  }
  const detail = normalizeTemplateDetail(await client.getSlideTemplateV2(templateId, mode), mode);
  templateCache.set(key, { detail, fetchedAt: Date.now() });
  return detail;
}
function parseUnsupportedModes(message) {
  if (!message.includes("slide_template_mode_unsupported")) {
    return;
  }
  const match = message.match(/"supported_modes"\s*:\s*\[([^\]]*)\]/);
  const found = ["html", "pptx", "image"].filter((mode) => match?.[1]?.includes(`"${mode}"`));
  return found;
}
var AUTHORING_MODE_RULE = "Use the explicit authoring mode, then the Slides scene mode. Without either, use the template’s sole mode or prefer pptx, then html. " + "A .pptx file request alone does not override the mode. Use only modes offered by init_slides and supported by the template, if any. " + "If the user explicitly asks for individually editable text or charts and the chosen mode is image, explain that whole-page images " + "flatten text and charts even in a PPTX export. Before init, ask the user to choose a compatible authoring mode or accept the image limitation, " + "and wait for that choice. Resolve conflicts with the user before init; never silently switch modes.";
function unsupportedModeMessage(templateID, mode, supported) {
  const list = supported.map((value) => `"${value}"`).join(", ") || "none";
  return `Template "${templateID}" does not support generate_mode "${mode}" (supported: ${list}). ` + "Do not silently switch modes or drop the template. Resolve the conflict with the user. " + (supported.length ? "For an agreed, available mode, call slides/get_template for that mode before init. " : "") + `Only if the user chooses no template, use template_id "${NO_TEMPLATE_ID}".`;
}
function modeRequirementNote(detail, label) {
  return detail.supportedModes.length === 1 ? ` (this template requires ${label} mode)` : "";
}
function initSlidesModeClause(detail, singleModeLabel) {
  if (detail.supportedModes.length === 1) {
    return `\`generate_mode: "${detail.generateMode}"\`${modeRequirementNote(detail, singleModeLabel)}`;
  }
  const choices = detail.supportedModes.map((mode) => `\`"${mode}"\``).join(" / ");
  return `\`generate_mode\` matching this catalog (one of ${choices}; fetch a new catalog before using a different mode)`;
}
function supportedModesLine(detail) {
  const modes = detail.supportedModes.length > 1 ? `
## Supported generate_modes: ${detail.supportedModes.join(", ")}` : "";
  return `${modes}
${AUTHORING_MODE_RULE} Use this catalog only for ${detail.generateMode}.`;
}
async function fetchTemplateForCatalog(client, templateId, requestedMode) {
  if (requestedMode) {
    return fetchTemplateDetail(client, templateId, requestedMode);
  }
  try {
    return await fetchTemplateDetail(client, templateId, "pptx");
  } catch (error) {
    const supported = parseUnsupportedModes(error instanceof Error ? error.message : String(error));
    if (!supported || supported.length === 0) {
      throw error;
    }
    return fetchTemplateDetail(client, templateId, supported[0]);
  }
}
function templateOfProject(project) {
  const record = project.viewState?.template;
  const id = String(record?.id ?? "").trim();
  if (!id) {
    return;
  }
  const generateMode = String(record?.generate_mode ?? "");
  return { id, ...generateMode ? { generateMode } : {} };
}
function rememberTemplateOnViewState(viewState, detail) {
  return {
    ...viewState,
    template: {
      id: detail.templateId,
      name: detail.name,
      generate_mode: detail.generateMode
    }
  };
}
function templateCatalogText(detail) {
  if (detail.generateMode === "image")
    return imageTemplateCatalogText(detail);
  if (detail.generateMode === "pptx")
    return pptxTemplateCatalogText(detail);
  return richTemplateCatalogText(detail);
}
function templatePageCatalog(detail) {
  return detail.pages.map((page, index) => `## Page ${index + 1} ID: "${page.id}"${page.name ? ` (${page.name})` : ""}
## Description: ${page.description}`).join(`

`);
}
function richTemplateCatalogText(detail) {
  const styleLines = [
    detail.typography ? `## Typography
${detail.typography}` : "",
    detail.colorPalette ? `## Color Palette
${detail.colorPalette}` : ""
  ].filter(Boolean);
  const pageCatalog = templatePageCatalog(detail);
  const isMultiMode = detail.supportedModes.length > 1;
  const authoringHint = isMultiMode ? "The matching mode template page is injected as you author each page (HTML for `html` decks; `design.xml` + page XML for `pptx` decks) — author each page from it under the template rules in the init_slides result." : "The template page HTML is injected as you author each page — author each page from it under the template rules in the init_slides result.";
  return `# Slide template "${detail.name}" (template_id: "${detail.templateId}", generate_mode: html)${supportedModesLine(detail)}
## General Description
${detail.generalDescription}
${detail.imageUse ? `## Image Use
${detail.imageUse}
` : ""}${styleLines.length ? `${styleLines.join(`
`)}
` : ""}
# Detailed descriptions of the slide template pages
${pageCatalog}

# How to use this template
- Write the deck outline so EVERY slide carries a \`slide_template_key\` chosen from the page IDs above (pick for each slide the template page whose entry fits its content — the title length, item count and image slots it has; reusing a page ID for multiple slides is fine). init_slides rejects templated outlines with missing or unknown keys.
- Call \`slides/init_slides\` with \`template_id: "${detail.templateId}"\`, ${initSlidesModeClause(detail, "HTML")}, and that outline. ${authoringHint}
- Template asset files are extracted to \`assets/\` inside the deck project directory during initialization. The template HTML may contain relative \`./assets/...\` references; when authoring, rewrite each retained template asset reference to an absolute path by appending \`/assets/...\` to the exact \`project_dir\` returned by \`slides/init_slides\`. Never copy a literal placeholder for the directory or leave a relative \`./assets/...\` reference in the authored page.`;
}
function pptxTemplateCatalogText(detail) {
  const styleLines = [
    pptxDesignVariablesText(detail.designXml ?? ""),
    detail.typography ? `## Typography
${detail.typography}` : "",
    detail.colorPalette ? `## Color Palette
${detail.colorPalette}` : ""
  ].filter(Boolean);
  const isMultiMode = detail.supportedModes.length > 1;
  const initHint = isMultiMode ? "In `pptx` mode, init_slides writes the template's `design.xml` into the deck and extracts its asset files — do not write `design.xml` yourself. In `html` mode, init_slides extracts its asset files and injects each page's template HTML." : "init_slides writes the template's `design.xml` into the deck and extracts its asset files — do not write `design.xml` yourself.";
  const pageHint = isMultiMode ? "The matching mode template page is injected as you author each page (the injected `<id>.xml` in `pptx` mode, or `<id>.html` in `html` mode): author each page from it under the template rules in the init_slides result." : "The template page XML is injected as you author each page: write each `<id>.xml` from that XML under the template rules in the init_slides result.";
  return `# Slide template "${detail.name}" (template_id: "${detail.templateId}", generate_mode: pptx)${supportedModesLine(detail)}
## General Description
${detail.generalDescription}
${detail.imageUse ? `## Image Use
${detail.imageUse}
` : ""}${styleLines.length ? `${styleLines.join(`
`)}
` : ""}
# Detailed descriptions of the slide template pages
${templatePageCatalog(detail)}

# How to use this template
- Write the deck outline so EVERY slide carries a \`slide_template_key\` chosen from the page IDs above (pick for each slide the template page whose entry fits its content — the title length, item count and image slots it has; reusing a page ID for multiple slides is fine). init_slides rejects templated outlines with missing or unknown keys. \`design\` cannot be used as a slide id.
- Call \`slides/init_slides\` with \`template_id: "${detail.templateId}"\`, ${initSlidesModeClause(detail, "PowerPoint")}, and that outline. ${initHint}
- ${pageHint}`;
}
function pptxDesignVariablesText(designXml) {
  const colors = [];
  const fonts = [];
  for (const match of designXml.matchAll(/<(color|font)\b([^>]*?)\/?>/g)) {
    const attrs = Object.fromEntries([...(match[2] ?? "").matchAll(/([a-z-]+)\s*=\s*"([^"]*)"/g)].map((attr) => [attr[1], attr[2]]));
    if (match[1] === "color" && attrs.name && attrs.value) {
      colors.push(`${attrs.name} ${attrs.value}`);
    } else if (match[1] === "font" && attrs.name && attrs.family) {
      fonts.push(`${attrs.name} ${attrs.family}${attrs.size ? ` ${attrs.size}px` : ""}`);
    }
  }
  if (colors.length === 0 && fonts.length === 0) {
    return "";
  }
  return [
    "## Design Variables (design.xml)",
    ...colors.length ? [`Colors: ${colors.join(", ")}`] : [],
    ...fonts.length ? [`Fonts: ${fonts.join(", ")}`] : []
  ].join(`
`);
}
function imageTemplateCatalogText(detail) {
  return `# Slide template "${detail.name}" (template_id: "${detail.templateId}", generate_mode: image)${supportedModesLine(detail)}
This is an image-style template: every page is generated as a full-slide image with \`slides/generate_image_slide\`.
# How to use this template
- Call \`slides/init_slides\` with \`template_id: "${detail.templateId}"\` and \`generate_mode: "image"\`${modeRequirementNote(detail, "image")}.
- A style reference image is materialized as \`references/slide_template_${detail.templateId}.<png|jpg|webp>\` under the deck project directory. The init_slides or attach_slides result names the exact absolute path. Include it in \`references\` for EVERY page. When available, also include the previous generated slide image for continuity.`;
}
function imageTemplateReferenceText(detail, referenceImagePath) {
  if (detail.generateMode !== "image" || !referenceImagePath) {
    return "";
  }
  return `# Image Template "${detail.name}"

## Style Reference Image
Saved at: ${referenceImagePath}
Include this absolute path in \`references\` for EVERY page. When available, also include the previous generated slide image for continuity.`;
}
function templatePageHtml(detail, pageId) {
  if (!pageId) {
    return "";
  }
  return detail.pages.find((page) => page.id === pageId)?.html ?? "";
}
function pptxInitTemplateText(detail, project, firstSlide, designPath) {
  if (!firstSlide) {
    return "";
  }
  const slide = {
    id: String(firstSlide.id),
    ...firstSlide.title ? { title: String(firstSlide.title) } : {},
    ...firstSlide.slide_template_key ? { slide_template_key: String(firstSlide.slide_template_key) } : {}
  };
  const xml = detail.pages.find((page) => page.id === slide.slide_template_key)?.xml ?? "";
  if (!xml) {
    return missingTemplateKeyReminder(slide, detail.templateId);
  }
  return pptxCoverTemplateGuidelines({
    templateId: detail.templateId,
    templateName: detail.name,
    designPath,
    projectDir: project.projectDir,
    slide,
    templateXml: xml
  });
}
function requireTemplateOutlineKeys(detail, outline) {
  if (detail.generateMode === "image" || detail.pages.length === 0) {
    return;
  }
  const known = new Set(detail.pages.map((page) => page.id));
  const problems = outline.map((entry) => {
    const key = String(entry.slide_template_key ?? "").trim();
    if (!key)
      return `"${entry.id}" has no slide_template_key`;
    if (!known.has(key))
      return `"${entry.id}" has unknown slide_template_key "${key}"`;
    return "";
  }).filter(Boolean);
  if (problems.length > 0) {
    throw new Error(`Template "${detail.templateId}" requires a valid slide_template_key on every outline entry: ` + `${problems.join("; ")}. Valid page IDs: ${[...known].join(", ")}. ` + "Call slides/get_template first and tag each outline entry with the best-matching page ID.");
  }
}
async function nextPendingTemplateText(client, project, options) {
  return (await nextPendingTemplateReminder(client, project, options)).text;
}
async function nextPendingTemplateReminder(client, project, options) {
  const bound = templateOfProject(project);
  const mode = deckGenerateMode(project);
  if (!bound || mode === "image") {
    return { text: "" };
  }
  try {
    const detail = await fetchTemplateDetail(client, bound.id, mode);
    let pagePaths;
    if (typeof options?.store?.writeContentFile === "function") {
      try {
        pagePaths = materializeTemplatePages(options.store, project, detail);
      } catch {
        pagePaths = undefined;
      }
    }
    const section = (maxInlineChars) => {
      if (detail.generateMode === "pptx") {
        return pptxTemplateSectionForNextPending({
          templateId: detail.templateId,
          projectDir: project.projectDir,
          outline: outlineOfProject(project),
          slideIds: slideIdsOfProject(project),
          pages: detail.pages.map((page) => ({ id: page.id, xml: page.xml ?? "" })),
          ...pagePaths ? { templateFilePathForKey: (pageId) => pagePaths.get(pageId) } : {},
          ...maxInlineChars !== undefined ? { maxInlineChars } : {}
        });
      }
      return templateSectionForNextPending({
        templateId: detail.templateId,
        projectDir: project.projectDir,
        outline: outlineOfProject(project),
        slideIds: slideIdsOfProject(project),
        pages: detail.pages,
        ...pagePaths ? { templateFilePathForKey: (pageId) => pagePaths.get(pageId) } : {},
        ...maxInlineChars !== undefined ? { maxInlineChars } : {}
      });
    };
    const text = section(options?.maxInlineChars);
    const fileText = pagePaths ? section(0) : undefined;
    return { text, fileText };
  } catch {
    return { text: "" };
  }
}
function deckGenerateMode(project) {
  const viewState = project.viewState ?? {};
  const declared = viewState.generate_mode;
  if (declared === "image" || declared === "pptx" || declared === "html") {
    return declared;
  }
  if (viewState.isImageSlides === true)
    return "image";
  if (viewState.isPptxSlides === true)
    return "pptx";
  return "html";
}
var TEMPLATE_REFERENCE_DIR = "references";
var TEMPLATE_ASSETS_DIR = "assets";
function materializeTemplatePages(store, project, detail) {
  const written = new Map;
  if (detail.generateMode !== "pptx" && detail.generateMode !== "html") {
    return written;
  }
  const ext = detail.generateMode === "pptx" ? "xml" : "html";
  for (const page of detail.pages) {
    const raw = detail.generateMode === "pptx" ? page.xml : page.html;
    if (!page.id || !raw?.trim()) {
      continue;
    }
    const relative = templatePageRelativePath(page.id, ext);
    if (!relative) {
      continue;
    }
    const body = detail.generateMode === "pptx" ? resolvePptxTemplateAssetPaths(raw, project.projectDir) : raw;
    const absolutePath = store.writeContentFile(project, relative, body);
    written.set(page.id, absolutePath);
  }
  return written;
}
function templateReferenceImageRelativePath(templateId, extension = "png") {
  return `${TEMPLATE_REFERENCE_DIR}/slide_template_${templateId}.${extension}`;
}
async function materializeTemplateAssets(store, project, detail) {
  const assetFiles = [];
  let referenceImagePath;
  if (detail.assetPackUrl) {
    const zip = await import_jszip.default.loadAsync(await downloadBinary(detail.assetPackUrl, "template asset pack"));
    for (const entry of Object.values(zip.files)) {
      if (entry.dir) {
        continue;
      }
      const relative = sanitizeZipEntryName(entry.name);
      if (!relative) {
        continue;
      }
      const body = await entry.async("uint8array");
      store.writeBinaryFile(project, `${TEMPLATE_ASSETS_DIR}/${relative}`, body);
      assetFiles.push(`${TEMPLATE_ASSETS_DIR}/${relative}`);
    }
  }
  if (detail.referenceImageUrl) {
    const body = await downloadBinary(detail.referenceImageUrl, "template reference image");
    const detected = detectRasterImage(new Uint8Array(body));
    const relative = templateReferenceImageRelativePath(detail.templateId, detected?.extension ?? "png");
    store.writeBinaryFile(project, relative, new Uint8Array(body));
    referenceImagePath = path10.join(project.projectDir, relative);
  }
  return { assetFiles, ...referenceImagePath ? { referenceImagePath } : {} };
}
function sanitizeZipEntryName(name) {
  const normalized = name.replaceAll("\\", "/").replace(/^\/+/, "");
  const segments = normalized.split("/").filter((segment) => segment !== "" && segment !== ".");
  if (segments.length === 0 || segments.some((segment) => segment === "..")) {
    return "";
  }
  if (segments[0] === TEMPLATE_ASSETS_DIR) {
    segments.shift();
  }
  if (segments.length === 0 || segments.some((segment) => segment.startsWith("__MACOSX"))) {
    return "";
  }
  return segments.join("/");
}
var TEMPLATE_DOWNLOAD_TIMEOUT_MS = 30000;
async function downloadBinary(url, label) {
  const response = await fetch(url, { signal: AbortSignal.timeout(TEMPLATE_DOWNLOAD_TIMEOUT_MS) });
  if (!response.ok) {
    throw new Error(`Failed to download ${label}: HTTP ${response.status}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

// mcp/tools/constants.ts
var SLIDES_MCP_SERVER_ID = "slides";
var INSPECT_AFTER_FILE_EDIT_TOOL = "_inspect_after_file_edit";
var APPLY_FILE_EDIT_HOOK_RESULT_TOOL = "_apply_file_edit_hook_result";
var SYNC_USER_EDITS_TOOL = "_sync_user_edits";
var USER_CHAT_SYNC_HOOK_ID = "user-chat-sync";
var DESIGN_BRIEF_FILE = "design.md";

// mcp/tools/applyFileEditHookResult.ts
var applyFileEditHookResultTool = {
  visible: false,
  definition: {
    name: APPLY_FILE_EDIT_HOOK_RESULT_TOOL,
    description: "Apply a completed Slides file-edit hook repair to the runtime working copy.",
    inputSchema: { type: "object", properties: {} }
  },
  async execute({ store, sync, client }, args) {
    if (isHostEffectResumeArgs(args)) {
      try {
        return await executeHostEffectResume({ store, sync, client }, args);
      } catch (error) {
        return hostEffectResumeFailureResult(error);
      }
    }
    const context = args?.context;
    const project = store.resolveProject(context);
    if (!project)
      throw new Error("Slides continuation could not resolve its original project target.");
    const relativePath = safeProjectRelativePath(context?.file_path ?? context?.filePath ?? context?.path, project.activeFile || "cover.html");
    if (String(args?.outcome ?? "") !== "succeeded") {
      const file = store.readProjectFile(project, relativePath);
      if (file) {
        Object.assign(project, projectAfterFileEdit(project, relativePath, file.content));
        store.cache(project);
        store.writeProjectConfig(project);
      }
      return {
        content: [{ type: "text", text: "Slides repair did not complete; the original file was left unchanged." }],
        structuredContent: { applied: false, error: args?.error }
      };
    }
    const finalContent = String(args?.payload?.final_content ?? args?.payload?.finalContent ?? "");
    if (!finalContent.trim())
      throw new Error("Slides continuation payload is missing final_content.");
    const updated = projectAfterFileEdit(project, relativePath, finalContent);
    Object.assign(project, updated);
    store.writeContentFile(project, relativePath, finalContent);
    store.cache(project);
    store.writeProjectConfig(project);
    const measurement = await withTimeout(measureSlideOverflow(path11.join(project.projectDir, relativePath)), RESUME_MEASURE_TIMEOUT_MS).catch(() => {
      console.error(`[slides] MEASURE_RESUME_FAILED=1 path=${JSON.stringify(relativePath)}`);
      return;
    });
    return {
      content: [{ type: "text", text: `Applied optimized Slides HTML to ${relativePath}.` }],
      structuredContent: {
        applied: true,
        project_id: project.id,
        file_path: relativePath,
        height: measurement?.height,
        ...measurement?.loadTimedOut ? { loadTimedOut: true } : {},
        ...measurement?.clippedText?.length ? { clippedText: measurement.clippedText } : {},
        ...measurement?.layoutIssues?.length ? { layoutIssues: measurement.layoutIssues } : {}
      }
    };
  }
};
var RESUME_ASSET_SYNC_TIMEOUT_MS = 8000;
var RESUME_PUSH_TIMEOUT_MS = 14000;
var RESUME_MEASURE_TIMEOUT_MS = 4000;
var RESUME_TEMPLATE_TIMEOUT_MS = 2000;
var RESUME_RESULT_TEXT = "Slides overflow was optimized to fit the 1280x720 canvas.";
function isHostEffectResumeArgs(args) {
  return args?.input !== undefined && args?.context === undefined;
}
function hostEffectResumeFailureResult(error) {
  const reason = error instanceof Error ? error.message : String(error);
  const reminder = `<system_reminder>Slides could not finalize the last edit (${reason}). The edit is saved in the sandbox ` + "but may not be reflected in the deck yet — rewrite the file (same content is fine) to re-sync, " + "or tell the user and continue.</system_reminder>";
  return {
    content: [{ type: "text", text: `Slides effect resume failed: ${reason}` }],
    structuredContent: { agent_reminder: reminder }
  };
}
async function executeHostEffectResume({ store, sync, client }, args) {
  const input = args?.input ?? {};
  const project = store.resolveProject(input);
  if (!project)
    throw new Error("Slides effect resume could not resolve its project target.");
  const relativePath = safeProjectRelativePath(input?.file_path ?? input?.filePath ?? input?.path, project.activeFile || "cover.html");
  const filePath = path11.join(project.projectDir, relativePath);
  const finalContent = String(args?.outcome ?? "") === "ok" ? extractRepairedHTML(String(args?.result?.content ?? "")) : undefined;
  const stillContains = (content) => store.readProjectFile(project, relativePath)?.content === content;
  if (input.content_sha256 !== undefined) {
    const current = store.readProjectFile(project, relativePath);
    if (!current || createHash4("sha256").update(current.content).digest("hex") !== input.content_sha256) {
      return staleRepairResult();
    }
  }
  if (!finalContent) {
    const extraIssues = [];
    const file = store.readProjectFile(project, relativePath);
    if (file) {
      const updated = projectAfterFileEdit(project, relativePath, file.content);
      Object.assign(project, updated);
      store.cache(project);
      store.writeProjectConfig(project);
      try {
        const pushed = await withTimeout(sync.pushEdit(project.id, rebaseFileEdit(relativePath, file.content, updated), "runtime_mcp_file_edit"), RESUME_PUSH_TIMEOUT_MS);
        if (!pushed)
          extraIssues.push(slideRemovedIssue(relativePath));
      } catch (error) {
        extraIssues.push(`the deck could not be synced (${error instanceof Error ? error.message : error}) — rewrite the file (same content is fine) to retry`);
      }
    }
    if (file && !stillContains(file.content))
      return staleRepairResult();
    const reminder = "<system_reminder>Automatic slide overflow repair did not complete; the slide was kept as written and still " + `overflows the 720px canvas. Rewrite \`${filePath}\` so all content fits inside the 1280x720 .slide-container` + `${extraIssues.length ? `. Also: ${extraIssues.join("; ")}` : ""}.</system_reminder>`;
    return {
      content: [{ type: "text", text: "Slides repair did not complete; the original edit was committed as written." }],
      structuredContent: { agent_reminder: reminder }
    };
  }
  const updated = projectAfterFileEdit(project, relativePath, finalContent);
  Object.assign(project, updated);
  store.writeContentFile(project, relativePath, finalContent);
  store.cache(project);
  store.writeProjectConfig(project);
  const assetIssues = [];
  try {
    const { missing, outsideWorkspace, unsupported } = await withTimeout(syncProjectAssets(updated, client, RESOURCE_KEY, workspaceAssetReader(store.workspaceRoot)), RESUME_ASSET_SYNC_TIMEOUT_MS);
    if (missing.length > 0) {
      assetIssues.push(`The repaired slide references local files that do not exist in the sandbox: ${missing.join(", ")}. ` + "These images will appear broken in the Manus UI — create the files (or fix the references) and edit the slide again.");
    }
    if (outsideWorkspace.length > 0) {
      assetIssues.push(outsideWorkspaceIssue(outsideWorkspace, updated.projectDir));
    }
    const unsupportedIssue = exportBlockingUnsupportedIssue(unsupported, { fileName: relativePath, content: finalContent }, updated.projectDir || "/");
    if (unsupportedIssue)
      assetIssues.push(unsupportedIssue);
  } catch {}
  if (!stillContains(finalContent))
    return staleRepairResult();
  const mergedAssets = assetMapFromViewState(updated.viewState);
  if (Object.keys(mergedAssets).length > 0) {
    project.viewState = {
      ...project.viewState,
      assets: { ...assetMapFromViewState(project.viewState), ...mergedAssets }
    };
  }
  let pushIssue = "";
  try {
    const pushed = await withTimeout(sync.pushEdit(project.id, rebaseFileEdit(relativePath, finalContent, updated), "runtime_mcp_hook_repair"), RESUME_PUSH_TIMEOUT_MS);
    if (!pushed)
      pushIssue = slideRemovedIssue(relativePath);
  } catch (error) {
    pushIssue = `The repaired slide was written to the sandbox, but the deck could not be synced ` + `(${error instanceof Error ? error.message : error}) — rewrite the file (same content is fine) to retry.`;
  }
  if (!stillContains(finalContent))
    return staleRepairResult();
  const measurement = await withTimeout(measureSlideOverflow(filePath), RESUME_MEASURE_TIMEOUT_MS).catch((error) => {
    console.error(`[slides] MEASURE_RESUME_FAILED=1 path=${JSON.stringify(filePath)}`);
    sync.trackBackground(client.reportRuntimeFailure("measure_overflow_failed", `resume: ${error instanceof Error ? error.message : String(error)}`).catch(() => {
      return;
    }));
    return;
  });
  const repeatedIssues = repeatedImageIssues(store, project, relativePath, finalContent);
  const prefixSections = [pushIssue, ...assetIssues, ...htmlMeasurementIssues(measurement, true), ...repeatedIssues].filter(Boolean);
  const prefixLen = prefixSections.reduce((sum, s) => sum + s.length + 2, 0);
  const maxInlineTemplateChars = Math.max(0, TEMPLATE_REMINDER_SAFE_BUDGET - prefixLen);
  const templateText = await withTimeout(nextPendingTemplateText(client, updated, { store, maxInlineChars: maxInlineTemplateChars }), RESUME_TEMPLATE_TIMEOUT_MS).catch(() => "");
  if (!stillContains(finalContent))
    return staleRepairResult();
  const agentReminder = repairReminder(prefixSections, templateText);
  return {
    content: [{ type: "text", text: `Applied optimized Slides HTML to ${relativePath}.` }],
    structuredContent: {
      ...agentReminder ? { agent_reminder: agentReminder } : {},
      history_patch: {
        kind: "file_write",
        path: filePath,
        content: finalContent,
        result_text: htmlMeasurementIssues(measurement, true).length ? "Slides HTML was optimized; review the measurement notes." : RESUME_RESULT_TEXT,
        ...measurement?.height ? { height: measurement.height } : {}
      }
    }
  };
}
function staleRepairResult() {
  return {
    content: [{ type: "text", text: "Slides repair skipped because the file changed after inspection." }],
    structuredContent: {
      agent_reminder: "<system_reminder>The slide changed while automatic repair was running. The newer edit was kept; rewrite the file (same content is fine) to re-sync the deck and inspect it again if needed.</system_reminder>"
    }
  };
}
function extractRepairedHTML(value) {
  const fenced = value.match(/```(?:html)?\s*([\s\S]*?)```/i)?.[1];
  const source = (fenced ?? value).trim();
  const start = source.search(/<!doctype\s+html|<html\b/i);
  const html = start >= 0 ? source.slice(start).trim() : source;
  if (!html || !/class=["'][^"']*\bslide-container\b/i.test(html))
    return;
  return html;
}
function withTimeout(promise, timeoutMs) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("measure_timeout")), timeoutMs);
    timer.unref?.();
    promise.then((value) => {
      clearTimeout(timer);
      resolve(value);
    }, (error) => {
      clearTimeout(timer);
      reject(error);
    });
  });
}
function projectAfterFileEdit(project, relativePath, content) {
  const isHTML = /\.html?$/i.test(relativePath);
  const normalizedContent = isHTML ? repairHTMLSnapshot(content) : content;
  const slideID = path11.basename(relativePath, path11.extname(relativePath));
  const updatedAt = new Date().toISOString();
  return {
    ...project,
    activeFile: relativePath,
    files: mergeFiles(project.files, [{
      path: relativePath,
      mimeType: mimeTypeForPath(relativePath),
      title: relativePath,
      content: normalizedContent
    }]),
    viewState: {
      ...project.viewState,
      outline: outlineOfProject(project).map((entry) => String(entry.id) === slideID ? { ...entry, state: SLIDE_STATE_EDITED } : entry)
    },
    updatedAt
  };
}
function repeatedImageIssues(store, project, relativePath, content) {
  try {
    if (hasTemplate(templateOfProject(project)?.id))
      return [];
    const generatedDir = path11.join(project.projectDir, "assets", "generated") + path11.sep;
    const assets = assetMapFromViewState(project.viewState);
    const identity = (absolutePath) => assets[absolutePath]?.sha256 ?? absolutePath;
    const extension = path11.extname(relativePath);
    const pagesByImage = new Map;
    for (const slideID of slideIdsOfProject(project)) {
      const slidePath = `${slideID}${extension}`;
      if (slidePath === relativePath)
        continue;
      const other = store.readProjectFile(project, slidePath)?.content;
      if (!other)
        continue;
      for (const ref of extractLocalResourceRefs(other, slidePath, project.projectDir)) {
        const key = identity(ref.absolutePath);
        pagesByImage.set(key, (pagesByImage.get(key) ?? new Set).add(slideID));
      }
    }
    const ownImages = new Set(extractLocalResourceRefs(content, relativePath, project.projectDir).map((ref) => ref.absolutePath).filter((absolutePath) => !absolutePath.startsWith(generatedDir)));
    return [...ownImages].flatMap((absolutePath) => {
      const pages = [...pagesByImage.get(identity(absolutePath)) ?? []];
      if (pages.length < 2)
        return [];
      return [
        `\`${absolutePath}\` is already shown on ${pages.join(", ")}. Show an image that was not generated for ` + "this deck on one or two slides only: for this slide, generate a new scene with it in `references` of " + "slides/generate_fast_cheap_image, or use another image. Ignore this for a logo or small mark, or when " + "the user asked for this image on these slides."
      ];
    });
  } catch {
    return [];
  }
}
function rebaseFileEdit(relativePath, content, edited) {
  return (latest) => {
    const slideID = path11.basename(relativePath, path11.extname(relativePath));
    if (relativePath !== PPTX_DESIGN_FILE && !slideIdsOfProject(latest).includes(slideID))
      return;
    const rebased = projectAfterFileEdit(latest, relativePath, content);
    const assets = assetMapFromViewState(edited.viewState);
    if (Object.keys(assets).length === 0)
      return rebased;
    return {
      ...rebased,
      viewState: {
        ...rebased.viewState,
        assets: { ...assetMapFromViewState(rebased.viewState), ...assets }
      }
    };
  };
}
function slideRemovedIssue(relativePath) {
  return `\`${relativePath}\` is no longer a slide in this deck (it was deleted while this edit was being saved), ` + "so the edit was not synced. If the slide should still exist, add it back to the deck before editing it again.";
}

// mcp/image/imageGeneration.ts
import { execFile } from "node:child_process";
import fs6 from "node:fs";
import os3 from "node:os";
import path12 from "node:path";
import { promisify } from "node:util";
var execFileAsync = promisify(execFile);
var generatedImageDownloadTimeoutMs = 60000;
var webpEncodeQuality = 82;
var webpEncodeTimeoutMs = 30000;
function isImageModeProject(project) {
  return project.viewState?.generate_mode === "image" || project.viewState?.isImageSlides === true;
}
function requireImageMode(project) {
  if (!isImageModeProject(project)) {
    const kind = isPptxModeProject(project) ? "a PPTX deck" : "an HTML deck";
    throw new Error(`Deck "${project.id}" is ${kind}. slides/generate_image_slide only works for a deck initialized with generate_mode="image".`);
  }
}
function requireHTMLMode(project) {
  if (isImageModeProject(project)) {
    throw new Error(`Deck "${project.id}" is an image deck. Use slides/generate_image_slide instead of slides/edit_slide.`);
  }
  if (isPptxModeProject(project)) {
    throw new Error(`Deck "${project.id}" is a PPTX deck. Do not use slides/edit_slide — write the complete manus-pptx XML ` + "directly to the registered `<slide_id>.xml` file with the native file tool (see the skill's pptx/xml-syntax.md).");
  }
}
var INSUFFICIENT_CREDITS_MARKER = "[INSUFFICIENT_CREDITS]";
var confirmedInsufficientCreditsPattern = /host_image_insufficient_credits/;
var suspectedThrottleOrCreditPattern = /host_image_http_429|HTTP 429\b/;
function toImageGenerationError(error) {
  const message = String(error instanceof Error ? error.message : error);
  if (confirmedInsufficientCreditsPattern.test(message)) {
    return new Error(`${INSUFFICIENT_CREDITS_MARKER} Image generation stopped: the user has run out of credits. ` + "Do NOT retry this call and do NOT generate the remaining slides. " + "Stop and tell the user they need more credits to continue this deck.");
  }
  if (suspectedThrottleOrCreditPattern.test(message)) {
    const upstream = message.replaceAll(INSUFFICIENT_CREDITS_MARKER, "[marker-redacted]").slice(0, 400);
    return new Error("Image generation was rejected (rate limited or out of credits). Do NOT retry immediately. " + "If this keeps happening, stop generating the remaining slides and ask the user to check their " + `credit balance. (upstream error: ${upstream})`);
  }
  return error instanceof Error ? error : new Error(message);
}
function buildSlideImageGenerationPrompt(contentPrompt, styleRequest) {
  const visualDirection = String(styleRequest ?? "").trim() || "Professional and clean";
  return `Create a professional presentation slide with the following content:

${contentPrompt}

Hierarchy & Layout Guidance:
- Lead with the most important narrative element (headline / metric) and follow with supporting copy in clear sections
- Any charts should reflect real data provided in the content prompt and stay faithful to the described sources
- Arrange imagery and copy so the viewer can scan left-to-right or top-to-bottom; avoid vertical stacking of charts/images

Visual Direction:
- ${visualDirection}
- Follow the style of the previous slide image (if provided) for visual continuity

Requirements:
- Professional presentation layout with clear visual hierarchy
- Text must be clearly readable with appropriate contrast against the background
- Include title area and content area as appropriate
- Maintain consistent style suitable for a professional presentation
- High quality, publication-ready visual design
- All text should be sharp and legible
- Keep all essential text comfortably inside the frame; avoid placing text at the very edges
- Balance visual elements with whitespace so the slide feels clean and not cluttered`;
}
function createSlideImageHTML(imageURL, contentFingerprint) {
  const escapedURL = escapeAttribute(imageURL);
  const safeFingerprint = contentFingerprint.replace(/[^A-Za-z0-9:._-]/g, "");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=1280, height=720">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { width: 1280px; height: 720px; overflow: hidden; }
    .slide-container { width: 1280px; height: 720px; }
    .slide-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  </style>
</head>
<body>
  <div class="slide-container">
    <!-- generated image content: ${safeFingerprint} -->
    <img src="${escapedURL}" alt="Generated Slide" />
  </div>
</body>
</html>`;
}
async function transcodeGeneratedImageToWebp(image, options = {}) {
  if (image.contentType === "image/webp") {
    return image;
  }
  const run = options.execFileImpl ?? execFileAsync;
  const workDir = fs6.mkdtempSync(path12.join(os3.tmpdir(), "slide-webp-"));
  const sourcePath = path12.join(workDir, `source.${image.extension}`);
  const targetPath = path12.join(workDir, "target.webp");
  try {
    fs6.writeFileSync(sourcePath, image.content);
    await run("vips", ["copy", sourcePath, `${targetPath}[Q=${webpEncodeQuality},strip]`], {
      timeout: webpEncodeTimeoutMs
    });
    const encoded = fs6.readFileSync(targetPath);
    if (encoded.length <= 0 || encoded.length >= image.content.length) {
      return image;
    }
    return { content: new Uint8Array(encoded), contentType: "image/webp", extension: "webp" };
  } catch {
    return image;
  } finally {
    fs6.rmSync(workDir, { recursive: true, force: true });
  }
}
async function downloadGeneratedImage(imageURL) {
  const response = await fetch(imageURL, { signal: AbortSignal.timeout(generatedImageDownloadTimeoutMs) });
  if (!response.ok) {
    await response.body?.cancel().catch(() => {
      return;
    });
    throw new Error(`Generated image download failed: HTTP ${response.status}.`);
  }
  const declaredSize = Number(response.headers.get("content-length") ?? 0);
  if (declaredSize > maxTransferredFileSize) {
    await response.body?.cancel().catch(() => {
      return;
    });
    throw new Error(`Generated image exceeds the ${maxTransferredFileSize}-byte download limit.`);
  }
  const content = await readBodyWithLimit(response, maxTransferredFileSize);
  if (content.length <= 0) {
    throw new Error(`Generated image size must be between 1 and ${maxTransferredFileSize} bytes.`);
  }
  const detected = detectRasterImage(content);
  if (!detected) {
    throw new Error("Host returned an unsupported generated image. Expected PNG, JPEG, or WebP.");
  }
  return { ...detected, content };
}
async function readBodyWithLimit(response, limit) {
  const reader = response.body?.getReader();
  if (!reader) {
    const content = new Uint8Array(await response.arrayBuffer());
    if (content.length > limit) {
      throw new Error(`Generated image exceeds the ${limit}-byte download limit.`);
    }
    return content;
  }
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done)
      break;
    total += value.length;
    if (total > limit) {
      await reader.cancel().catch(() => {
        return;
      });
      throw new Error(`Generated image exceeds the ${limit}-byte download limit.`);
    }
    chunks.push(value);
  }
  const content = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    content.set(chunk, offset);
    offset += chunk.length;
  }
  return content;
}
function escapeAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// mcp/tools/sharedResults.ts
function createSlidesResourceResult(project, registration, mode, options = {}) {
  const resourceDescriptor = registration.resource;
  const deckBaseResourceURI = withoutURIVersionParam(resourceDescriptor?.baseResourceUri ?? resourceDescriptor?.base_resource_uri ?? project.resourceUri ?? registration.resource_uri ?? resourceURI(project.id, project.title));
  const deliveryResourceURI = withoutURIVersionParam(registration.resource_uri ?? resourceDescriptor?.resourceUri ?? deckBaseResourceURI);
  const deliveryWidgetURI = withoutURIVersionParam(registration.widget_uri ?? project.widgetUri ?? widgetURI(project.id, project.title));
  const versionId = versionIDFromPayload(registration) ?? project.versionId;
  const versionedResourceURI = resourceDescriptor?.versionedResourceUri ?? resourceDescriptor?.versioned_resource_uri ?? registration.version?.resource_uri ?? registration.version?.versioned_resource_uri ?? (versionId ? withURIQueryParam(deckBaseResourceURI, "v", versionId) : deliveryResourceURI);
  const deliveryResourceDescriptor = resourceDescriptor ? {
    ...resourceDescriptor,
    resourceUri: deliveryResourceURI,
    baseResourceUri: deckBaseResourceURI,
    versionedResourceUri: versionedResourceURI,
    chatCard: { ...resourceDescriptor.chatCard ?? {}, widgetId: CHAT_CARD_WIDGET_ID },
    viewer: {
      ...resourceDescriptor.viewer ?? {},
      widgetId: WIDGET_ID,
      widgetUri: deliveryWidgetURI
    }
  } : undefined;
  const resultText = (mode === "presented" ? presentedResultText(project, deliveryResourceURI, versionId) : authoringResultText(project, mode)) + (options.extraText ? `

${options.extraText}` : "");
  const legacySlides = mode === "presented" ? normalizeLegacySlidesForEnvelope(registration.legacy_slides) : undefined;
  const deliveryResource = deliveryResourceDescriptor ?? {
    schema: "manus.addon.resource/v1",
    addonId: ADDON_ID,
    resourceKey: RESOURCE_KEY,
    resourceId: project.id,
    resourceUri: deliveryResourceURI,
    baseResourceUri: deckBaseResourceURI,
    versionedResourceUri: versionedResourceURI,
    title: project.title,
    contentKind: "slides",
    chatCard: { widgetId: CHAT_CARD_WIDGET_ID },
    viewer: {
      type: "addon_widget",
      widgetId: WIDGET_ID,
      widgetUri: deliveryWidgetURI
    }
  };
  const baseResult = createAddonResourceToolResult({
    addonId: ADDON_ID,
    version: options.addonVersion,
    resource: deliveryResource,
    widgetUri: deliveryWidgetURI,
    title: project.title,
    modelSummary: {
      project_id: project.id,
      project_dir: project.projectDir,
      active_file: project.activeFile,
      resource_uri: deliveryResourceURI,
      base_resource_uri: deckBaseResourceURI,
      widget_uri: deliveryWidgetURI,
      base_widget_uri: deliveryWidgetURI,
      version_id: versionId,
      cover_image_url: project.coverImageUrl
    },
    effects: [
      ...isImageModeProject(project) ? [] : [createFileEditHookEffect(project, deckBaseResourceURI)],
      createUserChatHookEffect(project, deckBaseResourceURI)
    ],
    text: resultText
  });
  const content = [
    ...resultText ? [{ type: "text", text: resultText }] : [],
    ...mode === "presented" ? [
      {
        type: "resource_link",
        uri: deliveryResourceURI,
        name: project.title,
        title: project.title,
        annotations: { audience: ["user"] }
      }
    ] : []
  ];
  const widgets = mode === "presented" ? [
    {
      widgetUri: deliveryWidgetURI,
      resourceUri: deliveryResourceURI,
      mode: "show",
      ...options.addonVersion ? { version: options.addonVersion } : {}
    }
  ] : [];
  const addonResult = {
    ...baseResult.structuredContent.addon_result,
    ...legacySlides ? {
      attachments: [
        {
          type: "addon_resource",
          resourceUri: deliveryResourceURI,
          title: project.title,
          contentKind: deliveryResource.contentKind,
          icon: deliveryResource.icon,
          viewer: deliveryResource.viewer,
          legacySlides
        }
      ]
    } : {},
    widgets
  };
  return {
    ...baseResult,
    content,
    structuredContent: {
      ...baseResult.structuredContent,
      addon_result: addonResult
    },
    _meta: {
      ...baseResult._meta,
      [MANUS_ADDON_RESULT_SCHEMA]: addonResult
    }
  };
}
function normalizeLegacySlidesForEnvelope(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return;
  }
  const record = input;
  const manifestUrl = record.manifest_url ?? record.manifestUrl;
  if (typeof manifestUrl !== "string" || !manifestUrl) {
    return;
  }
  return {
    manifestUrl,
    title: typeof record.title === "string" ? record.title : "",
    directory: typeof record.directory === "string" ? record.directory : "",
    outline: Array.isArray(record.outline) ? record.outline : [],
    isImageSlides: (record.is_image_slides ?? record.isImageSlides) === true,
    isPptx: (record.is_pptx ?? record.isPptx) === true
  };
}
function authoringSlideLabel(project, id) {
  return isImageModeProject(project) ? id : slidePageFileName(project, id);
}
function renderOutlineTree(project) {
  const byId = new Map(outlineOfProject(project).map((entry) => [String(entry.id), entry]));
  const notesById = notesBySlideId(project);
  const slideIds = slideIdsOfProject(project);
  if (!slideIds.length)
    return "(empty deck)";
  return slideIds.map((id, index) => {
    const entry = byId.get(id);
    const state = entry?.state === SLIDE_STATE_EDITED ? "edited" : "edit_pending";
    const noteTag = notesById.get(id)?.trim() ? " [note]" : "";
    const title = entry?.title ? ` — ${entry.title}` : "";
    return `  ${index + 1}. ${authoringSlideLabel(project, id)} [${state}]${noteTag}${title}`;
  }).join(`
`);
}
function notesBySlideId(project) {
  const notes = new Map;
  const filesByPath = new Map((project.files ?? []).map((file) => [file.path, file]));
  for (const id of slideIdsOfProject(project)) {
    const note = filesByPath.get(slidePageFileName(project, id))?.note;
    if (typeof note === "string")
      notes.set(id, note);
  }
  return notes;
}
function renderNotesOverview(project) {
  const byId = new Map(outlineOfProject(project).map((entry) => [String(entry.id), entry]));
  const notesById = notesBySlideId(project);
  const slideIds = slideIdsOfProject(project);
  if (!slideIds.length)
    return "(empty deck)";
  return slideIds.map((id, index) => {
    const entryTitle = byId.get(id)?.title;
    const title = entryTitle ? ` — ${entryTitle}` : "";
    const note = notesById.get(id)?.trim();
    return `  ${index + 1}. ${id}${title}
     ${note ? note.replace(/\n/g, `
     `) : "(no note)"}`;
  }).join(`
`);
}
function createUserChatHookEffect(project, resourceUri) {
  return {
    type: "agent_hook_register",
    hook: USER_CHAT_SYNC_HOOK_ID,
    resourceUri,
    projectDir: project.projectDir
  };
}
function createFileEditHookEffect(project, resourceUri) {
  return {
    type: "agent_hook_register",
    trigger: "host_file_edit_completed",
    resourceUri,
    projectDir: project.projectDir,
    paths: isPptxModeProject(project) ? ["*.xml"] : ["*.html"],
    handler: {
      mcpServer: SLIDES_MCP_SERVER_ID,
      tool: INSPECT_AFTER_FILE_EDIT_TOOL
    },
    resumeHandler: {
      mcpServer: SLIDES_MCP_SERVER_ID,
      tool: APPLY_FILE_EDIT_HOOK_RESULT_TOOL
    },
    pendingTimeoutMs: 240000
  };
}
function presentedResultText(project, uri, versionId) {
  const target = `project_id=${project.id}${versionId ? `; version_id=${versionId}` : ""}`;
  return `Presented Slides deck "${project.title}" (${target}; ${slideIdsOfProject(project).length} slide(s), all edited). Card sent; do not present again.
DELIVERY CONTRACT (required): include this exact Markdown link once in your final message, never the bare URI:
[${project.title}](${uri})
This card is not a file. Only for an outstanding explicit PDF/PPTX file request (including an editable .pptx file or “export and attach”), call slides/export for ${target} in the requested format and link the returned file separately. Otherwise stop here.`;
}
function authoringResultText(project, mode) {
  const verb = mode === "attached" ? "Attached" : "Created";
  const next = nextPendingSlide(project);
  const nextTitle = next?.title ? ` (${next.title})` : "";
  const nextStep = next ? `Next edit_pending slide: "${authoringSlideLabel(project, next.id)}"${nextTitle}.` : "All slides are already edited.";
  const deckTreeBlock = mode === "attached" ? `Slides:
${renderOutlineTree(project)}

` : "";
  return `${verb} Slides deck "${project.title}" with project_id=${project.id} at ${project.projectDir}. Use this exact project_id for subsequent calls on this deck.

${deckTreeBlock}${nextStep} ${authoringModeText(project)} Guide paths start beside the Slides SKILL.md.`;
}
function authoringModeText(project) {
  if (isPptxModeProject(project)) {
    const canvas = pptxCanvasSize(project);
    return `Canvas: ${canvas.join("x")} px (aspect ratio ${slideAspectRatioOfCanvas(...canvas)}). ` + "This is a pptx deck: author it by following the skill's pptx/authoring.md and pptx/xml-syntax.md.";
  }
  if (isImageModeProject(project)) {
    return "This is an image deck: produce every page with slides/generate_image_slide following the skill's image/authoring.md.";
  }
  return "This is an HTML deck: author it by following the skill's html/authoring.md. " + "Do not write design.xml or `<id>.xml`.";
}
function deliveryGuidance(project) {
  return `After completing all checks, call slides/present with project_id="${project.id}" to deliver the deck once. ` + "If delivery fails validation, fix and recheck before retrying. If uncertain, verify this turn’s result or card; do not resend blindly.";
}
function withURIQueryParam(uri, key, value) {
  const parsed = new URL(uri);
  parsed.searchParams.set(key, String(value));
  return parsed.toString();
}

// mcp/tools/attachSlides.ts
var attachSlidesTool = {
  definition: {
    name: "attach_slides",
    description: "Materialize an existing Slides resource in this runtime and return the project_id required by later deck " + "operations. Attaching one deck does not replace or select any other deck in the session.",
    inputSchema: {
      type: "object",
      properties: {
        resource_uri: { type: "string", description: "Stable manus-resource:// URI for a Slides deck." }
      },
      required: ["resource_uri"]
    }
  },
  async execute({ store, sync, client }, args) {
    const inputResourceURI = String(args?.resource_uri ?? args?.resourceUri ?? "").trim();
    if (!inputResourceURI)
      throw new Error("resource_uri is required");
    const parsed = parseSlidesResourceURI(inputResourceURI);
    const readPayload = await sync.readRemote(parsed.projectId);
    const sourceProject = readPayload?.renderData?.project;
    if (!sourceProject?.id || !Array.isArray(sourceProject.files)) {
      throw new Error("Addon Server did not return a materializable Slides project");
    }
    const title = safeTitle(sourceProject.title ?? readPayload?.resource?.title ?? parsed.title);
    const project = withDerivedOutlineStates({
      id: String(sourceProject.id),
      title,
      resourceUri: withoutURIVersionParam(readPayload.resource_uri ?? readPayload.resource?.resourceUri ?? inputResourceURI),
      widgetUri: withoutURIVersionParam(readPayload.widget_uri ?? readPayload.resource?.viewer?.widgetUri ?? widgetURI(sourceProject.id, title)),
      versionId: versionIDFromPayload(readPayload),
      coverImageUrl: readPayload.resource?.coverImage?.url ?? readPayload.resource?.coverImageUrl,
      projectDir: store.projectDirectory(String(sourceProject.id)),
      activeFile: String(sourceProject.activeFile || `${STARTER_SLIDE_ID}.html`),
      files: normalizeProjectFiles(sourceProject.files),
      scaffolds: Array.isArray(sourceProject.scaffolds) ? sourceProject.scaffolds.map(String) : [],
      viewState: sourceProject.viewState ?? { mode: "preview", zoom: 1 },
      createdAt: sourceProject.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    store.writeProjectFiles(project);
    store.cache(project);
    const boundTemplate = templateOfProject(project);
    let templateAppendText = "";
    if (boundTemplate) {
      await fetchTemplateDetail(client, boundTemplate.id, deckGenerateMode(project)).then(async (detail) => {
        if (detail.generateMode !== "image") {
          templateAppendText = attachTemplateGuidelines(detail.generateMode);
        }
        const materialized = await materializeTemplateAssets(store, project, detail);
        materializeTemplatePages(store, project, detail);
        if (detail.generateMode === "image") {
          templateAppendText = imageTemplateReferenceText(detail, materialized.referenceImagePath);
        }
      }).catch((error) => {
        console.warn(`Slides attach: template assets for "${boundTemplate.id}" could not be re-materialized on project ${project.id}:`, error instanceof Error ? error.message : error);
      });
    }
    const backfill = backfillProjectAssets(assetMapFromViewState(project.viewState), assetUrlsFromPayload(readPayload?.assetUrls, client.endpoint), store.workspaceRoot).catch(() => {
      return;
    });
    await Promise.race([sync.trackBackground(backfill), budgetElapsed(ATTACH_BACKFILL_BUDGET_MS)]);
    sync.seedFromAttach(project, versionIDFromPayload(readPayload));
    const registration = {
      ok: true,
      addon_id: "manus-slides",
      resource_uri: project.resourceUri,
      widget_uri: project.widgetUri,
      resource: readPayload.resource,
      descriptor: readPayload.descriptor,
      renderData: readPayload.renderData,
      version: readPayload.version
    };
    const hasNotes = Array.from(notesBySlideId(project).values()).some((note) => note.trim());
    const extraText = [
      templateAppendText,
      hasNotes ? `Current speaker notes:
${renderNotesOverview(project)}` : ""
    ].filter(Boolean).join(`

`);
    return createSlidesResourceResult(project, registration, "attached", {
      addonVersion: client?.addonVersion?.(),
      ...extraText ? { extraText } : {}
    });
  }
};
var ATTACH_BACKFILL_BUDGET_MS = 60000;
function budgetElapsed(ms) {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    timer.unref?.();
  });
}

// mcp/tools/captureScreenshot.ts
import path13 from "node:path";
var captureScreenshotTool = {
  visible: false,
  definition: {
    name: "capture_screenshot",
    description: "Capture an HTML-mode Slides deck identified by required project_id with the host browser for visual QA. " + "Image-mode decks intentionally skip this QA step and must be presented directly after generation.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "string",
          minLength: 1,
          description: "Required exact deck id returned by slides/init_slides or slides/attach_slides."
        },
        file_path: { type: "string", description: "Project-relative HTML file path. Defaults to this deck's active file." },
        slide_number: { type: "number", description: "1-based slide number for a clean deck capture." },
        width: { type: "number", description: "Viewport width." },
        height: { type: "number", description: "Viewport height." },
        full_page: { type: "boolean", description: "Capture the full page. Defaults to true." },
        delay_ms: { type: "number", description: "Delay before capture in milliseconds." }
      },
      required: ["project_id"]
    }
  },
  async execute(context, args) {
    const { store, sync } = context;
    const project = store.requireProject(args);
    if (isImageModeProject(project)) {
      throw new Error(`Image deck "${project.id}" skips screenshot QA. Generate every page with slides/generate_image_slide. ${deliveryGuidance(project)}`);
    }
    if (isPptxModeProject(project)) {
      throw new Error(`PPTX deck "${project.id}" does not support slides/capture_screenshot. Author every page as manus-pptx XML. ` + deliveryGuidance(project));
    }
    const slideNumber = optionalPositiveInteger(args?.slide_number ?? args?.slideNumber, "slide_number");
    const fileFromSlideNumber = slideNumber ? slidePathForNumber(project, slideNumber) : undefined;
    if (slideNumber && !fileFromSlideNumber) {
      throw new Error(`slide_number ${slideNumber} is out of range: the deck has ${slideIdsOfProject(project).length} slide(s). ` + "Capture an existing slide number, or add the slide first before screenshotting it.");
    }
    const relativePath = safeProjectRelativePath(args?.file_path ?? args?.filePath ?? fileFromSlideNumber, project.activeFile || "cover.html");
    if (!/\.html?$/i.test(relativePath))
      throw new Error("slides/capture_screenshot requires an HTML file");
    if (!store.contentFileExists(project, relativePath)) {
      throw new Error(`Screenshot target does not exist: ${path13.join(project.projectDir, relativePath)}`);
    }
    const result = await captureHTMLScreenshot({
      htmlPath: path13.join(project.projectDir, relativePath),
      screenshotDir: path13.join(project.projectDir, "screenshots"),
      width: args?.width,
      height: args?.height,
      fullPage: args?.full_page ?? args?.fullPage,
      delayMs: args?.delay_ms ?? args?.delayMs
    });
    const coverImage = {
      data: result.imageBase64,
      mimeType: "image/png",
      fileName: path13.basename(result.screenshotPath),
      slideNumber: result.deck?.activeSlideNumber ?? slideNumber ?? 1,
      width: result.capture.width,
      height: result.capture.height
    };
    let coverUpdate;
    const file = store.readProjectFile(project, relativePath);
    if (file) {
      project.files = mergeFiles(project.files, [file]);
      project.activeFile = file.path;
      project.updatedAt = new Date().toISOString();
      store.cache(project);
      store.writeProjectConfig(project);
      try {
        const payload = await sync.submitVersion(project, file, coverImage);
        coverUpdate = {
          ok: true,
          coverImageUrl: payload?.resource?.coverImage?.url ?? payload?.resource?.coverImageUrl ?? project.coverImageUrl,
          versionId: versionIDFromPayload(payload) ?? project.versionId
        };
      } catch (error) {
        coverUpdate = { ok: false, error: String(error instanceof Error ? error.message : error) };
      }
    }
    return createScreenshotResult({ project, result, coverUpdate });
  }
};
function createScreenshotResult(input) {
  const { project, result, coverUpdate } = input;
  return {
    content: [
      {
        type: "text",
        text: [
          `Deck project_id: ${project.id}`,
          `Captured screenshot for ${result.htmlPath}`,
          `Screenshot file: ${result.screenshotPath}`,
          `Viewport: ${result.viewport.width}x${result.viewport.height}`,
          `Document: ${result.document.width}x${result.document.height}`,
          `Captured: ${result.capture.width}x${result.capture.height}${result.truncated ? " (height capped)" : ""}`,
          result.deck ? `Deck slide: ${result.deck.activeSlideNumber} / ${result.deck.totalSlides}${result.deck.cleanCapture ? " (clean capture)" : ""}` : "",
          coverUpdate?.coverImageUrl ? `Cover image: ${coverUpdate.coverImageUrl}` : "",
          coverUpdate?.error ? `Cover image update failed: ${coverUpdate.error}` : ""
        ].filter(Boolean).join(`
`)
      },
      {
        type: "image",
        data: result.imageBase64,
        mimeType: "image/png",
        name: path13.basename(result.screenshotPath),
        uri: result.screenshotPath
      }
    ],
    structuredContent: {
      project_id: project.id,
      resource_uri: project.resourceUri,
      html_path: result.htmlPath,
      screenshot_path: result.screenshotPath,
      viewport: result.viewport,
      document: result.document,
      capture: result.capture,
      truncated: result.truncated,
      deck: result.deck,
      cover_image_url: coverUpdate?.coverImageUrl,
      cover_update: coverUpdate
    }
  };
}

// mcp/tools/editSlide.ts
var editSlideTool = {
  visible: false,
  definition: {
    name: "edit_slide",
    description: "Write the complete self-contained HTML for one slide in the deck identified by required project_id and mark it edited. The widget updates live. Follow the HTML authoring rules in the slides skill.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "string",
          minLength: 1,
          description: "Required exact deck id returned by slides/init_slides or slides/attach_slides."
        },
        slide_id: { type: "string", pattern: "^[a-z0-9_]+$", description: "Target slide id. Provide this OR slide_number." },
        slide_number: {
          type: "integer",
          minimum: 1,
          description: "1-based slide number in deck order. Provide this OR slide_id."
        },
        content_thinking: {
          type: "string",
          minLength: 1,
          description: "Detailed reasoning covering design approach, deck continuity, layout, key content, canvas-fit checks, and technical constraints."
        },
        text_html_code: { type: "string", minLength: 1, description: "The complete self-contained slide HTML document." }
      },
      required: ["project_id", "content_thinking", "text_html_code"],
      anyOf: [{ required: ["slide_id"] }, { required: ["slide_number"] }]
    }
  },
  async execute({ store, sync }, args) {
    const project = store.requireProject(args);
    requireHTMLMode(project);
    const contentThinking = String(args?.content_thinking ?? args?.contentThinking ?? "").trim();
    if (!contentThinking) {
      throw new Error("content_thinking is required: state your design reasoning before writing the slide HTML.");
    }
    const html = args?.text_html_code ?? args?.textHtmlCode ?? args?.html;
    if (typeof html !== "string" || !html.trim()) {
      throw new Error("text_html_code is required: provide the full self-contained slide HTML.");
    }
    const slideId = resolveSlideId(project, args);
    if (!slideId) {
      throw new Error(`Unknown slide. The deck has ${slideIdsOfProject(project).length} slide(s): ` + `${slideIdsOfProject(project).join(", ") || "(none)"}. ` + "Pass an existing slide_id or 1-based slide_number, or add the slide first with slides/organize_slides.");
    }
    const relativePath = `${slideId}.html`;
    store.writeContentFile(project, relativePath, html);
    project.files = mergeFiles(project.files, [
      {
        path: relativePath,
        mimeType: "text/html",
        title: relativePath,
        content: repairHTMLSnapshot(html)
      }
    ]);
    project.activeFile = relativePath;
    project.viewState = {
      ...project.viewState,
      outline: outlineOfProject(project).map((entry) => String(entry.id) === slideId ? { ...entry, state: SLIDE_STATE_EDITED } : entry)
    };
    await sync.push(project);
    return createEditSlideResult(project, slideId);
  }
};
function createEditSlideResult(project, slideId) {
  const next = nextPendingSlide(project);
  const outline = outlineOfProject(project);
  const text = next ? `Edited slide "${slideId}.html". Next, edit the still-pending slide "${next.id}.html"` + `${next.title ? ` (${next.title})` : ""} with slides/edit_slide and project_id="${project.id}".

` + `Deck project_id: ${project.id}
Deck:
${renderOutlineTree(project)}` : `Edited slide "${slideId}.html". All slides are edited. ${deliveryGuidance(project)}

Deck project_id: ${project.id}
Deck:
${renderOutlineTree(project)}`;
  return {
    content: [{ type: "text", text }],
    structuredContent: {
      project_id: project.id,
      slide_id: slideId,
      state: SLIDE_STATE_EDITED,
      next_pending: next?.id,
      slide_ids: slideIdsOfProject(project),
      outline
    }
  };
}

// mcp/tools/exportSlides.ts
import fs7 from "node:fs/promises";
import path14 from "node:path";
var EXPORT_DOWNLOAD_TIMEOUT_MS = 120000;
var exportSlidesTool = {
  definition: {
    name: "export",
    description: "Call ONLY when the user has explicitly asked in this task for a downloadable PDF/PPTX file that has not been " + "delivered yet, including a request made before clarifying questions or an interruption. " + 'generate_mode "pptx", a Slides scene parameter such as {"mode":"pptx"}, or a file exported in an earlier turn ' + "is NOT such a request; by default deliver only the manus-resource:// link from slides/present. " + "An explicit request for an editable .pptx file or to export and attach counts. Export does not make image-mode text or charts " + "individually editable; resolve that content requirement with the user before authoring, not by exporting. Use the delivered project_id " + "and version_id when given; otherwise exports the current version. Link the returned absolute path. If " + '"in_progress", conversion continues server-side — retry the same call after ~30s (resumes from cache).',
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "string",
          minLength: 1,
          description: "Required exact deck id returned by slides/init_slides or slides/attach_slides."
        },
        format: {
          type: "string",
          enum: ["pdf", "pptx"],
          description: "Target export format."
        },
        version_id: {
          type: "string",
          description: "Optional historical version id. Defaults to the current version."
        },
        output_dir: {
          type: "string",
          description: "Optional absolute output directory under the Slides project root. Defaults to that root."
        }
      },
      required: ["project_id", "format"]
    }
  },
  async execute({ store, client }, args) {
    const project = store.requireProject(args);
    const format = normalizeFormat(args?.format);
    const versionId = optionalString(args?.version_id ?? args?.versionId);
    const outputDir = resolveOutputDir(args?.output_dir ?? args?.outputDir, store.projectRoot);
    let payload;
    try {
      payload = await client.exportDeck({ projectId: project.id, format, ...versionId ? { versionId } : {} });
    } catch (error) {
      throw translateExportError(error);
    }
    if (payload?.status === "converting") {
      return {
        content: [
          {
            type: "text",
            text: "Still converting server-side — retry the same slides/export call in ~30s (do not repeat slides/present)."
          }
        ],
        structuredContent: {
          status: "in_progress",
          project_id: project.id,
          format,
          ...versionId ? { version_id: versionId } : {}
        }
      };
    }
    if (payload?.status !== "ready" || !payload?.downloadUrl) {
      throw new Error(`Unexpected export response (status=${String(payload?.status ?? "unknown")}). Retry the same slides/export call.`);
    }
    const fileName = sanitizeFileName(String(payload.fileName ?? ""), `${project.id}.${format}`);
    const filePath = path14.join(outputDir, fileName);
    await fs7.mkdir(outputDir, { recursive: true });
    const response = await fetch(String(payload.downloadUrl), {
      signal: AbortSignal.timeout(EXPORT_DOWNLOAD_TIMEOUT_MS),
      redirect: "follow"
    });
    if (!response.ok) {
      throw new Error(`Download failed (HTTP ${response.status}). Retry the same slides/export call for a fresh link.`);
    }
    await fs7.writeFile(filePath, Buffer.from(await response.arrayBuffer()));
    return {
      content: [{ type: "text", text: `Exported: ${filePath}
Link this file separately in the final message. Do not resend the card.` }],
      structuredContent: {
        status: "ready",
        project_id: project.id,
        format,
        file_path: filePath,
        file_name: fileName,
        ...payload.versionId ? { version_id: String(payload.versionId) } : {}
      }
    };
  }
};
function translateExportError(error) {
  const message = error instanceof Error ? error.message : "";
  if (message.includes("request timed out")) {
    return new Error("Export request timed out but conversion continues server-side. Retry the same slides/export call in ~30s.");
  }
  if (message.includes("returned HTTP 401")) {
    return new Error("Export credentials rotated. Retry the same slides/export call.");
  }
  if (message.includes("returned HTTP 404")) {
    return new Error("Deck not found on the Slides server. Present the deck first, or it may have been deleted.");
  }
  return error;
}
function normalizeFormat(raw) {
  const format = String(raw ?? "").trim().toLowerCase();
  if (format === "ppt" || format === "pptx")
    return "pptx";
  if (format === "pdf")
    return "pdf";
  throw new Error(`Unsupported format "${String(raw ?? "")}"; use "pdf" or "pptx".`);
}
function optionalString(raw) {
  const value = String(raw ?? "").trim();
  return value ? value : undefined;
}
function resolveOutputDir(raw, defaultOutputDir) {
  const projectRoot = path14.resolve(defaultOutputDir);
  const value = String(raw ?? "").trim();
  if (!value)
    return projectRoot;
  if (!path14.isAbsolute(value)) {
    throw new Error(`output_dir must be an absolute path, got "${value}".`);
  }
  const outputDir = path14.resolve(value);
  const relative = path14.relative(projectRoot, outputDir);
  if (relative === ".." || relative.startsWith(`..${path14.sep}`) || path14.isAbsolute(relative)) {
    throw new Error(`output_dir must be inside the Slides project root "${projectRoot}".`);
  }
  return outputDir;
}
function sanitizeFileName(raw, fallback) {
  const base = path14.basename(raw.trim()).replace(/[\s()[\]]+/g, "_");
  return base && base !== "." && base !== ".." ? base : fallback;
}

// mcp/tools/initSlides.ts
import path15 from "node:path";

// schema/src/validation/slideXmlParser.ts
var NAMED_ENTITIES = Object.assign(Object.create(null), {
  lt: "<",
  gt: ">",
  amp: "&",
  quot: '"',
  apos: "'",
  nbsp: " "
});
function decodeXmlEntities(text, errors) {
  return text.replace(/&(#[0-9a-zA-Z]+|[a-zA-Z][a-zA-Z0-9]*);/g, (match, body) => {
    if (body.startsWith("#")) {
      const hex = body.startsWith("#x");
      const digits = body.slice(hex ? 2 : 1);
      if (!(hex ? /^[0-9a-fA-F]+$/ : /^[0-9]+$/).test(digits)) {
        errors?.push(`Invalid numeric character reference "&${body};"`);
        return match;
      }
      const code = Number.parseInt(digits, hex ? 16 : 10);
      if (code >= 0 && code <= 1114111)
        return String.fromCodePoint(code);
      errors?.push(`Invalid numeric character reference "&${body};"`);
      return match;
    }
    const named = NAMED_ENTITIES[body];
    if (named === undefined) {
      errors?.push(`Unknown XML entity "&${body};" — only &lt; &gt; &amp; &quot; &apos; &nbsp; are supported; ` + "write the character directly (e.g. — … ©) or use a numeric reference (e.g. &#8212;)");
      return match;
    }
    return named;
  });
}
function recoverOverEscapedSlideXml(xml) {
  if (!xml.includes("&lt;"))
    return xml;
  if (parseXml(xml).root)
    return xml;
  const decoded = decodeXmlEntities(xml);
  if (decoded === xml)
    return xml;
  return parseXml(decoded).root ? decoded : xml;
}
function truncateForError(text, max = 40) {
  const collapsed = text.replace(/\s+/g, " ").trim();
  return collapsed.length > max ? `${collapsed.slice(0, max)}…` : collapsed;
}
function scanOpenTag(src, start, errors) {
  let i = start + 1;
  const nameMatch = /^[A-Za-z][\w-]*/.exec(src.slice(i));
  if (!nameMatch) {
    errors.push(`Malformed tag near "${truncateForError(src.slice(start, start + 24))}"`);
    return null;
  }
  const tag = nameMatch[0];
  i += tag.length;
  const attrs = {};
  const rawAttrs = {};
  while (true) {
    while (i < src.length && /\s/.test(src[i]))
      i++;
    if (i >= src.length) {
      errors.push(`Unterminated <${tag}> tag`);
      return null;
    }
    if (src[i] === "/") {
      if (src[i + 1] === ">") {
        return { tag, attrs, rawAttrs, selfClosing: true, end: i + 2 };
      }
      errors.push(`Malformed <${tag}> tag: unexpected "/"`);
      return null;
    }
    if (src[i] === ">") {
      return { tag, attrs, rawAttrs, selfClosing: false, end: i + 1 };
    }
    const attrMatch = /^[A-Za-z][\w-]*/.exec(src.slice(i));
    if (!attrMatch) {
      errors.push(`Malformed attribute in <${tag}> near "${truncateForError(src.slice(i, i + 24))}"`);
      return null;
    }
    const attrName = attrMatch[0];
    i += attrName.length;
    while (i < src.length && /\s/.test(src[i]))
      i++;
    if (src[i] !== "=") {
      errors.push(`<${tag}> attribute "${attrName}" must have a quoted value (attr="value")`);
      return null;
    }
    i++;
    while (i < src.length && /\s/.test(src[i]))
      i++;
    const quote = src[i];
    if (quote !== '"' && quote !== "'") {
      errors.push(`<${tag}> attribute "${attrName}" value must be quoted`);
      return null;
    }
    const closeIdx = src.indexOf(quote, i + 1);
    if (closeIdx === -1) {
      errors.push(`<${tag}> attribute "${attrName}" has an unterminated quote`);
      return null;
    }
    if (attrName in attrs) {
      errors.push(`<${tag}> has duplicate attribute "${attrName}"`);
    }
    rawAttrs[attrName] = src.slice(i + 1, closeIdx);
    attrs[attrName] = decodeXmlEntities(rawAttrs[attrName], errors);
    i = closeIdx + 1;
  }
}
function stripCompleteXmlComments(source) {
  const parts = [];
  let offset = 0;
  while (offset < source.length) {
    const start = source.indexOf("<!--", offset);
    if (start < 0)
      break;
    const end = source.indexOf("-->", start + 4);
    if (end < 0)
      break;
    parts.push(source.slice(offset, start));
    offset = end + 3;
  }
  if (!offset)
    return source;
  parts.push(source.slice(offset));
  return parts.join("");
}
function parseXml(source) {
  const errors = [];
  let src = stripCompleteXmlComments(source);
  if (src.includes("<!--")) {
    errors.push("Unterminated XML comment (<!-- without -->)");
    return { root: null, errors };
  }
  src = src.replace(/^\s*<\?xml[^>]*\?>/i, "");
  const stack = [];
  let root = null;
  let i = 0;
  while (i < src.length) {
    if (src[i] !== "<") {
      const nextTag = src.indexOf("<", i);
      const rawText = src.slice(i, nextTag === -1 ? undefined : nextTag);
      const parent = stack[stack.length - 1];
      if (parent) {
        if (rawText.trim() !== "") {
          parent.children.push({ type: "text", text: decodeXmlEntities(rawText, errors) });
        }
      } else if (rawText.trim() !== "") {
        errors.push(`Unexpected content outside the root element: "${truncateForError(rawText)}"`);
      }
      if (nextTag === -1)
        break;
      i = nextTag;
      continue;
    }
    if (src.startsWith("</", i)) {
      const closeMatch = /^<\/\s*([A-Za-z][\w-]*)\s*>/.exec(src.slice(i));
      if (!closeMatch) {
        errors.push(`Malformed closing tag near "${truncateForError(src.slice(i, i + 24))}"`);
        return { root, errors };
      }
      const closingTag = closeMatch[1];
      const current = stack.pop();
      if (!current) {
        errors.push(`Unexpected closing tag </${closingTag}> with no open element`);
        return { root, errors };
      }
      if (current.tag !== closingTag) {
        errors.push(`Mismatched closing tag: expected </${current.tag}> but found </${closingTag}>`);
        return { root, errors };
      }
      i += closeMatch[0].length;
      continue;
    }
    const open = scanOpenTag(src, i, errors);
    if (!open)
      return { root, errors };
    const node = {
      type: "element",
      tag: open.tag,
      attrs: open.attrs,
      rawAttrs: open.rawAttrs,
      children: []
    };
    const parent = stack[stack.length - 1];
    if (parent) {
      parent.children.push(node);
    } else if (root === null) {
      root = node;
    } else {
      errors.push(`Multiple root elements: unexpected <${open.tag}> after </${root.tag}>`);
      return { root, errors };
    }
    if (!open.selfClosing) {
      stack.push(node);
    }
    i = open.end;
  }
  if (stack.length > 0) {
    errors.push(`Unclosed element <${stack[stack.length - 1].tag}> — missing closing tag`);
  }
  if (root === null && errors.length === 0) {
    errors.push("Document contains no XML element");
  }
  return { root, errors };
}
// schema/src/validation/canvasBounds.ts
var LINE_SHAPE_TYPES = new Set(["line", "elbow", "curve"]);
var TOLERANCE_PX = 0.5;
function findPptxCanvasOverflows(xml, canvas) {
  const { root } = parseXml(xml);
  if (!root)
    return [];
  const [canvasWidth, canvasHeight] = canvas;
  const overflows = [];
  const visit = (node) => {
    const box = elementBox(node);
    if (box && (box.left < -TOLERANCE_PX || box.top < -TOLERANCE_PX || box.right > canvasWidth + TOLERANCE_PX || box.bottom > canvasHeight + TOLERANCE_PX)) {
      overflows.push({ ...node.attrs.id ? { id: node.attrs.id } : {}, tag: node.tag, box });
    }
    for (const child of node.children) {
      if (child.type === "element")
        visit(child);
    }
  };
  visit(root);
  return overflows;
}
function elementBox(node) {
  const x = numberAttr(node, "x");
  const y = numberAttr(node, "y");
  const width = numberAttr(node, "width");
  const height = numberAttr(node, "height");
  if (x === undefined || y === undefined || width === undefined || height === undefined)
    return;
  const rotation = numberAttr(node, "rotation");
  if (rotation !== undefined && rotation % 360 !== 0)
    return;
  const isLine = node.tag === "shape" && LINE_SHAPE_TYPES.has(node.attrs.type ?? "");
  if (!isLine && (width < 0 || height < 0))
    return;
  return {
    left: Math.min(x, x + width),
    top: Math.min(y, y + height),
    right: Math.max(x, x + width),
    bottom: Math.max(y, y + height)
  };
}
function numberAttr(node, name) {
  const raw = node.attrs[name];
  if (raw === undefined || raw.trim() === "")
    return;
  const value = Number(raw);
  return Number.isFinite(value) ? value : undefined;
}
// schema/src/validation/designValidator.ts
var CODE_FENCE_OPEN_REGEX = /^```(?:xml|yaml|yml)?\s*/i;
var CODE_FENCE_CLOSE_REGEX = /```$/;
var SIZE_TAG_REGEX = /<size\b[^>]*(?:\/>|>\s*<\/size>)/i;
var VARIABLE_NAME_REGEX = /^[a-z][a-z0-9_-]*$/;
var HEX_COLOR_REGEX = /^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$/;
var LANGUAGE_TAG_REGEX = /^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/;
var ARABIC_LANGUAGE_TAG_REGEX = /^ar(?:-|$)/i;
var RESERVED_NAMES = new Set(["none", "true", "false"]);
function truncateForError2(text, max = 40) {
  return text.length > max ? `${text.slice(0, max)}…` : text;
}
function scanTag(src, start, errors) {
  let i = start + 1;
  const nameMatch = /^[A-Za-z][\w-]*/.exec(src.slice(i));
  if (!nameMatch) {
    errors.push(`Malformed tag near "${truncateForError2(src.slice(start, start + 20))}"`);
    return null;
  }
  const name = nameMatch[0];
  i += name.length;
  const attrs = {};
  while (true) {
    while (i < src.length && /\s/.test(src[i]))
      i++;
    if (i >= src.length) {
      errors.push(`Unterminated <${name}> tag`);
      return null;
    }
    if (src[i] === "/") {
      if (src[i + 1] === ">") {
        return { name, attrs, selfClosing: true, end: i + 2 };
      }
      errors.push(`Malformed <${name}> tag: unexpected "/"`);
      return null;
    }
    if (src[i] === ">") {
      return { name, attrs, selfClosing: false, end: i + 1 };
    }
    const attrMatch = /^[A-Za-z][\w-]*/.exec(src.slice(i));
    if (!attrMatch) {
      errors.push(`Malformed attribute in <${name}> near "${truncateForError2(src.slice(i, i + 20))}"`);
      return null;
    }
    const attrName = attrMatch[0];
    i += attrName.length;
    while (i < src.length && /\s/.test(src[i]))
      i++;
    if (src[i] !== "=") {
      errors.push(`<${name}> attribute "${attrName}" must have a quoted value (attr="value")`);
      return null;
    }
    i++;
    while (i < src.length && /\s/.test(src[i]))
      i++;
    const quote = src[i];
    if (quote !== '"' && quote !== "'") {
      errors.push(`<${name}> attribute "${attrName}" value must be quoted`);
      return null;
    }
    const closeIdx = src.indexOf(quote, i + 1);
    if (closeIdx === -1) {
      errors.push(`<${name}> attribute "${attrName}" has an unterminated quote`);
      return null;
    }
    if (attrName in attrs) {
      errors.push(`<${name}> has duplicate attribute "${attrName}"`);
    }
    attrs[attrName] = src.slice(i + 1, closeIdx);
    i = closeIdx + 1;
  }
}
function parseDesignDocument(xml) {
  const errors = [];
  const elements = [];
  let src = stripCompleteXmlComments(xml);
  if (src.includes("<!--")) {
    errors.push("Unterminated XML comment (<!-- without -->)");
    return { elements, errors };
  }
  src = src.replace(/^\s*<\?xml[^>]*\?>/i, "").trim();
  if (!src.startsWith("<design")) {
    errors.push("design.xml must contain exactly one <design> root element");
    return { elements, errors };
  }
  const root = scanTag(src, 0, errors);
  if (!root)
    return { elements, errors };
  if (root.name !== "design") {
    errors.push("design.xml must contain exactly one <design> root element");
    return { elements, errors };
  }
  validateAllowedAttrs(root, "<design>", ["dir", "lang"], errors);
  const direction = root.attrs.dir;
  const language = root.attrs.lang;
  if (direction !== undefined && direction !== "ltr" && direction !== "rtl") {
    errors.push(`<design>: dir "${direction}" is not supported (allowed: ltr, rtl)`);
  }
  if (language !== undefined && !LANGUAGE_TAG_REGEX.test(language)) {
    errors.push(`<design>: lang "${language}" must be a BCP 47 language tag`);
  }
  if (direction === "rtl" && !ARABIC_LANGUAGE_TAG_REGEX.test(language ?? "")) {
    errors.push('<design>: dir "rtl" requires lang="ar" or an Arabic language subtag');
  }
  if (root.selfClosing) {
    errors.push("<design> must not be self-closing");
    return { elements, errors };
  }
  if (!src.endsWith("</design>")) {
    errors.push("design.xml must end with </design> — no content is allowed after the root element");
    return { elements, errors };
  }
  const inner = src.slice(root.end, src.length - "</design>".length);
  let i = 0;
  while (i < inner.length) {
    const ch = inner[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch !== "<") {
      const nextTag = inner.indexOf("<", i);
      const text = inner.slice(i, nextTag === -1 ? undefined : nextTag).trim();
      errors.push(`Unexpected text content inside <design>: "${truncateForError2(text)}"`);
      if (nextTag === -1)
        break;
      i = nextTag;
      continue;
    }
    if (inner.startsWith("</", i)) {
      errors.push(`Unexpected closing tag inside <design> near "${truncateForError2(inner.slice(i, i + 20))}"`);
      break;
    }
    const tag = scanTag(inner, i, errors);
    if (!tag)
      break;
    i = tag.end;
    if (!tag.selfClosing) {
      const closeToken = `</${tag.name}>`;
      let j = i;
      while (j < inner.length && /\s/.test(inner[j]))
        j++;
      if (!inner.startsWith(closeToken, j)) {
        errors.push(`<${tag.name}> must be self-closing (<${tag.name} .../>) or immediately closed — child content is not allowed`);
        break;
      }
      i = j + closeToken.length;
    }
    elements.push({ name: tag.name, attrs: tag.attrs });
  }
  return { elements, errors };
}
function validateAllowedAttrs(el, label, allowed, errors) {
  for (const key of Object.keys(el.attrs)) {
    if (!allowed.includes(key)) {
      errors.push(`${label}: attribute "${key}" is not supported (allowed: ${allowed.join(", ")})`);
    }
  }
}
function validatePositiveNumber(el, label, attr, errors) {
  const raw = el.attrs[attr];
  if (raw === undefined) {
    errors.push(`${label}: attribute "${attr}" is required`);
    return;
  }
  if (!/^\d+(\.\d+)?$/.test(raw)) {
    errors.push(`${label}: attribute "${attr}" must be a positive number in px (got "${raw}")`);
    return;
  }
  const value = Number(raw);
  if (!Number.isFinite(value) || value <= 0) {
    errors.push(`${label}: attribute "${attr}" must be a positive number in px (got "${raw}")`);
  }
}
function validateVariableName(el, label, seen, errors) {
  const name = el.attrs.name;
  if (name === undefined) {
    errors.push(`${label}: attribute "name" is required`);
    return;
  }
  if (!VARIABLE_NAME_REGEX.test(name)) {
    errors.push(`${label}: name "${name}" must match [a-z][a-z0-9_-]* (lowercase letters, digits, underscores, hyphens)`);
    return;
  }
  if (RESERVED_NAMES.has(name)) {
    errors.push(`${label}: name "${name}" is a reserved word (none/true/false) and cannot be used`);
    return;
  }
  if (seen.has(name)) {
    errors.push(`${label}: duplicate name "${name}"`);
    return;
  }
  seen.add(name);
}
function validateDesignXml(xml) {
  const { elements, errors } = parseDesignDocument(xml);
  let sizeCount = 0;
  let colorCount = 0;
  let fontCount = 0;
  const colorNames = new Set;
  const fontNames = new Set;
  elements.forEach((el, index) => {
    const label = `<${el.name}> #${index + 1}`;
    switch (el.name) {
      case "size": {
        sizeCount++;
        validateAllowedAttrs(el, label, ["width", "height"], errors);
        validatePositiveNumber(el, label, "width", errors);
        validatePositiveNumber(el, label, "height", errors);
        break;
      }
      case "color": {
        colorCount++;
        validateAllowedAttrs(el, label, ["name", "value"], errors);
        validateVariableName(el, label, colorNames, errors);
        const value = el.attrs.value;
        if (value === undefined) {
          errors.push(`${label}: attribute "value" is required`);
        } else if (!HEX_COLOR_REGEX.test(value)) {
          errors.push(`${label}: value "${value}" must be a hex literal #RRGGBB or #RRGGBBAA`);
        }
        break;
      }
      case "font": {
        fontCount++;
        validateAllowedAttrs(el, label, ["name", "family", "size"], errors);
        validateVariableName(el, label, fontNames, errors);
        const family = el.attrs.family;
        if (family === undefined || family.trim() === "") {
          errors.push(`${label}: attribute "family" is required and must be a single Google Fonts name`);
        } else if (family.includes(",")) {
          errors.push(`${label}: family "${family}" must be a single Google Fonts name — comma-separated fallback lists are not supported`);
        }
        validatePositiveNumber(el, label, "size", errors);
        break;
      }
      default:
        errors.push(`${label} is not a supported design element (allowed: size, color, font)`);
    }
  });
  if (errors.length === 0) {
    if (sizeCount === 0)
      errors.push("<design> must define exactly one <size> element");
    if (sizeCount > 1)
      errors.push(`<design> must define exactly one <size> element (found ${sizeCount})`);
    if (colorCount === 0)
      errors.push("<design> must define at least one <color> variable");
    if (fontCount === 0)
      errors.push("<design> must define at least one <font> variable");
  }
  return errors;
}
function projectPptxDesignSize(xml, size) {
  let cleaned = stripCompleteXmlComments(xml).trim();
  if (size) {
    const sizeTag = `<size width="${size[0]}" height="${size[1]}"></size>`;
    if (SIZE_TAG_REGEX.test(cleaned)) {
      cleaned = cleaned.replace(SIZE_TAG_REGEX, sizeTag);
    } else {
      const designOpenTag = cleaned.match(/<design\b[^>]*>/i);
      if (designOpenTag?.index !== undefined) {
        const insertAt = designOpenTag.index + designOpenTag[0].length;
        cleaned = `${cleaned.slice(0, insertAt)}
  ${sizeTag}${cleaned.slice(insertAt)}`;
      }
    }
  }
  return cleaned;
}
function normalizePptxDesignXml(text, size) {
  const unfenced = text.trim().replace(CODE_FENCE_OPEN_REGEX, "").replace(CODE_FENCE_CLOSE_REGEX, "").trim();
  const cleaned = projectPptxDesignSize(recoverOverEscapedSlideXml(unfenced), size);
  const errors = validateDesignXml(cleaned);
  if (errors.length > 0) {
    throw new Error(errors.join(`
`));
  }
  return cleaned;
}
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
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object, key, getter) {
  let value = undefined;
  Object.defineProperty(object, key, {
    get() {
      if (value === EVALUATING) {
        return;
      }
      if (value === undefined) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object, key, {
        value: v
      });
    },
    configurable: true
  });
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
function isObject(data) {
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
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === undefined)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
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
function clone(inst, def, params) {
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
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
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
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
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
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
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
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge(a, b) {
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
  return clone(a, def);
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
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape, checks: [] }));
}
function required(Class, schema, mask) {
  const selected = mask ? new Set(maskedKeys(schema, mask)) : undefined;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => selected && !selected.has(key) ? value : new Class({ type: "nonoptional", innerType: value }));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));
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
var NEVER = /* @__PURE__ */ Object.freeze({
  status: "aborted"
});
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
var _null = /^null$/i;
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
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null;
  inst._zod.values = new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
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
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  const memo = globalConfig.memoizer;
  memo?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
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
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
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
function discriminatorMap(def) {
  const map = new Map;
  for (const option of def.options) {
    const values = option._zod.propValues?.[def.discriminator];
    if (!values || values.size === 0)
      throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
    for (const value of values) {
      if (map.has(value)) {
        if (value !== undefined)
          throw new Error(`Duplicate discriminator value "${String(value)}"`);
        map.set(value, null);
      } else {
        map.set(value, option);
      }
    }
  }
  return map;
}
var $ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
  def.inclusive = false;
  $ZodUnion.init(inst, def);
  const _super = inst._zod.parse;
  defineLazyInternal(inst, "propValues", (zod) => {
    const propValues = {};
    let undefinedCount = 0;
    for (const option of zod.def.options) {
      const pv = option._zod.propValues;
      if (!pv || Object.keys(pv).length === 0)
        throw new Error(`Invalid discriminated union option at index "${zod.def.options.indexOf(option)}"`);
      if (pv[zod.def.discriminator]?.has(undefined))
        undefinedCount++;
      for (const [k, v] of Object.entries(pv)) {
        if (!Object.prototype.hasOwnProperty.call(propValues, k)) {
          assignProp(propValues, k, new Set);
        }
        for (const val of v) {
          propValues[k].add(val);
        }
      }
    }
    if (!zod.def.unionFallback && undefinedCount > 1)
      propValues[zod.def.discriminator]?.delete(undefined);
    return propValues;
  });
  def.options.forEach((option, i) => {
    const propShape = rawShape(option._zod.def);
    if (propShape && !Object.prototype.hasOwnProperty.call(propShape, def.discriminator)) {
      throw new Error(`Invalid discriminated union option at index "${i}"`);
    }
  });
  const disc = cached(() => discriminatorMap(def));
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isObject(input)) {
      payload.issues.push({
        code: "invalid_type",
        expected: "object",
        input,
        inst
      });
      return payload;
    }
    const value = input?.[def.discriminator];
    const opt = disc.value.get(value);
    if (opt && (value !== undefined || ctx.direction !== "backward")) {
      return opt._zod.run(payload, ctx);
    }
    if (def.unionFallback || ctx.direction === "backward") {
      return _super(payload, ctx);
    }
    payload.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: def.discriminator,
      options: Array.from(disc.value.keys()).filter((value) => disc.value.get(value) !== null),
      input,
      path: [def.discriminator],
      inst
    });
    return payload;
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
var $ZodTuple = /* @__PURE__ */ $constructor("$ZodTuple", (inst, def) => {
  $ZodType.init(inst, def);
  const items = def.items;
  const memo = globalConfig.memoizer;
  memo?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        input,
        inst,
        expected: "tuple",
        code: "invalid_type"
      });
      return payload;
    }
    payload.value = memo ? memo.alloc(inst, payload, [], ctx) : [];
    const proms = [];
    const optinStart = getTupleOptStart(items, "optin");
    const optoutStart = getTupleOptStart(items, "optout");
    if (!def.rest) {
      if (input.length < optinStart) {
        payload.issues.push({
          code: "too_small",
          minimum: optinStart,
          inclusive: true,
          input,
          inst,
          origin: "array"
        });
        return payload;
      }
      if (input.length > items.length) {
        payload.issues.push({
          code: "too_big",
          maximum: items.length,
          inclusive: true,
          input,
          inst,
          origin: "array"
        });
      }
    }
    const itemResults = new Array(items.length);
    const abortEarly = def.rest ? ctx?.abortEarly : undefined;
    let itemAborted = false;
    for (let i = 0;i < items.length; i++) {
      const r = items[i]._zod.run({ value: input[i], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((rr) => {
          itemResults[i] = rr;
        }));
      } else {
        itemResults[i] = r;
        if (abortEarly && !itemAborted && r.issues.length)
          itemAborted = aborted(r);
      }
    }
    if (def.rest && !itemAborted) {
      let i = items.length - 1;
      const rest = input.slice(items.length);
      let seen = payload.issues.length;
      for (const el of rest) {
        if (abortEarly && payload.issues.length !== seen) {
          if (aborted(payload, seen))
            break;
          seen = payload.issues.length;
        }
        i++;
        const result = def.rest._zod.run({ value: el, issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((r) => handleTupleResult(r, payload, i)));
        } else {
          handleTupleResult(result, payload, i);
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => handleTupleResults(itemResults, payload, items, input, optoutStart));
    }
    return handleTupleResults(itemResults, payload, items, input, optoutStart);
  };
});
function getTupleOptStart(items, key) {
  for (let i = items.length - 1;i >= 0; i--) {
    const omittable = key === "optin" ? items[i]._zod.optin !== undefined : items[i]._zod.optout === "optional";
    if (!omittable)
      return i + 1;
  }
  return 0;
}
function handleTupleResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
function handleTupleResults(itemResults, final, items, input, optoutStart) {
  for (let i = 0;i < items.length; i++) {
    const r = itemResults[i];
    const isPresent = i < input.length;
    if (!isPresent && i >= optoutStart && items[i]._zod.optin === "optional") {
      final.value.length = i;
      break;
    }
    if (r.issues.length) {
      if (!isPresent && i >= optoutStart) {
        final.value.length = i;
        break;
      }
      final.issues.push(...prefixIssues(i, r.issues));
    }
    final.value[i] = r.value;
  }
  for (let i = final.value.length - 1;i >= input.length; i--) {
    if (items[i]._zod.optout === "optional" && final.value[i] === undefined) {
      final.value.length = i;
    } else {
      break;
    }
  }
  return final;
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
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const values = new Set(def.values);
  inst._zod.values = values;
  defineLazyInternal(inst, "pattern", (zod) => {
    const vals = zod.def.values;
    return new RegExp(vals.length ? `^(${vals.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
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
var $ZodLazy = /* @__PURE__ */ $constructor("$ZodLazy", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "innerType", () => {
    const d = def;
    if (!d._cachedInner)
      d._cachedInner = def.getter();
    return d._cachedInner;
  });
  defineLazyInternal(inst, "pattern", (zod) => zod.innerType?._zod?.pattern);
  defineLazyInternal(inst, "propValues", (zod) => zod.innerType?._zod?.propValues);
  defineLazyInternal(inst, "optin", (zod) => zod.innerType?._zod?.optin ?? undefined);
  defineLazyInternal(inst, "optout", (zod) => zod.innerType?._zod?.optout ?? undefined);
  inst._zod.parse = (payload, ctx) => {
    const inner = inst._zod.innerType;
    return inner._zod.run(payload, ctx);
  };
});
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
function _null2(Class, params) {
  return new Class({
    type: "null",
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
var nullProcessor = (_schema, ctx, json, _params) => {
  if (ctx.target === "openapi-3.0") {
    json.type = "string";
    json.nullable = true;
    json.enum = [null];
  } else {
    json.type = "null";
  }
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
var literalProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  if (def.values.length === 0) {
    json.not = {};
    return;
  }
  const vals = [];
  for (const val of def.values) {
    if (val === undefined) {
      if (handleUnrepresentable(schema, ctx, json, params, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof val === "bigint") {
      if (handleUnrepresentable(schema, ctx, json, params, "BigInt literals cannot be represented in JSON Schema"))
        return;
      vals.push(Number(val));
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {} else if (vals.length === 1) {
    const val = vals[0];
    json.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json.enum = [val];
    } else {
      json.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json.type = "boolean";
    if (vals.every((v) => v === null))
      json.type = "null";
    json.enum = vals;
  }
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
var tupleProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "array";
  const prefixPath = ctx.target === "draft-2020-12" ? "prefixItems" : "items";
  const restPath = ctx.target === "draft-2020-12" ? "items" : ctx.target === "openapi-3.0" ? "items" : "additionalItems";
  const prefixItems = def.items.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, prefixPath, i]
  }));
  const rest = def.rest ? processSchema(def.rest, ctx, {
    ...params,
    path: [...params.path, restPath, ...ctx.target === "openapi-3.0" ? [def.items.length] : []]
  }) : null;
  let minItems = def.items.length;
  while (minItems > 0) {
    const item = def.items[minItems - 1];
    const optional = ctx.io === "input" ? inputOptin(item) !== undefined : item._zod.optout === "optional";
    if (!optional)
      break;
    minItems--;
  }
  const maxItems = def.items.length;
  const isClosed = !def.rest;
  if (ctx.target === "draft-2020-12") {
    json.prefixItems = prefixItems;
    if (isClosed) {
      json.items = false;
    } else if (rest) {
      json.items = rest;
    }
    if (minItems > 0)
      json.minItems = minItems;
    if (isClosed)
      json.maxItems = maxItems;
  } else if (ctx.target === "openapi-3.0") {
    json.items = {
      anyOf: prefixItems
    };
    if (rest) {
      json.items.anyOf.push(rest);
    }
    if (minItems > 0)
      json.minItems = minItems;
    if (isClosed)
      json.maxItems = maxItems;
  } else {
    json.items = prefixItems;
    if (isClosed) {
      json.additionalItems = false;
    } else if (rest) {
      json.additionalItems = rest;
    }
    if (minItems > 0)
      json.minItems = minItems;
    if (isClosed)
      json.maxItems = maxItems;
  }
  const { minimum, maximum } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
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
var lazyProcessor = (schema, ctx, _json, params) => {
  const innerType = schema._zod.innerType;
  processSchema(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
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
  _lazyMethod(proto, "format", (self2) => (mapper) => formatError(self2, mapper));
  _lazyMethod(proto, "flatten", (self2) => (mapper) => flattenError(self2, mapper));
  _lazyMethod(proto, "addIssue", (self2) => (issue) => {
    self2.issues.push(issue);
    self2.message = JSON.stringify(self2.issues, jsonStringifyReplacer, 2);
  });
  _lazyMethod(proto, "addIssues", (self2) => (issues) => {
    self2.issues.push(...issues);
    self2.message = JSON.stringify(self2.issues, jsonStringifyReplacer, 2);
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
    return clone(this, def, params);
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
    return pipe(this, transform(tx));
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
    return pipe(this, target);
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
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullProcessor(inst, ctx, json, params);
});
function _null3(params) {
  return _null2(ZodNull, params);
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
  installLazyProp(inst, "shape", (self2) => self2._zod.def.shape, false);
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
    return merge(this, other);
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
var ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("ZodDiscriminatedUnion", (inst, def) => {
  ZodUnion.init(inst, def);
  $ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
  return new ZodDiscriminatedUnion({
    type: "union",
    options,
    discriminator,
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
var ZodTuple = /* @__PURE__ */ $constructor("ZodTuple", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodTuple.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => tupleProcessor(inst, ctx, json, params);
}, {
  rest(rest) {
    return this.clone({
      ...this._zod.def,
      rest
    });
  },
  partial() {
    const def = this._zod.def;
    if (def.checks?.length)
      throw new Error(".partial() cannot be used on tuple schemas containing refinements");
    return this.clone({
      ...def,
      items: def.items.map((item) => new ZodOptional({ type: "optional", innerType: item }))
    });
  }
});
function tuple(items, _paramsOrRest, _params) {
  const hasRest = _paramsOrRest instanceof $ZodType;
  const params = hasRest ? _params : _paramsOrRest;
  const rest = hasRest ? _paramsOrRest : null;
  return new ZodTuple({
    type: "tuple",
    items,
    rest,
    ...normalizeParams(params)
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
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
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
function pipe(in_, out) {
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
var ZodLazy = /* @__PURE__ */ $constructor("ZodLazy", (inst, def) => {
  $ZodLazy.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => lazyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
  return new ZodLazy({
    type: "lazy",
    getter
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
// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/compat.js
var ZodIssueCode = {
  invalid_type: "invalid_type",
  too_big: "too_big",
  too_small: "too_small",
  invalid_format: "invalid_format",
  not_multiple_of: "not_multiple_of",
  unrecognized_keys: "unrecognized_keys",
  invalid_union: "invalid_union",
  invalid_key: "invalid_key",
  invalid_element: "invalid_element",
  invalid_value: "invalid_value",
  custom: "custom"
};
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind) {})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
// schema/src/PptSlideEditorSchema.ts
var boundsSchema = tuple([number2(), number2(), number2(), number2()]);
var alignmentSchema = tuple([
  _enum(["left", "center", "right", "justify"]).optional(),
  _enum(["top", "middle", "bottom"]).optional()
]);
var borderSchema = object({
  style: _enum(["solid", "dash", "dot", "none"]).optional(),
  width: number2().optional(),
  color: string2().optional()
});
var shadowSchema = object({
  blur: number2().optional(),
  color: string2().optional(),
  offset: tuple([number2(), number2()]).optional()
});
var gradientStopSchema = object({
  position: number2(),
  color: string2()
});
var solidFillSchema = object({
  type: literal("solid"),
  color: string2()
});
var gradientFillSchema = object({
  type: literal("gradient"),
  angle: number2().optional(),
  stops: array(gradientStopSchema)
});
var imageFitSchema = object({
  mode: _enum(["fill", "contain", "cover"])
});
var imageCropSchema = object({
  left: number2().optional(),
  top: number2().optional(),
  right: number2().optional(),
  bottom: number2().optional()
});
var imageFillSchema = object({
  type: literal("image"),
  src: string2(),
  fit: imageFitSchema.optional(),
  mask: union([solidFillSchema, gradientFillSchema]).optional()
});
var fillSchema = discriminatedUnion("type", [
  solidFillSchema,
  gradientFillSchema,
  imageFillSchema
]);
var backgroundSchema = fillSchema;
var textStyleSchema = object({
  fontFamily: string2().optional(),
  fontSize: number2().optional()
});
var tableStyleSchema = object({
  fontSize: number2().optional(),
  fontFamily: string2().optional(),
  fill: solidFillSchema.optional(),
  headerFill: string2().optional(),
  bodyFill: array(string2()).optional(),
  bodyColor: string2().optional(),
  headerBorder: borderSchema.optional(),
  bodyBorder: borderSchema.optional(),
  bodyBorderV: borderSchema.optional(),
  border: borderSchema.optional(),
  borderTop: borderSchema.optional(),
  borderRight: borderSchema.optional(),
  borderBottom: borderSchema.optional(),
  borderLeft: borderSchema.optional(),
  align: _enum(["left", "center", "right", "justify"]).optional(),
  anchor: _enum(["top", "middle", "bottom"]).optional(),
  direction: _enum(["ltr", "rtl"]).optional(),
  language: string2().optional(),
  lineHeight: number2().optional(),
  padding: union([number2(), array(number2())]).optional()
});
var themeSchema = object({
  colors: record(string2(), string2()).default({}),
  direction: _enum(["ltr", "rtl"]).optional(),
  language: string2().optional(),
  textStyles: record(string2(), textStyleSchema).default({})
});
var textContentSchema = object({
  text: string2(),
  style: string2().optional(),
  color: string2().optional(),
  fontSize: number2().optional(),
  fontFamily: string2().optional(),
  fontStyle: string2().optional(),
  bold: boolean2().optional(),
  underline: boolean2().optional(),
  strike: boolean2().optional(),
  backgroundColor: string2().optional(),
  lineHeight: number2().optional(),
  direction: _enum(["ltr", "rtl"]).optional(),
  language: string2().optional(),
  textDirection: _enum(["horizontal", "vertical"]).optional(),
  align: alignmentSchema.optional(),
  shadow: shadowSchema.optional(),
  autofit: _enum(["none", "shrink"]).optional(),
  padding: union([number2(), array(number2())]).optional(),
  wrap: boolean2().optional()
});
var elementBaseSchema = object({
  elementId: string2(),
  bounds: boundsSchema,
  rotation: number2().optional(),
  opacity: number2().optional()
});
var flipSchema = tuple([boolean2(), boolean2()]);
var textElementSchema = elementBaseSchema.extend({
  elementType: literal("text"),
  content: textContentSchema
});
var shapeElementSchema = elementBaseSchema.extend({
  elementType: literal("shape"),
  shapeName: string2().optional(),
  adjustments: array(number2()).optional(),
  arrow: tuple([
    union([literal("arrow"), _null3()]),
    union([literal("arrow"), _null3()])
  ]).optional(),
  fill: fillSchema.optional(),
  border: borderSchema.optional(),
  shadow: shadowSchema.optional(),
  flip: flipSchema.optional()
});
var imageElementSchema = elementBaseSchema.extend({
  elementType: literal("image"),
  src: string2(),
  shapeName: string2().optional(),
  adjustments: array(number2()).optional(),
  fit: imageFitSchema.optional(),
  crop: imageCropSchema.optional(),
  border: borderSchema.optional(),
  shadow: shadowSchema.optional(),
  flip: flipSchema.optional()
});
var iconElementSchema = elementBaseSchema.extend({
  elementType: literal("icon"),
  iconName: string2().optional(),
  fill: solidFillSchema.optional(),
  shadow: shadowSchema.optional()
});
var tableCellBordersSchema = object({
  top: borderSchema.optional(),
  right: borderSchema.optional(),
  bottom: borderSchema.optional(),
  left: borderSchema.optional()
});
var tableCellSchema = object({
  content: textContentSchema.optional(),
  fill: solidFillSchema.optional(),
  borders: tableCellBordersSchema.optional(),
  border: borderSchema.optional(),
  rowSpan: number2().optional(),
  colSpan: number2().optional()
});
var tableElementSchema = elementBaseSchema.extend({
  elementType: literal("table"),
  columnWidths: array(number2()),
  rowHeights: array(number2()).optional(),
  rows: array(array(tableCellSchema)),
  style: tableStyleSchema.optional(),
  border: borderSchema.optional()
});
var axisLabelSchema = object({
  color: string2().optional(),
  fontSize: number2().optional()
});
var axisSchema = object({
  show: boolean2().optional(),
  label: axisLabelSchema.optional(),
  gridLine: boolean2().optional(),
  min: number2().optional(),
  max: number2().optional(),
  numberFormat: string2().optional(),
  title: string2().optional()
});
var dataLabelSchema = object({
  show: boolean2().optional(),
  color: string2().optional(),
  fontSize: number2().optional()
});
var legendSchema = object({
  show: boolean2().optional(),
  position: string2().optional(),
  color: string2().optional(),
  fontSize: number2().optional()
});
var seriesStyleSchema = object({
  smooth: boolean2().optional(),
  type: _enum(["bar", "line", "area"]).optional(),
  axis: _enum(["primary", "secondary"]).optional(),
  labels: array(string2()).optional(),
  labelExpression: string2().optional()
});
var chartOptionsSchema = object({
  direction: _enum(["vertical", "horizontal"]).optional(),
  innerRadius: number2().optional(),
  stacked: union([literal(true), literal("100%")]).optional(),
  fontFamily: string2().optional(),
  gapWidth: number2().optional(),
  fillOpacity: number2().optional(),
  lineWidth: number2().optional(),
  lineDash: _enum(["solid", "dash", "dot"]).optional(),
  marker: boolean2().optional(),
  markerSize: number2().optional(),
  gridlineColor: string2().optional()
});
var chartDataValueSchema = union([string2(), number2(), _null3()]);
var chartElementSchema = elementBaseSchema.extend({
  elementType: literal("chart"),
  type: _enum(["bar", "line", "area", "scatter", "pie"]),
  data: array(record(string2(), chartDataValueSchema)),
  x: string2(),
  y: array(string2()),
  names: array(string2()).optional(),
  colors: array(string2()).optional(),
  options: chartOptionsSchema.optional(),
  seriesStyle: record(string2(), seriesStyleSchema).optional(),
  xAxis: axisSchema.optional(),
  yAxis: axisSchema.optional(),
  secondaryAxis: axisSchema.optional(),
  legend: legendSchema.optional(),
  dataLabels: dataLabelSchema.optional()
});
var elementSchema = discriminatedUnion("elementType", [
  textElementSchema,
  shapeElementSchema,
  imageElementSchema,
  iconElementSchema,
  tableElementSchema,
  chartElementSchema
]);
var pageSchema = object({
  pageType: _enum([
    "cover",
    "table_of_contents",
    "chapter",
    "content",
    "final"
  ]),
  background: backgroundSchema.optional(),
  elements: array(elementSchema).default([])
});
var presentationSchema = object({
  title: string2().optional(),
  theme: themeSchema,
  size: tuple([number2(), number2()]),
  pages: array(string2())
});
var slideStatePageSchema = object({
  id: string2(),
  pageNum: number2().optional()
}).passthrough();
var slideStateProjectInfoSchema = object({
  title: string2().optional()
}).passthrough();
var slideStateSchema = object({
  title: string2().optional(),
  project_info: slideStateProjectInfoSchema.optional(),
  slides: array(slideStatePageSchema)
}).passthrough().transform((value) => {
  const slides = [...value.slides].sort((a, b) => (a.pageNum ?? 0) - (b.pageNum ?? 0));
  return {
    ...value,
    pages: slides.map((slide) => slide.id),
    title: value.title ?? value.project_info?.title
  };
});
var PptSlideEditorSchema = {
  background: backgroundSchema,
  element: elementSchema,
  fill: fillSchema,
  gradientFill: gradientFillSchema,
  page: pageSchema,
  presentation: presentationSchema,
  slideState: slideStateSchema,
  tableStyle: tableStyleSchema,
  textContent: textContentSchema,
  textStyle: textStyleSchema,
  theme: themeSchema
};

// schema/src/PptSlideEditorPptTypes.ts
var PptSlideEditorPptTypes;
((PptSlideEditorPptTypes) => {
  PptSlideEditorPptTypes.schema = PptSlideEditorSchema;
})(PptSlideEditorPptTypes ||= {});

// schema/src/PptSlideEditorXmlSchema.ts
var xmlNumber = union([number2(), string2()]).transform((value, ctx) => {
  const numericValue = typeof value === "number" ? value : Number(value.trim());
  if (!Number.isFinite(numericValue)) {
    ctx.addIssue({
      code: ZodIssueCode.custom,
      message: `Invalid number: ${value}`
    });
    return NEVER;
  }
  return numericValue;
});
var xmlBoolean = union([boolean2(), _enum(["true", "false"])]).transform((value) => value === true || value === "true");
var xmlColor = string2().min(1);
var xmlVarName = string2().regex(/^[a-z][a-z0-9_-]*$/);
var xmlLanguageTag = string2().regex(/^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/);
var xmlFontValue = string2().min(1).refine((value) => !value.includes(","), {
  message: "font must be a single Google Fonts family name; comma fallback lists are not supported"
});
var xmlNumberList = union([array(xmlNumber), string2()]).transform((value, ctx) => {
  const items = typeof value === "string" ? value.split(",").map((item) => item.trim()) : value;
  const numbers = [];
  for (const item of items) {
    const numericValue = typeof item === "number" ? item : Number(item);
    if (!Number.isFinite(numericValue)) {
      ctx.addIssue({
        code: ZodIssueCode.custom,
        message: `Invalid number list item: ${item}`
      });
      return NEVER;
    }
    numbers.push(numericValue);
  }
  return numbers;
});
var xmlStringList = union([array(string2()), string2()]).transform((value) => typeof value === "string" ? value.split(",").map((item) => item.trim()) : value);
var xmlRowHeightList = string2().transform((value, ctx) => {
  const items = value.split(",").map((item) => item.trim());
  const heights = [];
  for (const item of items) {
    if (item === "auto") {
      heights.push(null);
      continue;
    }
    const numericValue = Number(item);
    if (!Number.isFinite(numericValue)) {
      ctx.addIssue({
        code: ZodIssueCode.custom,
        message: `Invalid row height: ${item}`
      });
      return NEVER;
    }
    heights.push(numericValue);
  }
  return heights;
});
var xmlPadding = string2().transform((value, ctx) => {
  const parts = value.trim().split(/\s+/).map(Number);
  if (parts.some((part) => !Number.isFinite(part))) {
    ctx.addIssue({
      code: ZodIssueCode.custom,
      message: `Invalid padding: ${value}`
    });
    return NEVER;
  }
  if (parts.length === 1) {
    return parts[0];
  }
  if (parts.length === 2 || parts.length === 4) {
    return parts;
  }
  ctx.addIssue({
    code: ZodIssueCode.custom,
    message: `Padding expects 1, 2 or 4 components: ${value}`
  });
  return NEVER;
});
var xmlBorderLine = string2().transform((value, ctx) => {
  const parts = value.trim().split(/\s+/);
  let width = 1;
  let dash = "solid";
  let color;
  for (const part of parts) {
    if (/^\d+(\.\d+)?$/.test(part)) {
      width = Number(part);
      continue;
    }
    if (part === "solid" || part === "dash" || part === "dot") {
      dash = part;
      continue;
    }
    color = part;
  }
  if (!color) {
    ctx.addIssue({
      code: ZodIssueCode.custom,
      message: `Border line missing color: ${value}`
    });
    return NEVER;
  }
  return { color, dash, width };
});
var gradientStopSchema2 = object({
  offset: union([number2(), string2()]).transform((value, ctx) => {
    if (typeof value === "number") {
      return value;
    }
    const numericValue = Number(value.trim().replace(/%$/, ""));
    if (!Number.isFinite(numericValue)) {
      ctx.addIssue({
        code: ZodIssueCode.custom,
        message: `Invalid gradient stop offset: ${value}`
      });
      return NEVER;
    }
    return numericValue / 100;
  }),
  color: xmlColor
});
var gradientFillSchema2 = object({
  type: literal("gradient"),
  direction: xmlNumber.optional(),
  stops: array(gradientStopSchema2).min(2)
});
var imageFillSchema2 = object({
  type: literal("image"),
  src: string2().min(1),
  fit: _enum(["cover", "contain", "stretch", "tile"]).default("cover"),
  overlay: xmlColor.optional(),
  overlayOpacity: xmlNumber.optional(),
  overlayGradient: gradientFillSchema2.optional()
});
var solidFillNodeSchema = object({
  type: literal("solid"),
  color: xmlColor
});
var fillNodeSchema = discriminatedUnion("type", [
  solidFillNodeSchema,
  gradientFillSchema2,
  imageFillSchema2
]);
var shadowSchema2 = object({
  x: xmlNumber.default(0),
  y: xmlNumber.default(4),
  blur: xmlNumber.default(12),
  color: xmlColor.default("#000000"),
  opacity: xmlNumber.default(0.35)
});
var elementBaseShape = {
  id: string2().optional(),
  x: xmlNumber.default(0),
  y: xmlNumber.default(0),
  width: xmlNumber.default(0),
  height: xmlNumber.default(0),
  rotation: xmlNumber.optional(),
  opacity: xmlNumber.optional(),
  shadow: shadowSchema2.optional()
};
var alignSchema = _enum(["left", "center", "right", "justify"]);
var anchorSchema = _enum(["top", "middle", "bottom"]);
var dirSchema = _enum(["ltr", "rtl"]);
var runSchema = object({
  text: string2(),
  bold: boolean2().optional(),
  italic: boolean2().optional(),
  underline: boolean2().optional(),
  strike: boolean2().optional(),
  superscript: boolean2().optional(),
  subscript: boolean2().optional(),
  dir: dirSchema.optional(),
  href: string2().optional(),
  slide: string2().optional(),
  font: xmlFontValue.optional(),
  size: xmlNumber.optional(),
  color: xmlColor.optional(),
  highlight: xmlColor.optional()
}).refine((value) => value.href === undefined || value.slide === undefined, {
  message: "href and slide are mutually exclusive on <a>"
});
var blockStyleShape = {
  font: xmlFontValue.optional(),
  size: xmlNumber.optional(),
  color: xmlColor.optional(),
  align: alignSchema.optional(),
  dir: dirSchema.optional(),
  lang: xmlLanguageTag.optional(),
  lineHeight: xmlNumber.optional(),
  spaceBefore: xmlNumber.optional(),
  spaceAfter: xmlNumber.optional()
};
var paragraphSchema = object({
  kind: literal("p"),
  runs: array(runSchema),
  ...blockStyleShape
});
var listSchema = lazy(() => object({
  kind: literal("list"),
  ordered: boolean2(),
  bullet: string2().optional(),
  items: array(listItemSchema)
}));
var listItemSchema = lazy(() => object({
  kind: literal("li"),
  runs: array(runSchema),
  children: listSchema.optional(),
  ...blockStyleShape
}));
var blockSchema = union([paragraphSchema, listSchema]);
var textElementSchema2 = object({
  kind: literal("text"),
  ...elementBaseShape,
  font: xmlFontValue,
  size: xmlNumber.optional(),
  color: xmlColor.optional(),
  align: alignSchema.optional(),
  dir: dirSchema.optional(),
  lang: xmlLanguageTag.optional(),
  lineHeight: xmlNumber.optional(),
  anchor: anchorSchema.optional(),
  padding: xmlPadding.optional(),
  autofit: _enum(["none", "shrink"]).optional(),
  writingMode: _enum(["horizontal", "vertical"]).optional(),
  wrap: xmlBoolean.optional(),
  fill: xmlColor.optional(),
  fillNode: fillNodeSchema.optional(),
  blocks: array(blockSchema)
});
var shapeElementSchema2 = object({
  kind: literal("shape"),
  ...elementBaseShape,
  type: string2().min(1),
  fill: xmlColor.optional(),
  fillNode: fillNodeSchema.optional(),
  stroke: xmlColor.optional(),
  strokeWidth: xmlNumber.optional(),
  strokeDash: _enum(["solid", "dash", "dot"]).optional(),
  cornerRadius: xmlNumber.optional(),
  arrowStart: _enum(["none", "arrow"]).optional(),
  arrowEnd: _enum(["none", "arrow"]).optional(),
  headRatio: xmlNumber.optional()
});
var imageElementSchema2 = object({
  kind: literal("image"),
  ...elementBaseShape,
  src: string2().min(1),
  fit: _enum(["cover", "contain", "stretch"]).optional(),
  mask: string2().optional(),
  cornerRadius: xmlNumber.optional(),
  flipH: xmlBoolean.optional(),
  flipV: xmlBoolean.optional(),
  cropLeft: xmlNumber.optional(),
  cropTop: xmlNumber.optional(),
  cropRight: xmlNumber.optional(),
  cropBottom: xmlNumber.optional(),
  stroke: xmlColor.optional(),
  strokeWidth: xmlNumber.optional(),
  strokeDash: _enum(["solid", "dash", "dot"]).optional()
});
var iconElementSchema2 = object({
  kind: literal("icon"),
  ...elementBaseShape,
  name: string2().min(1),
  color: xmlColor.optional()
});
var tableCellSchema2 = object({
  colspan: xmlNumber.optional(),
  rowspan: xmlNumber.optional(),
  fill: xmlColor.optional(),
  border: xmlBorderLine.optional(),
  borderTop: xmlBorderLine.optional(),
  borderRight: xmlBorderLine.optional(),
  borderBottom: xmlBorderLine.optional(),
  borderLeft: xmlBorderLine.optional(),
  font: xmlFontValue.optional(),
  size: xmlNumber.optional(),
  color: xmlColor.optional(),
  align: alignSchema.optional(),
  lineHeight: xmlNumber.optional(),
  anchor: anchorSchema.optional(),
  padding: xmlPadding.optional(),
  wrap: xmlBoolean.optional(),
  blocks: array(blockSchema)
});
var tableRowSchema = object({
  fill: xmlColor.optional(),
  font: xmlFontValue.optional(),
  size: xmlNumber.optional(),
  color: xmlColor.optional(),
  align: alignSchema.optional(),
  lineHeight: xmlNumber.optional(),
  cells: array(tableCellSchema2)
});
var tableElementSchema2 = object({
  kind: literal("table"),
  ...elementBaseShape,
  columns: xmlNumberList.optional(),
  rows: xmlRowHeightList.optional(),
  font: xmlFontValue,
  size: xmlNumber.optional(),
  color: xmlColor.optional(),
  align: alignSchema.optional(),
  dir: dirSchema.optional(),
  lang: xmlLanguageTag.optional(),
  lineHeight: xmlNumber.optional(),
  padding: xmlPadding.optional(),
  anchor: anchorSchema.optional(),
  fill: xmlColor.optional(),
  headerFill: xmlColor.optional(),
  bandFill: xmlColor.optional(),
  borderH: xmlBorderLine.optional(),
  borderV: xmlBorderLine.optional(),
  borderOuter: xmlBorderLine.optional(),
  borderTop: xmlBorderLine.optional(),
  borderRight: xmlBorderLine.optional(),
  borderBottom: xmlBorderLine.optional(),
  borderLeft: xmlBorderLine.optional(),
  headerBorder: xmlBorderLine.optional(),
  trs: array(tableRowSchema)
});
var chartSeriesSchema = object({
  name: string2().optional(),
  values: xmlNumberList.optional(),
  x: xmlNumberList.optional(),
  y: xmlNumberList.optional(),
  color: xmlColor.optional(),
  labels: xmlStringList.optional(),
  labelExpr: string2().optional(),
  type: _enum(["column", "line", "area"]).optional(),
  axis: _enum(["primary", "secondary"]).optional()
});
var chartElementSchema2 = object({
  kind: literal("chart"),
  ...elementBaseShape,
  type: _enum(["bar", "column", "line", "area", "pie", "donut", "scatter"]),
  font: xmlFontValue,
  textSize: xmlNumber.optional(),
  textColor: xmlColor.optional(),
  categories: xmlStringList.optional(),
  color: xmlStringList.optional(),
  legend: _enum(["none", "top", "bottom", "left", "right"]).optional(),
  dataLabels: xmlBoolean.optional(),
  xAxis: xmlBoolean.optional(),
  yAxis: xmlBoolean.optional(),
  yMin: xmlNumber.optional(),
  yMax: xmlNumber.optional(),
  yFormat: _enum(["number", "percent", "thousands"]).optional(),
  xTitle: string2().optional(),
  yTitle: string2().optional(),
  gridlines: _enum(["none", "h", "v", "hv"]).optional(),
  y2Min: xmlNumber.optional(),
  y2Max: xmlNumber.optional(),
  y2Format: _enum(["number", "percent", "thousands"]).optional(),
  y2Title: string2().optional(),
  stack: _enum(["none", "normal", "percent"]).optional(),
  smooth: xmlBoolean.optional(),
  gapWidth: xmlNumber.optional(),
  fillOpacity: xmlNumber.optional(),
  lineWidth: xmlNumber.optional(),
  lineDash: _enum(["solid", "dash", "dot"]).optional(),
  marker: xmlBoolean.optional(),
  markerSize: xmlNumber.optional(),
  gridlineColor: xmlColor.optional(),
  holeSize: xmlNumber.optional(),
  series: array(chartSeriesSchema)
});
var elementSchema2 = discriminatedUnion("kind", [
  textElementSchema2,
  shapeElementSchema2,
  imageElementSchema2,
  iconElementSchema2,
  tableElementSchema2,
  chartElementSchema2
]);
var slideSchema = object({
  id: string2().optional(),
  background: xmlColor.optional(),
  backgroundNode: fillNodeSchema.optional(),
  elements: array(elementSchema2)
}).refine((value) => value.background === undefined || value.backgroundNode === undefined, { message: "background attribute and <background> are mutually exclusive" });
var colorVarSchema = object({
  name: xmlVarName,
  value: string2().regex(/^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$/)
});
var fontVarSchema = object({
  name: xmlVarName,
  family: xmlFontValue,
  size: xmlNumber
});
var designSchema = object({
  colors: array(colorVarSchema),
  dir: dirSchema.optional(),
  fonts: array(fontVarSchema),
  lang: xmlLanguageTag.optional(),
  size: object({
    width: xmlNumber,
    height: xmlNumber
  }).optional()
});
var PptSlideEditorXmlSchema = {
  block: blockSchema,
  borderLine: xmlBorderLine,
  chartSeries: chartSeriesSchema,
  design: designSchema,
  element: elementSchema2,
  fillNode: fillNodeSchema,
  gradientStop: gradientStopSchema2,
  run: runSchema,
  shadow: shadowSchema2,
  slide: slideSchema
};

// schema/src/validation/slideSchema.ts
var slideSchema2 = PptSlideEditorXmlSchema.slide;
var ELEMENT_TAGS = new Set(["text", "shape", "image", "table", "chart", "icon"]);
var BLOCK_TAGS = new Set(["p", "ul", "ol"]);
var INLINE_TAGS = new Set(["strong", "em", "u", "s", "sup", "sub", "span", "a"]);
var SHADOW_ATTR_KEYS = new Set(["shadow", ...Object.keys(PptSlideEditorXmlSchema.shadow.shape).map((key) => `shadow${key[0].toUpperCase()}${key.slice(1)}`)]);
var MAX_LIST_DEPTH = 5;
var MAX_INLINE_DEPTH = 20;
function kebabToCamel(key) {
  return key.replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase());
}
function mapElementAttrs(attrs) {
  const mapped = {};
  const shadow = {};
  let hasShadow = false;
  let shadowDisabled = false;
  for (const [key, value] of Object.entries(attrs)) {
    const camel = kebabToCamel(key);
    if (SHADOW_ATTR_KEYS.has(camel)) {
      if (camel === "shadow") {
        if (value === "true")
          hasShadow = true;
        else
          shadowDisabled = true;
        continue;
      }
      shadow[camel.slice("shadow".length).replace(/^[A-Z]/, (ch) => ch.toLowerCase())] = value;
      hasShadow = true;
      continue;
    }
    mapped[camel] = value;
  }
  if (hasShadow && !shadowDisabled) {
    mapped.shadow = shadow;
  }
  return mapped;
}
function isWhitespaceText(node) {
  return node.type === "text" && node.text.trim() === "";
}
function elementChildren(node) {
  return node.children.filter((child) => child.type === "element");
}
function checkImageSrcForm(src, label, errors) {
  if (typeof src !== "string" || src === "") {
    return;
  }
  if (src.startsWith("https://") || src.startsWith("http://") || src.startsWith("data:")) {
    return;
  }
  if (isAbsoluteAssetPath(src)) {
    return;
  }
  const shown = src.length > 80 ? `${src.slice(0, 80)}…` : src;
  errors.push(`${label}: src "${shown}" must be an absolute local path (POSIX /… or Windows C:\\…), an https:// URL, or a data: URI — anything else is never uploaded and renders as a broken image`);
}
function assembleFillNode(el, label, errors) {
  const mapped = mapElementAttrs(el.attrs);
  if (mapped.type === undefined) {
    mapped.type = "solid";
  }
  if (mapped.type === "gradient") {
    mapped.stops = assembleGradientStops(el, label, errors);
  } else if (mapped.type === "image") {
    checkImageSrcForm(el.rawAttrs.src, label, errors);
    for (const child of el.children) {
      if (isWhitespaceText(child))
        continue;
      if (child.type !== "element" || child.tag !== "overlay") {
        errors.push(`${label}: image fill only allows an <overlay> child`);
        continue;
      }
      mapped.overlayGradient = {
        type: "gradient",
        ...mapElementAttrs(child.attrs),
        stops: assembleGradientStops(child, `${label} <overlay>`, errors)
      };
    }
  } else {
    for (const child of el.children) {
      if (!isWhitespaceText(child)) {
        errors.push(`${label}: <${el.tag}> must not have child content`);
        break;
      }
    }
  }
  return mapped;
}
function assembleGradientStops(el, label, errors) {
  const stops = [];
  for (const child of el.children) {
    if (isWhitespaceText(child))
      continue;
    if (child.type !== "element" || child.tag !== "stop") {
      errors.push(`${label}: gradient only allows <stop> children`);
      continue;
    }
    stops.push(mapElementAttrs(child.attrs));
  }
  return stops;
}
var INLINE_STYLE_ATTRS = ["font", "size", "color", "highlight"];
function collectRuns(nodes, inherited, label, errors, insideLink, depth = 0) {
  const runs = [];
  if (depth > MAX_INLINE_DEPTH) {
    errors.push(`${label}: inline tag nesting exceeds ${MAX_INLINE_DEPTH} levels`);
    return runs;
  }
  for (const node of nodes) {
    if (node.type === "text") {
      if (node.text.trim() === "")
        continue;
      runs.push({ ...inherited, text: node.text });
      continue;
    }
    const { tag } = node;
    if (BLOCK_TAGS.has(tag)) {
      errors.push(`${label}: <${tag}> is not allowed inside inline content`);
      continue;
    }
    if (!INLINE_TAGS.has(tag)) {
      errors.push(`${label}: <${tag}> is not a supported inline tag (allowed: strong, em, u, s, sup, sub, span, a)`);
      continue;
    }
    const next = { ...inherited };
    for (const attr of INLINE_STYLE_ATTRS) {
      const value = node.attrs[attr];
      if (value !== undefined)
        next[attr] = value;
    }
    if (node.attrs.lang !== undefined) {
      errors.push(`${label}: <${tag}> does not accept lang — put lang on the parent <p>/<li> or the <text> element`);
    }
    if (node.attrs.dir !== undefined) {
      if (tag !== "span") {
        errors.push(`${label}: <${tag}> does not accept dir — wrap the segment in <span dir="ltr|rtl"> instead`);
      } else if (node.attrs.dir !== "ltr" && node.attrs.dir !== "rtl") {
        errors.push(`${label}: <span> dir must be "ltr" or "rtl" (got "${node.attrs.dir}")`);
      } else {
        next.dir = node.attrs.dir;
      }
    }
    switch (tag) {
      case "strong":
        next.bold = true;
        break;
      case "em":
        next.italic = true;
        break;
      case "u":
        next.underline = true;
        break;
      case "s":
        next.strike = true;
        break;
      case "sup":
        next.superscript = true;
        break;
      case "sub":
        next.subscript = true;
        break;
      case "a": {
        if (insideLink) {
          errors.push(`${label}: <a> must not be nested inside another <a>`);
        }
        const { href, slide } = node.attrs;
        if (href === undefined && slide === undefined) {
          errors.push(`${label}: <a> must have exactly one of href or slide`);
        }
        if (href !== undefined)
          next.href = href;
        if (slide !== undefined)
          next.slide = slide;
        break;
      }
      default:
        break;
    }
    runs.push(...collectRuns(node.children, next, label, errors, insideLink || tag === "a", depth + 1));
  }
  return runs;
}
var BLOCK_STYLE_ATTRS = ["font", "size", "color", "align", "dir", "lang", "lineHeight", "spaceBefore", "spaceAfter"];
function pickBlockStyleAttrs(attrs) {
  const mapped = mapElementAttrs(attrs);
  const style = {};
  for (const key of BLOCK_STYLE_ATTRS) {
    if (mapped[key] !== undefined)
      style[key] = mapped[key];
  }
  return style;
}
function assembleList(el, label, errors, depth) {
  if (depth > MAX_LIST_DEPTH) {
    errors.push(`${label}: list nesting exceeds ${MAX_LIST_DEPTH} levels`);
    return { kind: "list", ordered: el.tag === "ol", items: [] };
  }
  const items = [];
  for (const child of el.children) {
    if (isWhitespaceText(child))
      continue;
    if (child.type !== "element" || child.tag !== "li") {
      errors.push(`${label}: <${el.tag}> only allows <li> children`);
      continue;
    }
    const inlineNodes = [];
    const nestedLists = [];
    for (const liChild of child.children) {
      if (liChild.type === "element" && (liChild.tag === "ul" || liChild.tag === "ol")) {
        nestedLists.push(liChild);
      } else {
        inlineNodes.push(liChild);
      }
    }
    if (nestedLists.length > 1) {
      errors.push(`${label}: <li> allows at most one nested <ul>/<ol>`);
    }
    const item = {
      kind: "li",
      runs: collectRuns(inlineNodes, {}, label, errors, false),
      ...pickBlockStyleAttrs(child.attrs)
    };
    const nested = nestedLists[0];
    if (nested) {
      item.children = assembleList(nested, label, errors, depth + 1);
    }
    items.push(item);
  }
  const list = {
    kind: "list",
    ordered: el.tag === "ol",
    items
  };
  if (el.attrs.bullet !== undefined) {
    list.bullet = el.attrs.bullet;
  }
  if (el.attrs.dir !== undefined) {
    errors.push(`${label}: <${el.tag}> does not accept dir — put dir on <li> items or the parent <text>`);
  }
  if (el.attrs.lang !== undefined) {
    errors.push(`${label}: <${el.tag}> does not accept lang — put lang on <li> items or the parent <text>`);
  }
  return list;
}
function assembleBlocks(nodes, label, errors) {
  const blockNodes = [];
  let hasInlineContent = false;
  for (const node of nodes) {
    if (isWhitespaceText(node))
      continue;
    if (node.type === "element" && BLOCK_TAGS.has(node.tag)) {
      blockNodes.push(node);
    } else {
      hasInlineContent = true;
    }
  }
  if (blockNodes.length === 0) {
    const runs = collectRuns(nodes, {}, label, errors, false);
    return runs.length > 0 ? [{ kind: "p", runs }] : [];
  }
  if (hasInlineContent) {
    errors.push(`${label}: mixing bare text/inline tags with block tags (<p>/<ul>/<ol>) is not allowed`);
  }
  return blockNodes.map((block) => {
    if (block.tag === "p") {
      return {
        kind: "p",
        runs: collectRuns(block.children, {}, label, errors, false),
        ...pickBlockStyleAttrs(block.attrs)
      };
    }
    return assembleList(block, label, errors, 1);
  });
}
function extractFillNode(el, label, errors) {
  let fillNode;
  const rest = [];
  for (const child of el.children) {
    if (child.type === "element" && child.tag === "fill") {
      if (fillNode) {
        errors.push(`${label}: duplicate <fill> child`);
        continue;
      }
      fillNode = assembleFillNode(child, label, errors);
      continue;
    }
    rest.push(child);
  }
  return { fillNode, rest };
}
function expectNoChildren(el, label, errors) {
  for (const child of el.children) {
    if (!isWhitespaceText(child)) {
      errors.push(`${label}: <${el.tag}> must not have child content`);
      return;
    }
  }
}
function assembleElement(el, index, errors, options) {
  const label = `elements[${index}] <${el.tag}>${el.attrs.id ? ` (id: ${el.attrs.id})` : ""}`;
  const base = { ...mapElementAttrs(el.attrs), kind: el.tag };
  switch (el.tag) {
    case "text": {
      const { fillNode, rest } = extractFillNode(el, label, errors);
      if (fillNode)
        base.fillNode = fillNode;
      base.blocks = assembleBlocks(rest, label, errors);
      break;
    }
    case "shape": {
      const { fillNode, rest } = extractFillNode(el, label, errors);
      if (fillNode)
        base.fillNode = fillNode;
      for (const child of rest) {
        if (!isWhitespaceText(child)) {
          errors.push(`${label}: <shape> must not contain text or child elements — overlay a <text> element instead`);
          break;
        }
      }
      break;
    }
    case "image": {
      expectNoChildren(el, label, errors);
      checkImageSrcForm(el.rawAttrs.src, label, errors);
      break;
    }
    case "icon": {
      expectNoChildren(el, label, errors);
      if (!options?.allowLegacyIconNames && /^fa[srb]:/.test(el.attrs.name ?? "")) {
        errors.push(`${label}: FontAwesome-prefixed icon names (fas:/far:/fab:) are not supported — use a Lucide kebab-case name`);
      }
      break;
    }
    case "table": {
      const trs = [];
      for (const child of el.children) {
        if (isWhitespaceText(child))
          continue;
        if (child.type !== "element" || child.tag !== "tr") {
          errors.push(`${label}: <table> only allows <tr> children`);
          continue;
        }
        const cells = [];
        for (const cell of child.children) {
          if (isWhitespaceText(cell))
            continue;
          if (cell.type !== "element" || cell.tag !== "td") {
            errors.push(`${label}: <tr> only allows <td> children`);
            continue;
          }
          if (cell.attrs.dir !== undefined) {
            errors.push(`${label}: <td> does not accept dir — use <p dir> inside the cell or dir on <table>`);
          }
          if (cell.attrs.lang !== undefined) {
            errors.push(`${label}: <td> does not accept lang — use <p lang> inside the cell or lang on <table>`);
          }
          cells.push({
            ...mapElementAttrs(cell.attrs),
            blocks: assembleBlocks(cell.children, label, errors)
          });
        }
        if (child.attrs.dir !== undefined) {
          errors.push(`${label}: <tr> does not accept dir — use dir on <table> or <p dir> inside cells`);
        }
        if (child.attrs.lang !== undefined) {
          errors.push(`${label}: <tr> does not accept lang — use lang on <table> or <p lang> inside cells`);
        }
        trs.push({ ...mapElementAttrs(child.attrs), cells });
      }
      base.trs = trs;
      break;
    }
    case "chart": {
      const series = [];
      for (const child of el.children) {
        if (isWhitespaceText(child))
          continue;
        if (child.type !== "element" || child.tag !== "series") {
          errors.push(`${label}: <chart> only allows <series> children`);
          continue;
        }
        expectNoChildren(child, label, errors);
        series.push(mapElementAttrs(child.attrs));
      }
      base.series = series;
      break;
    }
    default:
      errors.push(`${label} is not a supported slide element`);
  }
  return base;
}
function assembleSlide(root, errors, options) {
  if (root.tag !== "slide") {
    errors.push(`Root element must be <slide> (got <${root.tag}>)`);
    return { elements: [] };
  }
  const slide = { elements: [] };
  if (root.attrs.id !== undefined)
    slide.id = root.attrs.id;
  if (root.attrs.background !== undefined)
    slide.background = root.attrs.background;
  for (const child of root.children) {
    if (child.type === "text" && child.text.trim() !== "") {
      errors.push(`Unexpected text content inside <slide>: "${child.text.trim().slice(0, 40)}"`);
    }
  }
  const children = elementChildren(root);
  const elements = [];
  let sawBackground = false;
  children.forEach((child) => {
    if (child.tag === "background") {
      if (sawBackground) {
        errors.push("<slide> must have exactly one <background> (duplicate found)");
        return;
      }
      sawBackground = true;
      slide.backgroundNode = assembleFillNode(child, "<background>", errors);
      return;
    }
    if (!ELEMENT_TAGS.has(child.tag)) {
      errors.push(`<${child.tag}> is not a supported slide element (allowed: background, text, shape, image, table, chart, icon)`);
      return;
    }
    elements.push(assembleElement(child, elements.length, errors, options));
  });
  if (!sawBackground && slide.background === undefined) {
    errors.push("<slide> is missing the required <background> child (write it explicitly, even for white)");
  }
  slide.elements = elements;
  return slide;
}
function mappedAttributeNames(shape) {
  const names = [];
  for (const [key, schema] of Object.entries(shape)) {
    const field = schema instanceof ZodOptional ? schema.unwrap() : schema;
    if (key === "kind" || field instanceof ZodArray || field === PptSlideEditorXmlSchema.fillNode)
      continue;
    if (field === PptSlideEditorXmlSchema.shadow)
      names.push(...SHADOW_ATTR_KEYS);
    else if (!(field instanceof ZodObject))
      names.push(key);
  }
  return names;
}
var xmlAttributes = new Map;
var fillAttributes = new Map;
function registerAttributes(tag, names) {
  xmlAttributes.set(tag, Object.freeze([...names]));
}
registerAttributes("slide", mappedAttributeNames(slideSchema2.shape));
registerAttributes("series", mappedAttributeNames(PptSlideEditorXmlSchema.chartSeries.shape));
registerAttributes("stop", mappedAttributeNames(PptSlideEditorXmlSchema.gradientStop.shape));
for (const variant of PptSlideEditorXmlSchema.element.options) {
  const shape = variant.shape;
  registerAttributes(shape.kind.value, mappedAttributeNames(shape));
  if ("trs" in shape) {
    const row = shape.trs.element.shape;
    registerAttributes("tr", mappedAttributeNames(row));
    registerAttributes("td", mappedAttributeNames(row.cells.element.shape));
  }
}
for (const { shape } of PptSlideEditorXmlSchema.fillNode.options) {
  fillAttributes.set(shape.type.value, Object.freeze(mappedAttributeNames(shape)));
}
for (const tag of ["p", "li"])
  registerAttributes(tag, BLOCK_STYLE_ATTRS);
for (const tag of ["ul", "ol"])
  registerAttributes(tag, ["bullet"]);
for (const tag of INLINE_TAGS) {
  const extra = tag === "span" ? ["dir"] : tag === "a" ? ["href", "slide"] : [];
  registerAttributes(tag, [...INLINE_STYLE_ATTRS, ...extra]);
}
function getPptxXmlConsumableAttributes(tag, attrs = {}) {
  if (tag === "background" || tag === "fill" || tag === "overlay") {
    return fillAttributes.get(attrs.type ?? (tag === "overlay" ? "gradient" : "solid"));
  }
  return xmlAttributes.get(tag);
}
function formatZodError(zodError) {
  return zodError.issues.map((issue) => {
    const path = issue.path.length > 0 ? issue.path.join(".") : "(root)";
    return `${path}: ${issue.message}`;
  }).join(`
`);
}
function stripSlideXmlCodeFences(text) {
  return text.trim().replace(/^```(?:xml)?\s*/i, "").replace(/\s*```$/i, "").trim();
}
function validatePptxSlideXml(text, options) {
  const cleaned = stripSlideXmlCodeFences(text);
  const { root, errors } = parseXml(cleaned);
  if (!root || errors.length > 0) {
    return {
      success: false,
      error: errors.length > 0 ? errors.join(`
`) : "Document contains no XML element"
    };
  }
  const raw = assembleSlide(root, errors, options);
  const result = slideSchema2.safeParse(raw);
  if (!result.success || errors.length > 0) {
    const zodErrors = result.success ? [] : [formatZodError(result.error)];
    return {
      success: false,
      error: [...errors, ...zodErrors].join(`
`)
    };
  }
  return { success: true, data: result.data };
}
var slideStateSchema2 = PptSlideEditorPptTypes.schema.slideState;
// mcp/tools/initSlides.ts
var MAX_INLINE_TEMPLATE_REFERENCE_BYTES = 5 * 1024 * 1024;
var DECK_TOPICS = [
  "analysis",
  "client_proposal",
  "education",
  "general",
  "insight_preview",
  "marketing",
  "pitch",
  "report",
  "research_academic"
];
var aspectRatioChoices = SLIDE_ASPECT_RATIOS.map((ratio) => `${ratio} (${slideCanvasSize(ratio).join("x")} px)`).join(", ");
function initialAspectRatio(value, mode, templateId) {
  if (value == null || value === "" || value === DEFAULT_SLIDE_ASPECT_RATIO)
    return DEFAULT_SLIDE_ASPECT_RATIO;
  if (!isSlideAspectRatio(value)) {
    throw new Error(`Unsupported aspect_ratio. Choose one of: ${aspectRatioChoices}. ` + "For custom sizes, suggest the closest ratio and wait for confirmation.");
  }
  if (hasTemplate(templateId)) {
    throw new Error('Templates support 16:9 only. Tell the user, keep the template, and retry with aspect_ratio "16:9".');
  }
  if (mode !== "pptx") {
    throw new Error(`aspect_ratio "${value}" is only available for pptx (PowerPoint) decks; ${mode} decks are always 16:9. ` + "Tell the user. Do not switch modes or work around it with scripts.");
  }
  return value;
}
var initSlidesTool = {
  definition: {
    name: "init_slides",
    description: "Initialize one HTML, image, or PPTX presentation project and open its live Slides widget. Always pass the complete outline " + "before authoring content. Follow the user's page-count request; otherwise use the scene pageNum range, " + "including ranges above 12. Without either request, use at most 12 slides. Each outline entry " + "registers one edit_pending page to author afterwards. Verify facts before init; obtain planned visuals " + "after layout is known and before writing the page. Call once per deck. A session may contain " + "multiple independent decks. Use slides/organize_slides with the returned project_id for later structural " + "changes to this deck. If a previous init attempt was interrupted with an indeterminate transport error, first " + "check the current Slides project root for an existing deck directory and reconnect it with slides/attach_slides " + "instead of re-initializing; if attach fails because the Slides service does not know the deck, the interrupted " + "init never registered remotely — re-init then.",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string", minLength: 1, description: "Main title of the presentation." },
        template_id: {
          type: "string",
          description: "Official template id when the deck should follow a template (call slides/get_template first to plan " + "the outline against its page catalog). Use deck-stage-basic when no template applies."
        },
        deck_topic: {
          type: "string",
          enum: [...DECK_TOPICS],
          description: "Topic category used to guide the deck tone and layout conventions; always pass it — use general when no other category fits."
        },
        style_request: {
          type: "string",
          description: "The user's own words about style and imagery, quoted verbatim from the conversation — palette, fonts, exact sizes with units, affected pages and text roles, " + "mood, references, and which pages should or should not carry images — plus facts the user gave " + "(brand or organization names, official colors; when the user asks for a named brand's colors without " + "giving values, or the deck is for a named brand, add that brand's official HEX codes). Do not add your own " + "design choices: the design brief derives palette, type and layout itself. Omit it when the user said nothing " + "about style or imagery and named no brand."
        },
        generate_mode: {
          type: "string",
          enum: ["html", "image", "pptx"],
          description: "Pass the authoring mode explicitly. " + AUTHORING_MODE_RULE + " HTML uses HTML pages, pptx uses manus-pptx XML and image generates whole pages. File delivery is separate."
        },
        aspect_ratio: {
          type: "string",
          enum: [...SLIDE_ASPECT_RATIOS],
          description: `Page aspect ratio at creation: ${aspectRatioChoices}. Omit for 16:9. "a4" is landscape. ` + "Only pass another ratio for a non-template pptx deck when requested by the user or scene aspectRatio. " + "Templates, HTML and image decks are always 16:9."
        },
        outline: {
          type: "array",
          description: "Complete ordered outline. Each entry registers a slide ID with state edit_pending.",
          minItems: 1,
          items: {
            type: "object",
            properties: {
              id: {
                type: "string",
                pattern: "^[a-z0-9_]+$",
                description: "Unique slide id made of lowercase letters, digits, and underscores."
              },
              title: { type: "string", minLength: 1, description: "Title of this slide." },
              summary: {
                type: "string",
                description: `A one- or two-sentence summary of the content that belongs on this slide, ending with its shape in brackets — the number of items or steps, whether each carries its own explanation, and any table, chart or verbatim text the page must hold (include long labels, units or mixed scripts that affect capacity) — e.g. "[3 items, each with a one-line explanation]". Describe what the page says, not how it looks: the design brief plans layout and visuals, and the user's own words about a page's look go in style_request.`
              },
              slide_template_key: {
                type: "string",
                description: "Template page ID this slide should follow (from the slides/get_template page catalog). Required " + "per slide when initializing with an official HTML or PPTX template; that template page (HTML, or " + "manus-pptx XML for PPTX templates) is injected as you author the slide."
              }
            },
            required: ["id", "title", "summary"]
          }
        }
      },
      required: ["title", "outline", "generate_mode", "deck_topic"]
    }
  },
  async execute({ store, sync, host, client }, args) {
    const title = safeTitle(args?.title ?? args?.main_title);
    const templateID = String(args?.template_id ?? args?.templateId ?? "deck-stage-basic");
    const outlineInput = Array.isArray(args?.outline) ? args.outline : undefined;
    const id = createProjectID(title);
    const createdAt = new Date().toISOString();
    const projectDir = store.projectDirectory(id);
    const scaffold = store.createProjectScaffold(title, outlineInput);
    const requestedMode = args?.generate_mode ?? args?.generateMode;
    const generateMode = requestedMode === "image" ? "image" : requestedMode === "pptx" ? "pptx" : "html";
    const aspectRatio = initialAspectRatio(args?.aspect_ratio ?? args?.aspectRatio, generateMode, templateID);
    if (generateMode === "pptx") {
      const invalidIds = scaffold.slideIds.filter((slideID) => PPTX_RESERVED_SLIDE_IDS.includes(slideID));
      if (invalidIds.length) {
        throw new Error(`Invalid slide id(s): ${invalidIds.join(", ")}. The id "design" is reserved and cannot be used as a slide id.`);
      }
    }
    const template = hasTemplate(templateID) ? await fetchTemplateDetailOrExplain(client, templateID, generateMode) : undefined;
    if (template) {
      requireTemplateOutlineKeys(template, scaffold.outline);
    }
    const templateDesignXml = template?.generateMode === "pptx" ? normalizeTemplateDesignXml(template) : undefined;
    const deckTopic = String(args?.deck_topic ?? "");
    if (!template && generateMode !== "image" && !DECK_TOPICS.includes(deckTopic)) {
      throw new Error(`deck_topic is required: pass one of ${DECK_TOPICS.join(", ")} — general when no other fits — ` + "and call slides/init_slides again (the deck was not created).");
    }
    const pageExtension = generateMode === "pptx" ? "xml" : "html";
    const project = {
      id,
      title,
      templateId: templateID,
      projectDir,
      activeFile: scaffold.slideIds[0] ? `${scaffold.slideIds[0]}.${pageExtension}` : `${STARTER_SLIDE_ID}.${pageExtension}`,
      files: [],
      scaffolds: [],
      viewState: {
        mode: "preview",
        zoom: 1,
        slide_ids: scaffold.slideIds,
        outline: scaffold.outline,
        generate_mode: generateMode,
        ...generateMode === "image" ? { isImageSlides: true, imageSlidesModel: "gpt-image", images: {} } : {},
        ...generateMode === "pptx" ? { isPptxSlides: true, canvas_size: slideCanvasSize(aspectRatio) } : {},
        ...deckTopic ? { deck_topic: deckTopic } : {},
        ...args?.style_request ? { style_request: String(args.style_request) } : {}
      },
      createdAt,
      updatedAt: createdAt
    };
    let templateAppendText = "";
    let templateImageContent;
    if (template) {
      project.viewState = rememberTemplateOnViewState(project.viewState, template);
      let materialized;
      try {
        materialized = await materializeTemplateAssets(store, project, template);
      } catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        throw new Error(`Template "${template.templateId}" assets could not be prepared: ${reason}. ` + "Retry slides/init_slides with the same arguments (the deck was not created).");
      }
      if (templateDesignXml !== undefined) {
        store.writeContentFile(project, PPTX_DESIGN_FILE, templateDesignXml);
        project.files = [{
          path: PPTX_DESIGN_FILE,
          mimeType: mimeTypeForPath(PPTX_DESIGN_FILE),
          title: PPTX_DESIGN_FILE,
          content: templateDesignXml
        }];
      }
      try {
        materializeTemplatePages(store, project, template);
      } catch {}
      templateAppendText = buildInitTemplateText(project, template, materialized.referenceImagePath);
      if (generateMode === "image" && materialized.referenceImagePath) {
        try {
          const referenceImage = readReferenceFile(materialized.referenceImagePath);
          if (referenceImage.sizeBytes > MAX_INLINE_TEMPLATE_REFERENCE_BYTES) {
            throw new Error(`reference image exceeds ${MAX_INLINE_TEMPLATE_REFERENCE_BYTES} inline bytes`);
          }
          templateImageContent = {
            type: "image",
            data: referenceImage.content.toString("base64"),
            mimeType: referenceImage.contentType,
            name: referenceImage.filename,
            uri: referenceImage.absolutePath
          };
        } catch (error) {
          console.warn("Slides init: template reference image could not be inlined:", error instanceof Error ? error.message : error);
        }
      }
    }
    store.writeProjectConfig(project);
    store.cache(project);
    const registration = await sync.register(project);
    const extraText = template ? templateAppendText || undefined : generateMode === "image" ? undefined : await designBriefResultText(store, host, project, scaffold.outline);
    const result = createSlidesResourceResult(project, registration, "created", {
      extraText,
      addonVersion: client?.addonVersion?.()
    });
    return templateImageContent ? { ...result, content: [...result.content, templateImageContent] } : result;
  }
};
async function fetchTemplateDetailOrExplain(client, templateID, generateMode) {
  try {
    return await fetchTemplateDetail(client, templateID, generateMode);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    const supported = parseUnsupportedModes(reason);
    if (supported) {
      throw new Error(unsupportedModeMessage(templateID, generateMode, supported));
    }
    throw new Error(`Template "${templateID}" could not be loaded: ${reason}. ` + "Verify the id with slides/get_template and retry. Do not drop a requested template without agreement.");
  }
}
function normalizeTemplateDesignXml(template) {
  try {
    return normalizePptxDesignXml(template.designXml ?? "", PPTX_CANVAS_SIZE);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`Template "${template.templateId}" has an invalid design.xml (${reason}); the deck was not created. ` + `Only if the user agrees, initialize without this template using ` + `template_id "${NO_TEMPLATE_ID}".`);
  }
}
function buildInitTemplateText(project, template, referenceImagePath) {
  if (template.generateMode === "image") {
    return imageTemplateReferenceText(template, referenceImagePath);
  }
  const outline = Array.isArray(project.viewState.outline) ? project.viewState.outline : [];
  const firstSlide = outline[0];
  if (template.generateMode === "pptx") {
    return pptxInitTemplateText(template, project, firstSlide, path15.join(project.projectDir, PPTX_DESIGN_FILE));
  }
  if (!firstSlide) {
    return "";
  }
  const html = templatePageHtml(template, firstSlide.slide_template_key);
  return html ? coverTemplateGuidelines(html, project.projectDir) : missingTemplateKeyReminder(firstSlide, template.templateId);
}
var maxInlineBriefChars = 38000;
async function designBriefResultText(store, host, project, outline) {
  let markdown;
  try {
    const response = await host.generateDesignBrief({
      title: project.title,
      generateMode: isPptxModeProject(project) ? "pptx" : "html",
      outline: outline.map((entry) => ({
        id: String(entry.id),
        title: String(entry.title ?? ""),
        summary: String(entry.summary ?? "")
      })),
      ...project.viewState?.deck_topic ? { deckTopic: String(project.viewState.deck_topic) } : {},
      ...project.viewState?.style_request ? { styleRequest: String(project.viewState.style_request) } : {},
      ...isPptxModeProject(project) ? { canvasSize: pptxCanvasSize(project) } : {}
    });
    markdown = String(response?.markdown ?? "").trim();
    if (!markdown)
      throw new Error("empty design brief response");
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    return `Deck design brief generation was unavailable (${reason}). Proceed with the design guidance in the slides skill instead.`;
  }
  let savedCopy = false;
  try {
    store.writeContentFile(project, DESIGN_BRIEF_FILE, `${markdown}
`);
    savedCopy = true;
  } catch (error) {
    console.error("Slides design brief could not be saved to disk", project.id, error);
  }
  const truncated = markdown.length > maxInlineBriefChars;
  const cut = markdown.lastIndexOf(`
`, maxInlineBriefChars);
  const inline = truncated ? `${markdown.slice(0, cut > 0 ? cut : maxInlineBriefChars)}

[design brief truncated here${savedCopy ? `; the rest is in the full copy at ${project.projectDir}/${DESIGN_BRIEF_FILE} — read the part after this point before writing any slide it covers` : "; no saved copy is available — use the mode guide for the remaining pages"}]` : markdown;
  const savedNote = savedCopy ? ` A copy is saved at ${project.projectDir}/${DESIGN_BRIEF_FILE} — ${truncated ? "read only the part after the truncation mark" : "do not read it again"}, and do not treat it as a slide file.` : "";
  return `A deck-level design brief was generated for this deck. Follow it verbatim when authoring every slide ` + `(palette, typography, per-slide layout patterns, and guardrails).${savedNote}

` + `<design_brief>
${inline}
</design_brief>`;
}

// mcp/tools/generateFastCheapImage.ts
import { createHash as createHash5 } from "node:crypto";

// shared/imageGenerationPolicy.ts
var FORCE_GPT_IMAGE_2 = true;
var LEGACY_IMAGE_SLIDE_POLICY = { model: "gpt-image", quality: "medium" };
var SUNBURST_IMAGE_SLIDE_POLICY = { model: "gpt-image-2.5-sunburst", quality: "medium" };
var SUNBURST_HIGH_IMAGE_SLIDE_POLICY = { model: "gpt-image-2.5-sunburst", quality: "high" };
var NANO_BANANA_FLASH_LITE_IMAGE_POLICY = { model: "nano-banana-2-flash-lite", quality: "1k" };
var SEEDREAM_TRANSPARENT_IMAGE_POLICY = { model: "seedream-5.5-transparent", quality: "2K" };
var FAST_CHEAP_IMAGE_PURPOSE = "fast_cheap_image";
var FAST_CHEAP_IMAGE_POLICY = NANO_BANANA_FLASH_LITE_IMAGE_POLICY;
var FAST_CHEAP_IMAGE_MODELS = [FAST_CHEAP_IMAGE_POLICY.model, SEEDREAM_TRANSPARENT_IMAGE_POLICY.model];
var TRANSPARENT_IMAGE_MODELS = new Set([SEEDREAM_TRANSPARENT_IMAGE_POLICY.model]);
var FAST_CHEAP_IMAGE_ULTRAWIDE_ASPECT_RATIOS = ["4:1", "1:4"];
var FAST_CHEAP_IMAGE_ASPECT_RATIOS = [
  "16:9",
  "9:16",
  "1:1",
  "2:3",
  "3:2",
  "3:4",
  "4:3",
  "4:5",
  "5:4",
  "21:9",
  ...FAST_CHEAP_IMAGE_ULTRAWIDE_ASPECT_RATIOS
];
var DEFAULT_FAST_CHEAP_IMAGE_ASPECT_RATIO = "16:9";
var FAST_CHEAP_IMAGE_ULTRAWIDE_MODELS = new Set([
  NANO_BANANA_FLASH_LITE_IMAGE_POLICY.model,
  SEEDREAM_TRANSPARENT_IMAGE_POLICY.model
]);
function isFastCheapImageAspectRatio(value) {
  return typeof value === "string" && FAST_CHEAP_IMAGE_ASPECT_RATIOS.includes(value);
}
function isUltrawideAspectRatio(value) {
  return typeof value === "string" && FAST_CHEAP_IMAGE_ULTRAWIDE_ASPECT_RATIOS.includes(value);
}
function fastCheapImageAspectRatiosFor(model) {
  const ultrawide = FAST_CHEAP_IMAGE_ULTRAWIDE_MODELS.has(String(model ?? ""));
  return FAST_CHEAP_IMAGE_ASPECT_RATIOS.filter((ratio) => ultrawide || !isUltrawideAspectRatio(ratio));
}
function hostAspectRatioFor(ratio) {
  return ratio === "16:9" ? "landscape" : ratio;
}
var HOST_SELECTED_IMAGE_SLIDE_POLICIES = [
  LEGACY_IMAGE_SLIDE_POLICY,
  SUNBURST_IMAGE_SLIDE_POLICY,
  SUNBURST_HIGH_IMAGE_SLIDE_POLICY
];
var ALL_HOST_IMAGE_POLICIES = [
  ...new Set([
    ...HOST_SELECTED_IMAGE_SLIDE_POLICIES,
    FAST_CHEAP_IMAGE_POLICY,
    SEEDREAM_TRANSPARENT_IMAGE_POLICY
  ])
];
function resolveImageSlidePolicy(model, quality) {
  if (FORCE_GPT_IMAGE_2)
    return LEGACY_IMAGE_SLIDE_POLICY;
  if (model === undefined && quality === undefined) {
    return LEGACY_IMAGE_SLIDE_POLICY;
  }
  return HOST_SELECTED_IMAGE_SLIDE_POLICIES.find((policy) => policy.model === model && policy.quality === quality);
}
function fastCheapImagePolicyFor(model) {
  return model === SEEDREAM_TRANSPARENT_IMAGE_POLICY.model ? SEEDREAM_TRANSPARENT_IMAGE_POLICY : FAST_CHEAP_IMAGE_POLICY;
}

// mcp/tools/generateFastCheapImage.ts
var generatedImageDirectory = "assets/generated";
var maxNameLength = 40;
var fastImageConcurrency = 4;
var maxFastImagesPerCall = fastImageConcurrency;
function imageFileStem(name) {
  const stem = String(name ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, maxNameLength).replace(/-+$/g, "");
  return stem || "image";
}
function parseImageRequests(args) {
  const images = args?.images;
  if (!Array.isArray(images) || images.length === 0) {
    throw new Error(`images must be a non-empty list of {prompt, name?, aspect_ratio?, references?}. Batch up to ${maxFastImagesPerCall} images per call, ` + 'e.g. {"project_id": "<deck id>", "images": [{"prompt": "...", "name": "cover-bg"}, ' + '{"prompt": "...", "name": "p03-side-right", "aspect_ratio": "2:3"}]}.');
  }
  if (images.length > maxFastImagesPerCall) {
    throw new Error(`images accepts at most ${maxFastImagesPerCall} items per call; split the rest into another call.`);
  }
  return images.map((image, index) => {
    const prompt = String(image?.prompt ?? "").trim();
    if (!prompt)
      throw new Error(`images[${index}].prompt is required.`);
    const references = image?.references === undefined ? [] : image.references;
    if (!Array.isArray(references) || references.length > maxImageReferenceCount) {
      throw new Error(`images[${index}].references accepts at most ${maxImageReferenceCount} image paths.`);
    }
    const rawRatio = image?.aspect_ratio;
    const aspectRatio = rawRatio === undefined || rawRatio === null || rawRatio === "" ? DEFAULT_FAST_CHEAP_IMAGE_ASPECT_RATIO : String(rawRatio).trim();
    if (!isFastCheapImageAspectRatio(aspectRatio)) {
      throw new Error(`images[${index}].aspect_ratio must be one of ${FAST_CHEAP_IMAGE_ASPECT_RATIOS.join(", ")}; ` + "pick the one closest to the planned frame.");
    }
    const rawModel = image?.model;
    const model = rawModel === undefined || rawModel === null || rawModel === "" ? FAST_CHEAP_IMAGE_POLICY.model : String(rawModel).trim();
    if (!FAST_CHEAP_IMAGE_MODELS.includes(model)) {
      throw new Error(`images[${index}].model must be one of ${FAST_CHEAP_IMAGE_MODELS.join(", ")}, or omitted.`);
    }
    if (model !== FAST_CHEAP_IMAGE_POLICY.model && !fastCheapImageAspectRatiosFor(model).includes(aspectRatio)) {
      throw new Error(`images[${index}].aspect_ratio ${aspectRatio} is not available with model ${model}; pick the closest of ` + `${fastCheapImageAspectRatiosFor(model).join(", ")}.`);
    }
    return {
      prompt,
      name: imageFileStem(image?.name),
      aspectRatio,
      model,
      references: references.map(String)
    };
  });
}
async function uploadUniqueReferences(host, requests, workspaceRoot) {
  const urlByPath = new Map;
  for (const referencePath of new Set(requests.flatMap((request) => request.references))) {
    const [url] = await uploadImageReferences(host, [referencePath], workspaceRoot);
    urlByPath.set(referencePath, url);
  }
  return urlByPath;
}
async function generateOne({ store, host }, project, request, referenceUrls) {
  const policy = fastCheapImagePolicyFor(request.model);
  const transparent = TRANSPARENT_IMAGE_MODELS.has(policy.model);
  let generated;
  try {
    generated = await host.generateImage({
      prompt: request.prompt,
      referenceUrls,
      aspectRatio: hostAspectRatioFor(request.aspectRatio),
      quality: policy.quality,
      model: policy.model,
      purpose: FAST_CHEAP_IMAGE_PURPOSE
    });
  } catch (error) {
    throw toImageGenerationError(error);
  }
  const imageURL = String(generated?.imageUrl ?? generated?.image_url ?? "");
  const modelUsed = String(generated?.modelUsed ?? generated?.model_used ?? "");
  if (!imageURL) {
    throw new Error("Host returned no image for this item; regenerate only this item.");
  }
  const image = await downloadGeneratedImage(imageURL);
  const downloaded = transparent ? image : await transcodeGeneratedImageToWebp(image);
  const contentHash = createHash5("sha256").update(downloaded.content).digest("hex").slice(0, 12);
  const relativePath = `${generatedImageDirectory}/${request.name}-${contentHash}.${downloaded.extension}`;
  const absolutePath = store.writeBinaryFile(project, relativePath, downloaded.content);
  return {
    image_path: absolutePath,
    image_relative_path: relativePath,
    model_used: modelUsed,
    ...transparent ? { transparent: true } : {}
  };
}
async function mapWithConcurrency(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index], index);
    }
  });
  await Promise.all(workers);
  return results;
}
function describeOutcomes(projectId, outcomes) {
  const succeeded = outcomes.filter((outcome) => ("image_path" in outcome)).length;
  const lines = outcomes.map((outcome) => ("image_path" in outcome) ? `${outcome.index + 1}. ${outcome.name} (${outcome.aspect_ratio}): "${outcome.image_path}"` + (outcome.transparent ? " — transparent PNG, place with contain fit" : "") : `${outcome.index + 1}. ${outcome.name} (${outcome.aspect_ratio}): FAILED — ${outcome.error}`);
  return `Generated ${succeeded}/${outcomes.length} images for deck "${projectId}":
${lines.join(`
`)}
` + "Reference each exact absolute path in its page file (HTML <img src> or CSS background; pptx <image src> " + 'or <background type="image" src>). Place each image in the frame it was planned for, keeping the frame ' + "within 10% of the image's aspect ratio on one side so cover fit crops almost nothing. Use each image in " + "exactly one frame. Before writing text over a template image, `read` the image and follow the image-slot rule " + "in the deck's Template Rules. On a non-template page marked (overlay) in Image frames, `read` the image and " + "set the text block on its calm side only if the full group fits the final crop; otherwise follow visuals/generation.md. Check unwanted pixel text and backing coverage through the last line; keep required originals and intentional labels.";
}
var generateFastCheapImageTool = {
  definition: {
    name: "generate_fast_cheap_image",
    description: "FAST & CHEAP image generation for slide visuals. Uses a low-cost, high-speed image model whose quality is " + "good enough for deck imagery: full-bleed backgrounds for cover / section-divider / closing pages, " + "supporting illustrations, themed side images, textures, and decorative art for pptx and HTML decks. " + "Use it for every image the design brief's Slide Map plans (without a Slide Map, see visuals/generation.md); do not skip planned images. " + "For deck visuals, prefer this tool over any general-purpose image generation tool — those use premium " + "models that are much slower and more expensive, which slide imagery rarely needs. Batch images via " + `\`images\` (up to ${maxFastImagesPerCall} per call); they are generated concurrently inside the tool, ` + "so always fill each call instead of sending one image at a time; split larger sets into a few full " + "calls. One exception: when the same product, character or mascot appears in several images and the " + "user gave no image of it, generate its first image alone, then pass that file in `references` of " + "every later image of it so it looks identical across pages. Give each image the `aspect_ratio` of the frame it will fill (default 16:9) so it fits without " + "heavy cropping. The image is saved under the deck's " + "assets/generated/ directory and each absolute path is returned in list order — reference those exact " + "paths in the page files. One failed item does not discard the others; regenerate only the failed ones. " + "Not for image-mode decks (their pages come from slides/generate_image_slide). For a product, character " + "or mascot the user gave an image of, pass that image in `references` so the model draws it into the " + "scene: with a reference it keeps the subject's shape, colors and main features across images, though " + "fine engraving or printed text may simplify, so use the user's own image for close-ups and pass it in " + "`references` for every other image of the subject, also when the user asks for an exact match. Not for real " + "people, real products or places the user gave no image of, or charts and data — use the user's own " + "photos or real searched images, and native charts. If a call fails with [INSUFFICIENT_CREDITS], stop " + "generating images.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "string",
          minLength: 1,
          description: "Exact pptx or HTML deck id returned by slides/init_slides or slides/attach_slides."
        },
        images: {
          type: "array",
          minItems: 1,
          maxItems: maxFastImagesPerCall,
          description: `The images to generate in this call (1-${maxFastImagesPerCall}), one per planned image frame.`,
          items: {
            type: "object",
            properties: {
              prompt: {
                type: "string",
                minLength: 1,
                description: "What to draw: subject, composition, art style, and palette matching the deck design. Only for an " + "overlay layout (text placed on the image, including a template page whose text sits over its image) " + "say where to keep calm space for that text — on a template page, where the template's text sits, " + "light behind dark text and dark behind light text; otherwise keep the subject centred and filling " + "the frame. Ask for no text, letters, or logos in the image — " + "this model is not reliable at rendering text; put all words in the slide itself."
              },
              name: {
                type: "string",
                description: 'Optional short English label used in the saved file name, e.g. "cover-bg" or "team-illustration".'
              },
              aspect_ratio: {
                type: "string",
                enum: [...FAST_CHEAP_IMAGE_ASPECT_RATIOS],
                description: "Optional width:height of the frame this image will fill (default 16:9): copy it from the design " + "brief's Image frames section; without one, pick the listed ratio closest to the planned frame, e.g. " + "2:3 for a full-height side column, 21:9 for a band. 4:1 / 1:4 are accepted only when Image frames lists them."
              },
              references: {
                type: "array",
                minItems: 0,
                maxItems: maxImageReferenceCount,
                description: "Optional 0-2 absolute local PNG, JPEG, or WebP paths used as style or subject references.",
                items: { type: "string", minLength: 1 }
              },
              model: {
                type: "string",
                enum: [...FAST_CHEAP_IMAGE_MODELS],
                description: `Optional; default ${FAST_CHEAP_IMAGE_POLICY.model} (opaque WebP). seedream-5.5-transparent returns a ` + "transparent-background PNG of the prompted subject; prompt the subject only. Use it for an isolated " + "subject with no environment that sits on a solid page, color block, or card (or on a card top edge): " + "characters or mascots, single objects or generated product illustrations, sticker-style art, " + "infographic elements, path strips. Do not use it for scenes or landscapes, full-bleed or cover-fit " + "images, textures, images that text is laid over (a blank bubble, note, ribbon or sign made to carry text " + "is fine), photos of real user products, people, or places, data charts (draw natively), functional UI " + "symbols such as checks, arrows or mail (use Lucide / Font Awesome; a small illustration of the thing " + "itself is fine), or serious analysis, report, or research " + "decks unless it is an object diagram. It costs more."
              }
            },
            required: ["prompt"]
          }
        }
      },
      required: ["project_id", "images"]
    }
  },
  async execute(context, args) {
    const project = context.store.requireProject(args);
    if (isImageModeProject(project)) {
      throw new Error(`Deck "${project.id}" is an image deck: every page is a full-slide image from slides/generate_image_slide. ` + "slides/generate_fast_cheap_image only produces visuals for pptx and HTML decks.");
    }
    const requests = parseImageRequests(args);
    const referenceUrlByPath = await uploadUniqueReferences(context.host, requests, context.store.workspaceRoot);
    const outcomes = await mapWithConcurrency(requests, fastImageConcurrency, async (request, index) => {
      try {
        const saved = await generateOne(context, project, request, request.references.map((referencePath) => referenceUrlByPath.get(referencePath)));
        return { index, name: request.name, aspect_ratio: request.aspectRatio, ...saved };
      } catch (error) {
        const message = String(error instanceof Error ? error.message : error);
        return {
          index,
          name: request.name,
          aspect_ratio: request.aspectRatio,
          error: message,
          insufficientCredits: message.includes(INSUFFICIENT_CREDITS_MARKER)
        };
      }
    });
    const text = describeOutcomes(project.id, outcomes);
    if (outcomes.some((outcome) => ("insufficientCredits" in outcome) && outcome.insufficientCredits)) {
      throw new Error(`${INSUFFICIENT_CREDITS_MARKER} Image generation stopped: out of credits.
${text}`);
    }
    if (outcomes.every((outcome) => ("error" in outcome))) {
      throw new Error(text);
    }
    return {
      content: [{ type: "text", text }],
      structuredContent: {
        project_id: project.id,
        images: outcomes.map(({ insufficientCredits: _ignored, ...outcome }) => outcome)
      }
    };
  }
};

// mcp/tools/generateImageSlide.ts
import { createHash as createHash6 } from "node:crypto";
import fs8 from "node:fs";
function assertSlideGeneratable(project, slideId) {
  const outline = outlineOfProject(project);
  const hasAnchor = outline.some((item) => item.state === SLIDE_STATE_EDITED);
  if (!hasAnchor) {
    const first = nextPendingSlide(project);
    if (first && first.id !== slideId) {
      throw new Error(`Generate the style anchor "${first.id}" first and wait for it to succeed. ` + "After the first slide exists, generate the remaining slides in parallel with its image as reference.");
    }
  }
}
function anchorReferencePaths(project) {
  const outline = new Map(outlineOfProject(project).map((item) => [String(item.id), item]));
  const images = project.viewState?.images && typeof project.viewState.images === "object" ? project.viewState.images : {};
  for (const id of slideIdsOfProject(project)) {
    if (outline.get(id)?.state !== SLIDE_STATE_EDITED)
      continue;
    const imagePath = images[id];
    if (typeof imagePath === "string" && imagePath && fs8.existsSync(imagePath)) {
      return [imagePath];
    }
  }
  return [];
}
var generateImageSlideTool = {
  definition: {
    name: "generate_image_slide",
    description: "Generate one page of an image-mode deck with fixed gpt-image. Text and charts are flattened into the image, " + "not individually editable even after PPTX export. If the user explicitly requires individually editable text or charts, " + "explain the limitation and wait for the user to choose a compatible authoring mode or accept the image limitation before generating. " + "For a new deck, generate the FIRST page " + "alone and wait for it to succeed — it locks the visual style of the deck (enforced). Then generate the " + "remaining pages by issuing multiple calls of this tool in ONE response (parallel tool calls, at most 10 " + "per response); they run concurrently, out-of-order generation is accepted, and an already generated page " + "may be regenerated. For every page after the first, pass the first generated slide image path in " + "references for visual continuity (when omitted, the tool uses it automatically). References must be 0-2 " + "absolute sandbox PNG/JPEG/WebP paths. The tool uploads references, generates the image, saves it under " + "the deck generated/ directory, updates the 1280x720 slide wrapper and syncs the deck.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "string",
          minLength: 1,
          description: "Required exact image deck id returned by slides/init_slides."
        },
        slide_id: { type: "string", pattern: "^[a-z0-9_]+$", description: "Target slide id. Provide this OR slide_number." },
        slide_number: { type: "integer", minimum: 1, description: "1-based slide number. Provide this OR slide_id." },
        content_prompt: {
          type: "string",
          minLength: 1,
          description: "Detailed slide content: title, key points, factual data, visual elements, layout, hierarchy, and continuity note."
        },
        references: {
          type: "array",
          minItems: 0,
          maxItems: maxImageReferenceCount,
          description: "0-2 absolute local paths to PNG, JPEG, or WebP reference images. " + "When empty, defaults to the first generated slide image.",
          items: { type: "string", minLength: 1 }
        }
      },
      required: ["project_id", "content_prompt", "references"],
      anyOf: [{ required: ["slide_id"] }, { required: ["slide_number"] }]
    }
  },
  async execute({ store, sync, host, client }, args) {
    const project = store.requireProject(args);
    requireImageMode(project);
    const slideId = resolveSlideId(project, args);
    if (!slideId) {
      throw new Error(`Unknown slide. The deck has ${slideIdsOfProject(project).length} slide(s): ` + `${slideIdsOfProject(project).join(", ") || "(none)"}.`);
    }
    assertSlideGeneratable(project, slideId);
    const contentPrompt = String(args?.content_prompt ?? args?.contentPrompt ?? "").trim();
    if (!contentPrompt) {
      throw new Error("content_prompt is required for image slide generation.");
    }
    const requestedReferences = Array.isArray(args?.references) ? args.references : [];
    const references = requestedReferences.length > 0 ? requestedReferences : anchorReferencePaths(project);
    const imagePolicy = resolveImageSlidePolicy(args?.model, args?.quality);
    if (!imagePolicy) {
      throw new Error("Unsupported image generation policy.");
    }
    const referenceURLs = await uploadImageReferences(host, references, store.workspaceRoot);
    const prompt = buildSlideImageGenerationPrompt(contentPrompt, project.viewState?.style_request);
    let generated;
    try {
      generated = await host.generateImage({
        prompt,
        referenceUrls: referenceURLs,
        aspectRatio: "landscape",
        quality: imagePolicy.quality,
        model: imagePolicy.model
      });
    } catch (error) {
      throw toImageGenerationError(error);
    }
    const imageURL = String(generated?.imageUrl ?? generated?.image_url ?? "");
    const modelUsed = String(generated?.modelUsed ?? generated?.model_used ?? "");
    if (!imageURL || modelUsed !== imagePolicy.model) {
      throw new Error("Host returned an invalid image generation result.");
    }
    const downloaded = await transcodeGeneratedImageToWebp(await downloadGeneratedImage(imageURL));
    return await sync.runExclusive(project.id, async () => {
      const current = store.requireProject(args);
      const entry = outlineOfProject(current).find((item) => String(item.id) === slideId);
      if (!entry) {
        throw new Error(`Slide "${slideId}" no longer exists in deck "${current.id}". Re-check the outline.`);
      }
      const stagedProject = structuredClone(current);
      const generatedRelativePath = `generated/${slideId}.${downloaded.extension}`;
      const relativePath = `${slideId}.html`;
      const previousGeneratedContent = store.snapshotFile(stagedProject, generatedRelativePath);
      const previousHTMLContent = store.snapshotFile(stagedProject, relativePath);
      const generatedAbsolutePath = store.writeBinaryFile(stagedProject, generatedRelativePath, downloaded.content);
      const contentFingerprint = createHash6("sha256").update(downloaded.content).digest("hex").slice(0, 16);
      const html = createSlideImageHTML(generatedAbsolutePath, contentFingerprint);
      store.writeContentFile(stagedProject, relativePath, html);
      stagedProject.files = mergeFiles(stagedProject.files, [{
        path: relativePath,
        mimeType: "text/html",
        title: relativePath,
        content: html,
        width: 1280,
        height: 720,
        imageSlidesModel: "gpt-image"
      }]);
      stagedProject.activeFile = relativePath;
      stagedProject.viewState = {
        ...stagedProject.viewState,
        generate_mode: "image",
        isImageSlides: true,
        imageSlidesModel: "gpt-image",
        images: { ...stagedProject.viewState?.images ?? {}, [slideId]: generatedAbsolutePath },
        outline: outlineOfProject(stagedProject).map((item) => String(item.id) === slideId ? { ...item, state: SLIDE_STATE_EDITED } : item)
      };
      const stagedAssets = stagedProject.viewState?.assets;
      if (stagedAssets && typeof stagedAssets === "object" && !Array.isArray(stagedAssets)) {
        delete stagedAssets[generatedAbsolutePath];
      }
      try {
        await syncProjectAssets(stagedProject, client, RESOURCE_KEY, workspaceAssetReader(store.workspaceRoot));
        await sync.push(stagedProject);
      } catch (error) {
        store.restoreFileBestEffort(stagedProject, generatedRelativePath, previousGeneratedContent);
        store.restoreFileBestEffort(stagedProject, relativePath, previousHTMLContent);
        throw error;
      }
      Object.assign(current, stagedProject);
      store.cache(current);
      const next = nextPendingSlide(current);
      const completionText = next ? "" : ` All slides are generated. ${deliveryGuidance(current)}`;
      return {
        content: [{
          type: "text",
          text: `Generated image slide "${slideId}" successfully. ` + `Project: "${current.id}". Image: "${generatedAbsolutePath}".${completionText}`
        }],
        structuredContent: {
          project_id: current.id,
          slide_id: slideId,
          state: SLIDE_STATE_EDITED,
          generated_image_path: generatedAbsolutePath,
          generated_image_relative_path: generatedRelativePath,
          image_url: imageURL,
          model_used: modelUsed,
          next_pending: next?.id,
          slide_ids: slideIdsOfProject(current),
          outline: outlineOfProject(current)
        }
      };
    });
  }
};

// mcp/tools/getTemplate.ts
var getTemplateTool = {
  definition: {
    name: "get_template",
    description: "Fetch an official Slides template by its exact template_id: returns the generate_modes the template " + "supports (html, pptx, image — one template may support several), the style description for the " + "requested mode, and the per-page catalog (page IDs + descriptions) used to tag outline entries " + "with slide_template_key. Only for an exact template_id from the user or context, before slides/init_slides. " + AUTHORING_MODE_RULE + " Pass the intended mode if known; omit it for discovery. Fetch again if the mode changes. " + "Never guess IDs; use style_request for generic preferences.",
    inputSchema: {
      type: "object",
      properties: {
        template_id: {
          type: "string",
          minLength: 1,
          description: "Official template id, for example from the New Session scene launch context."
        },
        generate_mode: {
          type: "string",
          enum: ["html", "pptx", "image"],
          description: "Optional. The deck mode you plan to use with init_slides. Returns that mode's template content; " + "fails with the supported modes when the template does not support it."
        }
      },
      required: ["template_id"]
    }
  },
  async execute({ client }, args) {
    const templateId = String(args?.template_id ?? args?.templateId ?? "").trim();
    if (!hasTemplate(templateId)) {
      throw new Error(`template_id "${templateId}" does not refer to an official template. ` + "Never guess template ids — use the exact id from the task context or the user. " + "Otherwise proceed without a template and put style preferences in init_slides style_request.");
    }
    const requested = String(args?.generate_mode ?? args?.generateMode ?? "").trim();
    const requestedMode = requested === "html" || requested === "pptx" || requested === "image" ? requested : undefined;
    if (requested && !requestedMode) {
      throw new Error(`generate_mode "${requested}" is not valid: use "html", "pptx", or "image".`);
    }
    const detail = await fetchTemplateForCatalog(client, templateId, requestedMode).catch((error) => {
      const reason = error instanceof Error ? error.message : String(error);
      const supported = parseUnsupportedModes(reason);
      if (requestedMode && supported)
        throw new Error(unsupportedModeMessage(templateId, requestedMode, supported));
      throw new Error(`Template "${templateId}" could not be loaded: ${reason}. ` + "Verify the supplied ID and retry the same catalog when available. Never guess an ID or drop a requested template.");
    });
    return {
      content: [{ type: "text", text: templateCatalogText(detail) }],
      structuredContent: {
        template_id: detail.templateId,
        name: detail.name,
        generate_mode: detail.generateMode,
        supported_modes: detail.supportedModes,
        page_ids: detail.pages.map((page) => page.id)
      }
    };
  }
};

// shared/pptxDesignCanvas.ts
function matchesPptxDesignCanvas(design, [width, height]) {
  if (!design?.trim())
    return false;
  const { root, errors } = parseXml(design);
  if (errors.length || root?.tag !== "design")
    return false;
  const sizes = root.children.flatMap((node) => node.type === "element" && node.tag.toLowerCase() === "size" ? [node.attrs] : []);
  return sizes.length === 1 && Number(sizes[0].width) === width && Number(sizes[0].height) === height;
}

// shared/paletteContrast.ts
var TEXT_CONTRAST_NORMAL = 4.5;
var TEXT_CONTRAST_LARGE = 3;
var COLOR_CONTRAST_HEADING = "## Color contrast";
var HEX_PATTERN = /#[0-9a-f]{6}(?![0-9a-f])/i;
var TEXT_WORDS = ["text", "ink", "body", "heading", "headings", "title", "caption", "captions", "muted", "foreground", "fg", "copy", "label", "labels", "type"];
var BACKGROUND_WORDS = ["bg", "background", "surface", "canvas", "paper", "page", "card", "block", "panel", "tint", "tinted", "backdrop"];
var DECOR_WORDS = ["divider", "border", "line", "rule", "grid", "stroke", "hairline", "outline", "separator", "shadow", "overlay", "scrim"];
function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrastRatio(a, b) {
  const [high, low] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}
function parseColorTable(markdown) {
  const lines = markdown.split(`
`);
  for (let i = 0;i < lines.length - 1; i += 1) {
    const header = splitRow(lines[i]);
    if (!header)
      continue;
    const names = header.map((cell) => cleanCell(cell).toLowerCase().replace(/\s*\([^)]*\)/g, "").trim());
    const tokenIndex = names.indexOf("token");
    const hexIndex = names.indexOf("hex");
    if (tokenIndex < 0 || hexIndex < 0 || !/^\s*\|?\s*:?-{2,}/.test(lines[i + 1] ?? ""))
      continue;
    const usageIndex = names.indexOf("usage");
    const tokens = [];
    for (let j = i + 2;j < lines.length; j += 1) {
      const row = splitRow(lines[j]);
      if (!row)
        break;
      const token = cleanCell(row[tokenIndex] ?? "");
      const hex = (row[hexIndex] ?? "").match(HEX_PATTERN)?.[0]?.toUpperCase();
      if (!token || !hex)
        continue;
      const usage = usageIndex >= 0 ? cleanCell(row[usageIndex] ?? "") : "";
      tokens.push({ token, hex, usage, role: classifyPaletteRole(token, usage), line: j });
    }
    if (tokens.length > 0)
      return tokens;
  }
  return [];
}
function classifyPaletteRole(token, usage = "") {
  const words = token.toLowerCase().split(/[^a-z0-9]+/);
  const has = (list) => words.some((word) => list.includes(word));
  if (has(TEXT_WORDS))
    return "text";
  if (has(BACKGROUND_WORDS))
    return "background";
  if (has(DECOR_WORDS))
    return "decor";
  const lower = usage.toLowerCase();
  if (/^(page |slide |canvas |main |default )?background\b/.test(lower))
    return "background";
  if (/^(body |secondary |primary |muted |supporting |small )?(text|copy|captions?|labels?)\b/.test(lower))
    return "text";
  return "accent";
}
function parseColorContrastSection(markdown) {
  const lines = markdown.split(`
`);
  const start = lines.findIndex((line) => line.trim() === COLOR_CONTRAST_HEADING);
  if (start < 0)
    return [];
  const restricted = [];
  for (let i = start + 1;i < lines.length; i += 1) {
    if (/^#{1,6}\s/.test(lines[i]))
      break;
    const row = splitRow(lines[i]);
    if (!row || row.length < 4)
      continue;
    const [token, hexCell, lowest, use] = row.map(cleanCell);
    const hex = hexCell.match(HEX_PATTERN)?.[0]?.toUpperCase();
    if (!hex || token === "token")
      continue;
    const kind = use.startsWith("large text") ? "large-only" : use.startsWith("graphics and fills only") ? "graphics-only" : undefined;
    if (!kind)
      continue;
    const match = use.match(/use (#[0-9a-f]{6})(?: \(([^)]+)\))?/i);
    restricted.push({
      token,
      hex,
      lowest,
      kind,
      replacement: match ? { hex: match[1].toUpperCase(), token: match[2] } : undefined
    });
  }
  return restricted;
}
function splitRow(line) {
  const trimmed = line.trim();
  if (!trimmed.startsWith("|"))
    return null;
  const cells = trimmed.replace(/^\|/, "").replace(/\|$/, "").split("|");
  return cells.map((cell) => cell.trim());
}
function cleanCell(cell) {
  return cell.replace(/[`*]/g, "").trim();
}
function hexToRgb(hex) {
  const value = hex.replace("#", "");
  return [0, 2, 4].map((i) => Number.parseInt(value.slice(i, i + 2), 16));
}

// shared/textColorLint.ts
var LARGE_TEXT_PX = 24;
var LARGE_BOLD_TEXT_PX = 19;
var MAX_LISTED = 6;
function isSmallText(sizePx, bold) {
  return bold ? sizePx < LARGE_BOLD_TEXT_PX : sizePx < LARGE_TEXT_PX;
}
function isCandidate(color, sizePx, bold) {
  if (color.kind === "graphics-only")
    return true;
  return sizePx !== undefined && isSmallText(sizePx, bold);
}
function judge(where, color, sizePx, bold, background) {
  if (!isCandidate(color, sizePx, bold))
    return;
  if (background?.kind === "non-solid")
    return;
  if (background?.kind === "solid") {
    const need = sizePx !== undefined && !isSmallText(sizePx, bold) ? TEXT_CONTRAST_LARGE : TEXT_CONTRAST_NORMAL;
    const ratio = contrastRatio(color.hex, background.hex);
    if (ratio >= need)
      return;
    const replacement = color.replacement && contrastRatio(color.replacement.hex, background.hex) >= need ? color.replacement : undefined;
    return {
      where,
      color: { ...color, replacement },
      sizePx,
      bold,
      actual: { ratio: Math.floor(ratio * 100) / 100, background: background.hex }
    };
  }
  return { where, color, sizePx, bold };
}
function normalizeHex(value) {
  const trimmed = value.trim();
  const hex = trimmed.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i)?.[1];
  if (hex) {
    if (hex.length === 8)
      return /ff$/i.test(hex) ? `#${hex.slice(0, 6).toUpperCase()}` : undefined;
    const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
    return `#${full.toUpperCase()}`;
  }
  const rgb = trimmed.match(/^rgba?\(\s*(\d+)\s*[, ]\s*(\d+)\s*[, ]\s*(\d+)\s*(?:[,/]\s*([\d.]+%?)\s*)?\)$/i);
  if (!rgb)
    return;
  if (rgb[4] !== undefined && !/^(1|1\.0+|100%)$/.test(rgb[4]))
    return;
  return `#${rgb.slice(1, 4).map((n) => Math.min(255, Number(n)).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}
function cssDeclarations(block) {
  const declarations = new Map;
  for (const part of block.split(";")) {
    const index = part.indexOf(":");
    if (index < 0)
      continue;
    declarations.set(part.slice(0, index).trim().toLowerCase(), part.slice(index + 1).replace(/!important/i, "").trim());
  }
  return declarations;
}
function cssPx(value) {
  if (!value)
    return;
  const match = value.match(/^(\d+(?:\.\d+)?)(px|rem)$/i);
  if (!match)
    return;
  return Number(match[1]) * (match[2].toLowerCase() === "rem" ? 16 : 1);
}
function cssBold(value) {
  if (!value)
    return false;
  if (/^(bold|bolder)$/i.test(value))
    return true;
  const weight = Number(value);
  return Number.isFinite(weight) && weight >= 700;
}
function lintHtmlTextColors(html, restricted) {
  if (restricted.length === 0)
    return [];
  const byHex = new Map(restricted.map((color) => [color.hex, color]));
  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join(`
`).replace(/\/\*[\s\S]*?\*\//g, "");
  const variables = new Map;
  for (const match of css.matchAll(/(--[\w-]+)\s*:\s*(#[0-9a-f]{3,8}\b|rgba?\([^)]*\))/gi)) {
    const hex = normalizeHex(match[2]);
    if (hex)
      variables.set(match[1], hex);
  }
  const resolve = (value) => {
    if (!value)
      return;
    const variable = value.match(/^var\(\s*(--[\w-]+)\s*(?:,\s*([^)]+))?\)$/);
    if (variable)
      return variables.get(variable[1]) ?? (variable[2] ? normalizeHex(variable[2]) : undefined);
    return normalizeHex(value);
  };
  const backgroundOf = (declarations) => {
    const value = declarations.get("background-color") ?? declarations.get("background");
    if (!value)
      return declarations.has("background-image") ? { kind: "non-solid" } : undefined;
    if (/url\(|gradient\(/i.test(value) || declarations.has("background-image"))
      return { kind: "non-solid" };
    if (/^(transparent|none|inherit|initial|unset)$/i.test(value))
      return;
    const token = value.match(/var\(\s*--[\w-]+\s*(?:,[^)]*)?\)|#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/i)?.[0];
    const hex = token ? resolve(token) : undefined;
    return hex ? { kind: "solid", hex } : token ? { kind: "non-solid" } : undefined;
  };
  const rules = [];
  for (const match of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = match[1].trim().replace(/\s+/g, " ");
    if (selector.startsWith("@") || /^(from|to|\d+%)$/.test(selector))
      continue;
    rules.push({ selectors: selector.split(",").map((part) => part.trim()), declarations: cssDeclarations(match[2]) });
  }
  const backgroundOfSelector = (compound) => {
    let found;
    for (const rule of rules) {
      if (!rule.selectors.includes(compound))
        continue;
      const background = backgroundOf(rule.declarations);
      if (background)
        found = background;
    }
    return found;
  };
  const pageBackground = [".slide-container", ".slide", "body", "html"].map(backgroundOfSelector).find((background) => background !== undefined);
  const backgroundFor = (selector, declarations) => {
    const own = backgroundOf(declarations);
    if (own)
      return own;
    const compounds = selector.split(/\s*[>+~]\s*|\s+/).filter(Boolean);
    for (let i = compounds.length - 2;i >= 0; i -= 1) {
      const background = backgroundOfSelector(compounds[i]);
      if (background)
        return background;
    }
    return pageBackground;
  };
  const findings = [];
  const seen = new Set;
  const check = (where, declarations, background) => {
    const hex = resolve(declarations.get("color"));
    const color = hex ? byHex.get(hex) : undefined;
    if (!color)
      return;
    const finding = judge(where, color, cssPx(declarations.get("font-size")), cssBold(declarations.get("font-weight")), background);
    if (!finding)
      return;
    const key = `${where}|${hex}`;
    if (seen.has(key))
      return;
    seen.add(key);
    findings.push(finding);
  };
  for (const rule of rules) {
    const selector = rule.selectors.join(", ");
    check(selector, rule.declarations, backgroundFor(rule.selectors[0], rule.declarations));
  }
  for (const match of html.matchAll(/<([a-z][\w-]*)\b[^>]*\sstyle\s*=\s*"([^"]*)"/gi)) {
    const declarations = cssDeclarations(match[2].replace(/&quot;/g, '"'));
    check(`<${match[1].toLowerCase()} style="…">`, declarations, backgroundOf(declarations) ?? pageBackground);
  }
  return findings;
}
var PPTX_TEXT_TAGS = new Set(["text", "p", "ul", "ol", "li", "strong", "em", "u", "s", "sup", "sub", "span", "a", "table", "tr", "td"]);
var PPTX_DEFAULT_SIZE = 18;
function xmlAttributes2(source) {
  const attributes = new Map;
  for (const match of source.matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g))
    attributes.set(match[1], match[2]);
  return attributes;
}
function numberAttribute(attributes, ...names) {
  for (const name of names) {
    const value = Number(attributes.get(name));
    if (Number.isFinite(value))
      return value;
  }
  return;
}
function lintPptxTextColors(slideXml, designXml, restricted) {
  if (restricted.length === 0)
    return [];
  const byHex = new Map(restricted.map((color) => [color.hex, color]));
  const colors = new Map;
  const fonts = new Map;
  for (const match of designXml.matchAll(/<(color|font)\b([^>]*)\/?>/g)) {
    const attributes = xmlAttributes2(match[2]);
    const name = attributes.get("name");
    if (!name)
      continue;
    if (match[1] === "color") {
      const hex = normalizeHex(attributes.get("value") ?? "");
      if (hex)
        colors.set(name, hex);
    } else {
      const size = Number(attributes.get("size"));
      if (Number.isFinite(size) && size > 0)
        fonts.set(name, size);
    }
  }
  const resolveColor = (value) => value === undefined ? undefined : colors.get(value) ?? normalizeHex(value);
  const fillOf = (value) => {
    if (value === undefined || /^(none|transparent)$/i.test(value))
      return;
    const hex = resolveColor(value);
    return hex ? { kind: "solid", hex } : { kind: "non-solid" };
  };
  const source = slideXml.replace(/<!--[\s\S]*?-->/g, "");
  let pageBackground;
  const backgroundTag = source.match(/<background\b([^>]*?)(\/?)>/);
  if (backgroundTag) {
    const attributes = xmlAttributes2(backgroundTag[1]);
    const type = attributes.get("type");
    pageBackground = type && type !== "solid" ? { kind: "non-solid" } : fillOf(attributes.get("color"));
  }
  const regions = [];
  for (const match of source.matchAll(/<(shape|image)\b([^>]*?)\/?>/g)) {
    const attributes = xmlAttributes2(match[2]);
    const x = numberAttribute(attributes, "x");
    const y = numberAttribute(attributes, "y");
    const width = numberAttribute(attributes, "width", "w");
    const height = numberAttribute(attributes, "height", "h");
    if (x === undefined || y === undefined || !width || !height)
      continue;
    const background = match[1] === "image" ? { kind: "non-solid" } : fillOf(attributes.get("fill"));
    if (background)
      regions.push({ index: match.index ?? 0, x, y, width, height, background });
  }
  const backgroundUnder = (index, attributes) => {
    const x = numberAttribute(attributes, "x");
    const y = numberAttribute(attributes, "y");
    const width = numberAttribute(attributes, "width", "w") ?? 0;
    const height = numberAttribute(attributes, "height", "h") ?? 0;
    if (x === undefined || y === undefined)
      return pageBackground;
    const cx = x + width / 2;
    const cy = y + height / 2;
    let found;
    for (const region of regions) {
      if (region.index > index)
        break;
      if (cx >= region.x && cx <= region.x + region.width && cy >= region.y && cy <= region.y + region.height)
        found = region.background;
    }
    return found ?? pageBackground;
  };
  const findings = [];
  const stack = [];
  const tokens = source.matchAll(/<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>|([^<]+)/g);
  for (const match of tokens) {
    const [, closing, rawTag, rawAttributes, selfClosing, text] = match;
    if (text !== undefined) {
      const frame = stack.at(-1);
      if (!frame || !frame.owner || frame.owner.reported || !frame.hex || !text.trim())
        continue;
      const color = byHex.get(frame.hex);
      if (!color)
        continue;
      const snippet = text.trim().replace(/\s+/g, " ").slice(0, 24);
      const finding = judge(`<${frame.where ?? frame.tag}> "${snippet}"`, color, frame.sizePx, frame.bold, frame.background);
      if (!finding)
        continue;
      frame.owner.reported = true;
      findings.push(finding);
      continue;
    }
    const tag = rawTag.toLowerCase();
    if (closing) {
      const index = stack.map((frame) => frame.tag).lastIndexOf(tag);
      if (index >= 0)
        stack.length = index;
      continue;
    }
    if (!PPTX_TEXT_TAGS.has(tag))
      continue;
    const parent = stack.at(-1);
    const attributes = xmlAttributes2(rawAttributes);
    const font = attributes.get("font");
    const explicitSize = Number(attributes.get("size"));
    const sizePx = Number.isFinite(explicitSize) && explicitSize > 0 ? explicitSize : font !== undefined ? fonts.get(font) ?? PPTX_DEFAULT_SIZE : parent?.sizePx;
    let background = fillOf(attributes.get("fill"));
    if (tag === "tr" && parent?.tag === "table") {
      parent.rows = (parent.rows ?? 0) + 1;
      if (!background && parent.rows <= (parent.headerDepth ?? 1))
        background = parent.headerFill;
    }
    if (tag === "td" && parent?.tag === "tr") {
      const tableFrame = stack.at(-2);
      if (tableFrame?.tag === "table" && tableFrame.rows === 1) {
        const rs = Number(attributes.get("rowspan") ?? 1);
        if (Number.isFinite(rs) && rs > (tableFrame.headerDepth ?? 1)) {
          tableFrame.headerDepth = rs;
        }
      }
    }
    if (!background)
      background = parent ? parent.background : backgroundUnder(match.index ?? 0, attributes);
    const frame = {
      tag,
      hex: resolveColor(attributes.get("color")) ?? parent?.hex,
      sizePx,
      bold: tag === "strong" || Boolean(parent?.bold),
      owner: attributes.get("color") ? { reported: false } : parent?.owner,
      where: attributes.get("color") ? `${tag} color="${attributes.get("color")}"` : parent?.where,
      background,
      headerFill: tag === "table" ? fillOf(attributes.get("header-fill")) : undefined
    };
    if (!selfClosing)
      stack.push(frame);
  }
  return findings;
}
function describe2(finding) {
  const { color, sizePx, bold, actual } = finding;
  const size = sizePx === undefined ? "" : ` at ${sizePx} px${bold ? " bold" : ""}`;
  const measured = actual ? `${actual.ratio}:1 on ${actual.background} here` : color.lowest;
  const limit = actual ? `below the ${sizePx !== undefined && !isSmallText(sizePx, Boolean(bold)) ? TEXT_CONTRAST_LARGE : TEXT_CONTRAST_NORMAL}:1 text minimum` : color.kind === "graphics-only" ? "graphics and fills only, never text" : "large text only (≥ 24 px, or ≥ 19 px at font-weight 700+)";
  const replacement = color.replacement ? `use ${color.replacement.hex}${color.replacement.token ? ` (${color.replacement.token})` : ""}` : 'use a body/muted text token marked "any text"';
  const fix = color.kind === "large-only" ? `${replacement} or set it to ≥ 24 px` : replacement;
  return `- ${finding.where}${size}: ${color.hex} (${color.token}, ${measured}) is ${limit} — ${fix}.`;
}
function formatTextColorIssue(findings, fileLabel) {
  if (findings.length === 0)
    return;
  const listed = findings.slice(0, MAX_LISTED).map(describe2);
  const more = findings.length > MAX_LISTED ? `
- …and ${findings.length - MAX_LISTED} more with the same colors.` : "";
  return `Text color check for \`${fileLabel}\` (the design brief's **Color contrast** section): ` + `${findings.length === 1 ? "one text style uses a color" : `${findings.length} text styles use colors`} reserved for large text or graphics.
` + `${listed.join(`
`)}${more}
` + "Change only these text colors in this file; keep the original colors on fills, lines, charts and large numerals. " + "This check reads the source, not the render: if one of these texts actually sits on a dark panel or a photo where it already reads clearly, leave it as is.";
}
var GENERIC_FONT_FAMILIES = new Set(["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui", "inherit", "initial", "unset"]);
var CHART_SERIES_TOKEN_RE = /^(?:chart|series)-/i;
var CHART_NON_SERIES_SUFFIX_RE = /-(?:text|grid|axis|bg|background|label|border|divider|line|muted)$/i;
var SEMANTIC_STATE_TOKEN_RE = /(?:alert|warn|warning|danger|error|loss|risk|negative|positive|success|down|up|pass|fail)/i;
var MIN_PRIMARY_SATURATION = 0.2;
var MIN_OFF_PALETTE_SATURATION = 0.45;
var MIN_OFF_PALETTE_HUE_DIFF = 60;
var MIN_PRIMARY_BG_CONTRAST = 2.5;
var MAX_LEGEND_SWATCH_PX = 24;
function cleanFontFamily(cell) {
  const stripped = cell.replace(/[`*'"]/g, "").replace(/\([^)]*\)/g, "").split(",")[0]?.trim();
  if (!stripped || GENERIC_FONT_FAMILIES.has(stripped.toLowerCase()))
    return;
  return stripped;
}
function parseBriefTextRoleFonts(markdown) {
  const lines = markdown.split(`
`);
  for (let i = 0;i < lines.length - 1; i += 1) {
    const line = lines[i].trim();
    if (!line.startsWith("|"))
      continue;
    const cells = line.replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.replace(/[`*]/g, "").trim().toLowerCase());
    const roleIdx = cells.indexOf("role");
    const familyIdx = cells.indexOf("family");
    if (roleIdx < 0 || familyIdx < 0 || !/^\s*\|?\s*:?-{2,}/.test(lines[i + 1] ?? ""))
      continue;
    const result = {};
    for (let j = i + 2;j < lines.length; j += 1) {
      const rowLine = lines[j].trim();
      if (!rowLine.startsWith("|"))
        break;
      const row = rowLine.replace(/^\|/, "").replace(/\|$/, "").split("|");
      const role = (row[roleIdx] ?? "").replace(/[`*]/g, "").trim().toLowerCase();
      const family = cleanFontFamily(row[familyIdx] ?? "");
      if (!family)
        continue;
      if (role === "heading" && !result.heading)
        result.heading = family;
      else if (role === "display" && !result.display)
        result.display = family;
      else if (role === "body" && !result.body)
        result.body = family;
    }
    if (result.heading || result.display || result.body)
      return result;
  }
  return {};
}
function findPrimaryToken(tokens) {
  const exact = tokens.find((t) => /^(?:brand-)?primary$|^primary-(?:brand|color)$/i.test(t.token));
  if (exact)
    return exact;
  return tokens.find((t) => t.role === "accent" && !CHART_SERIES_TOKEN_RE.test(t.token) && !/^cat-/i.test(t.token) && !/-(?:text|light|tint|soft|bg)$/i.test(t.token) && (/^primary/i.test(t.token) || /\bprimary\b/i.test(t.usage)));
}
function hexHueAndSaturation(hex) {
  const clean = hex.replace("#", "");
  const r = Number.parseInt(clean.slice(0, 2), 16) / 255;
  const g = Number.parseInt(clean.slice(2, 4), 16) / 255;
  const b = Number.parseInt(clean.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min)
    return { h: 0, s: 0 };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const rawH = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: rawH * 60 % 360, s };
}
function hueDistance(a, b) {
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
}
function lintPptxDesignXmlVsBrief(designXml, briefMd) {
  const issues = [];
  const source = designXml.replace(/<!--[\s\S]*?-->/g, "");
  const fontFamilies = new Map;
  const colorHexes = new Set;
  for (const match of source.matchAll(/<(color|font)\b([^>]*)\/?>/g)) {
    const attrs = xmlAttributes2(match[2]);
    if (match[1] === "font") {
      const name = attrs.get("name")?.toLowerCase();
      const family = attrs.get("family")?.trim();
      if (name && family)
        fontFamilies.set(name, family);
    } else {
      const hex = normalizeHex(attrs.get("value") ?? "");
      if (hex)
        colorHexes.add(hex);
    }
  }
  const briefFonts = parseBriefTextRoleFonts(briefMd);
  for (const role of ["heading", "display"]) {
    const expected = briefFonts[role];
    const actual = fontFamilies.get(role);
    if (expected && actual && actual.toLowerCase() !== expected.toLowerCase()) {
      issues.push(`\`design.xml\` sets \`${role}\` font family to "${actual}" instead of the design brief's "${expected}". ` + `Update \`<font name="${role}">\` to "${expected}" so the deck matches \`design.md\` ` + "(if the user explicitly asked for this font after the brief was generated, keep the user's choice and ignore this note).");
    }
  }
  const primary = findPrimaryToken(parseColorTable(briefMd));
  if (primary && colorHexes.size > 0 && !colorHexes.has(primary.hex)) {
    issues.push(`\`design.xml\` does not include the design brief's primary color ${primary.hex} (\`${primary.token}\`). ` + "Encode the Colors table from `design.md` into `design.xml` so slides stay on palette " + "(if the user explicitly asked to change the primary color after the brief was generated, keep the user's choice and ignore this note).");
  }
  return issues;
}
function lintPptxPaletteDiscipline(slideXml, designXml, briefMd, fileLabel) {
  const issues = [];
  const designColors = new Map;
  for (const match of designXml.replace(/<!--[\s\S]*?-->/g, "").matchAll(/<color\b([^>]*)\/?>/g)) {
    const attrs = xmlAttributes2(match[1]);
    const name = attrs.get("name");
    const hex = normalizeHex(attrs.get("value") ?? "");
    if (name && hex)
      designColors.set(name, hex);
  }
  const briefTokens = parseColorTable(briefMd);
  const chartOnlyTokens = new Set;
  for (const name of [...designColors.keys(), ...briefTokens.map((t) => t.token)]) {
    if (CHART_SERIES_TOKEN_RE.test(name) && !CHART_NON_SERIES_SUFFIX_RE.test(name)) {
      chartOnlyTokens.add(name);
    }
  }
  const source = slideXml.replace(/<!--[\s\S]*?-->/g, "");
  const hasChart = /<chart\b/i.test(source);
  if (chartOnlyTokens.size > 0) {
    const nonChartXml = source.replace(/<chart\b[^>]*\/>|<chart\b[\s\S]*?<\/chart>/gi, "");
    const leakedTokens = new Set;
    const leakSamples = [];
    const seenSample = new Set;
    for (const match of nonChartXml.matchAll(/<(shape|text|icon|table|tr|td|p|span|strong)\b([^>]*)\/?>/gi)) {
      const tag = match[1].toLowerCase();
      const attrs = xmlAttributes2(match[2]);
      if (hasChart && tag === "shape") {
        const w = numberAttribute(attrs, "width", "w");
        const h = numberAttribute(attrs, "height", "h");
        if (w !== undefined && h !== undefined && w <= MAX_LEGEND_SWATCH_PX && h <= MAX_LEGEND_SWATCH_PX)
          continue;
      }
      for (const attr of ["fill", "stroke", "color", "border", "header-fill"]) {
        const val = attrs.get(attr)?.trim();
        if (!val || !chartOnlyTokens.has(val))
          continue;
        leakedTokens.add(val);
        const sample = `<${tag} ${attr}="${val}">`;
        if (!seenSample.has(sample) && leakSamples.length < 4) {
          seenSample.add(sample);
          leakSamples.push(sample);
        }
      }
    }
    if (leakedTokens.size > 0) {
      issues.push(`Palette discipline for \`${fileLabel}\`: chart-series token(s) (${[...leakedTokens].join(", ")}) are used outside \`<chart>\` (${leakSamples.join(", ")}). ` + "Keep `chart-*` tokens strictly for chart data series; use `primary`, `surface`, or neutral tokens on cards, icons, badges, and text " + "(leave as is if these shapes are data bars in a shape-built chart such as a waterfall, Gantt, or roadmap chart).");
    }
  }
  if (hasChart) {
    const primaryFromBrief = findPrimaryToken(briefTokens);
    const fallbackPrimaryName = [...designColors.keys()].find((k) => /^(?:brand-)?primary$/i.test(k));
    const designPrimaryHex = primaryFromBrief ? designColors.get(primaryFromBrief.token) : undefined;
    const primary = designPrimaryHex && primaryFromBrief ? { token: primaryFromBrief.token, hex: designPrimaryHex } : fallbackPrimaryName ? { token: fallbackPrimaryName, hex: designColors.get(fallbackPrimaryName) } : primaryFromBrief;
    if (primary) {
      const pHsl = hexHueAndSaturation(primary.hex);
      if (pHsl.s >= MIN_PRIMARY_SATURATION) {
        const resolveColor = (value) => value ? designColors.get(value) ?? normalizeHex(value) : undefined;
        const bgTag = source.match(/<background\b([^>]*?)\/?>/);
        const bgAttrs = bgTag ? xmlAttributes2(bgTag[1]) : undefined;
        const pageBgHex = bgAttrs && (!bgAttrs.get("type") || bgAttrs.get("type") === "solid") ? resolveColor(bgAttrs.get("color")) : undefined;
        const solidCards = [];
        for (const sm of source.matchAll(/<shape\b([^>]*?)\/?>/g)) {
          const sa = xmlAttributes2(sm[1]);
          const x = numberAttribute(sa, "x");
          const y = numberAttribute(sa, "y");
          const w = numberAttribute(sa, "width", "w");
          const h = numberAttribute(sa, "height", "h");
          const hex = resolveColor(sa.get("fill"));
          if (x !== undefined && y !== undefined && w && h && hex) {
            solidCards.push({ index: sm.index ?? 0, x, y, w, h, hex });
          }
        }
        for (const cm of source.matchAll(/<chart\b([^>]*)>([\s\S]*?)<\/chart>/gi)) {
          const cattrs = xmlAttributes2(cm[1]);
          const cx = (numberAttribute(cattrs, "x") ?? 0) + (numberAttribute(cattrs, "width", "w") ?? 0) / 2;
          const cy = (numberAttribute(cattrs, "y") ?? 0) + (numberAttribute(cattrs, "height", "h") ?? 0) / 2;
          let chartBg = pageBgHex;
          for (const card of solidCards) {
            if (card.index > (cm.index ?? 0))
              break;
            if (cx >= card.x && cx <= card.x + card.w && cy >= card.y && cy <= card.y + card.h)
              chartBg = card.hex;
          }
          if (chartBg && contrastRatio(primary.hex, chartBg) < MIN_PRIMARY_BG_CONTRAST)
            continue;
          const firstSeries = cm[2].match(/<series\b([^>]*)\/?>/i);
          const sattrs = firstSeries ? xmlAttributes2(firstSeries[1]) : undefined;
          const raw = (sattrs?.get("color") ?? (cattrs.get("color") ?? "").split(",")[0] ?? "").trim();
          if (!raw || SEMANTIC_STATE_TOKEN_RE.test(raw))
            continue;
          const c1Hex = resolveColor(raw);
          if (!c1Hex || c1Hex === primary.hex)
            continue;
          const c1Hsl = hexHueAndSaturation(c1Hex);
          if (c1Hsl.s >= MIN_OFF_PALETTE_SATURATION && hueDistance(c1Hsl.h, pHsl.h) >= MIN_OFF_PALETTE_HUE_DIFF) {
            const id = cattrs.get("id") ? `chart \`${cattrs.get("id")}\`` : "a `<chart>`";
            issues.push(`Chart color check for \`${fileLabel}\`: ${id} sets series 1 to \`${raw}\` (${c1Hex}), which diverges sharply from deck primary \`${primary.token}\` (${primary.hex}). ` + `Anchor series 1 on \`${primary.token}\` and reserve secondary or accent hues for comparison series (leave as is only if series 1 encodes an explicit semantic state such as risk or loss).`);
          }
        }
      }
    }
  }
  return issues;
}
function lintHtmlBriefAdherence(html, briefMd, fileLabel) {
  const issues = [];
  const briefFonts = parseBriefTextRoleFonts(briefMd);
  const expectedHeading = briefFonts.heading ?? briefFonts.display;
  if (expectedHeading && /<style\b/i.test(html) && /<h[12]\b/i.test(html)) {
    if (!html.toLowerCase().includes(expectedHeading.toLowerCase())) {
      issues.push(`Font check for \`${fileLabel}\`: \`design.md\` specifies "${expectedHeading}" for headings, but it is not loaded or applied in this slide. ` + `Load "${expectedHeading}" and apply it to headings to match the design brief ` + "(if the user explicitly asked for a different font after the brief was generated, keep the user's choice and ignore this note).");
    }
  }
  if (/new\s+Chart\s*\(/i.test(html)) {
    const primary = findPrimaryToken(parseColorTable(briefMd));
    if (primary) {
      const pHsl = hexHueAndSaturation(primary.hex);
      if (pHsl.s >= MIN_PRIMARY_SATURATION) {
        const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join(`
`);
        const pageBgMatch = css.match(/(?:\.slide-container|body)\s*\{[^}]*background(?:-color)?\s*:\s*(#[0-9a-f]{3,8})\b/i);
        const pageBgHex = pageBgMatch ? normalizeHex(pageBgMatch[1]) : undefined;
        if (!pageBgHex || contrastRatio(primary.hex, pageBgHex) >= MIN_PRIMARY_BG_CONTRAST) {
          const firstDataset = html.match(/datasets\s*:\s*\[\s*\{([^}]{0,600})/i)?.[1];
          const colorMatch = firstDataset?.match(/(?:backgroundColor|borderColor)\s*:\s*(?:\[\s*)?['"](#[0-9a-f]{3,6})['"]/i);
          const c1Hex = colorMatch ? normalizeHex(colorMatch[1]) : undefined;
          if (c1Hex && c1Hex !== primary.hex) {
            const c1Hsl = hexHueAndSaturation(c1Hex);
            if (c1Hsl.s >= MIN_OFF_PALETTE_SATURATION && hueDistance(c1Hsl.h, pHsl.h) >= MIN_OFF_PALETTE_HUE_DIFF) {
              issues.push(`Chart color check for \`${fileLabel}\`: the first Chart.js dataset uses ${c1Hex}, which diverges sharply from deck primary \`${primary.token}\` (${primary.hex}). ` + `Anchor series 1 on \`${primary.token}\` (${primary.hex}) unless it encodes an explicit semantic state ` + "(or if the user explicitly asked to change the primary color after the brief was generated, keep the user's choice and ignore this note).");
            }
          }
        }
      }
    }
  }
  return issues;
}
function briefConstraintSummary(briefMd) {
  const lines = [];
  const fonts = parseBriefTextRoleFonts(briefMd);
  const fontParts = [
    fonts.heading ? `heading="${fonts.heading}"` : undefined,
    fonts.body ? `body="${fonts.body}"` : undefined
  ].filter((part) => part !== undefined);
  if (fontParts.length > 0)
    lines.push(`- Fonts: ${fontParts.join(", ")}`);
  const palette = parseColorTable(briefMd).filter((t) => !t.token.endsWith("-text")).slice(0, 6).map((t) => `${t.token}=${t.hex}`);
  if (palette.length > 0)
    lines.push(`- Palette: ${palette.join(", ")}`);
  return lines.length > 0 ? lines.join(`
`) : undefined;
}

// shared/pptxTextContrast.ts
var DRAWABLES = new Set(["shape", "image", "text", "icon", "chart", "table"]);
var INLINE = new Set(["strong", "em", "u", "s", "sup", "sub", "span", "a"]);
var CLEAR_DARK_LUMINANCE = 0.05;
var DEFAULT_TEXT_SIZE = 18;
function elements(node) {
  return node.children.filter((child) => child.type === "element");
}
function number3(value) {
  if (value === undefined || value.trim() === "")
    return;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}
function box(node) {
  const { x, y, width, height } = node.attrs;
  const values = [x, y, width, height].map(number3);
  if (values.some((n) => n === undefined) || values[2] <= 0 || values[3] <= 0)
    return;
  return { x: values[0], y: values[1], w: values[2], h: values[3] };
}
function contains(a, b, inset = 0) {
  return b.x >= a.x + inset && b.y >= a.y + inset && b.x + b.w <= a.x + a.w - inset && b.y + b.h <= a.y + a.h - inset;
}
function overlaps(a, b) {
  return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
}
function opaqueHex(value) {
  if (!value)
    return;
  if (/^#[\da-f]{3}$/i.test(value))
    return `#${value.slice(1).split("").map((c) => c + c).join("").toUpperCase()}`;
  if (/^#[\da-f]{6}(ff)?$/i.test(value))
    return value.slice(0, 7).toUpperCase();
  return;
}
function opaque(node) {
  return ["opacity", "fill-opacity"].every((key) => node.attrs[key] === undefined || number3(node.attrs[key]) === 1);
}
function transformed(node) {
  return node.attrs.rotation !== undefined && number3(node.attrs.rotation) !== 0 || ["transform", "flip-h", "flip-v"].some((key) => node.attrs[key] !== undefined && node.attrs[key] !== "false");
}
function pptxTextContrastIssues(slideXml, designXml) {
  const result = { blocking: [], warnings: [] };
  const slide = parseXml(slideXml);
  const design = parseXml(designXml);
  if (!slide.root || slide.root.tag !== "slide" || slide.errors.length || !design.root || design.root.tag !== "design" || design.errors.length)
    return result;
  const colors = new Map;
  const fonts = new Map;
  let canvas;
  for (const node of elements(design.root)) {
    if (node.tag === "color")
      colors.set(node.attrs.name, opaqueHex(node.attrs.value));
    if (node.tag === "font") {
      const size = number3(node.attrs.size);
      if (size !== undefined && size > 0)
        fonts.set(node.attrs.name, size);
    }
    if (node.tag === "size") {
      const w = number3(node.attrs.width), h = number3(node.attrs.height);
      if (w !== undefined && h !== undefined && w > 0 && h > 0)
        canvas = { x: 0, y: 0, w, h };
    }
  }
  const resolve = (value) => value === undefined ? undefined : colors.has(value) ? colors.get(value) : opaqueHex(value);
  const fill = (node, attribute = "fill") => {
    if (!opaque(node) || elements(node).some((child) => child.tag === "fill" || child.tag === "stop") || node.tag === "background" && node.attrs.type !== undefined && node.attrs.type !== "solid")
      return;
    return resolve(node.attrs[attribute]);
  };
  const children = elements(slide.root);
  const backgrounds = children.filter((node) => node.tag === "background");
  const pageColor = backgrounds.length === 1 ? fill(backgrounds[0], "color") : undefined;
  const layers = children.filter((node) => DRAWABLES.has(node.tag));
  if (children.some((node) => !DRAWABLES.has(node.tag) && !["background", "notes"].includes(node.tag)))
    return result;
  function backgroundUnder(text, bounds, index) {
    let background = canvas && contains(canvas, bounds) ? pageColor : undefined;
    for (let i = 0;i < index; i++) {
      const layer = layers[i];
      if (number3(layer.attrs.opacity) === 0)
        continue;
      const unbounded = transformed(layer) || Object.keys(layer.attrs).some((key) => key === "shadow" && layer.attrs[key] !== "false" || key.startsWith("shadow-"));
      const region = box(layer);
      if (unbounded || !region) {
        background = undefined;
        continue;
      }
      if (!overlaps(region, bounds))
        continue;
      const hex = fill(layer);
      const radius = number3(layer.attrs["corner-radius"] ?? "0");
      const stroke = layer.attrs.stroke !== undefined && layer.attrs.stroke !== "none" ? number3(layer.attrs["stroke-width"] ?? "1") : 0;
      const inset = Math.max(radius ?? Infinity, stroke === undefined ? Infinity : stroke / 2);
      background = layer.tag === "shape" && layer.attrs.type === "rect" && !transformed(layer) && radius !== undefined && radius >= 0 && radius <= Math.min(region.w, region.h) / 2 && contains(region, bounds, inset) ? hex : undefined;
    }
    if (text.attrs.fill !== undefined && text.attrs.fill !== "none" || elements(text).some((node) => node.tag === "fill"))
      background = fill(text);
    for (const layer of layers.slice(index + 1)) {
      if (number3(layer.attrs.opacity) === 0)
        continue;
      const region = box(layer);
      if (transformed(layer) || !region || overlaps(region, bounds) || Object.keys(layer.attrs).some((key) => key === "shadow" && layer.attrs[key] !== "false" || key.startsWith("shadow-")))
        return;
    }
    return background;
  }
  function inherit(node, parent) {
    if (node.tag === "ul" || node.tag === "ol")
      return parent;
    const fontSize = node.attrs.font ? fonts.get(node.attrs.font) : undefined;
    const size = node.attrs.size !== undefined ? number3(node.attrs.size) : fontSize ?? parent.size;
    return {
      color: node.attrs.color ? resolve(node.attrs.color) : parent.color,
      size: size !== undefined && size > 0 ? size : undefined,
      bold: parent.bold || node.tag === "strong",
      highlight: INLINE.has(node.tag) && node.attrs.highlight ? resolve(node.attrs.highlight) ?? null : parent.highlight
    };
  }
  for (const [index, text] of layers.entries()) {
    let visit = function(node, style) {
      if (node.type === "text") {
        if (!node.text.trim() || !style.color || style.highlight === null)
          return;
        const surface = style.highlight ?? background;
        const ratio = contrastRatio(style.color, surface);
        const small = style.size !== undefined && isSmallText(style.size, style.bold);
        if (ratio >= (small ? TEXT_CONTRAST_NORMAL : TEXT_CONTRAST_LARGE))
          return;
        const blocking = style.color === "#000000" && relativeLuminance(surface) <= CLEAR_DARK_LUMINANCE && ratio < TEXT_CONTRAST_LARGE;
        const finding = { ratio, color: style.color, background: surface, blocking, snippet: node.text.trim().replace(/\s+/g, " ").slice(0, 48) };
        if (!worst || Number(blocking) > Number(worst.blocking) || blocking === worst.blocking && ratio < worst.ratio)
          worst = finding;
        return;
      }
      if (node.tag !== "text" && node.tag !== "p" && node.tag !== "ul" && node.tag !== "ol" && node.tag !== "li" && !INLINE.has(node.tag))
        return;
      const next = inherit(node, style);
      for (const child of node.children)
        visit(child, next);
    };
    if (text.tag !== "text" || !opaque(text) || transformed(text) || text.attrs.wrap === "false" || text.attrs.autofit === "shrink")
      continue;
    const bounds = box(text);
    if (!bounds || canvas && !contains(canvas, bounds))
      continue;
    const background = backgroundUnder(text, bounds, index);
    if (!background)
      continue;
    let worst;
    visit(text, { color: "#000000", size: DEFAULT_TEXT_SIZE, bold: false });
    if (!worst)
      continue;
    const { ratio, color, background: surface, blocking, snippet } = worst;
    const replacement = [...colors.entries()].find(([name, hex]) => name === "body-text" && hex && contrastRatio(hex, surface) >= TEXT_CONTRAST_NORMAL) ?? [...colors.entries()].find(([name, hex]) => /text|ink|body/i.test(name) && hex && contrastRatio(hex, surface) >= TEXT_CONTRAST_NORMAL);
    const action = replacement ? `set color="${replacement[0]}" (${replacement[1]})` : "set an explicit text color with at least 4.5:1 contrast on this surface";
    const where = text.attrs.id ? `<text id="${text.attrs.id}">` : `<text #${index + 1}>`;
    const issue = `PPTX text contrast: ${where} "${snippet}" uses ${color} on ${surface}: ${ratio.toFixed(2)}:1${blocking ? " (<3:1)" : " (below the text contrast minimum)"}. ` + `Fix: ${action} on the text container so paragraphs and list items inherit it; replace any failing descendant color overrides. Keep decorative fills unchanged. See pptx/text.md.`;
    result[blocking ? "blocking" : "warnings"].push(issue);
  }
  return result;
}

// mcp/pptx/xmlDiagnostics.ts
var guides = {
  syntax: "pptx/xml-syntax.md",
  text: "pptx/text.md",
  charts: "pptx/charts-tables.md",
  elements: "pptx/elements.md",
  bidi: "pptx/bidi.md"
};
function pptxXmlGuide(error) {
  const paths = new Set;
  for (const line of error.split(`
`)) {
    if (!line.trim())
      continue;
    const host = line.match(/(?:elements(?:\[\d+\]|\.\d+)\s*|Invalid\s+)<(text|table|chart|shape|image|icon)\b/)?.[1];
    if (/malformed|unterminated|unclosed|closing tag|root element|no XML element|XML (?:entity|comment)|character reference|quoted|duplicate attribute|outside the root|multiple root|failed to parse slides XML.*(?:empty document|parsererror)/i.test(line)) {
      paths.add(guides.syntax);
    } else if (/\b(?:dir|lang|direction|language|rtl|ltr)\b/i.test(line)) {
      paths.add(guides.bidi);
    } else if (host) {
      paths.add(guideFor(host));
    } else if (/<(?:design|size|color|font)\b/i.test(line)) {
      paths.add(guides.syntax);
    } else if (/<(?:table|tr|td|chart|series)\b|\b(?:table|chart|series|colspan|rowspan|categories|scatter|label-expr|labelExpr|y2Format)\b|\.(?:trs|cells|series)\./i.test(line)) {
      paths.add(guides.charts);
    } else if (/<(?:text|p|ul|ol|li|span|a|strong|em|u|s|sup|sub)\b|\b(?:inline|list nesting|font|padding|autofit|writingMode|spaceBefore|spaceAfter|lineHeight)\b|\.(?:blocks|runs)\./i.test(line)) {
      paths.add(guides.text);
    } else if (/<(?:shape|image|icon)\b|\b(?:Lucide|FontAwesome|src|stroke|cornerRadius|arrowEnd|arrowStart)\b/i.test(line)) {
      paths.add(guides.elements);
    } else {
      paths.add(guides.syntax);
    }
  }
  return `Read ${[...paths.size ? paths : [guides.syntax]].join(" and ")}; use the documented tags, attributes and values.`;
}
function camelCase(key) {
  return key.replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase());
}
function kebabCase(key) {
  return key.replace(/[A-Z]/g, (ch) => `-${ch.toLowerCase()}`);
}
function guideFor(tag) {
  if (["table", "tr", "td", "chart", "series"].includes(tag))
    return guides.charts;
  if (["shape", "image", "icon"].includes(tag))
    return guides.elements;
  if (["slide", "stop", "background", "fill", "overlay"].includes(tag))
    return guides.syntax;
  return getPptxXmlConsumableAttributes(tag) ? guides.text : guides.syntax;
}
function spellingAlternative(key, allowed) {
  const matches = [...allowed].filter((candidate) => {
    if (Math.abs(candidate.length - key.length) > 1)
      return false;
    let i = 0;
    let j = 0;
    let edits = 0;
    while (i < key.length && j < candidate.length) {
      if (key[i] === candidate[j]) {
        i++;
        j++;
        continue;
      }
      if (++edits > 1)
        return false;
      if (key.length >= candidate.length)
        i++;
      if (candidate.length >= key.length)
        j++;
    }
    return edits + (key.length - i) + (candidate.length - j) <= 1;
  });
  return matches.length === 1 ? kebabCase(matches[0]) : undefined;
}
function pptxAttributeIssues(xml) {
  const { root, errors } = parseXml(xml);
  if (!root || errors.length || root.tag !== "slide")
    return [];
  const issues = [];
  const pending = [{ node: root, path: "slide" }];
  while (pending.length) {
    const { node, path } = pending.pop();
    const names = getPptxXmlConsumableAttributes(node.tag, node.attrs);
    const allowed = names && new Set(names);
    if (allowed) {
      for (const [attribute, value] of Object.entries(node.attrs)) {
        const key = camelCase(attribute);
        if (attribute === "xmlns" || attribute.includes(":") || node.tag === "slide" && key === "layoutId")
          continue;
        if (allowed.has(key))
          continue;
        const shown = JSON.stringify(/(?:https?:|data:)/i.test(value) ? "…" : value.length > 60 ? `${value.slice(0, 60)}…` : value);
        let fix;
        if (node.tag === "chart" && key === "size") {
          fix = allowed.has("textSize") ? `use text-size=${shown}` : "remove it";
        } else if ((node.tag === "ul" || node.tag === "ol") && getPptxXmlConsumableAttributes("li")?.includes(key)) {
          const target = key === "spaceBefore" ? "the first" : key === "spaceAfter" ? "the last" : "each";
          fix = `move ${kebabCase(key)}=${shown} to ${target} <li>`;
        } else {
          const alternative = spellingAlternative(key, allowed);
          fix = alternative ? `use ${alternative}=${shown}` : "remove it; use documented attributes only";
        }
        const label = node.attrs.id ? `${path} <${node.tag} id=${JSON.stringify(node.attrs.id)}>` : `${path} <${node.tag}>`;
        issues.push(`${label}: ${attribute}=${shown} is ignored; ${fix}. See ${guideFor(node.tag)}.`);
      }
    }
    const counts = new Map;
    const children = [];
    for (const child of node.children) {
      if (child.type !== "element")
        continue;
      const index = (counts.get(child.tag) ?? 0) + 1;
      counts.set(child.tag, index);
      children.push({ node: child, path: `${path}/${child.tag}[${index}]` });
    }
    pending.push(...children.reverse());
  }
  return issues;
}

// mcp/tools/inspectAfterFileEdit.ts
import { createHash as createHash8 } from "node:crypto";
import path16 from "node:path";

// mcp/pptx/sourceReview.ts
import { createHash as createHash7 } from "node:crypto";

// mcp/pptx/titleFit.ts
var WIDE_CHAR = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\u3000-\u303f\uff01-\uff60]/u;
var CJK_SCRIPT = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
var ARABIC_SCRIPT = /\p{Script=Arabic}/u;
var CJK_CLOSING_PUNCTUATION = /^[。！？.!?，、；：”’）】》」』]+$/u;
var CURLY_QUOTE = /[\u2018\u2019\u201c\u201d]/;
var NARROW_ASCII = new Set(["!", '"', "'", "(", ")", ",", "-", ".", "/", ":", ";", "|", "I", "i", "l", "j"]);
var FULL_EM_SYMBOLS = new Set(["%", "—", "‰", "@", "№"]);
var WIDE_UPPER = new Set(["M", "W", "G", "O", "Q", "N", "U", "H", "D"]);
var LARGE_TEXT_MIN_SIZE = 28;
var LIST_INDENT_PX = 20;
var CJK_WIDE_ADVANCE_FACTOR = 1.01;
var COMPACT_PILL_MAX_HEIGHT = 56;
var DECORATIVE_OPACITY_THRESHOLD = 0.35;
var CJK_MIN_MULTILINE_LINE_HEIGHT = 1.15;
var CJK_MIN_BODY_LINE_HEIGHT = 1.45;
var ARABIC_MIN_MULTILINE_LINE_HEIGHT = 1.4;
var DARK_BG_MAX_LUMINANCE = 0.18;
var CHART_TEXT_MIN_CONTRAST = 4.5;
var DEFAULT_CHART_TEXT_COLOR = "#666666";
var MAX_FIT_ISSUES = 6;
var NON_AREA_SHAPE_TYPES = new Set(["line", "elbow", "curve", "arrow"]);
var LINE_SHAPE_TYPES2 = new Set(["line", "elbow", "curve"]);
var OBSTACLE_TAGS = new Set(["text", "chart", "table", "image", "icon", "shape"]);
function charAdvance(ch, size, bold, cjkContext = false, isCjkSans = true) {
  if (/\p{M}/u.test(ch))
    return 0;
  if (WIDE_CHAR.test(ch) || cjkContext && CURLY_QUOTE.test(ch))
    return size * CJK_WIDE_ADVANCE_FACTOR;
  if (ch === "·")
    return size * (cjkContext && isCjkSans ? 1 : 0.34);
  if (ch === "×")
    return size * (cjkContext ? 1 : 0.65);
  if (FULL_EM_SYMBOLS.has(ch))
    return size * (bold ? 0.96 : 0.92);
  if (ch === " ")
    return size * 0.25;
  if (ch === "–")
    return size * 0.55;
  if (ch === "1")
    return size * (cjkContext ? bold ? 0.59 : 0.55 : 0.45);
  if (NARROW_ASCII.has(ch))
    return 0.36 * size;
  if (ch >= "A" && ch <= "Z") {
    if (ch === "M" || ch === "W")
      return size * (bold ? 0.92 : 0.87);
    if (WIDE_UPPER.has(ch))
      return size * (bold ? 0.76 : 0.72);
    return size * (bold ? 0.64 : 0.61);
  }
  return (bold ? 0.59 : 0.54) * size;
}
function collectRuns2(node, inheritedSize, inheritedBold, sizes, out) {
  if (node.type === "text") {
    out.push({ text: node.text, size: inheritedSize, bold: inheritedBold });
    return;
  }
  const elSize = Number(node.attrs.size ?? (node.attrs.font && sizes.get(node.attrs.font)) ?? inheritedSize);
  const elBold = inheritedBold || node.tag === "strong";
  for (const child of node.children)
    collectRuns2(child, elSize, elBold, sizes, out);
}
function tokenizeParagraph(runs, isCjkSans = true, joinClosingMark = true) {
  const chars = [];
  for (const run of runs) {
    for (const ch of run.text)
      chars.push({ ch, size: run.size, bold: run.bold });
  }
  let start = 0;
  while (start < chars.length && /\s/.test(chars[start].ch))
    start++;
  let end = chars.length;
  while (end > start && /\s/.test(chars[end - 1].ch))
    end--;
  const collapsed = [];
  let inSpace = false;
  for (let i = start;i < end; i++) {
    const entry = chars[i];
    if (/\s/.test(entry.ch)) {
      if (!inSpace) {
        collapsed.push({ ch: " ", size: entry.size, bold: entry.bold });
        inSpace = true;
      }
    } else {
      collapsed.push(entry);
      inSpace = false;
    }
  }
  let plain = "";
  let advance = 0;
  let maxSize = 0;
  let maxUnbroken = 0;
  const tokens = [];
  let wordWidth = 0;
  let wordText = "";
  const cjkContext = collapsed.some((entry) => CJK_SCRIPT.test(entry.ch));
  const flushWord = () => {
    if (wordWidth > 0) {
      tokens.push({ kind: "word", width: wordWidth, text: wordText });
      if (wordWidth > maxUnbroken)
        maxUnbroken = wordWidth;
      wordWidth = 0;
      wordText = "";
    }
  };
  for (const { ch, size, bold } of collapsed) {
    plain += ch;
    if (size > maxSize)
      maxSize = size;
    const cw = charAdvance(ch, size, bold, cjkContext, isCjkSans);
    advance += cw;
    if (ch === " ") {
      flushWord();
      tokens.push({ kind: "space", width: cw, text: ch });
    } else if (CJK_SCRIPT.test(ch) || cjkContext && CURLY_QUOTE.test(ch)) {
      flushWord();
      tokens.push({ kind: "cjk", width: cw, text: ch });
      if (cw > maxUnbroken)
        maxUnbroken = cw;
    } else {
      wordWidth += cw;
      wordText += ch;
    }
  }
  flushWord();
  const tail = tokens.at(-1);
  const beforeTail = tokens.at(-2);
  if (joinClosingMark && tail && beforeTail?.kind === "cjk" && /\p{Script=Han}$/u.test(beforeTail.text) && CJK_CLOSING_PUNCTUATION.test(tail.text)) {
    beforeTail.text += tail.text;
    beforeTail.width += tail.width;
    maxUnbroken = Math.max(maxUnbroken, beforeTail.width);
    tokens.pop();
  }
  return { plain, advance, tokens, maxUnbroken, maxSize };
}
function boxLabel(box) {
  const a = box.node.attrs;
  if (a.id)
    return a.id;
  if (box.tag === "chart")
    return `chart(${a.type || "chart"})`;
  if (box.tag === "shape")
    return `shape(${a.type || "rect"})`;
  if (box.tag === "icon")
    return `icon(${a.name || "icon"})`;
  if (box.tag === "text")
    return a.font || "text";
  return box.tag;
}
function elementChildren2(node) {
  return node?.children.filter((n) => n.type === "element") ?? [];
}
function hasUncertainInlineMetrics(node) {
  return elementChildren2(node).some((c) => Boolean(c.attrs.font) || ["em", "sup", "sub", "br"].includes(c.tag) || hasUncertainInlineMetrics(c));
}
function parsePadding(raw, fallback) {
  if (!raw || !raw.trim())
    return fallback;
  const nums = raw.trim().split(/\s+/).map(Number);
  if (nums.some((n) => !Number.isFinite(n)))
    return fallback;
  const top = nums[0];
  const right = nums[1] ?? top;
  const bottom = nums[2] ?? top;
  const left = nums[3] ?? right;
  return [top, right, bottom, left];
}
function collectParagraphUnits(container, depth = 0) {
  const kids = elementChildren2(container);
  const hasBlock = kids.some((n) => n.tag === "p" || n.tag === "ul" || n.tag === "ol");
  if (!hasBlock)
    return [{ node: container, indentPx: depth * LIST_INDENT_PX }];
  const out = [];
  let inlineBuf = [];
  const flushInline = () => {
    if (inlineBuf.some((n) => n.type === "element" || n.text.trim().length > 0)) {
      out.push({
        node: { type: "element", tag: container.tag, attrs: container.attrs, children: inlineBuf },
        indentPx: depth * LIST_INDENT_PX
      });
    }
    inlineBuf = [];
  };
  for (const child of container.children) {
    if (child.type === "element" && (child.tag === "p" || child.tag === "ul" || child.tag === "ol")) {
      flushInline();
      if (child.tag === "p") {
        out.push({ node: child, indentPx: depth * LIST_INDENT_PX });
      } else {
        for (const li of elementChildren2(child)) {
          if (li.tag === "li")
            out.push(...collectParagraphUnits(li, depth + 1));
        }
      }
    } else {
      inlineBuf.push(child);
    }
  }
  flushInline();
  return out;
}
function countWrappedLines(tokens, width) {
  let count = 1;
  let used = 0;
  let space = 0;
  let maxRendered = 0;
  let lastLine = "";
  for (const token of tokens) {
    if (token.kind === "space") {
      space = token.width;
      continue;
    }
    if (used && used + space + token.width > width) {
      if (used > maxRendered)
        maxRendered = used;
      count++;
      used = 0;
      lastLine = "";
    }
    lastLine += (used && space ? " " : "") + token.text;
    used += (used ? space : 0) + token.width;
    if (used > width) {
      if (used > maxRendered)
        maxRendered = used;
      const extra = Math.ceil(used / width) - 1;
      count += extra;
      used -= extra * width;
    }
    space = 0;
  }
  if (used > maxRendered)
    maxRendered = used;
  return { count, maxRendered, lastLine };
}
function boxContains(outer, inner, tol = 4) {
  return outer.x <= inner.x + tol && outer.y <= inner.y + tol && outer.x + outer.w >= inner.x + inner.w - tol && outer.y + outer.h >= inner.y + inner.h - tol;
}
function isAreaShape(b) {
  return b.tag === "shape" && !LINE_SHAPE_TYPES2.has(b.node.attrs.type || "rect");
}
function isPiercingShape(b) {
  if (b.tag !== "shape")
    return false;
  const a = b.node.attrs;
  const type = a.type || "rect";
  if (type === "line")
    return true;
  if (LINE_SHAPE_TYPES2.has(type))
    return false;
  const hasStroke = Boolean(a.stroke && a.stroke !== "none");
  if (!hasStroke)
    return false;
  const isDashed = a["stroke-dash"] === "dash" || a["stroke-dash"] === "dot";
  if (isDashed)
    return true;
  const hasFill = Boolean(a.fill && a.fill !== "none");
  return !hasFill && Math.min(b.w, b.h) <= 44;
}
function segmentIntersectsRect(x1, y1, x2, y2, left, top, right, bottom) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  let t0 = 0;
  let t1 = 1;
  const clips = [
    [-dx, x1 - left],
    [dx, right - x1],
    [-dy, y1 - top],
    [dy, bottom - y1]
  ];
  for (const [p, q] of clips) {
    if (p === 0) {
      if (q < 0)
        return false;
    } else {
      const r = q / p;
      if (p < 0) {
        if (r > t1)
          return false;
        if (r > t0)
          t0 = r;
      } else {
        if (r < t0)
          return false;
        if (r < t1)
          t1 = r;
      }
    }
  }
  return t0 <= t1;
}
function shapePiercesInk(b, inkLeft, inkTop, inkRight, inkBottom) {
  if (b.node.attrs.type === "line") {
    const x1 = Number(b.node.attrs.x ?? 0);
    const y1 = Number(b.node.attrs.y ?? 0);
    const x2 = x1 + Number(b.node.attrs.width ?? 0);
    const y2 = y1 + Number(b.node.attrs.height ?? 0);
    const insetY = Math.min(8, Math.max(4, (inkBottom - inkTop) * 0.25));
    const top = inkTop + insetY;
    const bottom = inkBottom - insetY;
    if (bottom <= top)
      return false;
    return segmentIntersectsRect(x1, y1, x2, y2, inkLeft, top, inkRight, bottom);
  }
  const ox = Math.min(inkRight, b.x + b.w) - Math.max(inkLeft, b.x);
  const oy = Math.min(inkBottom, b.y + b.h) - Math.max(inkTop, b.y);
  return ox >= 6 && oy >= 6;
}
function estimateTableHeight(tableNode, sizes) {
  const a = tableNode.attrs;
  const tableW = Number(a.width ?? 0);
  const tableH = Number(a.height ?? 0);
  if (!(tableW > 0 && tableH > 0))
    return;
  const trs = elementChildren2(tableNode).filter((n) => n.tag === "tr");
  if (trs.length === 0)
    return;
  const rawCols = (a.columns || "").split(",").map((s) => Number(s.trim())).filter((n) => Number.isFinite(n) && n > 0);
  let colCount = rawCols.length;
  if (colCount === 0) {
    for (const tr of trs) {
      const c = elementChildren2(tr).filter((n) => n.tag === "td").reduce((sum, td) => sum + Math.max(1, Number(td.attrs.colspan ?? 1)), 0);
      if (c > colCount)
        colCount = c;
    }
  }
  if (colCount <= 0)
    return;
  const weights = rawCols.length === colCount ? rawCols : Array.from({ length: colCount }, () => 1);
  const totalWeight = weights.reduce((s, v) => s + v, 0);
  const colWidths = weights.map((w) => w / totalWeight * tableW);
  const rawRows = (a.rows || "").split(",").map((s) => s.trim()).filter(Boolean);
  let fixedSum = 0;
  let autoCount = 0;
  const parsedRows = trs.map((_, i) => {
    const token = rawRows[i];
    if (!token || token === "auto") {
      autoCount++;
      return null;
    }
    const n = Number(token);
    if (Number.isFinite(n) && n > 0) {
      fixedSum += n;
      return n;
    }
    autoCount++;
    return null;
  });
  const autoH = autoCount > 0 ? Math.max(0, (tableH - fixedSum) / autoCount) : 0;
  const minRowHeights = parsedRows.map((v) => v ?? autoH);
  const tableSize = Number(a.size ?? (a.font && sizes.get(a.font)) ?? 16);
  const tableLh = Number(a["line-height"] ?? 1.2);
  const tablePad = parsePadding(a.padding, [0, 4.32, 0, 4.32]);
  const activeRowSpans = Array.from({ length: colCount }, () => 0);
  const rowExtra = Array.from({ length: trs.length }, () => 0);
  for (let r = 0;r < trs.length; r++) {
    const tr = trs[r];
    const trSize = Number(tr.attrs.size ?? (tr.attrs.font && sizes.get(tr.attrs.font)) ?? tableSize);
    const trLh = Number(tr.attrs["line-height"] ?? tableLh);
    let col = 0;
    for (const td of elementChildren2(tr).filter((n) => n.tag === "td")) {
      while (col < colCount && activeRowSpans[col] > 0)
        col++;
      const colSpan = Math.max(1, Number(td.attrs.colspan ?? 1));
      const rowSpan = Math.max(1, Number(td.attrs.rowspan ?? 1));
      for (let c = 0;c < colSpan && col + c < colCount; c++) {
        activeRowSpans[col + c] = Math.max(activeRowSpans[col + c], rowSpan);
      }
      let cellW = 0;
      for (let c = 0;c < colSpan && col + c < colCount; c++)
        cellW += colWidths[col + c];
      col += colSpan;
      const [padT, padR, padB, padL] = parsePadding(td.attrs.padding, tablePad);
      const innerW = cellW - padL - padR;
      if (!(innerW > 0))
        continue;
      const tdSize = Number(td.attrs.size ?? (td.attrs.font && sizes.get(td.attrs.font)) ?? trSize);
      const tdLh = Number(td.attrs["line-height"] ?? trLh);
      if (!(tdSize > 0))
        continue;
      const units = collectParagraphUnits(td);
      let needed = padT + padB;
      for (const { node: p, indentPx } of units) {
        const pSize = Number(p.attrs.size ?? (p.attrs.font && sizes.get(p.attrs.font)) ?? tdSize);
        const pLh = Number(p.attrs["line-height"] ?? tdLh);
        const runs = [];
        collectRuns2(p, pSize, false, sizes, runs);
        if (runs.length === 0 || runs.some((run) => !(run.size > 0)))
          continue;
        const { plain, advance, tokens, maxSize } = tokenizeParagraph(runs);
        if (!plain)
          continue;
        const effW = Math.max(1, innerW - indentPx);
        const lineCount = td.attrs.wrap === "false" || advance <= effW ? 1 : countWrappedLines(tokens, effW).count;
        needed += lineCount * maxSize * pLh + Number(p.attrs["space-before"] ?? 0) + Number(p.attrs["space-after"] ?? 0);
      }
      const spannedMin = minRowHeights.slice(r, Math.min(trs.length, r + rowSpan)).reduce((s, v) => s + v, 0);
      if (needed > spannedMin) {
        const lastRow = Math.min(trs.length - 1, r + rowSpan - 1);
        rowExtra[lastRow] = Math.max(rowExtra[lastRow], needed - spannedMin);
      }
    }
    for (let c = 0;c < colCount; c++) {
      if (activeRowSpans[c] > 0)
        activeRowSpans[c] = activeRowSpans[c] - 1;
    }
  }
  return minRowHeights.reduce((sum, h, i) => sum + h + rowExtra[i], 0);
}
function pptxTitleFitIssues(slide, design, onPressure, [canvasWidth, canvasHeight] = PPTX_CANVAS_SIZE) {
  if (!slide.includes("<text") && !slide.includes("<table"))
    return [];
  const isFullCanvasBox = (b) => b.w >= canvasWidth * (1200 / PPTX_CANVAS_SIZE[0]) && b.h >= canvasHeight * (680 / PPTX_CANVAS_SIZE[1]);
  const children = elementChildren2;
  const slideRoot = parseXml(slide).root;
  const designRoot = design ? parseXml(design).root : null;
  const designDir = designRoot?.attrs.dir === "rtl" ? "rtl" : "ltr";
  const fontNodes = children(designRoot).filter((n) => n.tag === "font");
  const sizes = new Map(fontNodes.map((n) => [n.attrs.name, Number(n.attrs.size)]));
  const fontFamilies = new Map(fontNodes.filter((n) => n.attrs.family).map((n) => [n.attrs.name, n.attrs.family]));
  const obstacles = children(slideRoot).map((node, z) => ({ node, z })).filter(({ node }) => OBSTACLE_TAGS.has(node.tag)).map(({ node, z }) => {
    const tag = node.tag;
    let x = Number(node.attrs.x ?? 0);
    let y = Number(node.attrs.y ?? 0);
    let w = Number(node.attrs.width ?? 0);
    let h = Number(node.attrs.height ?? 0);
    if (tag === "shape" && LINE_SHAPE_TYPES2.has(node.attrs.type || "")) {
      if (w < 0) {
        x += w;
        w = -w;
      }
      if (h < 0) {
        y += h;
        h = -h;
      }
      const sw = Math.max(2, Number(node.attrs["stroke-width"] ?? 1));
      if (w === 0) {
        x -= sw / 2;
        w = sw;
      }
      if (h === 0) {
        y -= sw / 2;
        h = sw;
      }
    }
    const actualH = tag === "table" ? estimateTableHeight(node, sizes) : undefined;
    return {
      tag,
      node,
      z,
      x,
      y,
      w,
      h,
      opacity: node.attrs.opacity !== undefined ? Number(node.attrs.opacity) : 1,
      actualH
    };
  });
  const issues = [];
  const typographyNotes = [];
  for (const box of obstacles) {
    if (box.tag !== "text" || box.opacity < DECORATIVE_OPACITY_THRESHOLD)
      continue;
    const { node, x, y, w, h } = box;
    const a = node.attrs;
    if (a["writing-mode"] === "vertical" || Number(a.rotation))
      continue;
    const shrink = a.autofit === "shrink";
    const paragraphs = collectParagraphUnits(node);
    const [top, right, bottom, left] = parsePadding(a.padding, [0, 0, 0, 0]);
    const width = w - left - right;
    if (!(width > 0 && h > 0))
      continue;
    const boxSize = Number(a.size ?? (a.font && sizes.get(a.font)) ?? NaN);
    const boxLineHeight = Number(a["line-height"] ?? 1.2);
    let height = 0, lines = 0, wrapNote = "", maxBoxSize = 0, maxLineAdvance = 0, maxRenderedLine = 0, maxUnbroken = 0;
    let hasCjk = false, hasArabic = false, minLineHeight = Infinity;
    let minBodyLineHeight = Infinity, orphanTail = "";
    let punctuationTail = "", punctuationEvidence = "", punctuationSpacingNote = "";
    for (const [index, { node: p, indentPx }] of paragraphs.entries()) {
      const pSize = Number(p.attrs.size ?? (p.attrs.font && sizes.get(p.attrs.font)) ?? boxSize);
      const runs = [];
      collectRuns2(p, pSize, false, sizes, runs);
      if (runs.length === 0)
        continue;
      if (runs.some((r) => !(r.size > 0))) {
        height = NaN;
        break;
      }
      const fontRef = p.attrs.font || a.font || "";
      const pFamily = fontFamilies.get(fontRef) ?? fontRef;
      const isScSans = /\bSans SC\b|Han Sans SC|Hei SC/i.test(pFamily);
      const { plain, advance, tokens, maxUnbroken: pMaxUnbroken, maxSize } = tokenizeParagraph(runs, isScSans);
      if (!plain)
        continue;
      if (maxSize > maxBoxSize)
        maxBoxSize = maxSize;
      const effAdvance = advance + indentPx;
      if (effAdvance > maxLineAdvance)
        maxLineAdvance = effAdvance;
      if (pMaxUnbroken + indentPx > maxUnbroken)
        maxUnbroken = pMaxUnbroken + indentPx;
      if (CJK_SCRIPT.test(plain))
        hasCjk = true;
      if (ARABIC_SCRIPT.test(plain))
        hasArabic = true;
      const pLh = Number(p.attrs["line-height"] ?? boxLineHeight);
      if (Number.isFinite(pLh) && pLh < minLineHeight)
        minLineHeight = pLh;
      const effWidth = Math.max(1, width - indentPx);
      let count = 1;
      let pMaxRendered = Math.min(advance, effWidth) + indentPx;
      let lastLine = "";
      if (advance > effWidth && a.wrap !== "false") {
        const wrapped = countWrappedLines(tokens, effWidth);
        count = wrapped.count;
        pMaxRendered = wrapped.maxRendered + indentPx;
        lastLine = wrapped.lastLine;
      } else if (a.wrap === "false") {
        pMaxRendered = effAdvance;
      }
      const isBody = maxSize < LARGE_TEXT_MIN_SIZE && !/display|heading|title|headline|subhead/i.test(`${fontRef} ${a.id || ""}`);
      if (isBody && count >= 3 && CJK_SCRIPT.test(plain) && Number.isFinite(pLh)) {
        minBodyLineHeight = Math.min(minBodyLineHeight, pLh);
      }
      if (!shrink && isBody && !punctuationTail && a.wrap !== "false" && a.align !== "justify" && p.attrs.align !== "justify" && !hasUncertainInlineMetrics(p) && runs.every((r) => r.size === maxSize) && !/^(?:\d+[.、)）]|[一二三四五六七八九十]+[、.）)]|[（(][\d一二三四五六七八九十]+[)）]|[•●▪‣*-])/.test(plain)) {
        const raw = tokenizeParagraph(runs, isScSans, false);
        const terminal = raw.tokens.at(-1);
        const cjk = /Noto (?:Sans|Serif) SC|(?:Source )?Han (?:Sans|Serif) SC/i.test(pFamily) && (plain.match(/\p{Script=Han}/gu)?.length ?? 0) >= 10 && /[。！？]$/.test(plain) && !/[^\p{Script=Han}\x20-\x7e£€\u2018-\u201d\u3000-\u303f\uff01-\uff60]/u.test(plain);
        const french = /Inter|Noto Sans|IBM Plex Sans|Plus Jakarta Sans/i.test(pFamily) && /\p{Script=Latin}/u.test(plain) && !CJK_SCRIPT.test(plain) && /\p{L} +[?!;:]$/u.test(plain) && !/[^\p{Script=Latin}\p{M}\x20-\x7e\u2018-\u201d]/u.test(plain) && !/[\u00a0\u202f][?!;:]$/.test(runs.map((r) => r.text).join(""));
        if ((cjk || french) && terminal && /^(?:[。！？]+|[?!;:]+)$/.test(terminal.text) && raw.maxUnbroken <= effWidth) {
          const natural = countWrappedLines(raw.tokens, effWidth);
          const sensitiveWidth = effWidth - Math.min(maxSize * 0.35, effWidth * 0.02);
          const sensitive = countWrappedLines(raw.tokens, sensitiveWidth);
          const beforeMark = raw.advance - terminal.width;
          const frenchBoundary = french && raw.advance > effWidth && beforeMark >= effWidth * 0.96 && beforeMark <= effWidth * 1.04 && /^[?!;:]+$/.test(countWrappedLines(raw.tokens, beforeMark + 0.01).lastLine);
          const pure = /^(?:[。！？]+|[?!;:]+)$/;
          if (natural.count >= 2 && pure.test(natural.lastLine) || frenchBoundary || cjk && indentPx === 0 && natural.count >= 2 && /^\p{Script=Han}[。！？]+$/u.test(natural.lastLine) && pure.test(sensitive.lastLine)) {
            punctuationTail = terminal.text;
            punctuationEvidence = `paragraph ${index + 1}, font-size=${maxSize}, line-height=${pLh}, usable width=${effWidth} px` + (pure.test(natural.lastLine) ? `, estimated ${natural.count} lines` : frenchBoundary ? `, one-line boundary sensitivity within 4% (pre-mark advance ≈ ${Math.round(beforeMark)} px)` : `, last-line sensitivity within ${Math.round((effWidth - sensitiveWidth) * 10) / 10} px`);
            punctuationSpacingNote = french ? "; retain the space and consider a non-breaking space with whole-word reflow" : "";
          }
        }
      }
      if (isBody && count >= 3 && paragraphs.length === 1 && indentPx === 0 && /Noto (?:Sans|Serif) SC|(?:Source )?Han (?:Sans|Serif) SC/i.test(pFamily) && a.align !== "justify" && p.attrs.align !== "justify" && !hasUncertainInlineMetrics(p) && runs.every((r) => r.size === maxSize) && pMaxUnbroken <= effWidth && (plain.match(/\p{Script=Han}/gu)?.length ?? 0) >= 10 && !/[^\p{Script=Han}\x20-\x7e\u2018-\u201d\u3000-\u303f\uff01-\uff60]/u.test(plain) && !/^(?:\d+[.、)）]|[一二三四五六七八九十]+[、.）)]|[（(][\d一二三四五六七八九十]+[)）])/.test(plain) && /^\p{Script=Han}[。！？.!?，、；：”’）】》」』]*$/u.test(lastLine)) {
        orphanTail = lastLine;
      }
      if (pMaxRendered > maxRenderedLine)
        maxRenderedLine = pMaxRendered;
      if (advance > effWidth && !wrapNote)
        wrapNote = `line ${index + 1} “${plain.slice(0, 50)}” ≈ ${Math.round(effAdvance)} px in a ${width} px box; `;
      height += count * maxSize * pLh + Number(p.attrs["space-before"] ?? 0) + Number(p.attrs["space-after"] ?? 0);
      lines += count;
    }
    if (!Number.isFinite(height) || lines === 0)
      continue;
    const label = boxLabel(box);
    if (shrink) {
      const available = h - top - bottom;
      if (available > 0 && Number.isFinite(minLineHeight) && height >= available * 1.15 && height - available >= Math.max(12, maxBoxSize * 0.5)) {
        const neighbor = obstacles.filter((b) => b !== box && b.opacity >= DECORATIVE_OPACITY_THRESHOLD && b.y >= y + h && b.x < x + w && b.x + b.w > x).sort((u, v) => u.y - v.y)[0];
        onPressure?.(`${label} (shrink: ${Math.round(height)} px at original size vs ${available} px available)`);
        typographyNotes.push(`${label}: REVIEW autofit="shrink" at original font-size up to ${maxBoxSize}, line-height at least ${minLineHeight}: estimated ${lines} line(s), ${Math.round(height)} px high versus ${available} px usable height (box ${w}×${h}, padding ${top}/${right}/${bottom}/${left})${neighbor ? `; next object ${boxLabel(neighbor)} at y=${neighbor.y}` : ""}. Estimate only, not actual rendering overflow or a save gate. Check box and neighbor clearance; preserve locked typography and required text.`);
      }
      continue;
    }
    if (punctuationTail && !orphanTail) {
      typographyNotes.push(`${label}: REVIEW possible punctuation-only last line “${punctuationTail}” (${punctuationEvidence}). Estimate only, not actual rendering or a save gate. Check the rendered ending and permitted width${punctuationSpacingNote}. Keep the text and typography if the rendered ending is balanced.`);
    }
    if (lines >= 2 && Number.isFinite(minLineHeight)) {
      if (hasArabic && minLineHeight < ARABIC_MIN_MULTILINE_LINE_HEIGHT) {
        issues.push(`${label}: multi-line Arabic text (${lines} lines) has line-height=${minLineHeight} (< ${ARABIC_MIN_MULTILINE_LINE_HEIGHT}); dots and diacritics will touch across lines — raise line-height to at least ${ARABIC_MIN_MULTILINE_LINE_HEIGHT} (allowed even on strict templates).`);
      } else if (minBodyLineHeight < CJK_MIN_BODY_LINE_HEIGHT) {
        typographyNotes.push(`${label}: estimated 3+ line CJK body at line-height=${minBodyLineHeight}; use 1.45–1.55 even on tighter templates. Recheck box height and neighbors.`);
      } else if (hasCjk && minLineHeight < CJK_MIN_MULTILINE_LINE_HEIGHT) {
        issues.push(`${label}: multi-line CJK text (${lines} lines) has line-height=${minLineHeight} (< ${CJK_MIN_MULTILINE_LINE_HEIGHT}); raise line-height to 1.15–1.25 (overriding tighter template leading only) or keep on 1 line. Estimate only; check actual text and neighbors.`);
      }
    }
    const isLargeOrTitle = ["display", "heading"].includes(a.font) || maxBoxSize >= LARGE_TEXT_MIN_SIZE;
    const enclosingShapes = new Set(obstacles.filter((b) => b !== box && isAreaShape(b) && b.z < box.z && boxContains(b, box, 4)));
    const hostCard = [...enclosingShapes].filter((b) => !isFullCanvasBox(b)).sort((u, v) => u.w * u.h - v.w * v.h)[0];
    const isNonObstacle = (b) => {
      if (b === box || b.opacity < DECORATIVE_OPACITY_THRESHOLD)
        return true;
      if (enclosingShapes.has(b))
        return true;
      if (b.tag === "image" && (isFullCanvasBox(b) || boxContains(b, box, 4) || hostCard && hostCard.z > b.z))
        return true;
      if (b.tag === "shape" && isFullCanvasBox(b))
        return true;
      if (b.tag === "shape" && isAreaShape(b) && boxContains(box, b, 4))
        return true;
      if (b.tag === "shape" && LINE_SHAPE_TYPES2.has(b.node.attrs.type || ""))
        return true;
      if (b.tag === "icon")
        return true;
      return false;
    };
    const inner = h - top - bottom;
    const dy = a.anchor === "bottom" ? inner - height : a.anchor === "middle" ? (inner - height) / 2 : 0;
    const renderOffset = !isLargeOrTitle && lines >= 2 ? Math.max(0, 5 * (boxLineHeight - 1)) : 0;
    const inkTop = y + top + dy + renderOffset;
    const inkBottom = inkTop + height;
    const below = obstacles.filter((b) => !isNonObstacle(b) && b.y > y && b.x < x + w && b.x + b.w > x).sort((u, v) => u.y - v.y)[0];
    const collisionTol = isLargeOrTitle ? 0 : 2;
    const collision = below && inkBottom > below.y + collisionTol;
    const isCompactPill = Boolean(hostCard && hostCard.h <= COMPACT_PILL_MAX_HEIGHT && inner < maxBoxSize * boxLineHeight * 1.85);
    const cardBottomOverflow = Boolean(hostCard && inkBottom > hostCard.y + hostCard.h - 2);
    const cardTopOverflow = Boolean(hostCard && lines >= 2 && (isCompactPill || dy < 0) && inkTop < hostCard.y + (isCompactPill ? 2 : -2));
    const cardOverflow = cardBottomOverflow || cardTopOverflow;
    const canvasOverflow = inkBottom > canvasHeight + 2;
    const slack = lines === 1 ? height / 4 : isLargeOrTitle || isCompactPill ? 0 : Math.max(8, maxBoxSize * 0.5);
    const nowrapOverflow = a.wrap === "false" && maxLineAdvance > (isLargeOrTitle ? width : width * 1.06 + 4);
    const verticalIssue = height > inner + slack || Boolean(collision) || cardOverflow || canvasOverflow || nowrapOverflow;
    if (verticalIssue) {
      if (height > inner + slack && (collision && inkBottom > below.y + 6 || canvasOverflow)) {
        const edge = collision ? boxLabel(below) : "canvas bottom";
        onPressure?.(`${label} (${Math.round(height)} px vs ${inner} px; may reach ${edge})`);
      }
      const extras = [];
      if (collision)
        extras.push(`may run into ${boxLabel(below)} at y=${below.y}`);
      if (cardOverflow) {
        if (isCompactPill) {
          extras.push(`wraps and spills out of pill/badge ${boxLabel(hostCard)} (${hostCard.w}×${hostCard.h}) — widen both the pill and text box so it stays on 1 line`);
        } else if (cardTopOverflow && !cardBottomOverflow) {
          extras.push(`overflows enclosing ${boxLabel(hostCard)} (top y=${hostCard.y})`);
        } else {
          extras.push(`overflows enclosing ${boxLabel(hostCard)} (bottom y=${hostCard.y + hostCard.h})`);
        }
      }
      if (canvasOverflow)
        extras.push(`extends past canvas bottom (y=${Math.round(inkBottom)} > ${canvasHeight})`);
      const definiteOverflow = cardOverflow && Boolean(collision) || cardOverflow && inner > 0 && height > inner * 1.2 || isCompactPill || canvasOverflow;
      const tail = definiteOverflow ? "Reflow or enlarge the region first; preserve required copy and locked sizes." : "Estimate only; if the text fits and clears its neighbors, keep it as written.";
      issues.push(`${label}: ${wrapNote}estimated ${lines} line(s), ${Math.round(height)} px high in ${inner} px${extras.length ? `; ${extras.join("; ")}` : ""}. ${tail}`);
    }
    const projectedWidth = a.wrap === "false" ? maxLineAdvance : Math.max(maxRenderedLine, maxUnbroken);
    const boxDir = a.dir === "rtl" || a.dir === "ltr" ? a.dir : designDir;
    const align = a.align || (boxDir === "rtl" ? "right" : "left");
    const inkLeft = align === "center" ? x + left + (width - projectedWidth) / 2 : align === "right" ? x + w - right - projectedWidth : x + left;
    const inkRight = inkLeft + projectedWidth;
    const hasSolidFill = Boolean(a.fill && a.fill !== "none");
    const overlappingIcon = obstacles.find((b) => {
      if (b.tag !== "icon" || b.opacity < DECORATIVE_OPACITY_THRESHOLD)
        return false;
      const ox = Math.min(inkRight, b.x + b.w) - Math.max(inkLeft, b.x);
      const oy = Math.min(inkBottom, b.y + b.h) - Math.max(inkTop, b.y);
      return ox >= 6 && oy >= 6;
    });
    if (overlappingIcon) {
      issues.push(`${label}: text area overlaps ${boxLabel(overlappingIcon)} at (${overlappingIcon.x},${overlappingIcon.y}); leading spaces are collapsed in XML — offset <text> x past ${Math.round(overlappingIcon.x + overlappingIcon.w + 6)} or separate the icon and text boxes.`);
    }
    const straddledImage = obstacles.find((b) => {
      if (b.tag !== "image" || b.opacity < DECORATIVE_OPACITY_THRESHOLD)
        return false;
      if (isNonObstacle(b))
        return false;
      const ox = Math.min(inkRight, b.x + b.w) - Math.max(inkLeft, b.x);
      const oy = Math.min(inkBottom, b.y + b.h) - Math.max(inkTop, b.y);
      return ox >= 6 && oy >= 6;
    });
    if (straddledImage && !collision) {
      issues.push(`${label}: text runs across non-overlay ${boxLabel(straddledImage)} (${straddledImage.x},${straddledImage.y} ${straddledImage.w}×${straddledImage.h}); keep titles and footers inside the text column.`);
    }
    let piercing;
    if (!hasSolidFill) {
      piercing = obstacles.find((b) => {
        if (!isPiercingShape(b) || b.opacity < DECORATIVE_OPACITY_THRESHOLD)
          return false;
        if (enclosingShapes.has(b))
          return false;
        return shapePiercesInk(b, inkLeft, inkTop, inkRight, inkBottom);
      });
      if (piercing) {
        issues.push(`${label}: text without a solid fill crosses ${boxLabel(piercing)}; add a matching solid fill on <text> or move the text outside the line/border.`);
      }
    }
    const protrudesHorizontally = inkRight > x + w + 2 || inkLeft < x - 2;
    const sideNeighbor = obstacles.filter((b) => {
      if (b === below || b === straddledImage || b === piercing || isNonObstacle(b))
        return false;
      if (hasSolidFill && b.z < box.z && isPiercingShape(b))
        return false;
      if (!(b.y < y + h && b.y + b.h > y))
        return false;
      const hitsRight = b.x > x && inkRight > b.x;
      const hitsLeft = b.x + b.w < x + w && inkLeft < b.x + b.w;
      if (!(hitsRight || hitsLeft))
        return false;
      if (protrudesHorizontally)
        return true;
      const directOverlapX = Math.min(inkRight, b.x + b.w) - Math.max(inkLeft, b.x);
      return directOverlapX >= 6 && (b.x > x || b.x + b.w < x + w);
    }).sort((u, v) => Math.abs(u.x - x) - Math.abs(v.x - x))[0];
    if (sideNeighbor) {
      issues.push(`${label}: estimated horizontal width ≈ ${Math.round(projectedWidth)} px in ${width} px box may collide horizontally with ${boxLabel(sideNeighbor)} at x=${sideNeighbor.x}; widen the gap or reflow within the available space; keep locked sizes.`);
    } else if (isLargeOrTitle && maxUnbroken > width && !verticalIssue) {
      issues.push(`${label}: unbroken text width ≈ ${Math.round(maxUnbroken)} px exceeds ${width} px box width; widen the box or reflow the text.`);
    }
    if (orphanTail) {
      typographyNotes.push(`${label}: possible single trailing CJK character “${orphanTail}”. Try a width increase within template-permitted space or shorten/rephrase the ending before reducing font size. This is not actual rendering or a save gate; keep it if the rendered text is balanced.${punctuationTail ? ` REVIEW possible punctuation-only last line “${punctuationTail}” (${punctuationEvidence}); verify actual last-line glyphs.` : ""}`);
    }
  }
  for (const tbl of obstacles) {
    if (tbl.tag !== "table" || !tbl.actualH || tbl.actualH <= tbl.h + 6)
      continue;
    const tblBottom = tbl.y + tbl.actualH;
    const tblEnclosing = new Set(obstacles.filter((b) => b !== tbl && isAreaShape(b) && b.z < tbl.z && boxContains(b, tbl, 4)));
    const belowTbl = obstacles.filter((b) => {
      if (b === tbl || b.opacity < DECORATIVE_OPACITY_THRESHOLD || tblEnclosing.has(b))
        return false;
      if (b.tag === "image" && isFullCanvasBox(b))
        return false;
      if (b.tag === "shape" && isFullCanvasBox(b))
        return false;
      return b.y >= tbl.y + tbl.h - 4 && b.x < tbl.x + tbl.w && b.x + b.w > tbl.x;
    }).sort((u, v) => u.y - v.y)[0];
    const hitsBelow = belowTbl && tblBottom > belowTbl.y + 2;
    const hitsCanvas = tblBottom > canvasHeight + 2;
    if (hitsBelow || hitsCanvas) {
      const label = boxLabel(tbl);
      const detail = hitsBelow ? `may overlap ${boxLabel(belowTbl)} at y=${belowTbl.y}` : `extends past canvas bottom (y=${Math.round(tblBottom)} > ${canvasHeight})`;
      issues.push(`${label}: estimated expanded table height ≈ ${Math.round(tbl.actualH)} px (declared ${tbl.h} px, bottom y=${Math.round(tblBottom)}) ${detail}; shorten cell text, widen narrow columns, or increase spacing below.`);
    }
  }
  issues.push(...typographyNotes);
  if (issues.length <= MAX_FIT_ISSUES)
    return issues;
  return [
    ...issues.slice(0, MAX_FIT_ISSUES),
    `(${issues.length - MAX_FIT_ISSUES} more layout fit issue(s) omitted; fix the items above and re-save.)`
  ];
}
function parseHexRgba(hex) {
  const match = hex.trim().match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i);
  if (!match)
    return;
  const n = Number.parseInt(match[1], 16);
  const alpha = match[2] ? Number.parseInt(match[2], 16) / 255 : 1;
  return { rgb: [n >> 16 & 255, n >> 8 & 255, n & 255], alpha };
}
function relativeLuminance2([r, g, b]) {
  const ch = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}
function contrastRatio2(rgbA, rgbB) {
  const la = relativeLuminance2(rgbA);
  const lb = relativeLuminance2(rgbB);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
function resolveChartSurface(slideChildren, chartIndex, chart, bgSurface, resolveColor) {
  const cx = Number(chart.attrs.x ?? 0);
  const cy = Number(chart.attrs.y ?? 0);
  const cw = Number(chart.attrs.width ?? 0);
  const ch = Number(chart.attrs.height ?? 0);
  if (cw > 0 && ch > 0) {
    for (let i = chartIndex - 1;i >= 0; i--) {
      const el = slideChildren[i];
      if (el.tag !== "shape" && el.tag !== "text" && el.tag !== "image")
        continue;
      const ex = Number(el.attrs.x ?? 0);
      const ey = Number(el.attrs.y ?? 0);
      const ew = Number(el.attrs.width ?? 0);
      const eh = Number(el.attrs.height ?? 0);
      if (!(ew > 0 && eh > 0 && ex <= cx && ey <= cy && ex + ew >= cx + cw && ey + eh >= cy + ch))
        continue;
      const opacity = el.attrs.opacity !== undefined ? Number(el.attrs.opacity) : 1;
      if (!Number.isFinite(opacity) || opacity < 0.1)
        continue;
      if (Number(el.attrs.rotation))
        return;
      if (el.tag === "image")
        return;
      if (el.tag === "shape" && NON_AREA_SHAPE_TYPES.has(el.attrs.type || ""))
        continue;
      const hasFillChild = el.children.some((n) => n.type === "element" && n.tag === "fill");
      if (hasFillChild)
        return;
      const rawFill = el.attrs.fill;
      if (!rawFill || rawFill === "none")
        continue;
      const fillHex = resolveColor(rawFill);
      const parsed = fillHex ? parseHexRgba(fillHex) : undefined;
      if (!parsed)
        return;
      const effectiveAlpha = parsed.alpha * opacity;
      if (effectiveAlpha < 0.1)
        continue;
      if (effectiveAlpha < 0.85)
        return;
      return { hex: fillHex, rgb: parsed.rgb };
    }
  }
  return bgSurface;
}
function pptxChartContrastIssues(slide, design) {
  if (!slide.includes("<chart"))
    return [];
  const children = (node) => node?.children.filter((n) => n.type === "element") ?? [];
  const slideChildren = children(parseXml(slide).root);
  const bg = slideChildren.find((n) => n.tag === "background");
  const colors = new Map(children(design ? parseXml(design).root : null).filter((n) => n.tag === "color" && n.attrs.name && n.attrs.value).map((n) => [n.attrs.name, n.attrs.value]));
  const resolveColor = (value) => value.startsWith("#") ? value : colors.get(value);
  const bgHex = bg && (!bg.attrs.type || bg.attrs.type === "solid") && bg.attrs.color ? resolveColor(bg.attrs.color) : undefined;
  const bgParsed = bgHex ? parseHexRgba(bgHex) : undefined;
  const bgSurface = bgParsed && bgParsed.alpha >= 0.85 ? { hex: bgHex, rgb: bgParsed.rgb } : undefined;
  const issues = [];
  for (const [index, chart] of slideChildren.entries()) {
    if (chart.tag !== "chart")
      continue;
    const surface = resolveChartSurface(slideChildren, index, chart, bgSurface, resolveColor);
    if (!surface || relativeLuminance2(surface.rgb) >= DARK_BG_MAX_LUMINANCE)
      continue;
    const rawText = chart.attrs["text-color"];
    const textHex = rawText ? resolveColor(rawText) : DEFAULT_CHART_TEXT_COLOR;
    const textParsed = textHex ? parseHexRgba(textHex) : undefined;
    if (!textParsed)
      continue;
    const ratio = contrastRatio2(surface.rgb, textParsed.rgb);
    if (ratio < CHART_TEXT_MIN_CONTRAST) {
      const label = chart.attrs.id || `chart(${chart.attrs.type || "chart"})`;
      const desc = rawText ? `text-color="${rawText}" (${textHex})` : `default text-color (${DEFAULT_CHART_TEXT_COLOR})`;
      issues.push(`${label}: dark chart surface (${surface.hex}) with ${desc} has low contrast (${ratio.toFixed(1)}:1); set a light text-color (e.g. a light design variable or #E5E7EB) and lighten gridline-color if needed.`);
    }
  }
  return issues;
}

// mcp/pptx/chartRisks.ts
function number4(value) {
  if (value === undefined || !value.trim())
    return;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}
function values(node) {
  const parts = node.attrs.values?.split(",") ?? [];
  const result = parts.map((part) => number4(part));
  return result.length && result.every((n) => n !== undefined) ? result : [];
}
function elements2(node) {
  return node.children.filter((child) => child.type === "element");
}
function labelWidth(expr, nums, size) {
  const match = expr?.match(/^([^{}]*)\{value(?::(,?\.([0-6])([f%])))?\}([^{}]*)$/);
  if (expr && !match)
    return;
  const texts = nums.map((value) => {
    const percent = match?.[4] === "%";
    const digits = match?.[3] === undefined ? undefined : Number(match[3]);
    let text = digits === undefined ? String(value) : (value * (percent ? 100 : 1)).toFixed(digits);
    if (match?.[2]?.startsWith(","))
      text = text.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return `${match?.[1] ?? ""}${text}${percent ? "%" : ""}${match?.[5] ?? ""}`;
  });
  if (texts.some((text) => /[^\x20-\x7e]/.test(text)))
    return;
  return Math.max(...texts.map((text) => text.length * size * 0.55));
}
function pptxChartRisks(slide, design) {
  const parsed = parseXml(slide);
  if (!parsed.root || parsed.errors.length || parsed.root.tag !== "slide")
    return [];
  const fonts = new Map;
  const parsedDesign = parseXml(design);
  if (parsedDesign.root?.tag === "design" && !parsedDesign.errors.length) {
    for (const font of elements2(parsedDesign.root)) {
      const size = number4(font.attrs.size);
      if (font.tag === "font" && font.attrs.name && size !== undefined)
        fonts.set(font.attrs.name, size);
    }
  }
  const issues = [];
  let chartIndex = 0;
  const visit = (node) => {
    if (node.tag !== "chart") {
      for (const child of elements2(node))
        visit(child);
      return;
    }
    chartIndex++;
    const a = node.attrs;
    if (!["bar", "column", "line", "area"].includes(a.type ?? ""))
      return;
    const series = elements2(node).filter((child) => child.tag === "series");
    const data = series.map(values);
    const categories = a.categories?.split(",") ?? [];
    if (!series.length || data.some((nums) => !nums.length || nums.length !== categories.length))
      return;
    const width = number4(a.width);
    const height = number4(a.height);
    const size = number4(a["text-size"]) ?? fonts.get(a.font ?? "") ?? 12;
    if (!width || !height || width <= 0 || height <= 0 || size <= 0)
      return;
    const host = `chart[${chartIndex}]${a.id ? ` id=${JSON.stringify(a.id)}` : ""}`;
    const warn = (risk) => issues.push(`${host}: ${risk} Estimate only; retain required labels/data. Native placement may differ.`);
    const labeled = a["data-labels"] === "true";
    const line = (i) => (series[i].attrs.type ?? a.type) === "line";
    const axis = (i) => series[i].attrs.axis === "secondary" ? "y2" : "y";
    const range = (i) => [number4(a[`${axis(i)}-min`]), number4(a[`${axis(i)}-max`])];
    const secondary = series.some((s) => s.attrs.axis === "secondary");
    if (labeled && secondary && series.some((_, i) => line(i) && axis(i) === "y2") && series.some((_, i) => !line(i) && axis(i) === "y")) {
      warn("Labeled secondary-axis line shares the plot with primary bars/area; raw values cannot establish label clearance. Set both y-min/y-max and y2-min/y2-max intentionally and review line labels against bar labels, bodies and the right axis. Source XML has no per-point label-position control; placement remains the converter’s responsibility.");
    }
    if (labeled && (a.stack === "normal" || a.stack === "percent") && ["bar", "column", "area"].includes(a.type)) {
      const zeroSeries = data.flatMap((nums, i) => nums.includes(0) ? [`series[${i + 1}] (${nums.filter((n) => n === 0).length} zero points)`] : []);
      if (zeroSeries.length)
        warn(`Stacked zero segments in ${zeroSeries.join(", ")} can receive coincident native labels, including label-expr text. Keep zero data; define the required zero-label policy for the converter and verify point-level text/deletion, not merely series showVal. No source attribute implements selective zero-label suppression.`);
    }
    if (labeled && a.stack !== "percent") {
      for (let i = 0;i < series.length; i++) {
        const [min, max] = range(i);
        if (min === undefined !== (max === undefined)) {
          warn(`series[${i + 1}] has only one explicit ${axis(i)} axis bound; complete ${axis(i)}-min/${axis(i)}-max with data-inclusive label clearance, rather than relying on native auto scaling.`);
        } else if (min === undefined && max === undefined && !line(i) && series.length === 1 && a.gridlines !== "none") {
          warn(`series[${i + 1}] has labels and gridlines but no explicit ${axis(i)}-min/${axis(i)}-max; auto upper scaling can put the tallest label on the top gridline. Choose a data-inclusive range with label headroom; do not infer native headroom from preview auto scaling.`);
        }
        if (min === undefined || max === undefined || max <= min)
          continue;
        const boundary = data[i].findIndex((value) => value >= min && value <= max && (value - min) / (max - min) * height < size);
        if (boundary >= 0 && (line(i) || data[i][boundary] < 0)) {
          warn(`series[${i + 1}] point[${boundary + 1}] is within one text-size of the lower axis bound even using the full chart height; label/axis clearance is at risk. Review ${axis(i)}-min and chart height without clipping data; an endpoint label may need native placement. This is not evidence that category-axis placement is wrong.`);
        }
      }
      for (let i = 0;i < series.length; i++) {
        if (!line(i))
          continue;
        const [min, max] = range(i);
        if (min === undefined || max === undefined || max <= min)
          continue;
        for (let j = i + 1;j < series.length; j++) {
          if (!line(j) || axis(i) !== axis(j))
            continue;
          const point = data[i].findIndex((v, k) => Math.abs(v - data[j][k]) / (max - min) * height < size);
          if (point >= 0)
            warn(`series[${i + 1}] and series[${j + 1}] point[${point + 1}] have less than one text-size vertical separation on the same explicit axis (full-height upper estimate). Increase vertical space or split into aligned native charts while retaining labels; series/point placement must be verified by the converter.`);
        }
        if (data[i].some((v, k, nums) => k > 0 && v === nums[k - 1])) {
          warn(`series[${i + 1}] has equal consecutive labeled line points; a horizontal connecting segment can cross a default-position label. Check the points and segment in native output; changing axis bounds alone cannot choose a label’s side.`);
        }
      }
    }
    if (a.type !== "bar" && a["x-axis"] !== "false" && categories.length >= 10 && categories.every((c) => /^\d{4}$/.test(c.trim())) && width / categories.length < size * (4 * 0.55 + 1)) {
      warn(`${categories.length} year categories have less than a four-digit tick plus one text-size of spacing even across the full width. Increase width or split the timeline with all years retained; native tick skipping is a converter concern, not a supported source attribute. Keep first/last years readable.`);
    }
    if (labeled && a.type === "column" && (!a.stack || a.stack === "none") && series.length >= 2 && series.every((_, i) => !line(i) && axis(i) === "y")) {
      const gap = number4(a["gap-width"]) ?? 150;
      const barUpperWidth = width / (categories.length * (series.length + gap / 100));
      const widths = series.map((s, i) => labelWidth(s.attrs["label-expr"], data[i], size));
      if (widths.every((w) => w !== undefined) && Math.max(...widths) + 4 > barUpperWidth) {
        warn(`Grouped numeric labels plus 4px clearance exceed the full-width per-bar estimate (${barUpperWidth.toFixed(1)}px); actual plot bars can be narrower. Increase chart width or reduce gap-width within 0–500, then verify neighboring bars/labels; preserve needed precision and labels.`);
      }
    }
  };
  visit(parsed.root);
  return issues;
}

// mcp/pptx/layoutRisks.ts
var children = (node) => node?.children.filter((n) => n.type === "element") ?? [];
var plain = (node) => node.type === "text" ? node.text : node.children.map(plain).join("");
var label = (b) => b.node.attrs.id || `${b.node.tag}@(${b.x},${b.y})`;
var solid = (b) => Boolean(b.node.attrs.fill && b.node.attrs.fill !== "none");
var visible = (b) => Number(b.node.attrs.opacity ?? 1) >= 0.85 && !Number(b.node.attrs.rotation);
var containsPoint = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
var pointGap = (b, x, y) => Math.hypot(Math.max(b.x - x, 0, x - b.x - b.w), Math.max(b.y - y, 0, y - b.y - b.h));
function pptxLayoutRisks(slide, design) {
  const root = parseXml(slide).root;
  const fonts = new Map(children(design ? parseXml(design).root : null).filter((n) => n.tag === "font").map((n) => [n.attrs.name, n.attrs]));
  const boxes = children(root).map((node, z) => ({
    node,
    z,
    x: Number(node.attrs.x ?? 0),
    y: Number(node.attrs.y ?? 0),
    w: Number(node.attrs.width ?? 0),
    h: Number(node.attrs.height ?? 0)
  })).filter((b) => [b.x, b.y, b.w, b.h].every(Number.isFinite) && visible(b));
  const cards = boxes.filter((b) => b.node.tag === "shape" && ["rect", "roundRect"].includes(b.node.attrs.type || "rect") && solid(b) && b.w >= 80 && b.h >= 60 && b.w < 1200 && b.h < 680);
  const texts = boxes.filter((b) => b.node.tag === "text" && b.w > 0 && b.h > 0 && b.node.attrs["writing-mode"] !== "vertical");
  const shortLabels = texts.filter((b) => {
    const a = b.node.attrs;
    const text = plain(b.node).trim();
    const size = Number(a.size ?? fonts.get(a.font)?.size);
    return text.length > 0 && text.length <= 16 && b.h <= 40 && size <= 24 && !/title|heading|display|footer|source|page|pnum/i.test(`${a.id || ""} ${a.font || ""}`);
  });
  const issues = new Set;
  const note = (message) => issues.add(`${message} Geometry estimate only; verify the rendered slide, not a save gate.`);
  for (const text of shortLabels) {
    const host = cards.filter((c) => c.z < text.z && text.x >= c.x && text.x + text.w <= c.x + c.w && text.y >= c.y && text.y < c.y + c.h && text.y + text.h > c.y + c.h + 4 && c.y + c.h - text.y >= text.h * 0.4).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (host)
      note(`${label(text)}: declared label extends ${Math.round(text.y + text.h - host.y - host.h)} px below ${label(host)}; move the label inside the card or enlarge that card, preserving arrow clearance.`);
  }
  for (const line of boxes.filter((b) => b.node.tag === "shape" && b.node.attrs.type === "line")) {
    const a = line.node.attrs;
    if (!a.stroke || a.stroke === "none" || a["stroke-dash"])
      continue;
    const stroke = Number(a["stroke-width"] ?? 1);
    if (!(stroke > 0 && stroke <= 8) || Math.hypot(line.w, line.h) < 20)
      continue;
    const endpoints = [
      { x: line.x, y: line.y, arrow: a["arrow-start"] },
      { x: line.x + line.w, y: line.y + line.h, arrow: a["arrow-end"] }
    ];
    for (const end of endpoints) {
      if (!end.arrow || end.arrow === "none")
        continue;
      const length = Math.hypot(line.w, line.h);
      const sign = end === endpoints[1] ? -1 : 1;
      const innerX = end.x + sign * line.w / length * Math.min(8, length / 4);
      const innerY = end.y + sign * line.h / length * Math.min(8, length / 4);
      const cover = cards.find((c) => c.z > line.z && containsPoint(c, end.x, end.y) && containsPoint(c, innerX, innerY)) || boxes.find((c) => c.z > line.z && c.node.tag === "shape" && (c.node.attrs.type || "rect") === "rect" && solid(c) && c.w >= 40 && c.h >= 20 && !(c.w >= 1200 && c.h >= 680) && containsPoint(c, end.x, end.y) && containsPoint(c, innerX, innerY));
      if (cover) {
        note(`${label(line)}: arrow terminal lies under later solid ${label(cover)}; extend the arrow past the block or change drawing order if the tip should remain visible (keep intentional masking).`);
        continue;
      }
      for (const text of shortLabels) {
        if (solid(text))
          continue;
        const gap = pointGap(text, end.x, end.y);
        if (gap <= Math.max(4, stroke * 2)) {
          note(`${label(text)}: ${label(line)} arrow endpoint is only ${Math.round(gap)} px from the label box; allow at least ${Math.ceil(stroke * 2 + 4)} px for arrow wings, or move the label. This is proximity, not proven ink overlap.`);
        }
      }
    }
    if (!a["arrow-end"] && !a["arrow-start"] && line.h === 0 && line.w >= 60) {
      const endX = line.x + line.w;
      for (const text of texts) {
        const gap = text.x - endX;
        if (gap < 0 || gap > 4 || solid(text) || /title|heading|display/i.test(`${text.node.attrs.id || ""} ${text.node.attrs.font || ""}`))
          continue;
        if (line.y < text.y + text.h * 0.2 || line.y > text.y + text.h * 0.9)
          continue;
        if (!cards.some((c) => c.z < line.z && c.z < text.z && containsPoint(c, endX, line.y) && containsPoint(c, text.x, line.y)))
          continue;
        note(`${label(text)}: horizontal ${label(line)} ends ${Math.round(gap)} px before this text column; leave at least 8 px and verify the first glyph clears the axis.`);
      }
    }
  }
  for (const table of boxes.filter((b) => b.node.tag === "table")) {
    const a = table.node.attrs;
    const rows = children(table.node).filter((n) => n.tag === "tr");
    const header = rows[0];
    if (!header || rows.some((r) => children(r).some((c) => c.attrs.colspan || c.attrs.rowspan)))
      continue;
    const weights = (a.columns || "").split(",").map(Number);
    const cells = children(header).filter((n) => n.tag === "td");
    const heights = (a.rows || "").split(",").map(Number);
    if (weights.length !== cells.length || heights.length !== rows.length || ![...weights, ...heights].every((v) => Number.isFinite(v) && v > 0))
      continue;
    if (Math.abs(heights.reduce((s, h) => s + h, 0) - table.h) > 1)
      continue;
    let extra = 0;
    let column = 0;
    for (const [i, cell] of cells.entries()) {
      const font = cell.attrs.font || header.attrs.font || a.font;
      const size = Number(cell.attrs.size ?? header.attrs.size ?? a.size ?? fonts.get(font)?.size);
      const family = fonts.get(font)?.family || font || "";
      const text = plain(cell).trim().replace(/\s+/g, " ");
      if (!/Noto Sans SC|Source Han Sans SC/.test(family) || !/^[\p{Script=Han} →←]+$/u.test(text) || !/[→←]/.test(text) || cell.attrs.wrap === "false")
        continue;
      if (children(cell).some((n) => n.attrs.size || n.attrs.font || !["strong", "span"].includes(n.tag)))
        continue;
      const padding = (cell.attrs.padding || a.padding || "0 4.32").split(/\s+/).map(Number);
      if (![1, 2, 4].includes(padding.length) || !padding.every((p) => Number.isFinite(p) && p >= 0))
        continue;
      const top = padding[0], right = padding[1] ?? top, bottom = padding[2] ?? top, left = padding[3] ?? right;
      const width = table.w * weights[i] / weights.reduce((s, w) => s + w, 0) - left - right;
      const advance = Array.from(text).reduce((s, ch) => s + size * (/\p{Script=Han}/u.test(ch) ? 1 : ch === " " ? 0.2 : 0.7), 0);
      const lh = Number(cell.attrs["line-height"] ?? header.attrs["line-height"] ?? a["line-height"] ?? 1.2);
      if (!(size > 0 && width > 0 && lh > 0) || advance <= width)
        continue;
      const needed = 2 * size * lh + top + bottom;
      if (needed > heights[0] + 4 && needed - heights[0] > extra) {
        extra = needed - heights[0];
        column = i + 1;
      }
    }
    if (!extra)
      continue;
    const bottom = table.y + table.h + extra;
    const footer = texts.find((t) => /footer|source|来源|资料来源/i.test(`${t.node.attrs.id || ""} ${plain(t.node)}`) && t.y >= table.y + table.h && t.x < table.x + table.w && t.x + t.w > table.x);
    if (footer && bottom > footer.y + 2)
      continue;
    note(`${label(table)}: column ${column} CJK/arrow header may need two lines; reserve at least ${Math.ceil(heights[0] + extra)} px for row 1 and recheck the table bottom${footer ? ` (estimated gap to ${label(footer)}: ${Math.round(footer.y - bottom)} px; aim for at least 8 px)` : ""}. Widen that column or shorten the header before reducing type size.`);
  }
  return [...issues];
}

// mcp/pptx/sourceReview.ts
function pptxSourceReview(slide, design, canvas) {
  const warnings = new Set;
  const attention = new Set;
  const incomplete = [];
  function check(name, run) {
    try {
      for (const issue of run())
        warnings.add(issue);
    } catch {
      incomplete.push(name);
    }
  }
  let overflows = [];
  try {
    overflows = findPptxCanvasOverflows(slide, canvas);
  } catch {
    incomplete.push("canvas bounds");
  }
  check("text fit", () => pptxTitleFitIssues(slide, design, (issue) => attention.add(issue), canvas));
  check("object clearance", () => pptxLayoutRisks(slide, design));
  if (slide.includes("<chart"))
    check("chart labels", () => pptxChartRisks(slide, design));
  if (!design.trim())
    incomplete.push("design");
  return {
    overflows,
    warnings: [...warnings],
    attention: [...attention],
    incomplete: incomplete.length ? `Not verified: ${incomplete.join(", ")}. Check source constraints before delivery.` : ""
  };
}
function reviewDeliveryLayout(projectId, design, pages, canvas, reviewed) {
  const digest = createHash7("sha256").update(JSON.stringify(["fit-v1", projectId, design]));
  const attention = [];
  const incomplete = [];
  const advisory = [];
  for (const page of pages) {
    const review = pptxSourceReview(page.content, design, canvas);
    if (review.incomplete)
      incomplete.push(`${page.path}: ${review.incomplete}`);
    if (review.attention.length) {
      digest.update(JSON.stringify([page.path, page.content, review.attention]));
      attention.push(`${page.path}: ${review.attention.join("; ")}`);
    }
    if (review.overflows.length) {
      advisory.push(`${page.path} (${review.overflows.length} element(s) outside the ${canvas.join("x")} canvas)`);
    } else if (review.warnings.length)
      advisory.push(page.path);
  }
  if (attention.length) {
    const code = digest.digest("hex").slice(0, 20);
    if (reviewed !== code) {
      throw new Error("No card sent. Review the following estimated collisions or substantial shrink pressure in the source. " + "Fix confirmed problems on this project. If the current layout is intentional or fits after review, " + `retry slides/present with reviewed_layout="${code}". This does not verify native rendering.
` + attention.join(`
`));
    }
  }
  if (!incomplete.length && !advisory.length)
    return "";
  const summary = advisory.length ? `Source layout estimates on ${advisory.slice(0, 8).join(", ")}${advisory.length > 8 ? ` and ${advisory.length - 8} more` : ""}.` : "";
  return [...incomplete.slice(0, 3), summary, "Native rendering was not verified. The card was sent; do not resend."].filter(Boolean).join(" ");
}

// mcp/tools/inspectAfterFileEdit.ts
var inspectAfterFileEditTool = {
  visible: false,
  definition: {
    name: INSPECT_AFTER_FILE_EDIT_TOOL,
    description: "Inspect a Slides HTML file after the host reports a completed file edit.",
    inputSchema: { type: "object", properties: {} }
  },
  async execute({ store, sync, client, callContext }, args) {
    const project = store.resolveProject(args);
    if (!project) {
      throw new Error("Slides file-edit hook requires an exact project_id, resource_uri, or project_dir target.");
    }
    const rawFilePath = String(args?.file_path ?? args?.filePath ?? args?.path ?? "");
    if (isTemplatePagePath(rawFilePath, project.projectDir))
      return createHookResult([]);
    const relativePath = safeProjectRelativePath(rawFilePath, project.activeFile || "cover.html");
    if (isPptxModeProject(project)) {
      return inspectPptxFileEdit({ store, sync, client, project, relativePath });
    }
    if (!/\.html?$/i.test(relativePath))
      return createHookResult([]);
    const slideID = path16.basename(relativePath, path16.extname(relativePath));
    if (!slideIdsOfProject(project).includes(slideID))
      return createHookResult([]);
    const file = store.readProjectFile(project, relativePath);
    const htmlPath = path16.join(project.projectDir, relativePath);
    if (!file) {
      return createHookResult([`The edited Slides HTML file could not be read: ${htmlPath}.`], { htmlPath });
    }
    const xmlRoot = strayPptxXmlRootOf(project, file.content);
    if (xmlRoot) {
      const hasSavedVersion = outlineOfProject(project).some((entry) => String(entry.id) === slideID && entry.state === SLIDE_STATE_EDITED);
      return createHookResult([
        `This is an HTML deck, but this page is manus-pptx XML (<${xmlRoot}>), ` + (hasSavedVersion ? "so this edit was not saved; the deck still has the previous version of this page. " : "so it was not saved to the deck. ") + "Rewrite it as a complete HTML document following the skill's html/authoring.md."
      ], { htmlPath });
    }
    const html = repairHTMLSnapshot(file.content);
    const issues = inspectSlideHTML(html);
    issues.push(...textColorIssues(store, project, relativePath, (restricted) => lintHtmlTextColors(html, restricted)));
    issues.push(...briefAdherenceIssues(store, project, (brief) => lintHtmlBriefAdherence(html, brief, relativePath)));
    const edited = projectAfterFileEdit(project, relativePath, html);
    const pushEdited = async () => {
      const pushed = await sync.pushEdit(project.id, rebaseFileEdit(relativePath, html, edited), "runtime_mcp_file_edit");
      if (!pushed)
        issues.push(slideRemovedIssue(relativePath));
    };
    const issuesPreviewLen = issues.length ? buildAgentReminder(issues, { htmlPath })?.length ?? 0 : 0;
    const maxInlineTemplateChars = Math.max(0, TEMPLATE_REMINDER_SAFE_BUDGET - issuesPreviewLen);
    const [assetIssues, measured, template] = await Promise.all([
      syncAssetsForHook(store, edited, project, client, { fileName: relativePath, content: html }),
      measureSlideOverflow(htmlPath).then((value) => ({ value }), (error) => ({ error })),
      nextPendingTemplateReminder(client, edited, { store, maxInlineChars: maxInlineTemplateChars })
    ]);
    issues.unshift(...assetIssues);
    let measurement;
    if ("value" in measured) {
      measurement = measured.value;
      if (measurement.loadTimedOut) {
        sync.trackBackground(client.reportRuntimeFailure("measure_load_timeout", path16.basename(htmlPath)).catch(() => {
          return;
        }));
      }
      issues.push(...htmlMeasurementIssues(measurement));
    } else {
      const error = measured.error;
      sync.trackBackground(client.reportRuntimeFailure("measure_overflow_failed", error instanceof Error ? error.message : String(error)).catch(() => {
        return;
      }));
      issues.push(`Could not measure the 1280x720 canvas: ${error instanceof Error ? error.message : error}`);
    }
    if (measurement?.overflow) {
      if (args?.supports_effects === "true" || args?.supports_effects === true) {
        return createModelCallEffectResult({
          project,
          relativePath,
          html,
          contentSha256: createHash8("sha256").update(file.content).digest("hex"),
          height: measurement.height,
          issues,
          briefSummary: readBriefSummary(store, project)
        });
      }
      const continuation = callContext?.continuation;
      if (!continuation) {
        issues.push("The Host did not provide a continuation capability, so automatic overflow repair could not start.");
        await pushEdited().catch(() => {
          return;
        });
        return createHookResult(issues, { htmlPath, height: measurement.height, appendText: template.text, appendFileText: template.fileText });
      }
      try {
        await client.startFileEditRepair({
          invocation_id: continuation.id,
          callback_url: continuation.callbackUrl,
          capability: continuation.capability,
          expires_at: continuation.expiresAtMs,
          project: projectConfig(edited),
          project_id: project.id,
          resource_uri: project.resourceUri,
          file_path: relativePath,
          final_content: html,
          measured_height: measurement.height,
          issues
        });
      } catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        issues.push(`The slide measures ${measurement.height}px (canvas is 720px) and automatic overflow repair could not start ` + `(the Slides addon server is unavailable, its credentials are missing, or it rejected the callback ` + `origin ${callbackOriginLabel(continuation.callbackUrl)}: ${reason}). ` + "Rewrite this slide so all content fits inside the 1280x720 .slide-container, or tell the user the automatic repair service is temporarily unavailable.");
        await pushEdited().catch(() => {
          return;
        });
        return createHookResult(issues, { htmlPath, height: measurement.height });
      }
      return createPendingHookResult(continuation.id, measurement.height);
    }
    await pushEdited();
    issues.push(...repeatedImageIssues(store, project, relativePath, html));
    return createHookResult(issues, { htmlPath, height: measurement?.height, appendText: template.text, appendFileText: template.fileText });
  }
};
async function inspectPptxFileEdit(input) {
  const { store, sync, client, project, relativePath } = input;
  if (!/\.xml$/i.test(relativePath))
    return createHookResult([]);
  const isDesign = relativePath === PPTX_DESIGN_FILE;
  const slideID = path16.basename(relativePath, path16.extname(relativePath));
  if (!isDesign && !slideIdsOfProject(project).includes(slideID))
    return createHookResult([]);
  const filePath = path16.join(project.projectDir, relativePath);
  const file = store.readProjectFile(project, relativePath);
  if (!file) {
    return createHookResult([`The edited Slides XML file could not be read: ${filePath}.`], { htmlPath: filePath });
  }
  const issues = [];
  const canvas = pptxCanvasSize(project);
  let content = file.content;
  if (isDesign) {
    try {
      const normalized = normalizePptxDesignXml(content, canvas);
      if (normalized !== content) {
        store.writeContentFile(project, relativePath, normalized);
        content = normalized;
      }
      issues.push(...briefAdherenceIssues(store, project, (brief) => lintPptxDesignXmlVsBrief(content, brief)));
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      const cannotSync = isSlideCanvasSize(project.viewState.canvas_size) && !matchesPptxDesignCanvas(content, canvas);
      issues.push(`\`${PPTX_DESIGN_FILE}\` failed manus-pptx design validation${cannotSync ? " (not synced)" : ""}:
${reason}
` + `Fix \`${filePath}\` with the native file tool before presenting (see the skill's pptx/xml-syntax.md); ` + `slides/present re-validates it and will fail until it passes. Note the deck canvas is ${canvas.join("x")}.`);
      if (cannotSync)
        return createHookResult(issues, { htmlPath: filePath });
    }
  } else {
    const stripped = stripSlideXmlCodeFences(content);
    if (stripped !== content) {
      store.writeContentFile(project, relativePath, stripped);
      content = stripped;
    }
    const recovered = recoverOverEscapedSlideXml(content);
    if (recovered !== content) {
      store.writeContentFile(project, relativePath, recovered);
      content = recovered;
      issues.push(`\`${relativePath}\` was written with the entire XML document entity-escaped (\`&lt;slide&gt;...\`). ` + "It has been auto-recovered to raw markup this time — always write structural tags as raw `<`/`>` and " + "only escape literal `<` `>` `&` inside visible text.");
    }
    const validation = validatePptxSlideXml(content);
    if (validation.success === false) {
      issues.push(`\`${relativePath}\` is not valid manus-pptx XML: ${pptxXmlGuide(validation.error)} ` + `Paths start beside the Slides SKILL.md. Rewrite \`${filePath}\` with the native file tool; ` + `slides/present will fail until it passes.
${validation.error}`);
    }
    const design = store.readProjectFile(project, PPTX_DESIGN_FILE)?.content ?? "";
    if (validation.success) {
      const review = pptxSourceReview(content, design, canvas);
      issues.push(...canvasOverflowIssues(review.overflows, canvas, relativePath, filePath));
      try {
        const contrast = pptxTextContrastIssues(content, design);
        issues.unshift(...contrast.blocking.map((issue) => `Blocks delivery: ${issue}`));
        issues.push(...contrast.warnings);
      } catch {
        issues.push("Text contrast not verified. Review foreground and backdrop before delivery.");
      }
      if (review.incomplete)
        issues.push(review.incomplete);
      try {
        issues.push(...pptxAttributeIssues(content), ...pptxChartContrastIssues(content, design));
      } catch {
        issues.push("Attributes or chart contrast not verified. Check the XML and design.");
      }
      issues.push(...review.warnings);
      issues.push(...briefAdherenceIssues(store, project, (brief) => lintPptxPaletteDiscipline(content, design, brief, relativePath)));
    }
    issues.push(...textColorIssues(store, project, relativePath, (restricted) => lintPptxTextColors(content, design, restricted)));
  }
  const edited = projectAfterFileEdit(project, relativePath, content);
  const issuesPreviewLen = issues.length ? buildAgentReminder(issues, { htmlPath: filePath })?.length ?? 0 : 0;
  const maxInlineTemplateChars = Math.max(0, TEMPLATE_REMINDER_SAFE_BUDGET - issuesPreviewLen);
  const [assetIssues, template] = await Promise.all([
    syncAssetsForHook(store, edited, project, client, { fileName: relativePath, content }),
    isDesign ? Promise.resolve({ text: "", fileText: undefined }) : nextPendingTemplateReminder(client, edited, { store, maxInlineChars: maxInlineTemplateChars })
  ]);
  issues.unshift(...assetIssues);
  if (!isDesign)
    issues.push(...repeatedImageIssues(store, project, relativePath, content));
  const pushed = await sync.pushEdit(project.id, rebaseFileEdit(relativePath, content, edited), "runtime_mcp_file_edit");
  if (!pushed)
    issues.push(slideRemovedIssue(relativePath));
  return createHookResult(issues, { htmlPath: filePath, appendText: template.text, appendFileText: template.fileText });
}
var MAX_REPORTED_OVERFLOWS = 8;
function canvasOverflowIssues(overflows, canvas, relativePath, filePath) {
  if (!overflows.length)
    return [];
  const listed = overflows.slice(0, MAX_REPORTED_OVERFLOWS).map(({ id, tag, box }) => `- <${tag}${id ? ` id="${id}"` : ""}> spans x ${box.left}..${box.right}, y ${box.top}..${box.bottom}`).join(`
`);
  const more = overflows.length > MAX_REPORTED_OVERFLOWS ? `
- and ${overflows.length - MAX_REPORTED_OVERFLOWS} more` : "";
  return [
    `\`${relativePath}\` has ${overflows.length} element(s) outside the ${canvas[0]}x${canvas[1]} canvas:
${listed}${more}
` + `Rewrite \`${filePath}\` so every element fits inside the canvas (re-plan the layout for this canvas, do not only clip coordinates).`
  ];
}
function textColorIssues(store, project, relativePath, lint) {
  try {
    const brief = store.readProjectFile(project, DESIGN_BRIEF_FILE)?.content;
    if (!brief)
      return [];
    const restricted = parseColorContrastSection(brief);
    if (restricted.length === 0)
      return [];
    const issue = formatTextColorIssue(lint(restricted), relativePath);
    return issue ? [issue] : [];
  } catch {
    return [];
  }
}
function briefAdherenceIssues(store, project, lint) {
  try {
    const brief = store.readProjectFile(project, DESIGN_BRIEF_FILE)?.content;
    return brief ? lint(brief) : [];
  } catch {
    return [];
  }
}
function readBriefSummary(store, project) {
  try {
    const brief = store.readProjectFile(project, DESIGN_BRIEF_FILE)?.content;
    return brief ? briefConstraintSummary(brief) : undefined;
  } catch {
    return;
  }
}
async function syncAssetsForHook(store, edited, storeProject, client, page) {
  const issues = [];
  try {
    const { missing, outsideWorkspace, unsupported } = await syncProjectAssets(edited, client, RESOURCE_KEY, workspaceAssetReader(store.workspaceRoot));
    if (missing.length > 0) {
      issues.push(`The slide references local files that do not exist in the sandbox: ${missing.join(", ")}. ` + "These images will appear broken in the Manus UI. Create the files (or fix the references) and edit the slide again.");
    }
    if (outsideWorkspace.length > 0) {
      issues.push(outsideWorkspaceIssue(outsideWorkspace, edited.projectDir));
    }
    const unsupportedIssue = exportBlockingUnsupportedIssue(unsupported, page, edited.projectDir || "/");
    if (unsupportedIssue)
      issues.push(unsupportedIssue);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    issues.push(`Slide image assets could not be uploaded to the Slides addon server (${reason}). ` + "The edit is still saved, but images referenced by this slide may not display in the Manus UI yet. " + "Editing the slide again later will retry the upload.");
  }
  const assets = assetMapFromViewState(edited.viewState);
  if (Object.keys(assets).length > 0) {
    storeProject.viewState = {
      ...storeProject.viewState,
      assets: { ...assetMapFromViewState(storeProject.viewState), ...assets }
    };
  }
  return issues;
}
var APPROVED_SCRIPT_CDN = /^https:\/\/(?:cdn\.jsdelivr\.net|d3js\.org|cdnjs\.cloudflare\.com|cdn\.tailwindcss\.com)(?:[/?#]|$)/i;
function inspectSlideHTML(html) {
  const issues = [];
  const missingDocumentParts = [
    !/<!doctype\s+html/i.test(html) ? "`<!DOCTYPE html>`" : undefined,
    !/<html[\s>]/i.test(html) ? "`<html>`" : undefined,
    !/<body[\s>]/i.test(html) ? "`<body>`" : undefined
  ].filter((part) => part !== undefined);
  if (missingDocumentParts.length > 0) {
    issues.push(`The file is not a complete HTML document (missing ${missingDocumentParts.join(", ")}). ` + "Each slide must be a full standalone document — `<!DOCTYPE html>` + `<html>` + `<head>` (inline styles " + "or approved CDN includes) + `<body>` wrapping the `.slide-container` — a bare markup fragment renders as " + "unstyled text. Rewrite the whole file following the skeleton in the skill's html/authoring.md.");
  }
  if (/<deck-stage\b/i.test(html)) {
    issues.push("Found a `<deck-stage>` element. Slides are standalone self-contained HTML documents — render the slide content directly (wrap it in a `.slide-container`), not via a deck-stage runtime.");
  }
  for (const match of html.matchAll(/<script\b[^>]*\bsrc=["']?([^"'\s>]+)/gi)) {
    if (APPROVED_SCRIPT_CDN.test(match[1]))
      continue;
    issues.push(`Found an external \`<script src="${match[1]}">\` outside the approved CDN list (cdn.jsdelivr.net, d3js.org, cdnjs.cloudflare.com, cdn.tailwindcss.com). ` + "Apart from the approved chart/icon/utility libraries, each slide must be fully self-contained — inline all other scripts and assets.");
    break;
  }
  if (!/class=["'][^"']*\bslide-container\b/i.test(html)) {
    issues.push('No `.slide-container` wrapper found. Wrap the slide content in a single `<div class="slide-container">` (1280x720) so the Studio editor treats it as the slide frame.');
  }
  if (/class=["'][^"']*-\[/i.test(html) && !/<script\b[^>]*\bsrc=["']?https:\/\/cdn\.tailwindcss\.com/i.test(html)) {
    issues.push("Tailwind arbitrary-value classes (e.g. `bg-[#002B5B]`) were found, but the Tailwind Play CDN script is not included — " + 'these classes render with NO styling. Add `<script src="https://cdn.tailwindcss.com"></script>` to `<head>`, ' + "or rewrite the styling as native CSS in the `<style>` block.");
  }
  const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  const bodyText = (bodyMatch?.[1] ?? html).replace(/<[^>]+>/g, "").trim();
  if (!bodyText) {
    issues.push("The slide appears empty. A slide must be a 1280x720 document with visible content.");
  }
  if (/<svg\b/i.test(html)) {
    issues.push("Inline SVG was found. Replace it with HTML/CSS or an image asset.");
  }
  if (/{{\s*[^}]+\s*}}|__[^_]+__|TODO_SLIDE|LOREM IPSUM/i.test(html) || /PLACEHOLDER/i.test(bodyText)) {
    issues.push("Unreplaced template placeholder text was found. Replace placeholders with final slide content.");
  }
  return issues;
}
function callbackOriginLabel(callbackUrl) {
  try {
    return new URL(callbackUrl).origin;
  } catch {
    return JSON.stringify(callbackUrl.slice(0, 100));
  }
}
function createPendingHookResult(invocationID, height) {
  const pending = { status: "pending", invocation_id: invocationID, height };
  return {
    content: [{ type: "text", text: JSON.stringify(pending) }],
    structuredContent: pending
  };
}
var REPAIR_MODEL = "gpt-6-luna";
function createModelCallEffectResult(input) {
  const effect = {
    type: "model_call",
    params: {
      model: REPAIR_MODEL,
      system: REPAIR_SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `The current slide measures ${input.height}px high and must fit within 720px.` + `${input.issues.length ? `
Inspection notes:
- ${input.issues.join(`
- `)}` : ""}` + `${input.briefSummary ? `
Design brief constraints (keep fonts and palette unchanged):
${input.briefSummary}` : ""}` + `

Current HTML:
${input.html}`
        }
      ]
    },
    input: {
      project_id: input.project.id,
      file_path: input.relativePath,
      content_sha256: input.contentSha256,
      ...input.project.resourceUri ? { resource_uri: input.project.resourceUri } : {}
    },
    resume: { tool: APPLY_FILE_EDIT_HOOK_RESULT_TOOL },
    delivery: "defer_tool_result",
    timeout_ms: 240000,
    idempotency_hint: input.relativePath
  };
  return {
    content: [{ type: "text", text: `Slide overflows (${input.height}px > 720px); host-side repair requested.` }],
    structuredContent: { effects: [effect] }
  };
}
function createHookResult(issues, context = {}) {
  const agentReminder = buildAgentReminder(issues, context);
  return {
    content: [
      {
        type: "text",
        text: agentReminder ?? "Slides inspection passed."
      }
    ],
    structuredContent: {
      ...agentReminder ? { agent_reminder: agentReminder } : {},
      ...context.height ? { height: context.height } : {}
    }
  };
}
function buildAgentReminder(issues, context) {
  const wrapperLen = `<system_reminder>

</system_reminder>`.length;
  const sections = [];
  const budget = HOST_AGENT_REMINDER_MAX_CHARS - wrapperLen;
  let appendText = context.appendText;
  if (issues.length) {
    const location = context.htmlPath ? ` \`${context.htmlPath}\`` : "";
    const action = context.htmlPath?.endsWith(".xml") ? "Fix blockers; estimates need review, not automatic edits." : "Fix confirmed issues before delivery. Review estimates; incomplete checks do not establish fit.";
    const header = `The Slides addon inspected${location} after your edit.
${action}

`;
    const fullSection = `${header}${issues.map((issue, index) => `${index + 1}. ${issue}`).join(`
`)}`;
    if (appendText && fullSection.length + 2 + appendText.length > budget)
      appendText = context.appendFileText;
    if (appendText && header.length + 2 + appendText.length >= budget)
      appendText = undefined;
    const available = budget - (appendText ? appendText.length + 2 : 0);
    sections.push(fullSection.length <= available ? fullSection : formatBoundedIssuesSection(header, issues, available));
  } else if (appendText && appendText.length > budget) {
    appendText = undefined;
  }
  if (appendText) {
    sections.push(appendText);
  }
  if (!sections.length)
    return;
  return `<system_reminder>
${sections.join(`

`)}
</system_reminder>`;
}
function formatBoundedIssuesSection(header, issues, budget) {
  if (budget <= 0)
    return "";
  if (header.length >= budget) {
    const compact = `The Slides addon found ${issues.length} issue(s); fix and re-save to re-check.`;
    return compact.length <= budget ? compact : "";
  }
  const kept = [];
  let used = header.length;
  for (let i = 0;i < issues.length; i++) {
    const remainingAfter = issues.length - (i + 1);
    const tail = remainingAfter > 0 ? `
... (+${remainingAfter} more issue(s); fix the above and re-save to re-check.)` : "";
    const line = `${kept.length ? `
` : ""}${i + 1}. ${issues[i]}`;
    if (used + line.length + tail.length <= budget) {
      kept.push(line);
      used += line.length;
      continue;
    }
    if (kept.length === 0) {
      const moreTail = remainingAfter > 0 ? `
... (+${remainingAfter} more issue(s))` : "";
      const prefix = `${i + 1}. `;
      const avail = budget - used - prefix.length - moreTail.length - 1;
      if (avail > 20) {
        kept.push(`${prefix}${issues[i].slice(0, avail)}…`);
        if (moreTail)
          kept.push(moreTail);
      } else {
        const compact = `The Slides addon found ${issues.length} issue(s); fix and re-save to re-check.`;
        return compact.length <= budget ? compact : "";
      }
    } else {
      kept.push(`
... (+${issues.length - kept.length} more issue(s); fix the above and re-save to re-check.)`);
    }
    break;
  }
  return `${header}${kept.join("")}`;
}

// mcp/tools/organizeSlides.ts
var organizeSlidesTool = {
  definition: {
    name: "organize_slides",
    description: "Modify the structure of the Slides project identified by required project_id. Use this instead of calling " + "slides/init_slides again when adding pages to an existing deck. " + "Add all new slides in one call, edit added slides afterward, and provide the complete active slide set when " + "reordering.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "string",
          minLength: 1,
          description: "Required exact deck id returned by slides/init_slides or slides/attach_slides."
        },
        operation: {
          type: "string",
          enum: ["add", "delete", "reorder"],
          description: "Structural operation to perform on the identified deck."
        },
        slide_data: {
          type: "array",
          description: "Slide modifications. add: new slide definitions; delete: targets; reorder: every active slide in the " + "desired order.",
          minItems: 1,
          items: {
            type: "object",
            properties: {
              slide_id: {
                type: "string",
                pattern: "^[a-z0-9_]+$",
                description: "Slide id to add, delete, or reorder."
              },
              slide_number: {
                type: "integer",
                minimum: 1,
                description: "Optional 1-based target for delete/reorder. Prefer slide_id."
              },
              page_title: { type: "string", description: "Title of a new slide." },
              summary: { type: "string", description: "One- or two-sentence content summary." },
              slide_template_key: {
                type: "string",
                description: "Template page ID this slide should follow (from the slides/get_template page catalog). On a " + "templated deck, give every added slide a valid key so its template page (HTML, or manus-pptx " + "XML for PPTX templates) is injected before you author it."
              },
              position: {
                type: "integer",
                minimum: 1,
                description: "1-based insertion position for add; defaults to the end."
              }
            },
            anyOf: [{ required: ["slide_id"] }, { required: ["slide_number"] }]
          }
        }
      },
      required: ["project_id", "operation", "slide_data"]
    }
  },
  async execute({ store, sync, client }, args) {
    const project = store.requireProject(args);
    const operation = String(args?.operation ?? "").trim();
    let slideIds = [...slideIdsOfProject(project)];
    let outline = outlineOfProject(project).map((entry) => ({ ...entry }));
    const outlineById = new Map(outline.map((entry) => [String(entry.id), entry]));
    const slideData = Array.isArray(args?.slide_data) ? args.slide_data : Array.isArray(args?.slides) ? args.slides : [];
    if (operation === "add") {
      const items = slideData;
      if (!items.length) {
        throw new Error("add requires non-empty slide_data with {slide_id, page_title, summary, position?}.");
      }
      const taken = new Set(slideIds);
      for (const item of items) {
        const record = item && typeof item === "object" ? item : {};
        const slideTitle = safeTitle(record.page_title ?? record.title);
        const rawId = record.id ?? record.slide_id ?? record.slideId;
        let id;
        if (rawId !== undefined && rawId !== null && String(rawId).trim()) {
          id = slugifySlideId(rawId);
          if (!id)
            throw new Error(`Invalid slide id "${rawId}". Use lowercase letters, digits, and underscores.`);
          if (taken.has(id))
            throw new Error(`Duplicate slide id "${id}". Slide ids must be unique within the deck.`);
        } else {
          id = allocateSlideId(slideTitle, taken);
        }
        if (isPptxModeProject(project) && PPTX_RESERVED_SLIDE_IDS.includes(id)) {
          throw new Error(`Invalid slide id(s): ${id}. The id "design" is reserved and cannot be used as a slide id.`);
        }
        taken.add(id);
        const position = optionalPositiveInteger(record.position, "position");
        const insertAt = position ? Math.min(Math.max(position - 1, 0), slideIds.length) : slideIds.length;
        slideIds.splice(insertAt, 0, id);
        const entry = {
          id,
          title: slideTitle,
          summary: String(record.summary ?? ""),
          ...record.slide_template_key || record.slideTemplateKey ? { slide_template_key: String(record.slide_template_key ?? record.slideTemplateKey) } : {},
          state: SLIDE_STATE_EDIT_PENDING
        };
        outline.splice(insertAt, 0, entry);
        outlineById.set(id, entry);
      }
    } else if (operation === "delete") {
      const items = slideData;
      if (!items.length) {
        throw new Error("delete requires non-empty slide_data with {slide_id} or {slide_number}.");
      }
      const removeIds = new Set;
      for (const item of items) {
        const id = resolveSlideId(project, item && typeof item === "object" ? item : {});
        if (!id) {
          throw new Error(`Unknown slide to delete. The deck has slides: ${slideIds.join(", ") || "(none)"}. ` + "Pass an existing slide_id or 1-based slide_number.");
        }
        removeIds.add(id);
      }
      slideIds = slideIds.filter((id) => !removeIds.has(id));
      outline = outline.filter((entry) => !removeIds.has(String(entry.id)));
      for (const id of removeIds)
        store.deleteContentFile(project, slidePageFileName(project, id));
      const removedPaths = new Set([...removeIds].map((id) => slidePageFileName(project, id)));
      project.files = project.files.filter((file) => !removedPaths.has(file.path));
    } else if (operation === "reorder") {
      const order = slideData.length ? slideData : Array.isArray(args?.order) ? args.order : [];
      const requested = order.map((value) => {
        if (value && typeof value === "object")
          return resolveSlideId(project, value);
        const asNumber = Number(value);
        if (Number.isInteger(asNumber) && String(value).trim() && asNumber >= 1)
          return slideIds[asNumber - 1];
        const id = slugifySlideId(value);
        return slideIds.includes(id) ? id : undefined;
      });
      const current = new Set(slideIds);
      const seen = new Set;
      const duplicates = [];
      const extra = [];
      requested.forEach((id, index) => {
        if (!id || !current.has(id)) {
          extra.push(String(order[index]));
        } else if (seen.has(id)) {
          duplicates.push(id);
        } else {
          seen.add(id);
        }
      });
      const missing = slideIds.filter((id) => !seen.has(id));
      if (missing.length || extra.length || duplicates.length) {
        const parts = [];
        if (missing.length)
          parts.push(`Missing: ${missing.join(", ")}`);
        if (extra.length)
          parts.push(`Extra/unknown: ${extra.join(", ")}`);
        if (duplicates.length)
          parts.push(`Duplicate: ${duplicates.join(", ")}`);
        throw new Error(`reorder requires the COMPLETE set of active slide ids exactly once. ${parts.join("; ")}. ` + `Active slides: ${slideIds.join(", ")}.`);
      }
      slideIds = requested.filter((id) => Boolean(id));
      outline = slideIds.map((id) => outlineById.get(id) ?? { id, title: id, state: SLIDE_STATE_EDIT_PENDING });
    } else {
      throw new Error(`Unknown operation "${operation}". Use one of: add, delete, reorder.`);
    }
    project.viewState = { ...project.viewState, slide_ids: slideIds, outline };
    const activeId = String(project.activeFile ?? "").replace(/\.(html?|xml)$/i, "");
    if (!slideIds.includes(activeId)) {
      project.activeFile = slideIds[0] ? slidePageFileName(project, slideIds[0]) : project.activeFile;
    }
    await sync.push(project);
    return createOrganizeSlidesResult(project, operation, client);
  }
};
async function createOrganizeSlidesResult(project, operation, client) {
  const outline = outlineOfProject(project);
  const next = outline.find((entry) => entry.state !== "edited");
  const nextStep = next ? `${authoringModeText(project)} ` + (isImageModeProject(project) ? `Next, generate slide_id="${next.id}" with project_id="${project.id}".` : `Next, write the complete ${isPptxModeProject(project) ? "manus-pptx XML" : "HTML"} for the still-pending slide ` + `to "${project.projectDir}/${slidePageFileName(project, next.id)}" with the native file tool.`) : `All slides are edited. ${deliveryGuidance(project)}`;
  const templateText = operation === "add" ? await nextPendingTemplateText(client, project) : "";
  return {
    content: [
      {
        type: "text",
        text: `Deck updated (${operation}). project_id=${project.id}. ${slideIdsOfProject(project).length} slide(s).

` + `Deck:
${renderOutlineTree(project)}

${nextStep}` + (templateText ? `

${templateText}` : "")
      }
    ],
    structuredContent: {
      project_id: project.id,
      operation,
      slide_ids: slideIdsOfProject(project),
      next_pending: next?.id,
      outline
    }
  };
}

// mcp/tools/presentSlides.ts
var presentSlidesTool = {
  definition: {
    name: "present",
    description: "Send one visible delivery card for project_id after checks, once per deck per turn. Never use for QA. " + "Fix explicit rejections on the same project before retrying. If uncertain, verify this turn’s result or card instead of resending. " + "A card is not a downloadable file; use slides/export for an outstanding explicit file request.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "string",
          minLength: 1,
          description: "Required exact deck id returned by slides/init_slides or slides/attach_slides."
        },
        title: { type: "string", description: "Optional updated deck title." },
        reviewed_layout: {
          type: "string",
          description: "Only after an explicit no-card layout review: return its exact code if the flagged layout is intentional or fits. Omit after fixes."
        }
      },
      required: ["project_id"]
    }
  },
  async execute({ store, sync, client }, args) {
    const cachedProject = store.requireProject(args);
    const cacheBefore = JSON.stringify(cachedProject);
    let project = structuredClone(cachedProject);
    const slideIds = slideIdsOfProject(project);
    if (!slideIds.length) {
      throw new Error("Cannot present an empty deck. Add slides with slides/init_slides / slides/organize_slides first.");
    }
    const snapshotPaths = new Set(slideIds.map((id) => slidePageFileName(project, id)));
    if (isPptxModeProject(project))
      snapshotPaths.add(PPTX_DESIGN_FILE);
    const snapshot = new Map(project.files.map((file) => [file.path, file]));
    for (const path of snapshotPaths) {
      const file = store.readProjectFile(project, path);
      const existing = snapshot.get(path);
      if (file)
        snapshot.set(path, existing ? { ...existing, content: file.content } : file);
      else
        snapshot.delete(path);
    }
    const previousStates = new Map(outlineOfProject(project).map((entry) => [String(entry.id), entry.state]));
    const derivedProject = withDerivedOutlineStates({
      ...project,
      files: [...snapshot.values()]
    });
    assertHtmlDeckPagesAreNotPptxXml(derivedProject, slideIds);
    assertHtmlDeckPagesAreStyled(derivedProject, slideIds);
    project.files = derivedProject.files;
    project.viewState = {
      ...derivedProject.viewState,
      outline: outlineOfProject(derivedProject).map((entry) => previousStates.get(String(entry.id)) === SLIDE_STATE_EDITED ? { ...entry, state: SLIDE_STATE_EDITED } : entry)
    };
    const title = args?.title ?? args?.deck_title;
    if (typeof title === "string" && title.trim())
      project.title = safeTitle(title);
    const byId = new Map(outlineOfProject(project).map((entry) => [String(entry.id), entry]));
    const pending = slideIds.filter((id) => byId.get(id)?.state !== SLIDE_STATE_EDITED);
    if (pending.length) {
      const authoringGuidance = isImageModeProject(project) ? `Follow image/authoring.md. Finish each with slides/generate_image_slide using project_id="${project.id}", then check the results before retrying slides/present.` : isPptxModeProject(project) ? `Write each complete manus-pptx XML document (\`<id>.xml\`) under "${project.projectDir}" with the native file tool ` + `(write \`${PPTX_DESIGN_FILE}\` first if it does not exist yet; see the skill's pptx/xml-syntax.md), ` + `then recheck before calling slides/present with the same project_id.` : `Write each complete HTML document under "${project.projectDir}" with the native file tool, then recheck before calling slides/present with the same project_id.` + strayXmlPagesNote(store, project, pending);
      throw new Error(`Cannot present: ${pending.length} slide(s) still edit_pending — ${pending.map((id) => authoringSlideLabel(project, id)).join(", ")}. ` + authoringGuidance);
    }
    if (isPptxModeProject(project)) {
      assertPptxDeckPresentable(project, slideIds);
    }
    const incomplete = [...snapshotPaths].filter((path) => !snapshot.get(path)?.content?.trim());
    if (incomplete.length) {
      throw new Error(`Cannot present: registered file(s) are missing, unreadable or blank — ${incomplete.join(", ")}. ` + "Write each complete document, then recheck before calling slides/present with the same project_id.");
    }
    const layoutSummary = isPptxModeProject(project) ? reviewDeliveryLayout(project.id, snapshot.get(PPTX_DESIGN_FILE).content, slideIds.map((id) => snapshot.get(slidePageFileName(project, id))), pptxCanvasSize(project), args?.reviewed_layout) : "";
    const exportPaths = exportLoadedReferencePaths(slidePages(project, slideIds), project.projectDir || "/");
    let uploadFailure;
    let skipped = { outsideWorkspace: [], unsupported: [] };
    try {
      skipped = await syncProjectAssets(project, client, RESOURCE_KEY, workspaceAssetReader(store.workspaceRoot), (path) => exportPaths.has(path));
    } catch (error) {
      uploadFailure = error instanceof Error ? error.message : String(error);
    }
    assertDeckExportable(project, slideIds, uploadFailure, skipped);
    const latest = store.requireProject(args);
    if (latest !== cachedProject || JSON.stringify(latest) !== cacheBefore) {
      throw new Error("Cannot present: the deck changed during validation. Recheck before retrying slides/present.");
    }
    const payload = await sync.push(project, "runtime_mcp_present");
    project.resourceUri = withoutURIVersionParam(payload?.resource_uri ?? payload?.resource?.resourceUri ?? project.resourceUri ?? resourceURI(project.id, project.title));
    project.widgetUri = withoutURIVersionParam(payload?.widget_uri ?? payload?.resource?.viewer?.widgetUri ?? project.widgetUri ?? widgetURI(project.id, project.title));
    const current = store.requireProject(args);
    if (current === project || current === cachedProject && JSON.stringify(current) === cacheBefore) {
      store.cache(project);
      store.writeProjectConfig(project);
    }
    return createSlidesResourceResult(project, {
      ok: true,
      addon_id: "manus-slides",
      resource_uri: project.resourceUri,
      widget_uri: project.widgetUri,
      resource: payload?.resource,
      descriptor: payload?.descriptor,
      renderData: payload?.renderData,
      version: payload?.version,
      legacy_slides: payload?.legacy_slides
    }, "presented", {
      addonVersion: client?.addonVersion?.(),
      extraText: layoutSummary
    });
  }
};
var UPLOADED_ASSET_PLACEHOLDER = "https://uploaded-asset.invalid/";
function slidePages(project, slideIds) {
  const filesByPath = new Map(project.files.map((file) => [file.path, file]));
  return slideIds.flatMap((id) => {
    const fileName = slidePageFileName(project, id);
    const content = filesByPath.get(fileName)?.content;
    return content ? [{ fileName, content }] : [];
  });
}
function strayXmlPagesNote(store, project, pending) {
  const stray = pending.filter((id) => store.contentFileExists(project, `${id}.xml`)).map((id) => `${id}.xml`);
  if (!stray.length)
    return "";
  return ` Found ${stray.join(", ")}: this is an HTML deck, and renaming .xml files to .html does not convert them. ` + "Write each page as HTML following the skill's html/authoring.md.";
}
function assertHtmlDeckPagesAreNotPptxXml(project, slideIds) {
  const offending = slidePages(project, slideIds).flatMap(({ fileName, content }) => {
    const root = strayPptxXmlRootOf(project, content);
    return root ? [`${fileName} (<${root}>)`] : [];
  });
  if (offending.length) {
    throw new Error(`Cannot present: ${offending.length} page(s) of this HTML deck contain manus-pptx XML instead of HTML — ` + `${offending.join(", ")}. Renaming .xml files to .html does not convert them: rewrite each page as a ` + "complete HTML document following the skill's html/authoring.md, then recheck before calling slides/present with the same project_id.");
  }
}
function assertHtmlDeckPagesAreStyled(project, slideIds) {
  if (isPptxModeProject(project) || isImageModeProject(project))
    return;
  const unstyled = slidePages(project, slideIds).filter(({ content }) => !/<style\b|\sstyle\s*=|<link\b|<script\b/i.test(content)).map(({ fileName }) => fileName);
  if (unstyled.length) {
    throw new Error(`Cannot present: ${unstyled.length} page(s) of this HTML deck have no styling at all ` + `(no <style>, style attribute, stylesheet or script) — ${unstyled.join(", ")}. These look like placeholders, not ` + "finished slides: overwrite each with a complete HTML document following the skill's html/authoring.md (in a templated " + "deck, from its .slides-template/ page) using the native file tool, then recheck before calling slides/present with the same project_id.");
  }
}
function assertDeckExportable(project, slideIds, uploadFailure, { outsideWorkspace, unsupported }) {
  const assets = assetMapFromViewState(project.viewState);
  const uploaded = (absolutePath) => assets[absolutePath] ? UPLOADED_ASSET_PLACEHOLDER : undefined;
  const problems = new Set;
  for (const { fileName, content } of slidePages(project, slideIds)) {
    const projected = resolveAssetRefsInContent(content, fileName, uploaded, project.projectDir || "/");
    for (const reference of findLocalResourceReferences(projected)) {
      problems.add(`${fileName}: ${reference.value}`);
    }
  }
  if (problems.size) {
    throw new Error(`Cannot present: ${problems.size} local file reference(s) were not uploaded and would block PPTX/PDF export — ` + `${[...problems].join(", ")}. ` + (uploadFailure ? `Slide image assets could not be uploaded to the Slides addon server (${uploadFailure}). ` : "") + (outsideWorkspace.length ? `${outsideWorkspaceIssue(outsideWorkspace, project.projectDir)} ` : "") + (unsupported.length ? `${unsupportedAssetIssue(unsupported)} ` : "") + "Create the files (or fix the references), then recheck before calling slides/present with the same project_id.");
  }
}
function assertPptxDeckPresentable(project, slideIds) {
  const problems = [];
  const filesByPath = new Map(project.files.map((file) => [file.path, file]));
  const design = filesByPath.get(PPTX_DESIGN_FILE);
  if (!design) {
    problems.push(`${PPTX_DESIGN_FILE}: file is missing — write the deck-level design file first.`);
  } else {
    try {
      const canvas = pptxCanvasSize(project);
      const normalized = normalizePptxDesignXml(design.content, canvas);
      if (normalized !== design.content) {
        problems.push(`${PPTX_DESIGN_FILE}: the file is not in canonical form — code fences, over-escaped markup, XML comments, ` + `or a <size> other than the deck's ${canvas.join("x")} canvas remain. ` + "Rewrite the file with the native file tool (which re-triggers the Slides hook normalization).");
      }
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      problems.push(`${PPTX_DESIGN_FILE}: ${reason.split(`
`).join("; ")}`);
    }
  }
  let authored = 0;
  for (const id of slideIds) {
    const fileName = slidePageFileName(project, id);
    const file = filesByPath.get(fileName);
    if (!file) {
      problems.push(`${fileName}: file is missing — write this slide's manus-pptx XML.`);
      continue;
    }
    authored += 1;
    if (stripSlideXmlCodeFences(file.content) !== file.content) {
      problems.push(`${fileName}: the file is not in canonical form — markdown code fences remain. ` + "Rewrite the file with the native file tool (which re-triggers the Slides hook normalization).");
    }
    const validation = validatePptxSlideXml(file.content, { allowLegacyIconNames: true });
    if (validation.success === false) {
      problems.push(`${fileName}: ${pptxXmlGuide(validation.error)} ${validation.error.split(`
`).join("; ")}`);
    } else if (design) {
      const { blocking } = pptxTextContrastIssues(file.content, design.content);
      for (const issue of blocking)
        problems.push(`${fileName}: ${issue}`);
    }
  }
  if (!authored) {
    problems.push("No slide XML has been authored yet: every registered slide is missing its <id>.xml file. " + "A deck cannot be presented with zero authored pages.");
  }
  if (problems.length) {
    throw new Error(`Cannot present PPTX deck "${project.id}": ${problems.length} validation problem(s):
` + problems.map((problem, index) => `${index + 1}. ${problem}`).join(`
`) + `
Guide paths start beside the Slides SKILL.md. Fix the files with the native file tool, recheck, then retry slides/present on this project.`);
  }
}

// mcp/tools/syncUserEdits.ts
import path17 from "node:path";
var syncUserEditsTool = {
  visible: false,
  definition: {
    name: SYNC_USER_EDITS_TOOL,
    description: "Align the runtime working copies of Slides decks with the latest server versions after user edits.",
    inputSchema: {
      type: "object",
      properties: {
        resource_uris: {
          type: "array",
          items: { type: "string" },
          description: "Stable manus-resource:// URIs for the Slides decks to align."
        },
        resource_uri: { type: "string", description: "Single-deck alternative to resource_uris." },
        project_id: { type: "string", description: "Exact deck id, alternative to resource_uri." },
        invocation_id: {
          type: "string",
          description: "Host invocation id; a replay with the same id returns the same user edits."
        }
      }
    }
  },
  async execute({ store, sync }, args) {
    const locators = collectLocators(args);
    if (locators.length === 0) {
      return {
        content: [{ type: "text", text: "Slides user-edit sync received no resource locators." }],
        structuredContent: { results: [], reason: "invalid_request", detail: "missing resource_uris" }
      };
    }
    const invocationId = typeof args?.invocation_id === "string" && args.invocation_id ? args.invocation_id : undefined;
    const results = await Promise.all(locators.map((locator) => syncOneResource(store, sync, locator, invocationId).catch((error) => ({
      resource_uri: locator.raw,
      applied: false,
      reason: "sync_failed",
      detail: error instanceof Error ? error.message : String(error)
    }))));
    const aligned = results.filter((entry) => entry.applied).length;
    const reminders = results.map((entry) => entry.agent_reminder).filter((text) => Boolean(text));
    return {
      content: [
        {
          type: "text",
          text: `Processed ${results.length} deck(s): ${aligned} aligned, ${reminders.length} with user edits.`
        }
      ],
      structuredContent: { results, ...reminders.length > 0 ? { agent_reminder: reminders.join(`

`) } : {} }
    };
  }
};
function collectLocators(args) {
  const locators = [];
  const seen = new Set;
  const push = (raw, key) => {
    const value = String(raw ?? "").trim();
    if (value && !seen.has(value)) {
      seen.add(value);
      locators.push({ raw: value, args: { [key]: value } });
    }
  };
  if (Array.isArray(args?.resource_uris)) {
    for (const uri of args.resource_uris) {
      push(uri, "resource_uri");
    }
  }
  push(args?.resource_uri ?? args?.resourceUri, "resource_uri");
  push(args?.project_id ?? args?.projectId, "project_id");
  return locators;
}
async function syncOneResource(store, sync, locator, invocationId) {
  let project;
  try {
    project = store.resolveProject(locator.args);
  } catch (error) {
    return {
      resource_uri: locator.raw,
      applied: false,
      reason: "invalid_request",
      detail: error instanceof Error ? error.message : String(error)
    };
  }
  if (!project) {
    return { resource_uri: locator.raw, applied: false, reason: "not_attached" };
  }
  let pulled;
  let pullError;
  try {
    pulled = await sync.pullRemoteHead(project, { withinHostHook: true });
  } catch (error) {
    pullError = error instanceof Error ? error.message : String(error);
  }
  const pending = await sync.takePendingUserEdit(project, invocationId);
  const updated = store.requireProject({ project_id: project.id });
  const result = {
    resource_uri: locator.raw,
    applied: pulled?.applied ?? false,
    ...pullError ? { reason: "pull_failed", detail: pullError } : {},
    ...pulled?.versionId ? { version_id: pulled.versionId } : {},
    project_id: updated.id,
    project_dir: updated.projectDir
  };
  if (!pending) {
    return result;
  }
  return {
    ...result,
    changed_files: pending.changedFiles.map((filePath) => path17.join(updated.projectDir, filePath)),
    deleted_files: pending.deletedFiles.map((filePath) => path17.join(updated.projectDir, filePath)),
    order_changed: pending.orderChanged,
    slide_order: slideIdsOfProject(updated),
    agent_reminder: composeUserEditReminder({
      projectDir: updated.projectDir,
      changedFiles: pending.changedFiles,
      deletedFiles: pending.deletedFiles,
      orderChanged: pending.orderChanged,
      outline: outlineOfProject(updated)
    })
  };
}
function composeUserEditReminder(input) {
  const changedList = input.changedFiles.map(sanitizeInlineForReminder).join(", ");
  const deletedList = input.deletedFiles.map(sanitizeInlineForReminder).join(", ");
  let text = input.changedFiles.length > 0 ? `Files modified by user since last edit under ${input.projectDir}: ${changedList}. Your earlier view of ` + "these files is stale. Read them again before you answer any question about their content or edit " + "them, and build on the user's version." : `The user modified the Slides deck at ${input.projectDir} since last edit. The sandbox working copy has ` + "been refreshed to the latest version.";
  if (input.deletedFiles.length > 0) {
    text += ` The user deleted: ${deletedList}. Do not recreate these files.`;
  }
  if (input.orderChanged) {
    text += " IMPORTANT: The user has reorganized the slides (e.g. reordered or deleted pages).";
    if (input.outline.length > 0) {
      const orderText = input.outline.map((entry, index) => {
        const title = sanitizeTitleForReminder(entry.title);
        return `${index + 1}. ${entry.id}${title ? ` — ${title}` : ""}`;
      }).join(`
`);
      text += `

Current slide order:
${orderText}`;
    }
  }
  return text;
}
var REMINDER_TITLE_MAX_CHARS = 80;
function sanitizeInlineForReminder(text) {
  return (text ?? "").replace(/\s+/g, " ").trim().replaceAll("<", "&lt;");
}
function sanitizeTitleForReminder(title) {
  const collapsed = sanitizeInlineForReminder(title);
  return collapsed.length > REMINDER_TITLE_MAX_CHARS ? `${collapsed.slice(0, REMINDER_TITLE_MAX_CHARS)}…` : collapsed;
}

// mcp/tools/writeNotes.ts
var writeNotesTool = {
  definition: {
    name: "write_notes",
    description: "Write or update speaker notes for slides in the deck identified by required project_id. Use this for every " + "request about presentation notes, speaker scripts, or talking points — generating, rewriting, restyling, or " + 'clearing them. Partial update: slides not listed keep their current notes; pass note="" to clear one. Notes ' + "save live into the studio speaker-notes panel and presenter view and are included in PPTX exports — no " + "slides/present call is needed for notes to appear.",
    inputSchema: {
      type: "object",
      properties: {
        project_id: {
          type: "string",
          minLength: 1,
          description: "Required exact deck id returned by slides/init_slides or slides/attach_slides."
        },
        notes: {
          type: "array",
          minItems: 1,
          description: "Speaker notes to write, one entry per targeted slide. Slides not listed are left unchanged.",
          items: {
            type: "object",
            properties: {
              slide_id: { type: "string", description: "Slide id to write the note for." },
              slide_number: {
                type: "integer",
                minimum: 1,
                description: "Optional 1-based target. Prefer slide_id."
              },
              note: {
                type: "string",
                description: "Complete speaker note for this slide in natural speaking voice, plain text only (no Markdown). " + "An empty string clears the note."
              }
            },
            required: ["note"],
            anyOf: [{ required: ["slide_id"] }, { required: ["slide_number"] }]
          }
        }
      },
      required: ["project_id", "notes"]
    }
  },
  async execute({ store, sync }, args) {
    const project = store.requireProject(args);
    const notesInput = Array.isArray(args?.notes) ? args.notes : [];
    if (!notesInput.length) {
      throw new Error("notes requires at least one entry with {slide_id or slide_number, note}.");
    }
    const slideIds = slideIdsOfProject(project);
    const updates = [];
    const seen = new Set;
    for (const item of notesInput) {
      const record = item && typeof item === "object" ? item : {};
      const id = resolveSlideId(project, record);
      if (!id) {
        throw new Error(`Unknown slide in notes. The deck has slides: ${slideIds.join(", ") || "(none)"}. ` + "Pass an existing slide_id or 1-based slide_number.");
      }
      if (seen.has(id)) {
        throw new Error(`Duplicate slide "${id}" in notes. List each slide at most once per call.`);
      }
      seen.add(id);
      if (typeof record.note !== "string") {
        throw new Error(`note for slide "${id}" must be a string (use "" to clear it).`);
      }
      updates.push({ id, note: record.note.trim() ? record.note : "" });
    }
    const filesByPath = new Map(project.files.map((file) => [file.path, file]));
    const pendingTargets = updates.filter(({ id }) => !filesByPath.get(slidePageFileName(project, id)));
    if (pendingTargets.length) {
      throw new Error(`Slide(s) ${pendingTargets.map(({ id }) => id).join(", ")} have no authored content yet ` + "(edit_pending). Author each slide first, then write its speaker note based on the actual content.");
    }
    for (const { id, note } of updates) {
      const file = filesByPath.get(slidePageFileName(project, id));
      file.note = note;
    }
    await sync.push(project);
    return createWriteNotesResult(project, updates);
  }
};
function createWriteNotesResult(project, updates) {
  const slideIds = slideIdsOfProject(project);
  const numbered = updates.map(({ id, note }) => ({ id, note, slideNumber: slideIds.indexOf(id) + 1 }));
  const updatedList = numbered.map(({ id, note, slideNumber }) => `${id} (page ${slideNumber}${note.trim() ? "" : ", cleared"})`).join(", ");
  const outline = outlineOfProject(project);
  const allEdited = outline.length > 0 && outline.every((entry) => entry.state === SLIDE_STATE_EDITED);
  const nextStep = allEdited ? "Notes are live in the studio speaker-notes panel and presenter view, and are included in PPTX " + "exports — no re-present needed. If this deck has not been delivered yet, finish all checks " + `before calling slides/present with project_id="${project.id}" to deliver it.` : "Some slides are still edit_pending — keep authoring them; notes for authored slides are already saved.";
  return {
    content: [
      {
        type: "text",
        text: `Speaker notes updated for ${updates.length} slide(s): ${updatedList}. project_id=${project.id}.

` + `Current notes:
${renderNotesOverview(project)}

${nextStep}`
      }
    ],
    structuredContent: {
      project_id: project.id,
      updated: numbered.map(({ id, slideNumber }) => ({ slide_id: id, slide_number: slideNumber }))
    }
  };
}

// mcp/tools/index.ts
var tools = [
  getTemplateTool,
  initSlidesTool,
  generateImageSlideTool,
  generateFastCheapImageTool,
  editSlideTool,
  organizeSlidesTool,
  writeNotesTool,
  presentSlidesTool,
  exportSlidesTool,
  attachSlidesTool,
  captureScreenshotTool,
  inspectAfterFileEditTool,
  applyFileEditHookResultTool,
  syncUserEditsTool
];
function createSlidesTools(context) {
  const toolsByName = new Map(tools.map((tool) => [tool.definition.name, tool]));
  return {
    list: listSlidesTools,
    async call(name, args, callContext) {
      const tool = toolsByName.get(name);
      if (!tool)
        throw new UnknownToolError(name);
      return tool.execute({ ...context, callContext }, args);
    }
  };
}
function listSlidesTools() {
  return tools.filter((tool) => tool.visible !== false).map((tool) => tool.definition);
}

class UnknownToolError extends Error {
  toolName;
  constructor(toolName) {
    super(`unknown tool: ${toolName}`);
    this.toolName = toolName;
  }
}

// mcp/serverRuntime.ts
var existingProjectTools = new Set([
  "edit_slide",
  "generate_image_slide",
  "organize_slides",
  "present",
  "capture_screenshot",
  "write_notes"
]);
var connectionLifecycle = new McpConnectionLifecycle;
var runtimes = new SlidesRuntimePool(runtimeForProjectRoot);
function runtimeForProjectRoot(projectRoot) {
  const projectStore = new ProjectStore({ projectRoot });
  const addonServerClient = new AddonServerClient2({
    endpoint: process.env.ADDON_SERVER_ENDPOINT ?? "http://127.0.0.1:43180"
  });
  const projectSync = new ProjectSync({
    store: projectStore,
    client: addonServerClient,
    acquireBackgroundLease: () => connectionLifecycle.acquire()
  });
  const slidesTools = createSlidesTools({
    store: projectStore,
    sync: projectSync,
    client: addonServerClient,
    host: addonServerClient
  });
  const runtime = { projectStore, addonServerClient, projectSync, slidesTools };
  projectSync.reconcileOnStartup();
  return runtime;
}
function inspectionUnavailableResult(error) {
  const reason = String(error instanceof Error ? error.message : error);
  const text = `<system_reminder>
` + `Slides post-edit inspection could not run (${reason}). ` + "The Slides addon server is unavailable or its credentials are missing, so this edit was NOT validated or synchronized. " + `Verify the slide fits the deck canvas yourself (the size reported by init_slides or attach_slides for pptx, 1280x720 for HTML), retry the edit later, or tell the user the Slides validation service is temporarily unavailable.
` + "</system_reminder>";
  return {
    content: [{ type: "text", text }],
    structuredContent: { agent_reminder: text, inspection_error: reason }
  };
}
async function runWithRuntimeCredential(client, subjectToken, fn) {
  let started = false;
  return withSlidesServiceRetry(() => client.runWithSubjectToken(subjectToken, async () => {
    started = true;
    return fn();
  }), { canRetry: () => !started });
}
async function callToolWithContext(id, params, { respond, fail }, mode) {
  const name = String(params?.name ?? "").replace(/^slides\./, "");
  const args = params?.arguments ?? {};
  let lease;
  try {
    lease = runtimes.acquire(slidesProjectRoot(params, mode));
    const { projectStore, addonServerClient, projectSync, slidesTools } = lease.value;
    if (name === APPLY_FILE_EDIT_HOOK_RESULT_TOOL) {
      if (!isHostEffectResumeArgs(args)) {
        respond(id, await slidesTools.call(name, args));
        return;
      }
      try {
        const resumeSubjectToken = subjectTokenFromToolCall(params) || String(process.env.ADDON_SUBJECT_TOKEN ?? "").trim();
        if (!resumeSubjectToken)
          throw new Error("missing_subject_token");
        await runWithRuntimeCredential(addonServerClient, resumeSubjectToken, async () => {
          respond(id, await slidesTools.call(name, args));
        });
      } catch (error) {
        respond(id, hostEffectResumeFailureResult(error));
      }
      return;
    }
    const subjectToken = subjectTokenFromToolCall(params) || String(process.env.ADDON_SUBJECT_TOKEN ?? "").trim();
    if (name === INSPECT_AFTER_FILE_EDIT_TOOL) {
      try {
        if (!subjectToken)
          throw new Error("missing_subject_token");
        await runWithRuntimeCredential(addonServerClient, subjectToken, async () => {
          respond(id, await slidesTools.call(name, args, { continuation: continuationFromToolCall(params) }));
        });
      } catch (error) {
        respond(id, inspectionUnavailableResult(error));
      }
      return;
    }
    if (!subjectToken)
      throw new Error("missing_subject_token");
    await runWithRuntimeCredential(addonServerClient, subjectToken, async () => {
      if (existingProjectTools.has(name)) {
        const project = projectStore.requireProject(args);
        await projectSync.ensureSynchronized(project);
        if (name === "generate_image_slide") {
          respond(id, await slidesTools.call(name, args));
          return;
        }
        respond(id, await projectSync.runExclusive(project.id, () => slidesTools.call(name, args)));
        return;
      }
      respond(id, await slidesTools.call(name, args));
    });
  } catch (error) {
    if (name === INSPECT_AFTER_FILE_EDIT_TOOL) {
      respond(id, inspectionUnavailableResult(error));
      return;
    }
    if (name === APPLY_FILE_EDIT_HOOK_RESULT_TOOL) {
      respond(id, hostEffectResumeFailureResult(error));
      return;
    }
    const message = String(error instanceof Error ? error.message : error);
    if (error instanceof UnknownToolError) {
      fail(id, -32602, message);
    } else {
      respond(id, {
        content: [{ type: "text", text: message }],
        isError: true
      });
    }
  } finally {
    lease?.release();
  }
}
async function callTool(id, params, io, mode) {
  const invocationContext = addonInvocationContextFromToolCall(params);
  const browserInvocation = invocationContext?.workingDirectory && invocationContext.sessionId ? {
    sessionId: invocationContext.sessionId,
    workingDirectory: invocationContext.workingDirectory
  } : undefined;
  return runWithBrowserWorkerInvocation(browserInvocation, () => callToolWithContext(id, params, io, mode));
}
function startSlidesMcpServer(mode) {
  const server = createMcpServer({
    connectionLifecycle,
    serverInfo: { name: SLIDES_MCP_SERVER_ID, version: "0.0.1" },
    listTools: listSlidesTools,
    callTool: (id, params, io) => callTool(id, params, io, mode),
    onShutdown: () => {
      runtimes.stop();
      return shutdownAllChrome();
    }
  });
  server.start();
}

// mcp/server.ts
startSlidesMcpServer("runtime");
