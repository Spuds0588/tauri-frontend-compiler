# tauri-frontend-compiler

Home page and live demo: https://spuds0588.github.io/tauri-frontend-compiler/

A browser-only TypeScript library for Tauri v2 projects. Use it inside a
browser IDE to create, preview and export a Tauri app. One page can do the
whole frontend workflow:

- **Create** a complete Tauri v2 project in memory. It includes a Vite
  frontend (vanilla, React or Preact), a Rust backend, `tauri.conf.json`,
  generated desktop icons, README and a GitHub Actions workflow.
- **Preview** the frontend in an iframe. TypeScript and JSX compile in the
  browser. `invoke()` calls go to mock command handlers, and common Tauri APIs
  have in-memory browser equivalents.
- **Export** the project as a ZIP or download it directly.
- **Publish** the project to a GitHub repository with a token you keep in
  memory.
- **Build** real desktop installers and an Android APK on GitHub Actions.
  Trigger the workflow and get the run URL. The desktop job creates a draft
  release with Windows, macOS and Linux installers. The Android job uploads a
  debug APK artifact.

## Where builds run

The browser does the frontend work. It does not make native installers.

| Task | Runs in | Notes |
| --- | --- | --- |
| Project creation, icons, ZIP | Browser | Pure TypeScript. No server. |
| Frontend preview | Browser | iframe, Tauri shim, mocks. No Rust. |
| Windows `.exe` and `.msi` | GitHub Actions (`windows-latest`) | Real Rust and Windows build. |
| macOS `.dmg` and `.app.tar.gz` | GitHub Actions (`macos-latest`) | Real Rust and Xcode tools. |
| Linux `.deb`, `.rpm`, AppImage | GitHub Actions (`ubuntu-22.04`) | Real Rust and WebKit. |
| Android debug APK | GitHub Actions (`ubuntu-latest`) | Real Android SDK and NDK. |

Why not in the browser? A native build needs the Rust toolchain plus the
Windows SDK or Apple Xcode tools. Those are large native programs, and they do
not run in a browser sandbox. Apple packaging and signing need macOS. This
library does not put certificates or keys in the browser. It sends a token
only to the GitHub API when you call the publish functions.

There is no server of its own. The browser only needs `fetch`.

## Requirements

- Node.js 20 or newer, to install and build the package.
- A modern browser with ES modules, blob URLs, import maps and iframes, to
  run the preview and the home page.
