# tauri-frontend-compiler

Home page and live demo: https://spuds0588.github.io/tauri-frontend-compiler/

A browser-only TypeScript library for Tauri v2 projects. Use it inside a
browser IDE to:

- **Preview** a Tauri frontend in an iframe. TypeScript and JSX compile in the
  browser. `invoke()` calls go to mock command handlers, and common Tauri APIs
  have in-memory browser equivalents.
- **Create** a complete Tauri v2 project in memory. It includes a Vite
  frontend (vanilla, React or Preact), a Rust backend, `tauri.conf.json`,
  generated desktop icons, README and a GitHub Actions workflow.
- **Export** the project as a ZIP or download it directly.
- **Build** real desktop installers and an Android APK on GitHub Actions.
  Publish the files to a GitHub repository with a token, trigger the workflow,
  and get the run URL. The desktop job creates a draft release with Windows,
  macOS and Linux installers. The Android job uploads a debug APK artifact.

There is no server and no browser-side native compiler. Native builds run on
GitHub's runners, so the browser only needs `fetch`.

## Install and build

~~~bash
npm install
npm run build
npm test
npm run typecheck
~~~

The package ships ESM output and type declarations in `dist/`.

## Quick start

~~~ts
import {
  createTauriProject,
  exportProjectZip,
  mountPreview,
  publishProject,
  triggerWorkflow,
} from 'tauri-frontend-compiler';

// 1. Create a project in memory.
const project = createTauriProject({
  name: 'my-app',
  productName: 'My App',
  identifier: 'com.example.myapp',
  framework: 'react', // 'vanilla' | 'react' | 'preact'
});

// 2. Preview it in an iframe. Commands map to your JavaScript mocks.
const preview = await mountPreview(document.querySelector('#preview')!, project, {
  commands: {
    greet: ({ name }) => `Hello, ${String(name)}!`,
  },
});

// 3. Export a ZIP, or call downloadProjectZip(project).
const zipBytes: Uint8Array = exportProjectZip(project);

// 4. Publish to GitHub and start a real build (keep the token in memory only).
const published = await publishProject(project, {
  token: githubToken,
  repo: 'my-app',
});
const build = await triggerWorkflow({
  token: githubToken,
  owner: published.owner,
  repo: published.repo,
  ref: published.branch,
});
console.log(build.runUrl); // link to the GitHub Actions run
preview.destroy();
~~~

## Preview

`compilePreview(files, options)` returns the preview HTML, transformed modules,
the import map and warnings. `mountPreview(elementOrIframe, files, options)`
compiles the project and shows it in an iframe. `createPreviewUrl(files, options)`
returns a blob URL for a new tab; open it with `window.open` so the shim can
reach the host handlers on the opener window.

### How the preview works

- The HTML entry is detected from `options.entry`, then `index.html`, then
  `src/index.html`, then `<build.frontendDist>/index.html` from
  `src-tauri/tauri.conf.json` (for example `dist/index.html`), then
  `dist/index.html`. To preview a built folder when the source entry also
  exists, pass `entry: 'dist/index.html'`.
- TypeScript and JSX are transformed with Sucrase. Plain JavaScript passes
  through unchanged.
- Each module becomes a blob URL. An import map connects synthetic specifiers
  to those URLs, so import cycles work.
- CSS files and `<link rel="stylesheet">` tags are injected as `<style>` tags.
  Local `url(...)` references, HTML media files and asset URLs in JS/TS
  (for example `/assets/logo-abc.svg` in a built bundle) become data URLs.
  Root-relative paths also check `public/` and the entry directory, so previews
  work for both source and built `dist/` output.
- `?raw` and `?url` import queries are supported. `json` imports work.
- Bare imports such as `react`, `react-dom/client`, `react/jsx-runtime`,
  `preact`, `preact/hooks` and `preact/jsx-runtime` map to esm.sh by default.
  React and React DOM versions follow the semver ranges in `package.json`
  (for example `^19.1.0` maps to React 19.1.0; the default is 18.3.1). Preact
  follows its range too (default 10.29.8). Use `cdn`, `importMap` or
  `resolveBare` to change or replace that mapping. Vanilla projects need no
  network.

Options for `compilePreview` and `mountPreview`:

| Option | Default | Purpose |
| --- | --- | --- |
| `entry` | auto | HTML entry path. |
| `jsxImportSource` | auto | JSX runtime package. Detected from tsconfig and package.json. |
| `cdn` | `https://esm.sh` | Base URL for bare package imports. |
| `importMap` | `{}` | Extra bare-specifier to URL mappings. Wins over other resolvers. |
| `resolveBare` | none | Callback `(specifier, importer) => url`. |
| `mockFs` | `{}` | Initial files for the in-memory filesystem. |
| `title` | none | Replace (or add) the document title. |
| `commands` | `{}` | `mountPreview` only. Handlers for `invoke(command, args)`. |
| `sandbox` | scripts, same-origin, forms, modals, popups, downloads | Iframe sandbox attribute, or `false` to omit it. |
| `iframeTitle` | `Tauri app preview` | Title for the generated iframe. |

