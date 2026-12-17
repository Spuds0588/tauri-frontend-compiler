import type { FileInput, PreviewCommands, TauriProject } from '../types.js';
import {
  compilePreview,
  type CompilePreviewOptions,
  type PreviewBuild,
} from './compiler.js';

export interface MountPreviewOptions extends CompilePreviewOptions {
  /** Mock handlers for Tauri commands invoked by the previewed app. */
  commands?: PreviewCommands;
  /**
   * Sandbox attribute for the iframe. Defaults to
   * `allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-downloads`.
   * Set to `false` to omit the attribute.
   */
  sandbox?: string | false;
  /** Title for the iframe element. */
  iframeTitle?: string;
}

export interface PreviewHandle {
  iframe: HTMLIFrameElement;
  build: PreviewBuild;
  /** Recompile and reload the preview. */
  reload(project?: FileInput | TauriProject, options?: MountPreviewOptions): Promise<void>;
  /** Replace the command handlers without reloading. */
  setCommands(commands: PreviewCommands): void;
  /** Remove the iframe (if created by this library) and revoke blob URLs. */
  destroy(): void;
}

export interface PreviewUrlHandle {
  /** Blob URL for the preview HTML. Open it with `window.open` so the shim can find the host. */
  url: string;
  build: PreviewBuild;
  setCommands(commands: PreviewCommands): void;
  revoke(): void;
}

const DEFAULT_SANDBOX =
  'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-downloads';

interface PreviewHost {
  invoke(cmd: string, args: Record<string, unknown>): Promise<unknown>;
}

type HostWindow = Window & { __TAURI_PREVIEW_HOST__?: PreviewHost };

function createHost(getCommands: () => PreviewCommands): PreviewHost {
  return {
    async invoke(cmd: string, args: Record<string, unknown>) {
      const handler = getCommands()[cmd];
      if (typeof handler !== 'function') {
        const error = new Error(`No preview handler for command "${cmd}".`) as Error & {
          code?: string;
        };
        error.code = 'TAURI_PREVIEW_UNHANDLED';
        throw error;
      }
      return handler(args ?? {});
    },
  };
}

function installPreviewHost(hostWindow: HostWindow, host: PreviewHost): () => void {
  const previous = hostWindow.__TAURI_PREVIEW_HOST__;
  hostWindow.__TAURI_PREVIEW_HOST__ = host;
  return () => {
    if (hostWindow.__TAURI_PREVIEW_HOST__ === host) {
      if (previous) hostWindow.__TAURI_PREVIEW_HOST__ = previous;
      else delete hostWindow.__TAURI_PREVIEW_HOST__;
    }
  };
}

function isIframe(target: unknown): target is HTMLIFrameElement {
  return (
    typeof target === 'object' &&
    target !== null &&
    'tagName' in target &&
    String((target as { tagName: unknown }).tagName).toUpperCase() === 'IFRAME'
  );
}

function sandboxAllowsSameOrigin(sandbox: string | false | undefined): boolean {
  if (sandbox === false) return true;
  const value = sandbox === undefined ? DEFAULT_SANDBOX : sandbox;
  return value.split(/\s+/).includes('allow-same-origin');
}

function withModuleUrlMode(options: MountPreviewOptions): MountPreviewOptions {
  if (options.moduleUrls !== undefined) return options;
  if (sandboxAllowsSameOrigin(options.sandbox)) return options;
  return { ...options, moduleUrls: 'data' };
}

interface PreviewBridgeMessage {
  source?: unknown;
  type?: unknown;
  token?: unknown;
  id?: unknown;
  cmd?: unknown;
  args?: unknown;
}

interface BridgeInstallOptions {
  getHost: () => PreviewHost;
  getToken: () => string;
  allowSource?: (source: MessageEventSource | null) => boolean;
}

function postToSource(source: MessageEventSource | null, message: unknown): void {
  if (!source) return;
  const target = source as {
    postMessage?: (message: unknown, targetOrigin: string) => void;
  };
  if (typeof target.postMessage === 'function') target.postMessage(message, '*');
}

function installMessageBridge(hostWindow: Window, options: BridgeInstallOptions): () => void {
  const listener = (event: MessageEvent) => {
    const data = event.data as PreviewBridgeMessage | null | undefined;
    if (!data || typeof data !== 'object') return;
    if (data.source !== 'tauri-preview') return;
    if (data.token !== options.getToken()) return;
    if (options.allowSource && !options.allowSource(event.source)) return;
    const token = String(data.token);
    if (data.type === 'hello') {
      postToSource(event.source, { source: 'tauri-preview-host', type: 'ready', token });
      return;
    }
    if (data.type !== 'invoke' || typeof data.cmd !== 'string') return;
    const id = data.id;
    const reply = (message: Record<string, unknown>) => {
      postToSource(event.source, {
        source: 'tauri-preview-host',
        token,
        id,
        type: 'result',
        ...message,
      });
    };
    const args =
      data.args && typeof data.args === 'object'
        ? (data.args as Record<string, unknown>)
        : {};
    const cmd = data.cmd;
    void Promise.resolve()
      .then(() => options.getHost().invoke(cmd, args))
      .then(
        (value) => {
          try {
            reply({ ok: true, value });
          } catch {
            try {
              reply({
                ok: false,
                error: { message: 'The preview host result could not be sent to the frame.' },
              });
            } catch {
              // The frame is closed.
            }
          }
        },
        (error: unknown) => {
          const info =
            error && typeof error === 'object'
              ? (error as { code?: unknown })
              : undefined;
          try {
            reply({
              ok: false,
              error: {
                message: error instanceof Error ? error.message : String(error),
                ...(info?.code ? { code: String(info.code) } : {}),
              },
            });
          } catch {
            // The frame is closed.
          }
        },
      );
  };
  hostWindow.addEventListener('message', listener);
  return () => hostWindow.removeEventListener('message', listener);
}