- A GitHub account and token for publish and build. The token needs the
  permissions listed in [Publish to GitHub](#4-publish-to-github).
- A local Tauri setup (Rust, and the system libraries for your OS), only if
  you want to build on your own machine.

## Install and build

~~~bash
npm install
npm run build
npm test
npm run typecheck
~~~

The package ships ESM output and type declarations in `dist/`. The package
has no default export. Import the named functions:

~~~ts
import { createTauriProject, mountPreview } from 'tauri-frontend-compiler';
~~~

### Single-file browser bundle

`npm run build` also writes `dist/browser/tauri-frontend-compiler.js`. It
contains the whole library, its dependencies and all exports as one script
with the global name `TauriFrontendCompiler`. The file banner and the
`VERSION` and `COMMIT` exports identify the build.

~~~html
<script src="./tauri-frontend-compiler.js"></script>
<script>
  const compiler = window.TauriFrontendCompiler;
  console.log(compiler.VERSION, compiler.COMMIT);
  const project = compiler.createTauriProject({ name: 'my-app' });
</script>
~~~

The bundle is in `dist/` (included in the npm package) and is available as
the `tauri-frontend-compiler/browser` export path. Copy the one file into an
IDE, notebook or other page that cannot use bare npm imports. It needs no
build step and no server.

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

## Use, step by step

### 1. Create a project

Call `createTauriProject(options)`. All work happens in memory.

~~~ts
const project = createTauriProject({
  name: 'my-app',
  productName: 'My App',
  identifier: 'com.example.myapp',
  version: '1.0.0',
  description: 'A small notes app.',
  author: 'Your Name',
  framework: 'preact',
  window: { title: 'My App', width: 1024, height: 720, resizable: true },
  android: true,
  includeWorkflow: true,
  icon: { color: '#0f766e', accent: '#22c55e' },
});
~~~

It returns:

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

Options:

| Option | Default | Purpose |
| --- | --- | --- |
| `name` | required | Package name. Lowercase letters, digits and hyphens are recommended. It becomes the repository name, the Rust crate name and the ZIP name. |
| `productName` | title-cased `name` | Display name for the window title and installers. |
| `identifier` | `com.example.<name>` | Reverse-DNS application ID. Use letters, digits and underscores, for example `com.example.myapp`. |
| `version` | `0.1.0` | Semantic version, for example `1.2.0`. It is written to `package.json`, `Cargo.toml`, `tauri.conf.json` and the release tag. |
| `description` | `<productName> is a Tauri app.` | Text for `Cargo.toml` and the new GitHub repository. |
| `author` | none | Author text for `Cargo.toml`. |
| `framework` | `vanilla` | `vanilla`, `react` or `preact`. |
| `window` | `{ title: productName, width: 800, height: 600, resizable: true }` | Main window settings. You can also set `minWidth` and `minHeight`. |
| `android` | `true` | Add or omit the Android job in the generated workflow. |
| `includeWorkflow` | `true` | Write `.github/workflows/build.yml`. |
| `icon` | generated | `{ color, accent }` colors for the generated icon, or `false` to skip icons. |
| `files` | none | Extra files or overrides applied after the template files. |

Add or change files after creation. A value is a string (UTF-8 text) or a
`Uint8Array` (binary):

~~~ts
project.files.set('src/extra.ts', 'export const answer = 42;');
project.files.set('public/notes.txt', 'first note');
// Remove a file you do not want:
project.files.delete('src/extra.ts');
~~~

A plain record or `Map` of files works with the preview, ZIP and publish
functions too:

~~~ts
const files = {
  'index.html': '<!doctype html><html><body><div id="app"></div><script type="module" src="/src/main.ts"></script></body></html>',
  'src/main.ts': 'const el = document.querySelector("#app")!; el.textContent = "Hello";',
};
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

Useful helpers also exported by the package:

- `readTauriConfig(projectOrFiles)` reads `src-tauri/tauri.conf.json`. It
  returns `undefined` when the file is missing or invalid.
- `detectJsxImportSource(files)` guesses `react` or `preact` from `tsconfig.json`
  and `package.json`.
- `slugifyName(name)` and `titleCaseName(name)` make a package name and a
  display name.
- Icon helpers: `generateIcons`, `renderIconPixels`, `encodePng`, `encodeIco`,
  `encodeIcns`.

### 2. Preview in the browser

`mountPreview(target, project, options)` compiles the project and shows it in
an iframe. `target` is a container element or an existing `<iframe>`.

~~~ts
const handle = await mountPreview(document.querySelector('#preview')!, project, {
  mockFs: { '/app/data/notes.txt': 'first note' },
  commands: {
    greet: ({ name }) => `Hello, ${String(name)}!`,
    loadNotes: async () => ['first note'],
    failWithError: () => {
      throw new Error('Disk is full');
    },
  },
});

// Change handlers later without a reload.
handle.setCommands({ greet: () => 'Hello again!' });

// Recompile the same project, or a changed one.
await handle.reload(project);

// Remove the iframe and revoke all blob URLs.
handle.destroy();
~~~

Command handlers receive the `args` object from `invoke(command, args)`.
They can return a value or a `Promise`. A thrown error rejects the app's
`invoke()` call with the same message.

`mountPreview` installs the command handlers on the parent window. If the
iframe is sandboxed without `allow-same-origin`, the parent window is not
accessible. The shim then sends `invoke()` calls to the parent with
`postMessage` and a random per-build token. `mountPreview` answers these
messages, so commands work in both modes. When the sandbox has no
`allow-same-origin`, `mountPreview` also switches compiled modules to
`data:` URLs, because an opaque origin cannot load the parent's blob URLs.

~~~ts
// A strict sandbox still supports host commands.
const handle = await mountPreview(container, project, {
  sandbox: 'allow-scripts', // no allow-same-origin
  commands: { greet: ({ name }) => `Hello, ${String(name)}!` },
});
~~~

Custom hosts can use the same bridge. Take `bridgeToken` from the
`compilePreview()` result, put the HTML in a frame, and listen for `message`
events on the host window. Requests have `{ source: 'tauri-preview', type:
'hello' | 'invoke', token }`. Send `{ source: 'tauri-preview-host', type:
'ready', token }` back for `hello`, and `{ source: 'tauri-preview-host',
type: 'result', token, id, ok, value | error }` for `invoke`.

The generated templates call `invoke('greet', { name })`. To try the preview
without a project, use the home page demo or the quick start above.

How the preview handles a project:

- **Entry detection:** `options.entry`, then `index.html`, then
  `src/index.html`, then `<build.frontendDist>/index.html` from
  `src-tauri/tauri.conf.json` (for example `dist/index.html`), then
  `dist/index.html`. If both source and built output exist, the source entry
  wins. To preview built output, pass `entry: 'dist/index.html'`. If no index
  file exists, the error lists the HTML files it found.
- **Code:** TypeScript and JSX are transformed with Sucrase. Plain JavaScript
  passes through unchanged.
- **Modules:** each module becomes a blob URL (or a `data:` URL when
  `moduleUrls: 'data'`). An import map connects synthetic specifiers to those
  URLs, so import cycles work. Imports without an extension resolve to `.ts`,
  `.tsx`, `.js`, `.jsx`, `.mjs`, `.cjs`, `.json` and `.css`, and to index
  files such as `index.ts`.
- **CSS:** CSS files and `<link rel="stylesheet">` tags are injected as
  `<style>` tags. Local `url(...)` references become data URLs.
- **Assets:** HTML media files and asset URLs in JS/TS (for example
  `/assets/logo-abc.svg` in a built bundle) become data URLs. Root-relative
  paths also check `public/` and the entry directory, so previews work for
  both source and built `dist/` output. Asset strings in single, double and
  backtick quotes are handled.
- **Import queries:** `?raw` returns text, `?url` returns a data URL. `json`
  imports work.
- **Packages:** bare imports such as `react`, `react-dom/client`,
  `react/jsx-runtime`, `preact`, `preact/hooks` and `preact/jsx-runtime` map
  to esm.sh by default. React and React DOM versions follow the semver ranges
  in `package.json` (for example `^19.1.0` maps to React 19.1.0; the default
  is 18.3.1). Preact follows its range too (default 10.29.8). Use `cdn`,
  `importMap` or `resolveBare` to change or replace that mapping. Vanilla
  projects need no network.

Options for `compilePreview` and `mountPreview`:

| Option | Default | Purpose |
| --- | --- | --- |
| `entry` | auto | HTML entry path. |
| `jsxImportSource` | auto | JSX runtime package. Detected from tsconfig and package.json. |
| `cdn` | `https://esm.sh` | Base URL for bare package imports. |
| `importMap` | `{}` | Extra bare-specifier to URL mappings. Wins over other resolvers. |
| `resolveBare` | none | Callback `(specifier, importer) => url`. Return `null` or `undefined` to use the default mapping. |
| `mockFs` | `{}` | Initial files for the in-memory filesystem. |
| `title` | none | Replace (or add) the document title. |
| `commands` | `{}` | `mountPreview` only. Handlers for `invoke(command, args)`. |
| `sandbox` | scripts, same-origin, forms, modals, popups, downloads | Iframe sandbox attribute, or `false` to omit it. Without `allow-same-origin`, module URLs become data URLs and commands use the postMessage bridge. |
| `iframeTitle` | `Tauri app preview` | Title for the generated iframe. |
| `moduleUrls` | `blob` | `blob` or `data`. `mountPreview` selects `data` when the sandbox has no `allow-same-origin`. |
| `throwOnError` | `false` | Reject with `PreviewCompileError` when `errors` is not empty. The error has an `errors` array. |

Use a custom package source or offline URLs:

~~~ts
const handle = await mountPreview(container, project, {
  cdn: 'https://cdn.example.com/npm',
  importMap: {
    react: '/vendor/react.js',
    'react-dom/client': '/vendor/react-dom-client.js',
  },
  resolveBare: (specifier) =>
    specifier === 'my-ui-kit' ? '/vendor/my-ui-kit.js' : null,
});
~~~

Use a custom minimal import map for a React app that must not call esm.sh.
`importMap` entries win over the default resolver:

~~~ts
const handle = await mountPreview(container, reactProject, {
  importMap: {
    react: 'https://esm.sh/react@19.1.0',
    'react-dom/client': 'https://esm.sh/react-dom@19.1.0/client',
    'react/jsx-runtime': 'https://esm.sh/react@19.1.0/jsx-runtime',
  },
});
~~~

Other entry points:

- `compilePreview(files, options)` does not need a DOM. It returns
  `{ html, entry, modules, importMap, warnings, errors, bridgeToken,
  revoke() }`. `warnings` holds non-fatal notes. `errors` holds compile
  errors; the affected module throws when the preview imports it. Pass
  `throwOnError: true` to reject with `PreviewCompileError` instead. Call
  `revoke()` when you are done with the blob URLs. Use it in tests or in a
  web worker.
- `createPreviewUrl(files, options)` returns `{ url, build, setCommands,
  revoke }` for a new tab. Open `url` with `window.open(url, '_blank')` and
  keep the opener window. The shim finds host handlers on the opener window,
  or uses the postMessage bridge if direct access is blocked. Call
  `revoke()` when the tab is closed.
- `createInlineShimScript(options)` and `SHIM_MODULES` are exported if you
  build your own preview page.

`mountPreview` returns `{ iframe, build, reload, setCommands, destroy }`.
`destroy()` removes the iframe if the library created it and revokes all blob
URLs. The preview uses one host at a time on the parent window, so use one
active preview per page. To replace a preview, call `destroy()` first, or
call `setCommands` before you mount another one.

Notes:

- The iframe points to the compiled HTML and its modules through blob URLs
  or data URLs. The shim runs before any app module.
- Set `sandbox: false` only for trusted code. The default sandbox allows
  scripts and same-origin. A sandbox with only `allow-scripts` still reaches
  host command handlers through the postMessage bridge.
- `reload()` revokes the old build and compiles again. It keeps earlier
  command handlers and merges new options. If compilation fails with
  `throwOnError: true`, the old preview stays in place.

### 3. Export the ZIP

~~~ts
// Get the bytes to save or upload.
const zipBytes = exportProjectZip(project, { compressLevel: 9 });

// Or start a browser download.
downloadProjectZip(project);                 // my-app.zip
downloadProjectZip(project, 'release.zip');  // release.zip

// A plain file set also works.
downloadProjectZip(files, 'my-files.zip');
~~~

`exportProjectZip` returns a standard ZIP (`Uint8Array`) with files sorted by
path. `compressLevel` is 0 (no compression) to 9 (best). The default is 6.
`downloadProjectZip` needs a DOM. Both functions accept a `TauriProject`, a
`Map`, or a plain object of files.

### 4. Publish to GitHub

`publishProject(projectOrFiles, options)` commits all files in one commit. It
uses the GitHub Git Data API, so text and binary files go up atomically as
base64 blobs. It creates the repository when it does not exist.

~~~ts
const published = await publishProject(project, {
  token: githubToken,
  owner: 'my-github-name',      // optional; defaults to the token owner
  repo: 'my-app',               // optional; defaults to project.name
  branch: 'main',               // optional; defaults to the repo default branch
  message: 'Add my app',        // optional commit message
  description: 'My Tauri app',  // used only when the repo is created
  private: false,               // visibility for a new repo; default false
  createRepo: true,             // default true
});

console.log(published);
// {
//   owner, repo, branch, commitSha, commitUrl,
//   created,  // true when the repository was new
//   files,    // number of committed files
// }
~~~

Behavior:

- Missing repository: creates it (public by default, no auto-init), then
  commits the files as the first commit on `main`. `owner` can be a personal
  account or an organization. The function reads the token's login (unless
  you pass `login`) and uses `/user/repos` when `owner` matches that login, or
  `/orgs/{owner}/repos` otherwise.
