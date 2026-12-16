import { describe, expect, it } from 'vitest';
import { unzlibSync, unzipSync, strFromU8, strToU8 } from 'fflate';
import {
  createTauriProject,
  createWorkflowYaml,
  detectJsxImportSource,
  exportProjectZip,
  readTauriConfig,
  toText,
} from '../src/index';

function bytesFromIcoOffset(icon: Uint8Array): { count: number; sizes: number[]; first: Uint8Array } {
  const view = new DataView(icon.buffer, icon.byteOffset, icon.byteLength);
  const count = view.getUint16(4, true);
  const sizes: number[] = [];
  for (let i = 0; i < count; i += 1) {
    const entry = 6 + i * 16;
    sizes.push(icon[entry] === 0 ? 256 : icon[entry]!);
  }
  const firstOffset = view.getUint32(6 + 12, true);
  const firstSize = view.getUint32(6 + 8, true);
  return { count, sizes, first: icon.slice(firstOffset, firstOffset + firstSize) };
}

describe('createTauriProject', () => {
  it('creates a complete vanilla Tauri v2 project', () => {
    const project = createTauriProject({ name: 'my-app' });
    expect(project.name).toBe('my-app');
    expect(project.productName).toBe('My App');
    expect(project.identifier).toBe('com.example.myapp');
    expect(project.version).toBe('0.1.0');
    expect(project.framework).toBe('vanilla');

    const files = project.files;
    for (const path of [
      'index.html',
      'package.json',
      'tsconfig.json',
      'vite.config.ts',
      'src/main.ts',
      'src/styles.css',
      'src/vite-env.d.ts',
      'src-tauri/Cargo.toml',
      'src-tauri/build.rs',
      'src-tauri/src/main.rs',
      'src-tauri/src/lib.rs',
      'src-tauri/tauri.conf.json',
      'src-tauri/capabilities/default.json',
      'src-tauri/icons/32x32.png',
      'src-tauri/icons/128x128.png',
      'src-tauri/icons/128x128@2x.png',
      'src-tauri/icons/icon.ico',
      'src-tauri/icons/icon.icns',
      'src-tauri/icons/app-icon.png',
      '.github/workflows/build.yml',
      '.gitignore',
      'README.md',
    ]) {
      expect(files.has(path), `missing ${path}`).toBe(true);
    }

    const pkg = JSON.parse(toText(files.get('package.json')!));
    expect(pkg.name).toBe('my-app');
    expect(pkg.type).toBe('module');
    expect(pkg.scripts.tauri).toBe('tauri');
    expect(pkg.scripts.build).toBe('tsc && vite build');
    expect(pkg.dependencies['@tauri-apps/api']).toBe('^2');
    expect(pkg.devDependencies['@tauri-apps/cli']).toBe('^2');
    expect(pkg.devDependencies.vite).toMatch(/^\^7\./);

    const config = JSON.parse(toText(files.get('src-tauri/tauri.conf.json')!));
    expect(config.$schema).toBe('https://schema.tauri.app/config/2');
    expect(config.productName).toBe('My App');
    expect(config.identifier).toBe('com.example.myapp');
    expect(config.version).toBe('0.1.0');
    expect(config.build.frontendDist).toBe('../dist');
    expect(config.build.beforeBuildCommand).toBe('npm run build');
    expect(config.build.devUrl).toBe('http://localhost:1420');
    expect(config.app.windows[0]).toMatchObject({
      label: 'main',
      title: 'My App',
      width: 800,
      height: 600,
      resizable: true,
    });
    expect(config.bundle.icon).toEqual([
      'icons/32x32.png',
      'icons/128x128.png',
      'icons/128x128@2x.png',
      'icons/icon.icns',
      'icons/icon.ico',
    ]);

    const cargo = toText(files.get('src-tauri/Cargo.toml')!);
    expect(cargo).toContain('name = "my-app"');
    expect(cargo).toContain('name = "my_app_lib"');
    expect(cargo).toContain('crate-type = ["staticlib", "cdylib", "rlib"]');
    expect(cargo).toContain('tauri-build = { version = "2"');
    expect(cargo).toContain('tauri = { version = "2"');
    expect(cargo).toContain('tauri-plugin-opener = "2"');

    const mainRs = toText(files.get('src-tauri/src/main.rs')!);
    expect(mainRs).toContain('my_app_lib::run()');
    expect(mainRs).toContain('windows_subsystem = "windows"');
    const libRs = toText(files.get('src-tauri/src/lib.rs')!);
    expect(libRs).toContain('#[tauri::command]');
    expect(libRs).toContain('fn greet(name: &str) -> String');
    expect(libRs).toContain('#[cfg_attr(mobile, tauri::mobile_entry_point)]');
    expect(libRs).toContain('tauri::generate_handler![greet]');
    expect(libRs).toContain('tauri_plugin_opener::init()');
    expect(toText(files.get('src-tauri/build.rs')!)).toContain('tauri_build::build()');

    const capabilities = JSON.parse(toText(files.get('src-tauri/capabilities/default.json')!));
    expect(capabilities.windows).toEqual(['main']);
    expect(capabilities.permissions).toEqual(['core:default', 'opener:default']);

    const readme = toText(files.get('README.md')!);
    expect(readme).toContain('# My App');
    expect(readme).toContain('npm run tauri android build');
    expect(readme).toContain('GitHub Actions builds');
  });

  it('creates a React template with Vite react plugin and TSX entry', () => {
    const project = createTauriProject({ name: 'notes', framework: 'react', version: '1.2.3' });
    const files = project.files;
    const pkg = JSON.parse(toText(files.get('package.json')!));
    expect(pkg.version).toBe('1.2.3');
    expect(pkg.dependencies.react).toBe('^18.3.1');
    expect(pkg.dependencies['react-dom']).toBe('^18.3.1');
    expect(pkg.devDependencies['@vitejs/plugin-react']).toMatch(/^\^5\./);
    expect(toText(files.get('vite.config.ts')!)).toContain('@vitejs/plugin-react');
    const tsconfig = JSON.parse(toText(files.get('tsconfig.json')!));
    expect(tsconfig.compilerOptions.jsx).toBe('react-jsx');
    expect(tsconfig.compilerOptions.jsxImportSource).toBeUndefined();
    expect(toText(files.get('index.html')!)).toContain('/src/main.tsx');
    expect(toText(files.get('src/App.tsx')!)).toContain('invoke<string>("greet", { name })');
    expect(files.has('src/App.css')).toBe(true);
  });

  it('creates a Preact template with jsxImportSource', () => {
    const project = createTauriProject({ name: 'widget', framework: 'preact' });
    const files = project.files;
    const pkg = JSON.parse(toText(files.get('package.json')!));
    expect(pkg.dependencies.preact).toBeDefined();
    expect(pkg.dependencies.react).toBeUndefined();
    const tsconfig = JSON.parse(toText(files.get('tsconfig.json')!));
    expect(tsconfig.compilerOptions.jsxImportSource).toBe('preact');
    expect(toText(files.get('vite.config.ts')!)).toContain('jsxImportSource: "preact"');
    expect(detectJsxImportSource(files)).toBe('preact');
  });

  it('normalizes names and validates options', () => {
    const project = createTauriProject({
      name: 'My Cool App!',
      identifier: 'dev.example.cool_app',
      window: { width: 1024, height: 720, minWidth: 480 },
      author: 'Ada Lovelace',
      description: 'A "quoted" app.',
    });
    expect(project.name).toBe('my-cool-app');
    expect(project.productName).toBe('My Cool App!');
    expect(project.identifier).toBe('dev.example.cool_app');
    const config = readTauriConfig(project)!;
    expect(config.app?.windows?.[0]).toMatchObject({ width: 1024, height: 720, minWidth: 480 });
    expect(toText(project.files.get('src-tauri/Cargo.toml')!)).toContain('authors = ["Ada Lovelace"]');
    expect(toText(project.files.get('src-tauri/Cargo.toml')!)).toContain(
      'description = "A \\"quoted\\" app."',
    );
    expect(() => createTauriProject({ name: 'x', identifier: 'nodots' })).toThrow(/Invalid identifier/);
    expect(() => createTauriProject({ name: 'x', identifier: 'com.example.my-app' })).toThrow(
      /Invalid identifier/,
    );
    expect(() => createTauriProject({ name: 'x', version: '1.0' })).toThrow(/Invalid version/);
    expect(() => createTauriProject({ name: 'x', productName: 'Bad/Name' })).toThrow(
      /Invalid productName/,
    );
    expect(() => createTauriProject({ name: '   ' })).toThrow(/non-empty name/);
    expect(() => createTauriProject({ name: 'x', framework: 'angular' as never })).toThrow(
      /Unknown framework/,
    );
    expect(createTauriProject({ name: '123-app' }).name).toBe('app-123-app');
  });

  it('can omit Android, the workflow and icons, and can override files', () => {
    const project = createTauriProject({
      name: 'slim',
      android: false,
      includeWorkflow: false,
      icon: false,
      files: {
        'src/main.ts': 'console.log("override");\n',
        './extra/file.txt': 'extra',
      },
    });
    expect(project.files.has('.github/workflows/build.yml')).toBe(false);
    expect(project.files.has('src-tauri/icons/32x32.png')).toBe(false);
    expect(toText(project.files.get('src/main.ts')!)).toBe('console.log("override");\n');
    expect(project.files.get('extra/file.txt')).toBe('extra');
    expect(toText(project.files.get('README.md')!)).not.toContain('## Android');

    const withWorkflow = createTauriProject({ name: 'slim2', android: false });
    const workflow = toText(withWorkflow.files.get('.github/workflows/build.yml')!);
    expect(workflow).toContain('desktop:');
    expect(workflow).not.toContain('android:');
  });
});

