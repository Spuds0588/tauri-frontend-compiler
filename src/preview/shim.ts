export interface InlineShimOptions {
  /** Initial files in the in-memory filesystem. Keys are absolute paths or root-relative paths. */
  mockFs?: Record<string, string>;
  /** Token for the postMessage preview host bridge. Generated when omitted. */
  bridgeToken?: string;
}

const INLINE_SHIM_TEMPLATE = `(function () {
  'use strict';

  var mockFs = __MOCK_FS_JSON__;
  var BRIDGE_TOKEN = __BRIDGE_TOKEN_JSON__;
  var PREVIEW_PREFIX = '[tauri preview] ';
  var BASE_DIRS = {
    1: '/app/audio',
    2: '/app/cache',
    3: '/app/config',
    4: '/app/data',
    5: '/app/local-data',
    6: '/home/user/Documents',
    7: '/home/user/Downloads',
    8: '/home/user/Pictures',
    9: '/app/public',
    10: '/home/user/Videos',
    11: '/app/resources',
    12: '/tmp',
    13: '/app/config',
    14: '/app/data',
    15: '/app/local-data',
    16: '/app/cache',
    17: '/app/logs',
    18: '/home/user/Desktop',
    19: '/app/bin',
    20: '/app/fonts'
  };

  var callbacks = new Map();
  var nextCallbackId = 1;
  var eventListeners = new Map();
  var nextEventId = 1;
  var clipboardText = '';
  var clipboardHtml = '';

  function normalizeFsPath(path) {
    var parts = String(path).replace(/\\\\/g, '/').split('/');
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (!part || part === '.') continue;
      if (part === '..') {
        if (out.length) out.pop();
        continue;
      }
      out.push(part);
    }
    return '/' + out.join('/');
  }

  function fsPath(path, options) {
    var raw = String(path);
    if (options && options.baseDir && BASE_DIRS[options.baseDir]) {
      raw = BASE_DIRS[options.baseDir] + '/' + raw.replace(/^\\/+/, '');
    }
    return normalizeFsPath(raw);
  }

  function parentPath(path) {
    if (path === '/') return '/';
    var index = path.lastIndexOf('/');
    return index <= 0 ? '/' : path.slice(0, index);
  }

  function fsInit() {
    var files = new Map();
    var dirs = new Set(['/']);
    var keys = Object.keys(mockFs || {});
    for (var i = 0; i < keys.length; i++) {
      var path = normalizeFsPath(keys[i]);
      files.set(path, new TextEncoder().encode(String(mockFs[keys[i]])));
      var parent = parentPath(path);
      while (parent && parent !== '/') {
        dirs.add(parent);
        parent = parentPath(parent);
      }
    }
    return { files: files, dirs: dirs };
  }

  var fsState = fsInit();

  function fsEnsureParentDirs(path) {
    var parent = parentPath(path);
    while (parent && parent !== '/') {
      fsState.dirs.add(parent);
      parent = parentPath(parent);
    }
  }

  function toBytes(input) {
    if (typeof input === 'string') return new TextEncoder().encode(input);
    if (input instanceof Uint8Array) return input;
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    if (ArrayBuffer.isView(input)) {
      return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    }
    if (Array.isArray(input)) return Uint8Array.from(input);
    return new TextEncoder().encode(String(input));
  }

  function fsRequireFile(path) {
    var bytes = fsState.files.get(path);
    if (!bytes) throw new Error('No such file or directory: ' + path);
    return bytes;
  }

  function fsWriteFile(path, data, options) {
    fsEnsureParentDirs(path);
    fsState.dirs.add(parentPath(path));
    var bytes = toBytes(data);
    if (options && options.append && fsState.files.has(path)) {
      var previous = fsState.files.get(path);
      var merged = new Uint8Array(previous.length + bytes.length);
      merged.set(previous, 0);
      merged.set(bytes, previous.length);
      fsState.files.set(path, merged);
    } else {
      fsState.files.set(path, new Uint8Array(bytes));
    }
  }

  function fsIsDirEmpty(path) {
    var prefix = path === '/' ? '/' : path + '/';
    var files = fsState.files.keys();
    for (var step = files.next(); !step.done; step = files.next()) {
      if (step.value.indexOf(prefix) === 0) return false;
    }
    var dirs = fsState.dirs.values();
    for (var dstep = dirs.next(); !dstep.done; dstep = dirs.next()) {
      var dir = dstep.value;
      if (dir !== path && dir.indexOf(prefix) === 0) return false;
    }
    return true;
  }

  function fsReadDir(path) {
    if (!fsState.dirs.has(path)) throw new Error('No such directory: ' + path);
    var prefix = path === '/' ? '/' : path + '/';
    var entries = new Map();
    fsState.dirs.forEach(function (dir) {
      if (dir === path || dir.indexOf(prefix) !== 0) return;
      var rest = dir.slice(prefix.length);
      if (!rest || rest.indexOf('/') !== -1) return;
      entries.set(rest, { name: rest, isDirectory: true, isFile: false, isSymlink: false });
    });
    fsState.files.forEach(function (_bytes, file) {
      if (file.indexOf(prefix) !== 0) return;
      var rest = file.slice(prefix.length);
      if (!rest || rest.indexOf('/') !== -1) return;
      entries.set(rest, { name: rest, isDirectory: false, isFile: true, isSymlink: false });
    });
    return Array.from(entries.values()).sort(function (a, b) {
      return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
    });
  }

  function fsRemove(path, options) {
    if (fsState.files.has(path)) {
      fsState.files.delete(path);
      return;
    }
    if (fsState.dirs.has(path)) {
      if (path === '/') throw new Error('Cannot remove the root directory.');
      if (!options || !options.recursive) {
        if (!fsIsDirEmpty(path)) throw new Error('Directory is not empty: ' + path);
        fsState.dirs.delete(path);
        return;
      }
      var prefix = path + '/';
      Array.from(fsState.files.keys()).forEach(function (file) {
        if (file.indexOf(prefix) === 0) fsState.files.delete(file);
      });
      Array.from(fsState.dirs).forEach(function (dir) {
        if (dir === path || dir.indexOf(prefix) === 0) fsState.dirs.delete(dir);
      });
      return;
    }
    throw new Error('No such file or directory: ' + path);
  }

  function fsMkdir(path, options) {
    if (fsState.files.has(path)) throw new Error('File exists: ' + path);
    var recursive = !!(options && options.recursive);
    var parent = parentPath(path);
    if (fsState.dirs.has(path)) {
      if (recursive) return;
      throw new Error('Directory already exists: ' + path);
    }
    if (!recursive && !fsState.dirs.has(parent)) {
      throw new Error('No such directory: ' + parent);
    }
    if (recursive) {
      fsEnsureParentDirs(path);
    }
    fsState.dirs.add(path);
  }

  function fsStat(path, isDirectory) {
    if (fsState.files.has(path)) {
      var bytes = fsState.files.get(path);
      var now = new Date();
      return {
        isFile: true,
        isDirectory: false,
        isSymlink: false,
        size: bytes.length,
        mtime: now,
        atime: now,
        birthtime: now,
        readonly: false
      };
    }
    if (fsState.dirs.has(path)) {
      var time = new Date();
      return {
        isFile: false,
        isDirectory: true,
        isSymlink: false,
        size: 0,
        mtime: time,
        atime: time,
        birthtime: time,
        readonly: false
      };
    }
    throw new Error('No such file or directory: ' + path);
  }

  function fsMove(from, to) {
    fsEnsureParentDirs(to);
    if (fsState.files.has(from)) {
      fsState.files.set(to, fsState.files.get(from));
      fsState.files.delete(from);
      return;
    }
    if (fsState.dirs.has(from)) {
      var prefix = from + '/';
      Array.from(fsState.files.keys()).forEach(function (file) {
        if (file === from || file.indexOf(prefix) === 0) {
          fsState.files.set(to + file.slice(from.length), fsState.files.get(file));
          fsState.files.delete(file);
        }
      });
      Array.from(fsState.dirs).forEach(function (dir) {
        if (dir === from || dir.indexOf(prefix) === 0) {
          fsState.dirs.add(to + dir.slice(from.length));
          fsState.dirs.delete(dir);
        }
      });
      return;
    }
    throw new Error('No such file or directory: ' + from);
  }

  function transformCallback(callback, once) {
    var id = nextCallbackId++;
    callbacks.set(id, { callback: typeof callback === 'function' ? callback : null, once: !!once });
    return id;
  }

  function unregisterCallback(id) {
    callbacks.delete(id);
  }

  function deliverEvent(event, payload) {
    var listeners = eventListeners.get(event);
    if (!listeners) return;
    Array.from(listeners).forEach(function (listener) {
      var entry = callbacks.get(listener.handlerId);
      if (!entry) return;
      if (entry.once) callbacks.delete(listener.handlerId);
      if (!entry.callback) return;
      try {
        entry.callback({ event: event, id: listener.eventId, payload: payload });
      } catch (error) {
        console.error(PREVIEW_PREFIX + 'event handler failed', error);
      }
    });
  }

  async function builtin(cmd, args) {
    args = args || {};
    switch (cmd) {
      // Events
      case 'plugin:event|listen': {
        var eventId = nextEventId++;
        var list = eventListeners.get(args.event);
        if (!list) {
          list = [];
          eventListeners.set(args.event, list);
        }
        list.push({ eventId: eventId, handlerId: args.handler, target: args.target });
        return eventId;
      }
      case 'plugin:event|unlisten': {
        var existing = eventListeners.get(args.event);
        if (existing) {
          eventListeners.set(args.event, existing.filter(function (item) {
            return item.eventId !== args.eventId;
          }));
        }
        return null;
      }
      case 'plugin:event|emit':
      case 'plugin:event|emit_to': {
        deliverEvent(args.event, args.payload);
        return null;
      }

      // Dialog plugin
      case 'plugin:dialog|message': {
        if (typeof window.alert === 'function') window.alert(String(args.message == null ? '' : args.message));
        if (args.buttons === 'YesNo') return 'Yes';
        if (args.buttons && typeof args.buttons === 'object' && args.buttons.ok) return String(args.buttons.ok);
        return 'Ok';
      }
      case 'plugin:dialog|open':
      case 'plugin:dialog|save': {
        console.info(PREVIEW_PREFIX + cmd.split('|')[1] + ' dialog is mocked and returns null.');
        return null;
      }

      // Opener plugin
      case 'plugin:opener|open_url': {
        try {
          window.open(String(args.url), '_blank', 'noopener,noreferrer');
        } catch (error) {
          console.info(PREVIEW_PREFIX + 'could not open url', args.url);
        }
        return null;
      }
      case 'plugin:opener|open_path':
      case 'plugin:opener|reveal_item_in_dir': {
        console.info(PREVIEW_PREFIX + cmd.split('|')[1] + ' is mocked for path', args.path);
        return null;
      }

      // Clipboard plugin
      case 'plugin:clipboard-manager|write_text':
      case 'plugin:clipboard-manager|write_secret': {
        clipboardText = String(args.text == null ? '' : args.text);
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(clipboardText);
          }
        } catch (error) { /* permission denied, keep in-memory copy */ }
        return null;
      }
      case 'plugin:clipboard-manager|read_text': {
        return clipboardText;
      }
      case 'plugin:clipboard-manager|write_html': {
        clipboardHtml = String(args.html == null ? '' : args.html);
        if (args.altText != null) clipboardText = String(args.altText);
        return null;
      }
      case 'plugin:clipboard-manager|clear': {
        clipboardText = '';
        clipboardHtml = '';
        return null;
      }
      case 'plugin:clipboard-manager|write_image':
      case 'plugin:clipboard-manager|read_image': {
        throw new Error(PREVIEW_PREFIX + 'image clipboard is not supported.');
      }

      // Filesystem plugin (in-memory only)
      case 'plugin:fs|read_text_file': {
        return fsRequireFile(fsPath(args.path, args.options));
      }
      case 'plugin:fs|read_file': {
        return fsRequireFile(fsPath(args.path, args.options));
      }
      case 'plugin:fs|write_text_file':
      case 'plugin:fs|write_file': {
        if (args.path === undefined || args.path === null) {
          throw new Error(PREVIEW_PREFIX + 'write commands need a path.');
        }
        fsWriteFile(fsPath(args.path, args.options), args.data, args.options);
        return null;
      }
      case 'plugin:fs|exists': {
        var existsPath = fsPath(args.path, args.options);
        return fsState.files.has(existsPath) || fsState.dirs.has(existsPath);
      }
      case 'plugin:fs|mkdir': {
        fsMkdir(fsPath(args.path, args.options), args.options);
        return null;
      }
      case 'plugin:fs|read_dir': {
        return fsReadDir(fsPath(args.path, args.options));
      }
      case 'plugin:fs|remove': {
        fsRemove(fsPath(args.path, args.options), args.options);
        return null;
      }
      case 'plugin:fs|rename': {
        fsMove(fsPath(args.oldPath, args.options), fsPath(args.newPath, args.options));
        return null;
      }
      case 'plugin:fs|copy_file': {
        var from = fsRequireFile(fsPath(args.fromPath, args.options));
        fsWriteFile(fsPath(args.toPath, args.options), from, null);
        return null;
      }
      case 'plugin:fs|stat':
      case 'plugin:fs|lstat': {
        return fsStat(fsPath(args.path, args.options));
      }
      case 'plugin:fs|size': {
        return fsRequireFile(fsPath(args.path, args.options)).length;
      }
      case 'plugin:fs|truncate': {
        var target = fsPath(args.path, args.options);
        var file = fsRequireFile(target);
        fsState.files.set(target, file.slice(0, Math.max(0, Number(args.len) || 0)));
        return null;
      }
      default: {
        var error = new Error(
          'No preview handler for command "' + cmd + '". Add a mock in preview options.commands.'
        );
        error.code = 'TAURI_PREVIEW_MISSING_COMMAND';
        throw error;
      }
    }
  }

  function findHost() {
    var candidates = [];
    try {
      candidates.push(window);
    } catch (error) { /* ignore */ }
    try {
      var current = window.parent;
      for (var depth = 0; depth < 3 && current && current !== window; depth++) {
        candidates.push(current);
        if (!current.parent || current.parent === current) break;
        current = current.parent;
      }
    } catch (error) { /* cross-origin parent */ }
    try {
      if (window.opener && window.opener !== window) candidates.push(window.opener);
    } catch (error) { /* cross-origin opener */ }
    for (var i = 0; i < candidates.length; i++) {
      try {
        var host = candidates[i].__TAURI_PREVIEW_HOST__;
        if (host && typeof host.invoke === 'function') return host;
      } catch (error) { /* inaccessible frame */ }
    }
    return null;
  }

  var bridgeStatus = 'unknown';
  var bridgeWaiting = [];
  var bridgePending = new Map();
  var bridgeNextId = 1;
  var bridgeHelloSent = false;

  function bridgeTargets() {
    var targets = [];
    try {
      if (window.parent && window.parent !== window) targets.push(window.parent);
    } catch (error) { /* ignore */ }
    try {
      if (window.opener && window.opener !== window && targets.indexOf(window.opener) === -1) {
        targets.push(window.opener);
      }
    } catch (error) { /* ignore */ }
    return targets;
  }

  function postBridge(message) {
    var targets = bridgeTargets();
    var sent = false;
    for (var i = 0; i < targets.length; i++) {
      try {
        targets[i].postMessage(message, '*');
        sent = true;
      } catch (error) { /* closed or blocked window */ }
    }
    return sent;
  }

  function sendBridgeHello() {
    if (bridgeHelloSent) return;
    bridgeHelloSent = true;
    postBridge({ source: 'tauri-preview', type: 'hello', token: BRIDGE_TOKEN });
  }

  function sanitizeBridgeValue(value) {
    if (value === undefined) return undefined;
    return JSON.parse(JSON.stringify(value));
  }

  function invokeViaBridge(cmd, args) {
    return new Promise(function (resolve, reject) {
      if (bridgeStatus === 'none') {
        var noneError = new Error('No preview host is connected.');
        noneError.code = 'TAURI_PREVIEW_NO_BRIDGE';
        reject(noneError);
        return;
      }
      function send() {
        var id = bridgeNextId++;
        var payload;
        try {
          payload = sanitizeBridgeValue(args);
        } catch (error) {
          reject(new Error('Could not send preview arguments for command "' + cmd + '".'));
          return;
        }
        bridgePending.set(id, { resolve: resolve, reject: reject });
        if (!postBridge({
          source: 'tauri-preview',
          type: 'invoke',
          token: BRIDGE_TOKEN,
          id: id,
          cmd: cmd,
          args: payload
        })) {
          bridgePending.delete(id);
          var noTarget = new Error('No preview host is connected.');
          noTarget.code = 'TAURI_PREVIEW_NO_BRIDGE';
          reject(noTarget);
        }
      }
      if (bridgeStatus === 'ready') {
        send();
        return;
      }
      if (!bridgeTargets().length) {
        bridgeStatus = 'none';
        var noWindow = new Error('No preview host is connected.');
        noWindow.code = 'TAURI_PREVIEW_NO_BRIDGE';
        reject(noWindow);
        return;
      }
      sendBridgeHello();
      var timer;
      function start() {
        clearTimeout(timer);
        send();
      }
      bridgeWaiting.push(start);
      timer = setTimeout(function () {
        var index = bridgeWaiting.indexOf(start);
        if (index !== -1) bridgeWaiting.splice(index, 1);
        if (bridgeStatus === 'unknown') bridgeStatus = 'none';
        var timeoutError = new Error('No preview host is connected.');
        timeoutError.code = 'TAURI_PREVIEW_NO_BRIDGE';
        reject(timeoutError);
      }, 300);
    });
  }

  function handleBridgeMessage(event) {
    var data = event && event.data;
    if (!data || data.source !== 'tauri-preview-host' || data.token !== BRIDGE_TOKEN) return;
    if (data.type === 'ready') {
      bridgeStatus = 'ready';
      var queued = bridgeWaiting;
      bridgeWaiting = [];
      for (var i = 0; i < queued.length; i++) queued[i]();
      return;
    }
    if (data.type === 'result') {
      var pending = bridgePending.get(data.id);
      if (!pending) return;
      bridgePending.delete(data.id);
      if (data.ok) {
        pending.resolve(data.value);
        return;
      }
      var info = data.error || {};
      var error = new Error(info.message || 'Preview host command failed.');
      if (info.code) error.code = info.code;
      pending.reject(error);
    }
  }

  if (typeof window.addEventListener === 'function') {
    window.addEventListener('message', handleBridgeMessage);
  }

  function invoke(cmd, args) {
    args = args || {};
    return Promise.resolve().then(function () {
      var host = findHost();
      if (host) {
        return Promise.resolve()
          .then(function () {
            return host.invoke(cmd, args);
          })
          .catch(function (error) {
            if (error && error.code === 'TAURI_PREVIEW_UNHANDLED') {
              return builtin(cmd, args);
            }
            throw error;
          });
      }
      return invokeViaBridge(cmd, args).catch(function (error) {
        if (
          error &&
          (error.code === 'TAURI_PREVIEW_NO_BRIDGE' || error.code === 'TAURI_PREVIEW_UNHANDLED')
        ) {
          return builtin(cmd, args);
        }
        throw error;
      });
    });
  }

  var internals = {
    metadata: {
      currentWindow: { label: 'main' },
      currentWebview: { label: 'main', windowLabel: 'main' },
      windows: ['main']
    },
    plugins: {},
    convertFileSrc: function (filePath, protocol) {
      return (protocol || 'asset') + '://localhost/' + encodeURIComponent(String(filePath));
    },
    transformCallback: transformCallback,
    unregisterCallback: unregisterCallback,
    invoke: invoke
  };

  try {
    window.__TAURI_INTERNALS__ = internals;
    window.__TAURI_EVENT_PLUGIN_INTERNALS__ = {
      unregisterListener: function (event, eventId) {
        var existing = eventListeners.get(event);
        if (existing) {
          eventListeners.set(event, existing.filter(function (item) {
            return item.eventId !== eventId;
          }));
        }
      }
    };
    window.isTauri = true;
    window.__TAURI_PREVIEW__ = { builtin: builtin };
  } catch (error) {
    console.error(PREVIEW_PREFIX + 'could not install the Tauri shim', error);
  }
})();
`;