- Existing repository, existing branch: adds a commit on top of the branch
  head and keeps the other files in the repository.
- Existing repository, new branch: creates the branch from the default
  branch head and commits the files there.
- Files with the same path are replaced. Files not in your project are kept
  on an existing branch.
- `createRepo: false` throws a `GitHubApiError` with status 404 when the
  repository is missing.
- Other errors throw `GitHubApiError` with `status` (0 for network errors),
  `method`, `path` and the GitHub error message.

Options also accept `apiUrl` (for GitHub Enterprise, default
`https://api.github.com`), `login` (the token user's login, to skip the
lookup when creating a repository) and a custom `fetch`:

~~~ts
const published = await publishProject(project, {
  token,
  apiUrl: 'https://github.example.com/api/v3',
  fetch: myFetch,
});
~~~

Token permissions:

- Tokens are sent only in the `Authorization` header. The library never
  stores them. Read the token from a password field and keep it in memory.
- Classic token: enable `repo` and `workflow`. The `workflow` scope is
  needed to commit `.github/workflows/build.yml`.
- Fine-grained token on an existing repository: grant **Contents: read and
  write**, **Actions: read and write** and **Workflows: read and write**.
  To create a new repository, also grant **Administration: read and write**,
  or use a classic token.
- The repository must allow Actions. After the first publish, open
  **Settings > Actions > General > Workflow permissions** and select
  **Read and write permissions** if release creation fails with a permission
  error. The generated workflow also asks for `contents: write`, but the
  repository default can block it.