/**
 * Compile a project and show it in an iframe. Tauri `invoke()` calls are routed
 * to `options.commands`, and built-in browser mocks handle events, dialogs,
 * clipboard, opener, path and an in-memory filesystem.
 */
export async function mountPreview(
  target: HTMLElement | HTMLIFrameElement,
  project: FileInput | TauriProject,
  options: MountPreviewOptions = {},
): Promise<PreviewHandle> {
  if (typeof document === 'undefined') {
    throw new Error('mountPreview needs a browser environment. Use compilePreview in other environments.');
  }

  let currentProject = project;
  let currentOptions: MountPreviewOptions = { ...options };
  let currentCommands: PreviewCommands = { ...(options.commands ?? {}) };
  let currentBuild = await compilePreview(currentProject, withModuleUrlMode(currentOptions));

  const hostWindow = (target.ownerDocument?.defaultView ?? window) as HostWindow;
  const host = createHost(() => currentCommands);
  const uninstallHost = installPreviewHost(hostWindow, host);

  let ownsIframe = false;
  let iframe: HTMLIFrameElement;
  if (isIframe(target)) {
    iframe = target;
  } else {
    iframe = document.createElement('iframe');
    ownsIframe = true;
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = '0';
    target.appendChild(iframe);
  }
  iframe.title = options.iframeTitle ?? 'Tauri app preview';
  const sandbox = options.sandbox === undefined ? DEFAULT_SANDBOX : options.sandbox;
  if (sandbox === false) iframe.removeAttribute('sandbox');
  else iframe.setAttribute('sandbox', sandbox);
  const uninstallBridge = installMessageBridge(hostWindow, {
    getHost: () => host,
    getToken: () => currentBuild.bridgeToken,
    allowSource: (source) => source === iframe.contentWindow,
  });
  iframe.srcdoc = currentBuild.html;

  let destroyed = false;

  return {
    iframe,
    get build() {
      return currentBuild;
    },
    async reload(nextProject?: FileInput | TauriProject, nextOptions?: MountPreviewOptions) {
      if (destroyed) throw new Error('This preview has been destroyed.');
      const mergedOptions: MountPreviewOptions = {
        ...currentOptions,
        ...nextOptions,
        commands: { ...currentCommands, ...(nextOptions?.commands ?? {}) },
      };
      const nextBuild = await compilePreview(
        nextProject ?? currentProject,
        withModuleUrlMode(mergedOptions),
      );
      currentProject = nextProject ?? currentProject;
      currentOptions = mergedOptions;
      currentCommands = mergedOptions.commands ?? {};
      currentBuild.revoke();
      currentBuild = nextBuild;
      iframe.srcdoc = currentBuild.html;
    },
    setCommands(commands: PreviewCommands) {
      currentCommands = { ...commands };
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      currentBuild.revoke();
      uninstallBridge();
      uninstallHost();
      iframe.removeAttribute('srcdoc');
      if (ownsIframe) iframe.remove();
    },
  };
}

/**
 * Compile a preview and return a blob URL for a new browser tab. The host
 * handlers are installed on the current window, so open the URL with
 * `window.open` (keeping `opener`) to route `invoke()` calls to `commands`.
 */
export async function createPreviewUrl(
  project: FileInput | TauriProject,
  options: MountPreviewOptions = {},
): Promise<PreviewUrlHandle> {
  if (typeof window === 'undefined' || typeof URL === 'undefined') {
    throw new Error('createPreviewUrl needs a browser environment. Use compilePreview in other environments.');
  }
  let commands: PreviewCommands = { ...(options.commands ?? {}) };
  const build = await compilePreview(project, options);
  const host = createHost(() => commands);
  const hostWindow = window as unknown as HostWindow;
  const uninstallHost = installPreviewHost(hostWindow, host);
  const uninstallBridge = installMessageBridge(window, {
    getHost: () => host,
    getToken: () => build.bridgeToken,
  });
  const blob = new Blob([build.html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  let revoked = false;
  return {
    url,
    build,
    setCommands(next: PreviewCommands) {
      commands = { ...next };
    },
    revoke() {
      if (revoked) return;
      revoked = true;
      uninstallBridge();
      uninstallHost();
      build.revoke();
      URL.revokeObjectURL(url);
    },
  };
}