`mountPreview` returns `{ iframe, build, reload, setCommands, destroy }`.
`destroy()` removes the iframe if the library created it and revokes all blob
URLs. The preview uses one host at a time on the parent window, so use one
active preview per page (or call `setCommands` before mounting another).

### Tauri shim

The preview HTML installs the shim before any app module runs:

- `window.__TAURI_INTERNALS__` with `invoke`, `transformCallback`,
  `unregisterCallback`, `convertFileSrc`, `metadata` and `plugins`.
- `window.isTauri = true`. `window.__TAURI__` is not defined; use module imports.
- `invoke(cmd, args)` first calls your host `commands[cmd](args)`. If the host
  does not handle the command, the built-in mocks handle it. Built-ins can be
  overridden by adding the same command name to `commands`.
- Unknown commands reject with a clear error that names the missing handler.

The following modules are replaced automatically:

| Import specifier | Provided API |
| --- | --- |
| `@tauri-apps/api/core` | `invoke`, `convertFileSrc`, `transformCallback`, `Channel`, `Resource`, `PluginListener`, `isTauri`, permission helpers |
| `@tauri-apps/api/event` | `listen`, `once`, `emit`, `emitTo`, `TauriEvent` |
| `@tauri-apps/api/path` | path helpers and directory helpers, `BaseDirectory` |
| `@tauri-apps/plugin-opener` | `openUrl`, `openPath`, `revealItemInDir` |
| `@tauri-apps/plugin-dialog` | `open`, `save`, `message`, `ask`, `confirm` |
| `@tauri-apps/plugin-clipboard-manager` | `writeText`, `readText`, `writeHtml`, `writeSecret`, `clear`; image functions reject |
| `@tauri-apps/plugin-fs` | text/binary read and write, `exists`, `mkdir`, `readDir`, `remove`, `rename`, `copyFile`, `stat`, `size`, `truncate`, `readTextFileLines`; `FileHandle` and `watch` reject |

Built-in browser behavior:

- **Events:** in-page event bus. The `plugin:event|*` commands also work when
  called directly.
- **Dialog:** `message` uses `alert()` and returns the OK/Yes label that the
  plugin API expects. `open` and `save` return `null`.
- **Clipboard:** keeps an in-memory copy and tries `navigator.clipboard.writeText`.
- **Opener:** `openUrl` uses `window.open`; path commands log and resolve.
- **Filesystem:** in-memory only. No OPFS or real disk access. Paths use
  `BaseDirectory` prefixes such as `/app/data` (AppData) and `/app/config`
  (AppConfig), or plain paths. Seed files with `mockFs`, for example
  `{ 'notes.txt': 'hello' }` or `{ '/app/data/notes.txt': 'hello' }`.

These are preview mocks. They do not change the real Tauri app. The Rust
backend does not run in the browser.

## Project generation

`createTauriProject(options)` returns:

~~~ts
{
  name,        // slug, e.g. "my-app"
  productName, // e.g. "My App"
  identifier,  // e.g. "com.example.myapp"
  version,
  framework,
  files,       // Map<string, string | Uint8Array>
}
~~~

Generated files:

- `package.json`, `index.html`, `tsconfig.json`, `vite.config.ts`, `src/*`
- `src-tauri/Cargo.toml`, `build.rs`, `src/main.rs`, `src/lib.rs` with a
  `greet` command and `tauri-plugin-opener`
- `src-tauri/tauri.conf.json` (v2 schema), `src-tauri/capabilities/default.json`
- `src-tauri/icons/` with PNG, ICO, ICNS and a 1024px `app-icon.png` source icon
  generated in pure TypeScript, plus Android icons from `tauri icon` in CI
- `.github/workflows/build.yml` with desktop and Android jobs
- `.gitignore`, `README.md`

Useful options: `productName`, `identifier`, `version`, `description`,
`author`, `framework` (`vanilla`, `react` or `preact`), `window`, `android`
(add or omit the Android job, default true), `includeWorkflow`, `icon`
(`{ color, accent }` or `false`), and `files` to add or override files.

Plain file records work too:

~~~ts
const project = createTauriProject({ name: 'my-app' });
project.files.set('src/extra.ts', 'export const answer = 42;');
~~~

## Export and publish