### 5. Start a build

`triggerWorkflow(options)` dispatches the workflow and, by default, waits up
to 20 seconds for the run to appear. It returns the run URL.

~~~ts
const build = await triggerWorkflow({
  token: githubToken,
  owner: published.owner,
  repo: published.repo,
  ref: published.branch,   // optional; defaults to the repo default branch
  workflow: 'build.yml',   // optional; file name or workflow ID
  inputs: {},              // optional workflow inputs
});

console.log(build);
// { workflow, ref, run, runUrl }
// run: { id, status, conclusion, htmlUrl, createdAt } or null
~~~

- To return right after dispatch, set `waitForRun: false`.
- To change the wait, set `timeoutMs` (default 20000) and `intervalMs`
  (default 1500).
- The workflow also runs on a push to `release` and on `v*` tags.

Check a run later:

~~~ts
const run = await getWorkflowRun({
  token: githubToken,
  owner: published.owner,
  repo: published.repo,
  runId: build.run!.id,
});
console.log(run.status, run.conclusion); // e.g. "completed", "success"
~~~

Other helpers: `getAuthenticatedUser({ token })` returns `{ login, id }`.

### 6. Get the installers

Open `build.runUrl` to watch the run. When it finishes:

- **Desktop installers** are in a **draft release** with tag
  `app-v<version>` and name `<productName> v<version>`. Open the repository
  **Releases** page, check the files, then publish the draft. Files per
  platform:
  - Windows: NSIS installer (`*-setup.exe`) and MSI (`*.msi`).
  - macOS: disk image (`*.dmg`) and app archive (`*.app.tar.gz`), for Apple
    Silicon and Intel.
  - Linux: `.deb`, `.rpm` and `.AppImage`.
