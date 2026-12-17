import vm from 'node:vm';
import { afterEach, describe, expect, it } from 'vitest';
import { createInlineShimScript, SHIM_MODULES } from '../src/index';

interface FakeBrowser {
  sandbox: any;
  alerts: string[];
  opened: string[];
  clipboard: { text: string };
  messageListeners: ((event: unknown) => void)[];
}

function createBrowser(mockFs?: Record<string, string>): FakeBrowser {
  const alerts: string[] = [];
  const opened: string[] = [];
  const clipboard = { text: '' };
  const messageListeners: ((event: unknown) => void)[] = [];
  const sandbox: any = {
    console,
    TextEncoder,
    TextDecoder,
    setTimeout,
    clearTimeout,
    alerts,
    opened,
    clipboard,
    addEventListener(type: string, listener: (event: unknown) => void) {
      if (type === 'message') messageListeners.push(listener);
    },
    navigator: {
      clipboard: {
        writeText: async (value: string) => {
          clipboard.text = value;
        },
        readText: async () => clipboard.text,
      },
    },
    alert: (message: unknown) => {
      alerts.push(String(message));
    },
    open: (url: unknown) => {
      opened.push(String(url));
      return null;
    },
  };
  sandbox.window = sandbox;
  sandbox.parent = sandbox;
  sandbox.opener = null;
  vm.runInNewContext(createInlineShimScript({ mockFs }), sandbox, {
    filename: 'tauri-preview-shim.js',
  });
  return { sandbox, alerts, opened, clipboard, messageListeners };
}

function decode(bytes: unknown): string {
  return new TextDecoder().decode(bytes as ArrayBufferView);
}

let importCounter = 0;
async function loadShimModule(specifier: string): Promise<any> {
  const code = `${SHIM_MODULES[specifier]}\n// ${importCounter++}\n`;
  const base64 = Buffer.from(code, 'utf8').toString('base64');
  return import(`data:text/javascript;base64,${base64}`);
}

const originalWindow = (globalThis as any).window;
afterEach(() => {
  if (originalWindow === undefined) delete (globalThis as any).window;
  else (globalThis as any).window = originalWindow;
});