- `exportProjectZip(projectOrFiles)` returns ZIP bytes.
- `downloadProjectZip(projectOrFiles, filename?)` triggers a browser download.
- `publishProject(projectOrFiles, options)` commits all files in one commit with
  the GitHub Git Data API. It creates the repository when missing (`createRepo`
  defaults to true, `private` defaults to false), or commits to an existing
  repository and branch. Text and binary files are uploaded as base64 blobs.
- `triggerWorkflow({ token, owner, repo, ref?, workflow?, inputs? })` calls
  `workflow_dispatch`. The ref defaults to the repository's default branch. It
  waits up to `timeoutMs` (default 20 s) for the run to appear and returns its
  URL. Set `waitForRun: false` to return right after dispatch.
- `getWorkflowRun({ token, owner, repo, runId })` reads the run status.
- `getAuthenticatedUser({ token })` returns the token owner's login.

Options accept `apiUrl` (for GitHub Enterprise) and a custom `fetch`. Tokens
are sent only in the `Authorization` header and are never stored by the
library. For fine-grained tokens, grant **Contents: read and write** and
**Actions: read and write** on the target repository. The workflow also needs
**Read and write** workflow permissions so `tauri-action` can create a release.

Errors throw `GitHubApiError` with `status` and the GitHub error message.

## Desktop and Android builds on GitHub Actions

The generated workflow runs on manual dispatch, pushes to `release`, and `v*`
tags.

- **Desktop job** (matrix: macOS Apple Silicon, macOS Intel, Ubuntu 22.04,
  Windows): installs Node LTS and Rust with macOS targets, installs the Linux
  WebKit/GTK dependencies, runs `npm install`, then uses
  `tauri-apps/tauri-action@v1` to build the installers and create a draft
  release tagged `app-v<version>`. Set the version in
  `src-tauri/tauri.conf.json` before a release. The job has
  `contents: write` permission.
- **Android job** (Ubuntu): installs Node LTS, Rust with the four Android
  targets, Java 21 (`actions/setup-java@v5`), the Android SDK
  (`android-actions/setup-android@v4`) and NDK r27d, runs
  `tauri android init --ci`, generates Android icons with
  `tauri icon src-tauri/icons/app-icon.png`, builds with
  `tauri android build --debug --apk --target aarch64`, and uploads the APK as
  the `android-apk` workflow artifact with `actions/upload-artifact@v7`.

The Android APK is a **debug** build. It is signed with the Android debug key,
so it installs on a device right away. For Google Play, add a release signing
key and build without `--debug` (use `--apk` or `--aab`). Keep keys out of the
browser and in GitHub secrets.

To build locally:

~~~bash
npm install
npm run tauri dev
npm run tauri build

# Android (Java 17+, Android SDK, NDK, Rust Android targets)
npm run android:init
npm run tauri icon src-tauri/icons/app-icon.png
npm run android:build
~~~

## Limitations

- The browser preview only runs the web frontend. Rust commands are mocked, not
  compiled or executed.
- There is no in-browser native compiler, linker, SDK or bundler. Native
  installers and APKs come from GitHub Actions (or a local Tauri CLI).
- React and Preact previews load packages from esm.sh unless you supply your
  own URLs.
- The shim covers common APIs listed above. Other `@tauri-apps/api/*` or plugin
  modules fall through to esm.sh and call `window.__TAURI_INTERNALS__.invoke`;
  unimplemented plugin commands reject until you mock them in `commands`.
- The preview iframe allows scripts and same-origin by default so the app can
  reach the host handlers. Only preview code you trust.
- Preview blob URLs and the in-memory filesystem are per build and are
  discarded on `destroy()` or reload.

## Home page

The project home page lives in `docs/` and is served by GitHub Pages at
https://spuds0588.github.io/tauri-frontend-compiler/ . It includes a live
in-browser preview demo and project ZIP download. Rebuild it with:

~~~bash
npm run build:site
~~~

## Development

- `npm test` runs 37 unit tests (project generation, icons, ZIP, preview
  compilation, shim runtime in a VM, GitHub API with a mock server).
- `npm run typecheck` checks TypeScript.
- `npm run build` writes `dist/`.
- `npm run build:site` bundles the home page script into `docs/assets/site.js`.

Browser preview was checked in headless Chrome for the three generated
templates, official `create-tauri-app` React 19 and vanilla projects (source
and built `dist/`), and a kitchen-sink app that covers host commands, events,
dialogs, opener overrides, clipboard, filesystem mocks, paths, dynamic imports,
cycles, JSON and `?raw` imports, local assets, CSS, inline modules and classic
scripts.

Real builds are checked too: an exported project was built locally with
`npm run tauri build` on Linux, and the generated workflow was run in GitHub
Actions for desktop (macOS, Windows, Linux) and Android.