- **Android APK** is a workflow artifact. Open the run page, scroll to
  **Artifacts**, and download `android-apk`. The file inside is the debug APK
  (`app-universal-debug.apk` in the tested build), built under
  `src-tauri/gen/android/app/build/outputs/apk/`.

The desktop job sets `releaseDraft: true`, so the release is not public until
you publish it from GitHub. Set the version in `src-tauri/tauri.conf.json`
before a release. The template version is used for the tag.

The Android APK is a **debug** build. It is signed with the Android debug key,
so it installs on a device right away. For Google Play, add a release signing
key and build without `--debug` (use `--apk` or `--aab`). Keep keys out of the
browser and in GitHub secrets.

## Preview mocks

The preview HTML installs the shim before any app module runs:

- `window.__TAURI_INTERNALS__` with `invoke`, `transformCallback`,
  `unregisterCallback`, `convertFileSrc`, `metadata` and `plugins`.
- `window.isTauri = true`. `window.__TAURI__` is not defined; use module
  imports.
- `invoke(cmd, args)` first calls your host `commands[cmd](args)`. If the host
  does not handle the command, the built-in mocks handle it. Add the same
  command name to `commands` to override a built-in mock.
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
- **Clipboard:** keeps an in-memory copy and tries
  `navigator.clipboard.writeText`.
- **Opener:** `openUrl` uses `window.open`; path commands log and resolve.
- **Filesystem:** in-memory only. No OPFS or real disk access. Paths use
  `BaseDirectory` prefixes such as `/app/data` (AppData) and `/app/config`
  (AppConfig), or plain paths. Seed files with `mockFs`, for example
  `{ 'notes.txt': 'hello' }` or `{ '/app/data/notes.txt': 'hello' }`.
- **Paths:** joins, resolves and returns standard folders such as the app data
  and app config directories.