describe('inline Tauri shim', () => {
  it('installs __TAURI_INTERNALS__ and runs built-in mocks', async () => {
    const browser = createBrowser({ 'notes.txt': 'seed', '/app/data/existing.txt': 'data' });
    const internals = browser.sandbox.__TAURI_INTERNALS__;
    expect(browser.sandbox.isTauri).toBe(true);
    expect(internals.metadata.currentWindow.label).toBe('main');
    expect(internals.convertFileSrc('/tmp/a.png')).toBe('asset://localhost/%2Ftmp%2Fa.png');
    expect(internals.convertFileSrc('/tmp/a.png', 'custom')).toBe('custom://localhost/%2Ftmp%2Fa.png');

    // Unknown commands reject with a helpful message.
    await expect(internals.invoke('greet', { name: 'Ada' })).rejects.toThrow(
      /No preview handler for command "greet"/,
    );

    // Events use transformCallback ids and support once callbacks.
    const received: unknown[] = [];
    const callbackId = internals.transformCallback((event: unknown) => received.push(event), true);
    const eventId = await internals.invoke('plugin:event|listen', {
      event: 'ready',
      handler: callbackId,
      target: { kind: 'Any' },
    });
    expect(eventId).toBe(1);
    await internals.invoke('plugin:event|emit', { event: 'ready', payload: { ok: true } });
    await internals.invoke('plugin:event|emit', { event: 'ready', payload: { ok: false } });
    expect(received).toHaveLength(1);
    expect(received[0]).toMatchObject({ event: 'ready', id: 1, payload: { ok: true } });
    expect((received[0] as { payload: unknown }).payload).not.toBeInstanceOf(Error);

    const persistent: unknown[] = [];
    const persistentId = internals.transformCallback((event: unknown) => persistent.push(event));
    const secondEventId = await internals.invoke('plugin:event|listen', {
      event: 'tick',
      handler: persistentId,
    });
    expect(secondEventId).toBe(2);
    await internals.invoke('plugin:event|emit_to', { event: 'tick', payload: 1 });
    await internals.invoke('plugin:event|unlisten', { event: 'tick', eventId: secondEventId });
    await internals.invoke('plugin:event|emit', { event: 'tick', payload: 2 });
    expect(persistent).toHaveLength(1);

    // Dialogs use browser alerts and return the label the real API expects.
    expect(
      await internals.invoke('plugin:dialog|message', { message: 'Proceed?', buttons: 'YesNo' }),
    ).toBe('Yes');
    expect(
      await internals.invoke('plugin:dialog|message', { message: 'Save?', buttons: 'OkCancel' }),
    ).toBe('Ok');
    expect(browser.alerts).toEqual(['Proceed?', 'Save?']);
    expect(await internals.invoke('plugin:dialog|open', { options: {} })).toBeNull();
    expect(await internals.invoke('plugin:dialog|save', { options: {} })).toBeNull();

    // Clipboard keeps an in-memory copy and forwards writes to navigator.clipboard.
    await internals.invoke('plugin:clipboard-manager|write_text', { text: 'hello' });
    expect(await internals.invoke('plugin:clipboard-manager|read_text', {})).toBe('hello');
    expect(browser.clipboard.text).toBe('hello');
    await internals.invoke('plugin:clipboard-manager|clear', {});
    expect(await internals.invoke('plugin:clipboard-manager|read_text', {})).toBe('');
    await expect(
      internals.invoke('plugin:clipboard-manager|write_image', {}),
    ).rejects.toThrow(/image clipboard is not supported/);

    // Opener opens URLs in a new browser tab.
    await internals.invoke('plugin:opener|open_url', { url: 'https://example.com' });
    expect(browser.opened).toEqual(['https://example.com']);

    // In-memory filesystem.
    expect(decode(await internals.invoke('plugin:fs|read_text_file', { path: 'notes.txt' }))).toBe(
      'seed',
    );
    expect(
      decode(
        await internals.invoke('plugin:fs|read_text_file', {
          path: 'existing.txt',
          options: { baseDir: 14 },
        }),
      ),
    ).toBe('data');
    expect(await internals.invoke('plugin:fs|exists', { path: '/app/data/new.txt' })).toBe(false);
    await internals.invoke('plugin:fs|write_text_file', {
      path: '/app/data/new.txt',
      data: 'hello',
    });
    expect(await internals.invoke('plugin:fs|exists', { path: '/app/data/new.txt' })).toBe(true);
    expect(decode(await internals.invoke('plugin:fs|read_file', { path: '/app/data/new.txt' }))).toBe(
      'hello',
    );
    await internals.invoke('plugin:fs|mkdir', {
      path: '/app/data/nested/deep',
      options: { recursive: true },
    });
    const entries = await internals.invoke('plugin:fs|read_dir', { path: '/app/data' });
    expect(entries.map((entry: { name: string }) => entry.name)).toEqual([
      'existing.txt',
      'nested',
      'new.txt',
    ]);
    expect(entries.find((entry: { name: string }) => entry.name === 'nested')).toMatchObject({
      isDirectory: true,
      isFile: false,
    });
    await internals.invoke('plugin:fs|copy_file', {
      fromPath: '/app/data/new.txt',
      toPath: '/app/data/nested/copy.txt',
    });
    await internals.invoke('plugin:fs|rename', {
      oldPath: '/app/data/nested/copy.txt',
      newPath: '/app/data/nested/renamed.txt',
    });
    expect(
      decode(await internals.invoke('plugin:fs|read_text_file', { path: '/app/data/nested/renamed.txt' })),
    ).toBe('hello');
    expect(await internals.invoke('plugin:fs|size', { path: '/app/data/new.txt' })).toBe(5);
    await internals.invoke('plugin:fs|truncate', { path: '/app/data/new.txt', len: 2 });
    expect(decode(await internals.invoke('plugin:fs|read_file', { path: '/app/data/new.txt' }))).toBe(
      'he',
    );
    const info = await internals.invoke('plugin:fs|stat', { path: '/app/data/new.txt' });
    expect(info).toMatchObject({ isFile: true, isDirectory: false, size: 2 });
    await expect(internals.invoke('plugin:fs|remove', { path: '/app/data/nested' })).rejects.toThrow(
      /not empty/,
    );
    await internals.invoke('plugin:fs|remove', {
      path: '/app/data/nested',
      options: { recursive: true },
    });
    expect(await internals.invoke('plugin:fs|exists', { path: '/app/data/nested' })).toBe(false);
    await expect(
      internals.invoke('plugin:fs|read_text_file', { path: '/app/data/missing.txt' }),
    ).rejects.toThrow(/No such file or directory/);
  });

  it('routes commands through postMessage when the parent is cross-origin', async () => {
    const browser = createBrowser();
    const calls: { cmd: string; args: unknown }[] = [];
    const posted: { type?: string }[] = [];
    const parent = {
      __TAURI_PREVIEW_HOST__: {},
      postMessage(message: { type?: string; token?: string; id?: number; cmd?: string; args?: unknown }) {
        posted.push(message);
        const reply = (data: Record<string, unknown>) => {
          Promise.resolve().then(() => {
            for (const listener of browser.messageListeners) listener({ data });
          });
        };
        if (message.type === 'hello') {
          reply({ source: 'tauri-preview-host', type: 'ready', token: message.token });
          return;
        }
        if (message.type === 'invoke') {
          const args = (message.args ?? {}) as Record<string, unknown>;
          calls.push({ cmd: message.cmd!, args });
          if (message.cmd === 'greet') {
            reply({
              source: 'tauri-preview-host',
              type: 'result',
              token: message.token,
              id: message.id,
              ok: true,
              value: `Hello, ${String(args.name)}!`,
            });
            return;
          }
          if (message.cmd === 'fail') {
            reply({
              source: 'tauri-preview-host',
              type: 'result',
              token: message.token,
              id: message.id,
              ok: false,
              error: { message: 'Bridge failure' },
            });
            return;
          }
          reply({
            source: 'tauri-preview-host',
            type: 'result',
            token: message.token,
            id: message.id,
            ok: false,
            error: { message: 'unhandled', code: 'TAURI_PREVIEW_UNHANDLED' },
          });
        }
      },
    };
    browser.sandbox.parent = parent;
    const internals = browser.sandbox.__TAURI_INTERNALS__;
    expect(await internals.invoke('greet', { name: 'Ada' })).toBe('Hello, Ada!');
    expect(calls[0]).toEqual({ cmd: 'greet', args: { name: 'Ada' } });
    expect(posted[0]).toMatchObject({ source: 'tauri-preview', type: 'hello' });
    await expect(internals.invoke('fail', {})).rejects.toThrow('Bridge failure');
    // Unhandled host commands fall back to the built-in mocks.
    await internals.invoke('plugin:clipboard-manager|write_text', { text: 'via bridge' });
    expect(await internals.invoke('plugin:clipboard-manager|read_text', {})).toBe('via bridge');
    // Uncloneable arguments reject with a clear message.
    const circular: Record<string, unknown> = {};
    circular.self = circular;
    await expect(internals.invoke('greet', circular)).rejects.toThrow(
      /Could not send preview arguments/,
    );
  });

  it('routes commands to the host first, then falls back to built-ins', async () => {
    const browser = createBrowser();
    const internals = browser.sandbox.__TAURI_INTERNALS__;
    const calls: { cmd: string; args: unknown }[] = [];
    browser.sandbox.__TAURI_PREVIEW_HOST__ = {
      invoke: async (cmd: string, args: Record<string, unknown>) => {
        calls.push({ cmd, args });
        if (cmd === 'greet') return `Hello, ${args.name}!`;
        if (cmd === 'asyncAdd') return Number(args.a) + Number(args.b);
        if (cmd === 'plugin:dialog|message') return 'Cancel';
        if (cmd === 'fail') throw new Error('User-defined failure');
        const error = new Error('unhandled') as Error & { code?: string };
        error.code = 'TAURI_PREVIEW_UNHANDLED';
        throw error;
      },
    };
    expect(await internals.invoke('greet', { name: 'Ada' })).toBe('Hello, Ada!');
    expect(await internals.invoke('asyncAdd', { a: 2, b: 3 })).toBe(5);
    await expect(internals.invoke('fail', {})).rejects.toThrow('User-defined failure');
    // Built-in commands run when the host does not handle them.
    await internals.invoke('plugin:clipboard-manager|write_text', { text: 'fallback' });
    expect(await internals.invoke('plugin:clipboard-manager|read_text', {})).toBe('fallback');
    // Hosts can override built-in commands.
    expect(
      await internals.invoke('plugin:dialog|message', { message: 'Override?', buttons: 'OkCancel' }),
    ).toBe('Cancel');
    expect(calls.some((call) => call.cmd === 'plugin:clipboard-manager|write_text')).toBe(true);
    await expect(internals.invoke('unknownCommand', {})).rejects.toThrow(/No preview handler/);
  });
});

