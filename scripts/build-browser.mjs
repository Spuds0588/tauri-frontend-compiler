import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));

function resolveCommit() {
  const fromEnv = process.env.GITHUB_SHA || process.env.TAURI_FRONTEND_COMPILER_COMMIT;
  if (fromEnv) return fromEnv.slice(0, 12);
  try {
    const sha = execFileSync('git', ['rev-parse', '--short=12', 'HEAD'], {
      cwd: root,
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim();
    return sha || 'unknown';
  } catch {
    return 'unknown';
  }
}

const commit = resolveCommit();
const outfile = path.join(root, 'dist', 'browser', 'tauri-frontend-compiler.js');
mkdirSync(path.dirname(outfile), { recursive: true });

await build({
  absWorkingDir: root,
  entryPoints: ['src/index.ts'],
  outfile,
  bundle: true,
  format: 'iife',
  globalName: 'TauriFrontendCompiler',
  platform: 'browser',
  target: ['es2020'],
  minify: true,
  legalComments: 'none',
  banner: {
    js: `/*! tauri-frontend-compiler v${pkg.version} (commit ${commit}) | MIT License */`,
  },
  define: {
    __TAURI_FRONTEND_COMPILER_VERSION__: JSON.stringify(pkg.version),
    __TAURI_FRONTEND_COMPILER_COMMIT__: JSON.stringify(commit),
  },
});

console.log(
  `Built dist/browser/tauri-frontend-compiler.js (v${pkg.version}, commit ${commit})`,
);