describe('icons', () => {
  it('generates valid PNG, ICO and ICNS files', () => {
    const { files } = createTauriProject({ name: 'icons' });
    const png = files.get('src-tauri/icons/128x128.png') as Uint8Array;
    expect(Array.from(png.slice(0, 8))).toEqual([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const view = new DataView(png.buffer, png.byteOffset, png.byteLength);
    expect(view.getUint32(16)).toBe(128);
    expect(view.getUint32(20)).toBe(128);
    expect(png[24]).toBe(8);
    expect(png[25]).toBe(6);

    // Verify IDAT decompresses to one filter byte plus RGBA per pixel.
    const idatLength = view.getUint32(33);
    expect(String.fromCharCode(...png.slice(37, 41))).toBe('IDAT');
    const raw = unzlibSync(png.slice(41, 41 + idatLength));
    expect(raw.length).toBe((128 * 4 + 1) * 128);
    // Corner is transparent (rounded corner), center is opaque.
    expect(raw[1 + 3]).toBe(0);
    const centerOffset = 64 * (128 * 4 + 1) + 1 + 64 * 4;
    expect(raw[centerOffset + 3]).toBe(255);

    const ico = files.get('src-tauri/icons/icon.ico') as Uint8Array;
    expect(Array.from(ico.slice(0, 4))).toEqual([0, 0, 1, 0]);
    const icoInfo = bytesFromIcoOffset(ico);
    expect(icoInfo.count).toBe(6);
    expect(icoInfo.sizes).toEqual([16, 32, 48, 64, 128, 256]);
    expect(Array.from(icoInfo.first.slice(0, 8))).toEqual([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

    const icns = files.get('src-tauri/icons/icon.icns') as Uint8Array;
    expect(String.fromCharCode(...icns.slice(0, 4))).toBe('icns');
    const icnsView = new DataView(icns.buffer, icns.byteOffset, icns.byteLength);
    expect(icnsView.getUint32(4)).toBe(icns.length);
    expect(String.fromCharCode(...icns.slice(8, 12))).toBe('ic11');

    const source = files.get('src-tauri/icons/app-icon.png') as Uint8Array;
    const sourceView = new DataView(source.buffer, source.byteOffset, source.byteLength);
    expect(sourceView.getUint32(16)).toBe(1024);
    expect(sourceView.getUint32(20)).toBe(1024);
  });

  it('rejects invalid colors', () => {
    expect(() => createTauriProject({ name: 'bad-color', icon: { color: 'blue' } })).toThrow(
      /Invalid icon color/,
    );
  });
});

describe('exportProjectZip', () => {
  it('packs text and binary files into a zip archive', () => {
    const project = createTauriProject({ name: 'zipped', framework: 'react' });
    project.files.set('notes/readme.txt', 'h\u00e9llo \ud83d\udc4b');
    const zip = exportProjectZip(project);
    const entries = unzipSync(zip);
    expect(Object.keys(entries).length).toBe(project.files.size);
    expect(strFromU8(entries['index.html']!)).toBe(toText(project.files.get('index.html')!));
    expect(strFromU8(entries['notes/readme.txt']!)).toBe('h\u00e9llo \ud83d\udc4b');
    expect(entries['src-tauri/icons/icon.ico']).toEqual(project.files.get('src-tauri/icons/icon.ico'));
    expect(entries['src-tauri/icons/icon.ico']).toBeInstanceOf(Uint8Array);
  });

  it('accepts a plain file record', () => {
    const zip = exportProjectZip({ 'a.txt': 'A', 'dir/b.txt': strToU8('B') });
    const entries = unzipSync(zip);
    expect(strFromU8(entries['a.txt']!)).toBe('A');
    expect(strFromU8(entries['dir/b.txt']!)).toBe('B');
  });
});

describe('createWorkflowYaml', () => {
  it('generates desktop and Android jobs with current Tauri actions', () => {
    const yaml = createWorkflowYaml({ productName: "Ada's App" });
    expect(yaml).toContain('workflow_dispatch:');
    expect(yaml).toContain('macos-latest');
    expect(yaml).toContain('ubuntu-22.04');
    expect(yaml).toContain('windows-latest');
    expect(yaml).toContain('tauri-apps/tauri-action@v1');
    expect(yaml).toContain('--target aarch64-apple-darwin');
    expect(yaml).toContain('--target x86_64-apple-darwin');
    expect(yaml).toContain('libwebkit2gtk-4.1-dev');
    expect(yaml).toContain("releaseName: 'Ada''s App v__VERSION__'");
    expect(yaml).toContain('${{ matrix.platform }}');
    expect(yaml).toContain('${{ secrets.GITHUB_TOKEN }}');
    expect(yaml).toContain('${{ steps.setup-ndk.outputs.ndk-path }}');
    expect(yaml).not.toContain('${{ matrix.args }}:');
    expect(yaml).toContain('args: ${{ matrix.args }}');
    // No broken escape sequences from template interpolation.
    expect(yaml).not.toContain('\\${{');

    expect(yaml).toContain('android:');
    expect(yaml).toContain('aarch64-linux-android,armv7-linux-androideabi,i686-linux-android,x86_64-linux-android');
    expect(yaml).toContain('actions/setup-java@v5');
    expect(yaml).toContain('java-version: 21');
    expect(yaml).toContain('android-actions/setup-android@v4');
    expect(yaml).toContain('actions/upload-artifact@v7');
    expect(yaml).toContain('nttld/setup-ndk@v1');
    expect(yaml).toContain('ndk-version: r27d');
    expect(yaml).toContain('run: npm run tauri android init -- --ci --skip-targets-install');
    expect(yaml).toContain('run: npm run tauri icon src-tauri/icons/app-icon.png');
    expect(yaml).toContain('run: npm run tauri android build -- --debug --apk --target aarch64');
    expect(yaml).toContain('src-tauri/gen/android/app/build/outputs/apk/**/*.apk');
    expect(yaml).not.toContain('actions/setup-node@v6\n        with:\n          node-version: lts/*\n          cache');
  });

  it('omits the Android job when disabled and trims trailing whitespace issues', () => {
    const yaml = createWorkflowYaml({ android: false, productName: 'Solo' });
    expect(yaml).toContain('desktop:');
    expect(yaml).not.toContain('android:');
    expect(yaml.endsWith('\n')).toBe(true);
    expect(yaml).not.toMatch(/[ \t]+\n/);
  });
});
