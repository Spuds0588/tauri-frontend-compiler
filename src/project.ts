import { isTauriProject, toFileMap, toText } from './files.js';
import { generateIcons } from './icons.js';
import { frontendTemplate } from './templates.js';
import type {
  CreateTauriProjectOptions,
  Framework,
  TauriConfig,
  TauriProject,
  WindowOptions,
} from './types.js';
import { createWorkflowYaml } from './workflow.js';

const IDENTIFIER_PATTERN = /^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/;
const VERSION_PATTERN = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

/** Convert a package name to a lowercase hyphenated slug. */
export function slugifyName(name: string): string {
  let slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
  if (!slug) slug = 'tauri-app';
  if (/^[0-9]/.test(slug)) slug = `app-${slug}`;
  return slug;
}

/** Turn `my-app` into `My App`. */
export function titleCaseName(name: string): string {
  return name
    .trim()
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ') || 'Tauri App';
}

function validateProductName(productName: string): void {
  if (!productName) throw new Error('productName must not be empty.');
  if (/[\\/:*?"<>|]/.test(productName)) {
    throw new Error(`Invalid productName "${productName}". It must not contain \\ / : * ? " < > |.`);
  }
}

function readmeFor(options: {
  name: string;
  productName: string;
  framework: Framework;
  android: boolean;
}): string {
  const { productName, framework, android } = options;
  const androidSection = android
    ? `
## Android

Android builds need Java 17+, the Android SDK, the Android NDK and the Rust Android targets.
They are preinstalled on GitHub Actions runners, except for the setup steps in the workflow.

~~~bash
npm install
npm run android:init
npm run tauri icon src-tauri/icons/app-icon.png
npm run tauri android build -- --debug --apk --target aarch64
~~~

The APK is written to \`src-tauri/gen/android/app/build/outputs/apk/\`.
A debug APK is signed with the debug key, so you can install it on a device.
For the Play Store, configure a release signing key and build with \`--apk\` or \`--aab\` without \`--debug\`.

## GitHub Actions builds

The workflow in \`.github/workflows/build.yml\` runs on manual dispatch, on pushes to
the \`release\` branch, and on \`v*\` tags.

- Desktop job: builds Windows, macOS (Apple Silicon and Intel) and Linux installers,
  then creates a draft GitHub release with the bundles.
- Android job${android ? '' : ' (not included in this project)'}: builds an Android debug APK and uploads it as the \`android-apk\` workflow artifact.

To publish the project, push it to a GitHub repository, open the **Actions** tab,
select **Build Tauri app**, and run the workflow. Set the workflow permissions to
**Read and write** under **Settings > Actions > General** so the desktop job can create a release.
`
    : '';
  return `# ${productName}

A desktop and Android app built with [Tauri v2](https://v2.tauri.app/) and a ${framework} frontend.

## Project layout

- \`src/\` - frontend source. The UI calls the Rust command \`greet\`.
- \`src-tauri/\` - Rust backend, Tauri configuration and app icons.
- \`src-tauri/src/lib.rs\` - Rust commands and app setup. Add commands here and register them in \`invoke_handler\`.
- \`.github/workflows/build.yml\` - cloud builds for desktop installers and Android.

## Local development

Install [Node.js](https://nodejs.org/) 20.19+ and [Rust](https://rustup.rs/), then run:

~~~bash
npm install
npm run tauri dev
~~~

Build the desktop app for your current platform:

~~~bash
npm run tauri build
~~~

The installers are written to \`src-tauri/target/release/bundle/\`.
On Linux, install the Tauri system dependencies first (\`libwebkit2gtk-4.1-dev\`,
\`libappindicator3-dev\`, \`librsvg2-dev\`, \`patchelf\`).
${androidSection}`;
}

function tauriConfigFor(options: {
  productName: string;
  version: string;
  identifier: string;
  window: WindowOptions;
}): TauriConfig {
  const { productName, version, identifier, window } = options;
  const windowConfig: Partial<WindowOptions> & { label: string } = {
    label: 'main',
    title: window.title,
    width: window.width,
    height: window.height,
    resizable: window.resizable,
  };
  if (window.minWidth !== undefined) windowConfig.minWidth = window.minWidth;
  if (window.minHeight !== undefined) windowConfig.minHeight = window.minHeight;
  return {
    $schema: 'https://schema.tauri.app/config/2',
    productName,
    version,
    identifier,
    build: {
      beforeDevCommand: 'npm run dev',
      devUrl: 'http://localhost:1420',
      beforeBuildCommand: 'npm run build',
      frontendDist: '../dist',
    },
    app: {
      windows: [windowConfig],
      security: { csp: null },
    },
    bundle: {
      active: true,
      targets: 'all',
      icon: [
        'icons/32x32.png',
        'icons/128x128.png',
        'icons/128x128@2x.png',
        'icons/icon.icns',
        'icons/icon.ico',
      ],
    },
  } as TauriConfig;
}

function cargoTomlFor(options: {
  name: string;
  version: string;
  description: string;
  author?: string;
}): string {
  const libName = `${options.name.replace(/-/g, '_')}_lib`;
  const lines = [
    '[package]',
    `name = ${JSON.stringify(options.name)}`,
    `version = ${JSON.stringify(options.version)}`,
    `description = ${JSON.stringify(options.description)}`,
  ];
  if (options.author) lines.push(`authors = [${JSON.stringify(options.author)}]`);
  lines.push(
    'edition = "2021"',
    '',
    '[lib]',
    `name = ${JSON.stringify(libName)}`,
    'crate-type = ["staticlib", "cdylib", "rlib"]',
    '',
    '[build-dependencies]',
    'tauri-build = { version = "2", features = [] }',
    '',
    '[dependencies]',
    'tauri = { version = "2", features = [] }',
    'tauri-plugin-opener = "2"',
    'serde = { version = "1", features = ["derive"] }',
    'serde_json = "1"',
    '',
  );
  return lines.join('\n');
}

const RUST_MAIN = `// Prevents an extra console window on Windows in release builds.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    app_lib::run();
}
`;

const RUST_LIB = `#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {name}! You've been greeted from Rust!")
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![greet])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
`;

function rustMainFor(libName: string): string {
  return RUST_MAIN.replace('app_lib::run()', `${libName}::run()`);
}

const PROJECT_GITIGNORE = `node_modules
dist
dist-ssr
*.local
.DS_Store

# Tauri
src-tauri/target
src-tauri/gen/schemas
`;

/**
 * Create a complete Tauri v2 project in memory: frontend template, Rust backend,
 * Tauri config, generated icons, GitHub Actions workflow and README.
 */
export function createTauriProject(options: CreateTauriProjectOptions): TauriProject {
  if (!options || typeof options.name !== 'string' || options.name.trim() === '') {
    throw new Error('createTauriProject requires a non-empty name.');
  }
  const framework: Framework = options.framework ?? 'vanilla';
  if (framework !== 'vanilla' && framework !== 'react' && framework !== 'preact') {
    throw new Error(`Unknown framework "${String(framework)}". Use "vanilla", "react" or "preact".`);
  }
  const name = slugifyName(options.name);
  const productName = (options.productName ?? titleCaseName(options.name)).trim();
  validateProductName(productName);
  const identifier = options.identifier ?? `com.example.${name.replace(/-/g, '')}`;
  if (!IDENTIFIER_PATTERN.test(identifier)) {
    throw new Error(
      `Invalid identifier "${identifier}". Use a reverse-DNS identifier such as "com.example.myapp" with letters, digits and underscores.`,
    );
  }
  const version = options.version ?? '0.1.0';
  if (!VERSION_PATTERN.test(version)) {
    throw new Error(`Invalid version "${version}". Use a semantic version such as "1.0.0".`);
  }
  const windowOptions: WindowOptions = {
    title: productName,
    width: 800,
    height: 600,
    resizable: true,
    ...options.window,
  };
  const android = options.android ?? true;
  const includeWorkflow = options.includeWorkflow ?? true;
  const description = options.description ?? `${productName} is a Tauri app.`;

  const files = new Map<string, string | Uint8Array>();
  for (const [path, content] of Object.entries(
    frontendTemplate(framework, { title: productName, name, version }),
  )) {
    files.set(path, content);
  }

  const libName = `${name.replace(/-/g, '_')}_lib`;
  files.set(
    'src-tauri/Cargo.toml',
    cargoTomlFor({ name, version, description, author: options.author }),
  );
  files.set('src-tauri/build.rs', 'fn main() {\n    tauri_build::build()\n}\n');
  files.set('src-tauri/src/main.rs', rustMainFor(libName));
  files.set('src-tauri/src/lib.rs', RUST_LIB);
  files.set(
    'src-tauri/tauri.conf.json',
    JSON.stringify(
      tauriConfigFor({ productName, version, identifier, window: windowOptions }),
      null,
      2,
    ) + '\n',
  );
  files.set(
    'src-tauri/capabilities/default.json',
    JSON.stringify(
      {
        $schema: '../gen/schemas/desktop-schema.json',
        identifier: 'default',
        description: 'Capabilities for the main window',
        windows: ['main'],
        permissions: ['core:default', 'opener:default'],
      },
      null,
      2,
    ) + '\n',
  );

  if (options.icon !== false) {
    for (const [path, bytes] of Object.entries(generateIcons(options.icon ?? {}))) {
      files.set(path, bytes);
    }
  }
  files.set('.gitignore', PROJECT_GITIGNORE);
  files.set('README.md', readmeFor({ name, productName, framework, android }));
  if (includeWorkflow) {
    files.set(
      '.github/workflows/build.yml',
      createWorkflowYaml({ android, productName }),
    );
  }

  if (options.files) {
    for (const [path, content] of toFileMap(options.files)) {
      files.set(path, content);
    }
  }

  return { name, productName, identifier, version, framework, files };
}

/** Read and parse `src-tauri/tauri.conf.json` from a file set. Returns undefined when missing or invalid. */
export function readTauriConfig(input: Parameters<typeof toFileMap>[0] | Map<string, string | Uint8Array>): TauriConfig | undefined {
  const files = isTauriProject(input) ? input.files : toFileMap(input);
  const entry = files.get('src-tauri/tauri.conf.json');
  if (entry === undefined) return undefined;
  try {
    return JSON.parse(toText(entry)) as TauriConfig;
  } catch {
    return undefined;
  }
}

/** Guess the JSX import source for preview compilation from tsconfig and package.json. */
export function detectJsxImportSource(files: Map<string, string | Uint8Array>): string {
  const tsconfig = files.get('tsconfig.json');
  if (tsconfig !== undefined) {
    try {
      const parsed = JSON.parse(toText(tsconfig)) as {
        compilerOptions?: { jsxImportSource?: string };
      };
      if (typeof parsed.compilerOptions?.jsxImportSource === 'string') {
        return parsed.compilerOptions.jsxImportSource;
      }
    } catch {
      // Ignore invalid tsconfig and fall back to package.json.
    }
  }
  const pkg = files.get('package.json');
  if (pkg !== undefined) {
    try {
      const parsed = JSON.parse(toText(pkg)) as {
        dependencies?: Record<string, string>;
        devDependencies?: Record<string, string>;
      };
      const deps = { ...parsed.dependencies, ...parsed.devDependencies };
      if (deps.preact && !deps.react) return 'preact';
    } catch {
      // Ignore invalid package.json.
    }
  }
  return 'react';
}