/** Make a random token for the postMessage preview host bridge. */
export function createBridgeToken(): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const bytes = new Uint8Array(16);
      crypto.getRandomValues(bytes);
      let token = '';
      for (const byte of bytes) token += byte.toString(16).padStart(2, '0');
      return token;
    }
  } catch {
    // Use the fallback below.
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

/** Build the inline bootstrap script that installs the Tauri shim before app modules run. */
export function createInlineShimScript(options: InlineShimOptions = {}): string {
  const mockFsJson = JSON.stringify(options.mockFs ?? {}).replace(/</g, '\\u003c');
  const bridgeToken = JSON.stringify(options.bridgeToken ?? createBridgeToken()).replace(
    /</g,
    '\\u003c',
  );
  return (
    INLINE_SHIM_TEMPLATE.replace('__MOCK_FS_JSON__', mockFsJson).replace(
      '__BRIDGE_TOKEN_JSON__',
      bridgeToken,
    ) +
    '\n//# sourceURL=tauri-preview-shim.js\n'
  );
}

/** Drop-in replacements for Tauri APIs, keyed by bare module specifier. */
export const SHIM_MODULES: Record<string, string> = {
  '@tauri-apps/api/core': `const internals = window.__TAURI_INTERNALS__;
export const SERIALIZE_TO_IPC_FN = '__TAURI_TO_IPC_KEY__';
export function transformCallback(callback, once = false) {
  return internals.transformCallback(callback, once);
}
export function invoke(cmd, args = {}, options) {
  return internals.invoke(cmd, args, options);
}
export function convertFileSrc(filePath, protocol = 'asset') {
  return internals.convertFileSrc(filePath, protocol);
}
export function isTauri() {
  return true;
}
export class Channel {
  constructor(onmessage) {
    this._handler = typeof onmessage === 'function' ? onmessage : () => {};
    this.id = transformCallback((message) => this._handler(message), false);
  }
  set onmessage(handler) {
    this._handler = typeof handler === 'function' ? handler : () => {};
  }
  get onmessage() {
    return this._handler;
  }
  [SERIALIZE_TO_IPC_FN]() {
    return this.id;
  }
  toJSON() {
    return this.id;
  }
}
export class PluginListener {
  constructor(plugin, event, channelId) {
    this.plugin = plugin;
    this.event = event;
    this.channelId = channelId;
  }
  async unregister() {
    await invoke('plugin:' + this.plugin + '|unregister_listener', {
      event: this.event,
      channelId: this.channelId,
    });
  }
}
export class Resource {
  constructor(rid) {
    this.rid = rid;
  }
  async close() {
    return invoke('plugin:resources|close', { rid: this.rid });
  }
}
export async function addPluginListener(plugin, event, cb) {
  const channelId = await invoke('plugin:' + plugin + '|register_listener', {
    event,
    handler: transformCallback(cb, false),
  });
  return new PluginListener(plugin, event, channelId);
}
export async function checkPermissions(plugin) {
  return invoke('plugin:' + plugin + '|check_permissions');
}
export async function requestPermissions(plugin) {
  return invoke('plugin:' + plugin + '|request_permissions');
}
`,

  '@tauri-apps/api/event': `const listeners = new Map();
let nextId = 1;

export const TauriEvent = {
  WINDOW_RESIZED: 'tauri://resize',
  WINDOW_MOVED: 'tauri://move',
  WINDOW_CLOSE_REQUESTED: 'tauri://close-requested',
  WINDOW_DESTROYED: 'tauri://destroyed',
  WINDOW_FOCUS: 'tauri://focus',
  WINDOW_BLUR: 'tauri://blur',
  WINDOW_SCALE_FACTOR_CHANGED: 'tauri://scale-change',
  WINDOW_THEME_CHANGED: 'tauri://theme-changed',
  WINDOW_CREATED: 'tauri://window-created',
  WINDOW_SUSPENDED: 'tauri://suspended',
  WINDOW_RESUMED: 'tauri://resumed',
  WEBVIEW_CREATED: 'tauri://webview-created',
  DRAG_ENTER: 'tauri://drag-enter',
  DRAG_OVER: 'tauri://drag-over',
  DRAG_DROP: 'tauri://drag-drop',
  DRAG_LEAVE: 'tauri://drag-leave',
};

export async function listen(event, handler) {
  const id = nextId++;
  const entry = { id, handler };
  const set = listeners.get(event) || new Set();
  set.add(entry);
  listeners.set(event, set);
  return () => {
    set.delete(entry);
    if (set.size === 0) listeners.delete(event);
  };
}

export async function once(event, handler) {
  const unlisten = await listen(event, (payload) => {
    unlisten();
    handler(payload);
  });
  return unlisten;
}

export async function emit(event, payload) {
  const set = listeners.get(event);
  if (!set) return;
  for (const entry of Array.from(set)) {
    entry.handler({ event, id: entry.id, payload });
  }
}

export async function emitTo(_target, event, payload) {
  return emit(event, payload);
}
`,

  '@tauri-apps/api/path': `export const sep = '/';
export const delimiter = ':';

export const BaseDirectory = (() => {
  const values = {
    Audio: 1,
    Cache: 2,
    Config: 3,
    Data: 4,
    LocalData: 5,
    Document: 6,
    Download: 7,
    Picture: 8,
    Public: 9,
    Video: 10,
    Resource: 11,
    Temp: 12,
    AppConfig: 13,
    AppData: 14,
    AppLocalData: 15,
    AppCache: 16,
    AppLog: 17,
    Desktop: 18,
    Executable: 19,
    Font: 20,
  };
  const result = {};
  for (const [key, value] of Object.entries(values)) {
    result[key] = value;
    result[value] = key;
  }
  return result;
})();

function normalizePosix(path) {
  const absolute = String(path).startsWith('/');
  const parts = [];
  for (const part of String(path).replace(/\\\\/g, '/').split('/')) {
    if (!part || part === '.') continue;
    if (part === '..') {
      if (parts.length && parts[parts.length - 1] !== '..') parts.pop();
      else if (!absolute) parts.push('..');
    } else {
      parts.push(part);
    }
  }
  const joined = parts.join('/');
  if (absolute) return '/' + joined;
  return joined || '.';
}

export async function normalize(path) {
  return normalizePosix(path);
}

export async function join(...parts) {
  return normalizePosix(parts.filter((part) => part !== '').join('/'));
}

export async function resolve(...parts) {
  let resolved = '';
  for (const part of parts) {
    const value = String(part);
    resolved = value.startsWith('/') ? value : resolved ? resolved + '/' + value : value;
  }
  return normalizePosix(resolved || '/');
}

export async function basename(path, ext) {
  let base = normalizePosix(path).split('/').pop() || '';
  if (ext && base.endsWith(ext)) base = base.slice(0, -ext.length);
  return base;
}

export async function dirname(path) {
  const value = normalizePosix(path);
  const index = value.lastIndexOf('/');
  if (index < 0) return '.';
  if (index === 0) return '/';
  return value.slice(0, index);
}

export async function extname(path) {
  const base = normalizePosix(path).split('/').pop() || '';
  const index = base.lastIndexOf('.');
  return index > 0 ? base.slice(index) : '';
}

export async function isAbsolute(path) {
  return String(path).startsWith('/');
}

export async function resolveResource(resourcePath) {
  return '/app/resources/' + String(resourcePath).replace(/^\\/+/, '');
}

export async function resolveExternalBin(bin) {
  return '/app/bin/' + String(bin).replace(/^\\/+/, '');
}

export async function appConfigDir() { return '/app/config'; }
export async function appDataDir() { return '/app/data'; }
export async function appLocalDataDir() { return '/app/local-data'; }
export async function appCacheDir() { return '/app/cache'; }
export async function appLogDir() { return '/app/logs'; }
export async function audioDir() { return '/app/audio'; }
export async function cacheDir() { return '/app/cache'; }
export async function configDir() { return '/app/config'; }
export async function dataDir() { return '/app/data'; }
export async function localDataDir() { return '/app/local-data'; }
export async function documentDir() { return '/home/user/Documents'; }
export async function downloadDir() { return '/home/user/Downloads'; }
export async function pictureDir() { return '/home/user/Pictures'; }
export async function publicDir() { return '/app/public'; }
export async function videoDir() { return '/home/user/Videos'; }
export async function desktopDir() { return '/home/user/Desktop'; }
export async function fontDir() { return '/app/fonts'; }
export async function homeDir() { return '/home/user'; }
export async function tempDir() { return '/tmp'; }
export async function runtimeDir() { return '/app/runtime'; }
export async function resourceDir() { return '/app/resources'; }
export async function templateDir() { return '/app/templates'; }
export async function executableDir() { return '/app/bin'; }
`,

  '@tauri-apps/plugin-opener': `function invoke(cmd, args) {
  return window.__TAURI_INTERNALS__.invoke(cmd, args);
}
export async function openUrl(url, openWith) {
  await invoke('plugin:opener|open_url', { url, with: openWith });
}
export async function openPath(path, openWith) {
  await invoke('plugin:opener|open_path', { path, with: openWith });
}
export async function revealItemInDir(path) {
  await invoke('plugin:opener|reveal_item_in_dir', { path });
}
`,

  '@tauri-apps/plugin-dialog': `function invoke(cmd, args) {
  return window.__TAURI_INTERNALS__.invoke(cmd, args);
}
export async function open(options = {}) {
  return invoke('plugin:dialog|open', { options });
}
export async function save(options = {}) {
  return invoke('plugin:dialog|save', { options });
}
export async function message(message, options) {
  const opts = typeof options === 'string' ? { title: options } : options || {};
  return invoke('plugin:dialog|message', {
    message,
    title: opts.title,
    kind: opts.kind,
    buttons: opts.buttons,
  });
}
export async function ask(message, options) {
  const opts = typeof options === 'string' ? { title: options } : options || {};
  const okLabel = opts.okLabel || 'Yes';
  const custom = opts.okLabel || opts.cancelLabel;
  const buttons = custom ? { ok: okLabel, cancel: opts.cancelLabel || 'No' } : 'YesNo';
  return (
    (await invoke('plugin:dialog|message', {
      message,
      title: opts.title,
      kind: opts.kind,
      buttons,
    })) === okLabel
  );
}
export async function confirm(message, options) {
  const opts = typeof options === 'string' ? { title: options } : options || {};
  const okLabel = opts.okLabel || 'Ok';
  const custom = opts.okLabel || opts.cancelLabel;
  const buttons = custom ? { ok: okLabel, cancel: opts.cancelLabel || 'Cancel' } : 'OkCancel';
  return (
    (await invoke('plugin:dialog|message', {
      message,
      title: opts.title,
      kind: opts.kind,
      buttons,
    })) === okLabel
  );
}
`,

  '@tauri-apps/plugin-clipboard-manager': `function invoke(cmd, args) {
  return window.__TAURI_INTERNALS__.invoke(cmd, args);
}
export async function writeText(text) {
  await invoke('plugin:clipboard-manager|write_text', { text });
}
export async function readText() {
  return invoke('plugin:clipboard-manager|read_text', {});
}
export async function writeHtml(html, altText) {
  await invoke('plugin:clipboard-manager|write_html', { html, altText });
}
export async function writeSecret(text) {
  await invoke('plugin:clipboard-manager|write_secret', { text });
}
export async function clear() {
  await invoke('plugin:clipboard-manager|clear', {});
}
export async function writeImage(image) {
  await invoke('plugin:clipboard-manager|write_image', { image });
}
export async function readImage() {
  return invoke('plugin:clipboard-manager|read_image', {});
}
`,

  '@tauri-apps/plugin-fs': `function invoke(cmd, args) {
  return window.__TAURI_INTERNALS__.invoke(cmd, args);
}
function asPath(path) {
  return path instanceof URL ? path.href : String(path);
}

export const BaseDirectory = (() => {
  const values = {
    Audio: 1,
    Cache: 2,
    Config: 3,
    Data: 4,
    LocalData: 5,
    Document: 6,
    Download: 7,
    Picture: 8,
    Public: 9,
    Video: 10,
    Resource: 11,
    Temp: 12,
    AppConfig: 13,
    AppData: 14,
    AppLocalData: 15,
    AppCache: 16,
    AppLog: 17,
    Desktop: 18,
    Executable: 19,
    Font: 20,
  };
  const result = {};
  for (const [key, value] of Object.entries(values)) {
    result[key] = value;
    result[value] = key;
  }
  return result;
})();

export const SeekMode = { Start: 0, Current: 1, End: 2 };

export class FileHandle {
  constructor(rid) {
    this.rid = rid;
  }
  async close() {
    throw new Error('FileHandle is not supported by the browser preview filesystem.');
  }
}

export async function readFile(path, options) {
  const result = await invoke('plugin:fs|read_file', { path: asPath(path), options });
  if (result instanceof Uint8Array) return result;
  if (result instanceof ArrayBuffer) return new Uint8Array(result);
  return Uint8Array.from(result);
}

export async function readTextFile(path, options) {
  const bytes = await readFile(path, options);
  return new TextDecoder((options && options.encoding) || 'utf-8').decode(bytes);
}

export async function* readTextFileLines(path, options) {
  const text = await readTextFile(path, options);
  for (const line of text.split(/\\r?\\n/)) yield line;
}

export async function writeFile(path, data, options) {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
  await invoke('plugin:fs|write_file', { path: asPath(path), data: bytes, options });
}

export async function writeTextFile(path, data, options) {
  await invoke('plugin:fs|write_text_file', {
    path: asPath(path),
    data: String(data),
    options,
  });
}

export async function exists(path, options) {
  return invoke('plugin:fs|exists', { path: asPath(path), options });
}

export async function mkdir(path, options) {
  await invoke('plugin:fs|mkdir', { path: asPath(path), options });
}

export async function readDir(path, options) {
  return invoke('plugin:fs|read_dir', { path: asPath(path), options });
}

export async function remove(path, options) {
  await invoke('plugin:fs|remove', { path: asPath(path), options });
}

export async function rename(oldPath, newPath, options) {
  await invoke('plugin:fs|rename', {
    oldPath: asPath(oldPath),
    newPath: asPath(newPath),
    options,
  });
}

export async function copyFile(fromPath, toPath, options) {
  await invoke('plugin:fs|copy_file', {
    fromPath: asPath(fromPath),
    toPath: asPath(toPath),
    options,
  });
}

export async function stat(path, options) {
  return invoke('plugin:fs|stat', { path: asPath(path), options });
}

export async function lstat(path, options) {
  return invoke('plugin:fs|lstat', { path: asPath(path), options });
}

export async function size(path) {
  return invoke('plugin:fs|size', { path: asPath(path) });
}

export async function truncate(path, len, options) {
  await invoke('plugin:fs|truncate', { path: asPath(path), len, options });
}

export async function open() {
  throw new Error('open() is not supported by the browser preview filesystem.');
}

export async function create() {
  throw new Error('create() is not supported by the browser preview filesystem.');
}

export async function watch() {
  throw new Error('watch() is not supported by the browser preview filesystem.');
}

export async function watchImmediate() {
  throw new Error('watchImmediate() is not supported by the browser preview filesystem.');
}

export async function startAccessingSecurityScopedResource() {}
export async function stopAccessingSecurityScopedResource() {}
`,
};
