import { describe, expect, it } from 'vitest';
import {
  compilePreview,
  createTauriProject,
  LOCAL_MODULE_PREFIX,
  PreviewCompileError,
  SHIM_MODULE_PREFIX,
} from '../src/index';

function moduleByPath(build: Awaited<ReturnType<typeof compilePreview>>, path: string) {
  const found = build.modules.find((mod) => mod.path === path);
  if (!found) throw new Error(`module not found: ${path}`);
  return found;
}

describe('compilePreview', () => {
  it('compiles the vanilla template and maps Tauri APIs to the shim', async () => {
    const project = createTauriProject({ name: 'preview-app' });
    const build = await compilePreview(project);
    expect(build.entry).toBe('index.html');
    expect(build.warnings).toEqual([]);

    // HTML gets the shim, the import map, and a module import for the entry.
    expect(build.html).toContain('window.__TAURI_INTERNALS__');
    expect(build.html).toContain('<script type="importmap">');
    expect(build.html).toContain('<script type="module">import "__tauri_preview__/src/main.ts";</script>');
    expect(build.html).not.toContain('src="/src/main.ts"');
    expect(build.html.indexOf('tauri-preview-shim.js')).toBeLessThan(
      build.html.indexOf('<script type="importmap">'),
    );

    const main = moduleByPath(build, 'src/main.ts');
    expect(main.code).not.toContain(': HTMLDivElement');
    expect(main.code).not.toContain('<string>');
    expect(main.code).toContain('"__tauri_preview__/src/styles.css"');
    expect(main.code).toContain('"__tauri_preview_shim__/@tauri-apps/api/core"');
    expect(main.blobUrl).toMatch(/^blob:/);

    const core = moduleByPath(build, '@tauri-apps/api/core');
    expect(core.code).toContain('export function invoke');
    expect(core.specifier).toBe(`${SHIM_MODULE_PREFIX}@tauri-apps/api/core`);
    expect(build.importMap[`${SHIM_MODULE_PREFIX}@tauri-apps/api/core`]).toBe(core.blobUrl);

    const css = moduleByPath(build, 'src/styles.css');
    expect(css.code).toContain('document.createElement("style")');
    expect(css.code).toContain('style.dataset.tauriPreview');
    expect(build.importMap[`${LOCAL_MODULE_PREFIX}src/main.ts`]).toBe(main.blobUrl);
    expect(build.importMap[`${LOCAL_MODULE_PREFIX}src/styles.css`]).toBe(css.blobUrl);
    expect(build.importMap[`${LOCAL_MODULE_PREFIX}src/styles.css`]).toBeTruthy();

    // The shim script uses valid JavaScript.
    const shimScript = build.html.slice(
      build.html.indexOf('<script>') + '<script>'.length,
      build.html.indexOf('</script>'),
    );
    expect(() => new Function(shimScript)).not.toThrow();

    // Revoking is idempotent.
    expect(() => build.revoke()).not.toThrow();
    expect(() => build.revoke()).not.toThrow();
  });

  it('compiles the React template with JSX transformed and CDN mappings', async () => {
    const project = createTauriProject({ name: 'react-app', framework: 'react' });
    const build = await compilePreview(project);
    expect(build.warnings).toEqual([]);

    const app = moduleByPath(build, 'src/App.tsx');
    expect(app.code).toContain('react/jsx-runtime');
    expect(app.code).toContain('_jsx');
    expect(app.code).not.toContain('<h1>');
    expect(app.code).toContain('"__tauri_preview_shim__/@tauri-apps/api/core"');
    expect(build.importMap['react/jsx-runtime']).toBe('https://esm.sh/react@18.3.1/jsx-runtime');
    expect(build.importMap['react-dom/client']).toBe(
      'https://esm.sh/react-dom@18.3.1/client?deps=react@18.3.1',
    );
    expect(build.importMap.react).toBe('https://esm.sh/react@18.3.1');
    expect(build.importMap['@tauri-apps/api/core']).toBeUndefined();
    expect(build.modules.some((mod) => mod.path === 'src/App.css')).toBe(true);
    const main = moduleByPath(build, 'src/main.tsx');
    expect(main.code).toContain('"__tauri_preview__/src/App.tsx"');
    expect(main.code).toContain('"__tauri_preview__/src/App.css"');
    expect(main.code).not.toContain('"__tauri_preview__/src/main.tsx"');
  });

  it('compiles the Preact template with the preact JSX runtime', async () => {
    const project = createTauriProject({ name: 'preact-app', framework: 'preact' });
    const build = await compilePreview(project);
    expect(build.warnings).toEqual([]);
    expect(build.importMap['preact/jsx-runtime']).toBe('https://esm.sh/preact@10.29.8/jsx-runtime');
    expect(build.importMap['preact/hooks']).toBe('https://esm.sh/preact@10.29.8/hooks');
    const main = moduleByPath(build, 'src/main.tsx');
    expect(main.code).toContain('"preact"');
    expect(main.code).not.toContain('react-dom');
  });

  it('handles cycles, index files, json, dynamic imports, raw queries and CSS urls', async () => {
    const files = {
      'index.html': '<!doctype html><html><head><title>Old</title></head><body><div id="app"></div><script type="module" src="/src/main.ts"></script></body></html>',
      'src/main.ts': `import { a } from "./a";\nimport data from "./data.json";\nimport text from "./note.txt?raw";\nimport "./dir";\nimport "./styles.css";\nconst lazy = () => import("./lazy.ts");\nconsole.log(a, data, text, lazy);\n`,
      'src/a.ts': `import "./b";\nexport const a = 1;\n`,
      'src/b.ts': `import { a } from "./a";\nexport const b = a + 1;\n`,
      'src/dir/index.ts': `export const value = 42;\n`,
      'src/data.json': `{"ok":true}`,
      'src/note.txt': 'hello raw',
      'src/lazy.ts': `export default 7;\n`,
      'src/styles.css': `body { background: url("./bg.png"); }`,
      'src/bg.png': new Uint8Array([137, 80, 78, 71, 1, 2, 3]),
    };
    const build = await compilePreview(files, { title: 'New <Title>' });
    expect(build.warnings).toEqual([]);
    expect(build.html).toContain('<title>New &lt;Title&gt;</title>');
    const main = moduleByPath(build, 'src/main.ts');
    expect(main.code).toContain('"__tauri_preview__/src/a.ts"');
    expect(main.code).toContain('"__tauri_preview__/src/data.json"');
    expect(main.code).toContain('"__tauri_preview__/src/note.txt?raw"');
    expect(main.code).toContain('"__tauri_preview__/src/dir/index.ts"');
    expect(main.code).toContain('import("__tauri_preview__/src/lazy.ts")');
    expect(moduleByPath(build, 'src/a.ts').code).toContain('"__tauri_preview__/src/b.ts"');
    expect(moduleByPath(build, 'src/b.ts').code).toContain('"__tauri_preview__/src/a.ts"');
    expect(moduleByPath(build, 'src/data.json').code).toContain('export default {"ok":true};');
    expect(moduleByPath(build, 'src/note.txt?raw').code).toContain('export default "hello raw";');
    const css = moduleByPath(build, 'src/styles.css');
    expect(css.code).toContain('data:image/png;base64,');
    expect(css.code).not.toContain('url("./bg.png")');
    // The injected CSS module in the stylesheet is referenced by the JS import.
    expect(build.importMap[`${LOCAL_MODULE_PREFIX}src/styles.css`]).toBe(css.blobUrl);
  });

  it('inlines HTML stylesheets, local assets and inline module scripts', async () => {
    const files = {
      'index.html': `<!doctype html>
<html>
  <head>
    <link rel="stylesheet" href="/src/site.css" />
    <link rel="modulepreload" href="/src/main.ts" />
    <link rel="icon" href="/src/icon.png" />
  </head>
  <body>
    <img src="/src/icon.png" alt="icon" />
    <script type="module" src="/src/main.ts"></script>
    <script type="module">
      import { greet } from "./src/lib.ts";
      console.log(greet());
    </script>
    <script src="/src/classic.js"></script>
  </body>
</html>`,
      'src/site.css': `body { background: url("/src/bg.png"); color: red; }`,
      'src/main.ts': `console.log("main");\n`,
      'src/lib.ts': `export const greet = () => "hi";\n`,
      'src/classic.js': `window.__classic = true;`,
      'src/bg.png': new Uint8Array([1, 2, 3, 4]),
      'src/icon.png': new Uint8Array([5, 6, 7, 8]),
    };
    const build = await compilePreview(files);
    expect(build.warnings).toEqual([]);
    expect(build.html).toContain('<style data-tauri-preview="src/site.css">');
    expect(build.html).toContain('data:image/png;base64,BQYHCA==');
    expect(build.html).toContain('color: red');
    expect(build.html).not.toContain('modulepreload');
    expect(build.html).toContain('<img src="data:image/png;base64,');
    expect(build.html).toContain('<script>window.__classic = true;</script>');
    expect(build.html).toContain('import "__tauri_preview__/src/main.ts";');
    expect(build.html).toContain('import "__tauri_preview__/__inline__/script-0.js";');
    const inline = moduleByPath(build, '__inline__/script-0.js');
    expect(inline.code).toContain('"__tauri_preview__/src/lib.ts"');
    expect(moduleByPath(build, 'src/lib.ts').code).toContain('export const greet = () => "hi"');
  });

  it('auto-detects the entry and prefers source HTML over built output', async () => {
    const files = {
      'src-tauri/tauri.conf.json': JSON.stringify({
        build: { frontendDist: '../dist' },
        app: { windows: [{ title: 'Built' }] },
      }),
      'index.html': '<html><body>dev root</body></html>',
      'dist/index.html': '<html><head><script type="module" src="/assets/app.js"></script></head><body>built</body></html>',
      'dist/assets/app.js': 'console.log("built app");',
    };
    const sourceBuild = await compilePreview(files);
    expect(sourceBuild.entry).toBe('index.html');
    expect(sourceBuild.html).toContain('dev root');

    const distBuild = await compilePreview(files, { entry: 'dist/index.html' });
    expect(distBuild.entry).toBe('dist/index.html');
    expect(distBuild.html).toContain('built');
    expect(distBuild.modules.some((m) => m.path === 'dist/assets/app.js')).toBe(true);

    // Without a source index.html the configured frontendDist is used.
    const distOnly = {
      'src-tauri/tauri.conf.json': files['src-tauri/tauri.conf.json'],
      'dist/index.html': files['dist/index.html'],
      'dist/assets/app.js': files['dist/assets/app.js'],
    };
    const autoDist = await compilePreview(distOnly);
    expect(autoDist.entry).toBe('dist/index.html');

    await expect(compilePreview(files, { entry: 'missing.html' })).rejects.toThrow(/entry not found/);
    await expect(compilePreview({ 'README.md': 'no html' })).rejects.toThrow(/HTML entry/);
  });

  it('maps React and Preact versions from package.json', async () => {
    const react19 = await compilePreview({
      'package.json': JSON.stringify({ dependencies: { react: '^19.1.0', 'react-dom': '^19.1.0' } }),
      'index.html': '<html><body><script type="module" src="/src/main.tsx"></script></body></html>',
      'src/main.tsx':
        'import { useState } from "react";\nimport { createRoot } from "react-dom/client";\ncreateRoot(document.body).render(<div>{useState(0)[0]}</div>);\n',
    });
    expect(react19.importMap.react).toBe('https://esm.sh/react@19.1.0');
    expect(react19.importMap['react/jsx-runtime']).toBe('https://esm.sh/react@19.1.0/jsx-runtime');
    expect(react19.importMap['react-dom/client']).toBe(
      'https://esm.sh/react-dom@19.1.0/client?deps=react@19.1.0',
    );

    const reactExact = await compilePreview(
      {
        'package.json': JSON.stringify({
          devDependencies: { react: '19.2.0', 'react-dom': '19.2.0' },
        }),
        'index.html': '<html><body><script type="module" src="/src/main.tsx"></script></body></html>',
        'src/main.tsx': 'import { createRoot } from "react-dom/client";\ncreateRoot(document.body).render(<div>hi</div>);\n',
      },
    );
    expect(reactExact.importMap['react/jsx-runtime']).toBe(
      'https://esm.sh/react@19.2.0/jsx-runtime',
    );
    expect(reactExact.importMap['react-dom/client']).toBe(
      'https://esm.sh/react-dom@19.2.0/client?deps=react@19.2.0',
    );

    const majorOnly = await compilePreview({
      'package.json': JSON.stringify({ dependencies: { react: '^19', 'react-dom': '^19' } }),
      'index.html': '<html><body><script type="module" src="/src/main.tsx"></script></body></html>',
      'src/main.tsx': 'import "react";\nimport { jsx } from "react/jsx-runtime";\nconsole.log(jsx);\n',
    });
    expect(majorOnly.importMap.react).toBe('https://esm.sh/react@19');
    expect(majorOnly.importMap['react/jsx-runtime']).toBe('https://esm.sh/react@19/jsx-runtime');
  });

  it('resolves public assets and inlines asset URLs found in built JavaScript', async () => {
    const png = new Uint8Array([137, 80, 78, 71]);
    const build = await compilePreview({
      'index.html': `<!doctype html><html><body>
        <img id="public" src="/vite.svg" />
        <script type="module" src="/assets/app.js"></script>
      </body></html>`,
      'public/vite.svg': '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
      'dist/assets/logo-abc123.png': png,
      'assets/app.js': `const logo = "/dist/assets/logo-abc123.png";\nconst publicUrl = "/vite.svg";\nconst missing = "/not/here.png";\nconsole.log(logo, publicUrl, missing);\n`,
    }, { entry: 'index.html' });
    expect(build.warnings).toEqual([]);
    expect(build.html).toContain('src="data:image/svg+xml;base64,');
    const app = moduleByPath(build, 'assets/app.js');
    expect(app.code).toContain('data:image/png;base64,');
    expect(app.code).toContain('const publicUrl = "data:image/svg+xml;base64,');
    expect(app.code).toContain('const missing = "/not/here.png"');
  });

  it('inlines asset strings relative to a built dist entry', async () => {
    const png = new Uint8Array([137, 80, 78, 71]);
    const build = await compilePreview({
      'dist/index.html': '<!doctype html><html><body><script type="module" src="/assets/index-abc.js"></script></body></html>',
      'dist/assets/index-abc.js': 'const a = `/assets/react-xyz.svg`;\nconst b = "./chunk.svg";\nconst c = "/vite.svg";\nconsole.log(a,b,c);\n',
      'dist/assets/react-xyz.svg': '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
      'dist/assets/chunk.svg': '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
      'dist/vite.svg': '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
      'dist/assets/logo.png': png,
    }, { entry: 'dist/index.html' });
    expect(build.warnings).toEqual([]);
    const app = moduleByPath(build, 'dist/assets/index-abc.js');
    expect(app.code).not.toContain('/assets/react-xyz.svg');
    expect(app.code).not.toContain('./chunk.svg');
    expect(app.code).not.toContain('"/vite.svg"');
  });

  it('records errors for missing imports and Node built-ins without failing', async () => {
    const files = {
      'index.html': '<html><body><script type="module" src="/src/main.ts"></script></body></html>',
      'src/main.ts': `import "./missing";\nimport fs from "node:fs";\nimport custom from "my-custom-pkg";\nconsole.log(fs, custom);\n`,
    };
    const build = await compilePreview(files);
    expect(build.errors.some((e) => e.includes('Cannot resolve "./missing"'))).toBe(true);
    expect(build.errors.some((e) => e.includes('node:fs'))).toBe(true);
    expect(build.warnings).toEqual([]);
    expect(build.importMap['my-custom-pkg']).toBe('https://esm.sh/my-custom-pkg');
    const main = moduleByPath(build, 'src/main.ts');
    expect(main.code).toContain('"my-custom-pkg"');

    const error = await compilePreview(files, { throwOnError: true }).catch((err) => err);
    expect(error).toBeInstanceOf(PreviewCompileError);
    expect((error as PreviewCompileError).errors.length).toBeGreaterThanOrEqual(2);
    expect((error as PreviewCompileError).message).toContain('Preview compile failed');
  });

  it('records syntax errors and rejects with PreviewCompileError when requested', async () => {
    const files = {
      'index.html': '<html><body><script type="module" src="/src/main.ts"></script></body></html>',
      'src/main.ts': 'const broken = ;',
    };
    const build = await compilePreview(files);
    expect(build.errors.some((e) => e.includes('Failed to compile "src/main.ts"'))).toBe(true);
    expect(build.warnings).toEqual([]);
    const broken = moduleByPath(build, 'src/main.ts');
    expect(broken.code).toContain('throw new Error');
    await expect(compilePreview(files, { throwOnError: true })).rejects.toBeInstanceOf(
      PreviewCompileError,
    );
  });

  it('can use data URL modules for sandboxed frames and embeds a bridge token', async () => {
    const build = await compilePreview(
      {
        'index.html': '<html><body><script type="module" src="/src/main.ts"></script></body></html>',
        'src/main.ts': 'export const value = 1;\nconsole.log(value);\n',
      },
      { moduleUrls: 'data' },
    );
    expect(build.errors).toEqual([]);
    expect(build.warnings).toEqual([]);
    expect(build.bridgeToken.length).toBeGreaterThanOrEqual(8);
    expect(build.html).toContain(build.bridgeToken);
    const main = moduleByPath(build, 'src/main.ts');
    expect(main.blobUrl.startsWith('data:text/javascript;base64,')).toBe(true);
    expect(build.importMap[`${LOCAL_MODULE_PREFIX}src/main.ts`]).toBe(main.blobUrl);
    expect(Object.values(build.importMap).some((url) => url.startsWith('blob:'))).toBe(false);
    expect(() => build.revoke()).not.toThrow();
  });

  it('supports custom import maps, resolveBare, cdn and mockFs', async () => {
    const build = await compilePreview(
      {
        'index.html': '<html><body><script type="module" src="/src/main.ts"></script></body></html>',
        'src/main.ts': `import x from "left-pad";\nimport y from "custom";\nconsole.log(x, y);\n`,
      },
      {
        cdn: 'https://cdn.example.test/',
        importMap: { 'left-pad': 'https://cdn.example.test/left-pad@1' },
        resolveBare: (specifier) =>
          specifier === 'custom' ? 'https://cdn.example.test/custom.js' : undefined,
        mockFs: { 'notes.txt': 'seed', '/app/data/existing.txt': 'data' },
      },
    );
    expect(build.importMap['left-pad']).toBe('https://cdn.example.test/left-pad@1');
    expect(build.importMap.custom).toBe('https://cdn.example.test/custom.js');
    expect(JSON.parse(extractImportMap(build.html)).imports).toMatchObject({
      'left-pad': 'https://cdn.example.test/left-pad@1',
      custom: 'https://cdn.example.test/custom.js',
    });
    expect(build.html).toContain('notes.txt');
    expect(build.html).toContain('/app/data/existing.txt');
  });
});

function extractImportMap(html: string): string {
  const match = html.match(/<script type="importmap">([\s\S]*?)<\/script>/);
  if (!match) throw new Error('import map not found');
  return match[1]!.replace(/\\u003c/g, '<');
}