describe('shim ES modules', () => {
  it('core module delegates to internals', async () => {
    const browser = createBrowser();
    browser.sandbox.__TAURI_PREVIEW_HOST__ = {
      invoke: async (cmd: string, args: Record<string, unknown>) => {
        if (cmd === 'greet') return `Host says ${args.name}`;
        const error = new Error('unhandled') as Error & { code?: string };
        error.code = 'TAURI_PREVIEW_UNHANDLED';
        throw error;
      },
    };
    (globalThis as any).window = browser.sandbox;
    const core = await loadShimModule('@tauri-apps/api/core');
    expect(await core.invoke('greet', { name: 'Grace' })).toBe('Host says Grace');
    expect(core.isTauri()).toBe(true);
    expect(core.convertFileSrc('/tmp/file name.png')).toBe('asset://localhost/%2Ftmp%2Ffile%20name.png');
    expect(typeof core.transformCallback(() => {})).toBe('number');
    const channel = new core.Channel((message: string) => {
      channel.onmessage(message);
    });
    expect(typeof channel.id).toBe('number');
    expect(channel.toJSON()).toBe(channel.id);
    expect(channel[core.SERIALIZE_TO_IPC_FN]()).toBe(channel.id);
  });

  it('event module provides an in-page event bus', async () => {
    createBrowser();
    const event = await loadShimModule('@tauri-apps/api/event');
    const received: { event: string; payload: unknown }[] = [];
    const unlisten = await event.listen('change', (payload: { event: string; payload: unknown }) => {
      received.push({ event: payload.event, payload: payload.payload });
    });
    await event.emit('change', { value: 1 });
    await event.emitTo('main', 'change', { value: 2 });
    await event.emit('other', { value: 3 });
    unlisten();
    await event.emit('change', { value: 4 });
    expect(received).toEqual([
      { event: 'change', payload: { value: 1 } },
      { event: 'change', payload: { value: 2 } },
    ]);
    let onceCount = 0;
    await event.once('single', () => {
      onceCount += 1;
    });
    await event.emit('single', null);
    await event.emit('single', null);
    expect(onceCount).toBe(1);
    expect(event.TauriEvent.WINDOW_RESIZED).toBe('tauri://resize');
  });

  it('path module emulates directory and path helpers', async () => {
    createBrowser();
    const path = await loadShimModule('@tauri-apps/api/path');
    expect(await path.join('a', 'b')).toBe('a/b');
    expect(await path.join('/a/', 'b', '../c')).toBe('/a/c');
    expect(await path.normalize('/a//b/../c')).toBe('/a/c');
    expect(await path.resolve('a', '/b', 'c')).toBe('/b/c');
    expect(await path.basename('/a/b.txt', '.txt')).toBe('b');
    expect(await path.dirname('/a/b.txt')).toBe('/a');
    expect(await path.extname('/a/b.txt')).toBe('.txt');
    expect(await path.isAbsolute('/a')).toBe(true);
    expect(await path.isAbsolute('a')).toBe(false);
    expect(await path.appDataDir()).toBe('/app/data');
    expect(await path.appConfigDir()).toBe('/app/config');
    expect(await path.tempDir()).toBe('/tmp');
    expect(await path.homeDir()).toBe('/home/user');
    expect(await path.resourceDir()).toBe('/app/resources');
    expect(await path.resolveResource('assets/a.png')).toBe('/app/resources/assets/a.png');
    expect(path.BaseDirectory.Data).toBe(4);
    expect(path.BaseDirectory[4]).toBe('Data');
  });

  it('dialog, opener and clipboard plugin modules call the built-in commands', async () => {
    const browser = createBrowser();
    (globalThis as any).window = browser.sandbox;
    const dialog = await loadShimModule('@tauri-apps/plugin-dialog');
    const opener = await loadShimModule('@tauri-apps/plugin-opener');
    const clipboard = await loadShimModule('@tauri-apps/plugin-clipboard-manager');

    expect(await dialog.message('Hello')).toBe('Ok');
    expect(await dialog.ask('Continue?')).toBe(true);
    expect(await dialog.confirm('Delete?')).toBe(true);
    expect(await dialog.open({ multiple: false })).toBeNull();
    expect(await dialog.save({ defaultPath: 'file.txt' })).toBeNull();
    expect(browser.alerts).toEqual(['Hello', 'Continue?', 'Delete?']);

    await opener.openUrl('https://tauri.app');
    await opener.openPath('/tmp/file.txt');
    await opener.revealItemInDir('/tmp');
    expect(browser.opened).toEqual(['https://tauri.app']);

    await clipboard.writeText('copied');
    expect(await clipboard.readText()).toBe('copied');
    await clipboard.writeSecret('secret');
    expect(await clipboard.readText()).toBe('secret');
    await clipboard.writeHtml('<b>hi</b>', 'hi');
    expect(await clipboard.readText()).toBe('hi');
    await clipboard.clear();
    expect(await clipboard.readText()).toBe('');
  });

  it('fs plugin module uses the in-memory filesystem with BaseDirectory', async () => {
    const browser = createBrowser({ 'seed.txt': 'seed' });
    (globalThis as any).window = browser.sandbox;
    const fs = await loadShimModule('@tauri-apps/plugin-fs');
    expect(fs.BaseDirectory.AppData).toBe(14);
    expect(await fs.exists('seed.txt')).toBe(true);
    expect(await fs.readTextFile('seed.txt')).toBe('seed');

    await fs.writeTextFile('hello.txt', 'hello world', { baseDir: fs.BaseDirectory.AppData });
    expect(await fs.exists('hello.txt', { baseDir: fs.BaseDirectory.AppData })).toBe(true);
    expect(await fs.readTextFile('hello.txt', { baseDir: fs.BaseDirectory.AppData })).toBe('hello world');
    expect(await fs.size(awaitAbsolute('/app/data/hello.txt'))).toBe(11);
    expect(Array.from(await fs.readFile('/app/data/hello.txt'))).toEqual(
      Array.from(new TextEncoder().encode('hello world')),
    );

    await fs.writeFile('/app/data/bin.dat', new Uint8Array([1, 2, 3]));
    expect(Array.from(await fs.readFile('/app/data/bin.dat'))).toEqual([1, 2, 3]);

    await fs.mkdir('nested/deep', { recursive: true, baseDir: fs.BaseDirectory.AppData });
    const entries = await fs.readDir('nested', { baseDir: fs.BaseDirectory.AppData });
    expect(entries).toEqual([{ name: 'deep', isDirectory: true, isFile: false, isSymlink: false }]);

    await fs.copyFile('/app/data/hello.txt', '/app/data/copy.txt');
    await fs.rename('/app/data/copy.txt', '/app/data/renamed.txt');
    expect(await fs.readTextFile('/app/data/renamed.txt')).toBe('hello world');

    const info = await fs.stat('/app/data/renamed.txt');
    expect(info.isFile).toBe(true);
    expect(info.size).toBe(11);
    await fs.truncate('/app/data/renamed.txt', 5);
    expect(await fs.readTextFile('/app/data/renamed.txt')).toBe('hello');

    await fs.writeTextFile('/app/data/lines.txt', 'one\ntwo\nthree');
    const lines: string[] = [];
    for await (const line of fs.readTextFileLines('/app/data/lines.txt')) lines.push(line);
    expect(lines).toEqual(['one', 'two', 'three']);

    await expect(fs.remove('/app/data/nested')).rejects.toThrow(/not empty/);
    await fs.remove('/app/data/nested', { recursive: true });
    await fs.remove('/app/data/hello.txt');
    expect(await fs.exists('/app/data/hello.txt')).toBe(false);
    await expect(fs.readTextFile('/app/data/missing.txt')).rejects.toThrow(/No such file or directory/);
    await expect(fs.open('/app/data/hello.txt')).rejects.toThrow(/not supported/);
  });
});

// Small helper to keep the fs test readable when a literal path is needed.
function awaitAbsolute(path: string): string {
  return path;
}