These are preview mocks. They do not change the real Tauri app. The Rust
backend does not run in the browser.

## Desktop and Android builds on GitHub Actions

The generated workflow runs on manual dispatch, pushes to `release`, and `v*`
tags. It has two jobs.

Desktop job (matrix: macOS Apple Silicon, macOS Intel, Ubuntu 22.04, Windows):

- Installs Node LTS and Rust with macOS targets, installs the Linux
  WebKit/GTK dependencies (`libwebkit2gtk-4.1-dev`, `libappindicator3-dev`,
  `librsvg2-dev`, `patchelf`, `xdg-utils`), runs `npm install`, then uses
  `tauri-apps/tauri-action@v1` to build the installers and create a draft
  release tagged `app-v<version>`.
- The job has `contents: write` permission and uses
  `actions/checkout@v7`, `actions/setup-node@v6`,
  `dtolnay/rust-toolchain@stable` and `swatinem/rust-cache@v2`.
- `fail-fast: false`, so one platform failure does not stop the others.

Android job (Ubuntu):

- Installs Node LTS, Rust with the four Android targets, Java 21
  (`actions/setup-java@v5`), the Android SDK
  (`android-actions/setup-android@v4`) and NDK r27d
  (`nttld/setup-ndk@v1`).
- Runs `tauri android init --ci`, generates Android icons with
  `tauri icon src-tauri/icons/app-icon.png`, builds with
  `tauri android build --debug --apk --target aarch64`, and uploads the APK as
  the `android-apk` workflow artifact with `actions/upload-artifact@v7`.

Use `createWorkflowYaml({ android, productName, nodeVersion })` to make the
workflow text yourself. `android: false` leaves out the Android job. The
default Node version is `lts/*`.

### Build on your own machine

The exported project is a normal Tauri v2 project. Unzip it and build locally:

~~~bash
npm install
npm run tauri dev
npm run tauri build

# Android (Java 17+, Android SDK, NDK, Rust Android targets)
npm run android:init
npm run tauri icon src-tauri/icons/app-icon.png
npm run android:build
~~~

Local builds need Rust and the Tauri system dependencies for your OS. A
Windows installer must be built on Windows. A macOS app must be built on
macOS. Linux and Android builds run on Linux.

## API summary

| Function | Use |
| --- | --- |
| `createTauriProject(options)` | Make a project in memory. |
| `compilePreview(files, options)` | Compile a preview without a DOM. |
| `mountPreview(target, files, options)` | Compile and show a preview in an iframe. |
| `createPreviewUrl(files, options)` | Compile a preview into a blob URL for a new tab. |
| `createInlineShimScript(options)` | Get the shim script text. |
| `PreviewCompileError` | Error class thrown when `throwOnError` is true. It has an `errors` array. |
| `VERSION`, `COMMIT` | Version and git commit of the library build. |
| `exportProjectZip(files, options)` | Return ZIP bytes. |
| `downloadProjectZip(files, filename?)` | Start a ZIP download. |
| `publishProject(files, options)` | Commit files to GitHub. |
| `triggerWorkflow(options)` | Start a workflow run. |
| `getWorkflowRun(options)` | Read a workflow run. |
| `getAuthenticatedUser(options)` | Get the token owner's login. |
| `createWorkflowYaml(options)` | Make workflow YAML text. |
| `readTauriConfig(files)` | Read `tauri.conf.json`. |
| `detectJsxImportSource(files)` | Guess the JSX package. |
| `slugifyName(name)`, `titleCaseName(name)` | Name helpers. |
| `generateIcons(options)`, `renderIconPixels`, `encodePng`, `encodeIco`, `encodeIcns` | Icon helpers. |
| `FRAMEWORKS` | `['vanilla', 'react', 'preact']`. |
| File helpers: `toBytes`, `toText`, `toFileMap`, `isTauriProject`, `normalizeProjectPath`, `resolveRelativePath`, `mimeTypeForPath`, `encodeText`, `decodeText`, `bytesToBase64`, `base64ToBytes`, `bytesToDataUrl` | Work with file maps and bytes. |

All public functions and types have TypeScript declarations in `dist/`.

## Limitations and security

- The browser preview only runs the web frontend. Rust commands are mocked,
  not compiled or executed.
- There is no in-browser native compiler, linker, SDK or bundler. Native
  installers and APKs come from GitHub Actions (or a local Tauri CLI).
- React and Preact previews load packages from esm.sh unless you supply your
  own URLs.
- The shim covers the common APIs listed above. Other `@tauri-apps/api/*` or
  plugin modules fall through to esm.sh and call
  `window.__TAURI_INTERNALS__.invoke`; unimplemented plugin commands reject
  until you mock them in `commands`.
- The preview iframe allows scripts and same-origin by default. It can also
  run with `sandbox: 'allow-scripts'`; modules then use data URLs and commands
  use the postMessage bridge. Only preview code you trust.
- Preview module URLs and the in-memory filesystem are per build and are
  discarded on `destroy()` or reload.
- Never put tokens, certificate files or signing keys in project files or the
  browser. Keep them in memory for the API call, or in GitHub secrets for the
  workflow.
- Publishing creates a public repository by default. Set `private: true` to
  make a new repository private.

## Troubleshooting

- **"Could not find index.html"**: the project has no entry file at a known
  path. Pass `entry` with one of the HTML files named in the error.
- **Preview is blank with React or Preact**: check the network access to
  esm.sh, or supply `importMap` with URLs your page can reach. Check
  `handle.build.errors` for compile errors and unresolved imports. Use
  `throwOnError: true` to catch them as a rejected promise.
- **Commands do not run in a custom sandboxed iframe**: use `mountPreview` so
  the postMessage bridge is installed. If you host the preview HTML yourself,
  answer the bridge messages described in [Preview in the browser](#2-preview-in-the-browser),
  or pass `moduleUrls: 'data'` and use direct same-origin access.
- **"No preview handler for command ..."**: add a function with that command
  name to `commands`, or call `handle.setCommands()`.
- **Preview shows the old built bundle**: pass `entry: 'dist/index.html'`,
  or make sure `index.html` exists for the source entry.
- **GitHub 403 "Resource not accessible by integration"** during the desktop
  job: open **Settings > Actions > General > Workflow permissions** and allow
  read and write permissions, then run the workflow again.
- **GitHub 403 when publishing a workflow file**: the token lacks the
  `workflow` scope (classic) or **Workflows** permission (fine-grained).
- **GitHub 403 "Must have admin rights to Repository"** on a delete or admin
  call: the token lacks the needed admin permission. This library does not
  delete repositories.
- **Run URL is missing**: GitHub can take a few seconds to list a new run.
  Call `triggerWorkflow` again, or read runs on the repository's Actions page.
- **A macOS job stays queued and then cancels**: GitHub hosted macOS runners
  can be short on capacity. Run the workflow again. A fresh run often starts
  at once. This is not a workflow error.

## Home page

The project home page lives in `docs/` and is served by GitHub Pages at
https://spuds0588.github.io/tauri-frontend-compiler/ . It has a live
in-browser preview demo for vanilla, React and Preact, and a project ZIP
download. Rebuild it with:

~~~bash
npm run build:site
~~~

`site/main.js` is the source. `npm run build:site` runs `npm run build` and
bundles the home page script into `docs/assets/site.js`.

## Development

- `npm test` runs 43 unit tests (project generation, icons, ZIP, preview
  compilation, shim runtime in a VM, GitHub API with a mock server).
- `npm run typecheck` checks TypeScript.
- `npm run build` writes `dist/`, including the single-file browser bundle at
  `dist/browser/tauri-frontend-compiler.js`.
- `npm run build:site` bundles the home page script into `docs/assets/site.js`.

Browser preview was checked in headless Chrome for the three generated
templates, official `create-tauri-app` React 19 and vanilla projects (source
and built `dist/`), and a kitchen-sink app that covers host commands, events,
dialogs, opener overrides, clipboard, filesystem mocks, paths, dynamic imports,
cycles, JSON and `?raw` imports, local assets, CSS, inline modules and classic
scripts. The single-file browser bundle and a sandboxed iframe
(`sandbox: 'allow-scripts'`) were checked too: modules used data URLs and host
commands worked through the postMessage bridge.

Real builds are checked too: an exported project was built locally with
`npm run tauri build` on Linux for the React and Preact templates, and the
generated workflow was run in GitHub Actions for desktop (Windows, Linux,
macOS Apple Silicon) and Android. The Intel macOS job was cancelled by GitHub
while queued when macOS runner capacity was low.

License: MIT. See `LICENSE`.
