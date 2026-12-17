import { init, parse } from 'es-module-lexer';
import { transform } from 'sucrase';
import {
  bytesToBase64,
  bytesToDataUrl,
  encodeText,
  isTauriProject,
  joinProjectPath,
  mimeTypeForPath,
  normalizeProjectPath,
  resolveRelativePath,
  toBytes,
  toFileMap,
  toText,
} from '../files.js';
import { detectJsxImportSource, readTauriConfig } from '../project.js';
import type { FileContent, FileInput, TauriProject } from '../types.js';
import { createBridgeToken, createInlineShimScript, SHIM_MODULES } from './shim.js';

export const DEFAULT_CDN = 'https://esm.sh';
export const LOCAL_MODULE_PREFIX = '__tauri_preview__/';
export const SHIM_MODULE_PREFIX = '__tauri_preview_shim__/';

function readPackageDependencies(files: Map<string, FileContent>): Record<string, string> {
  const raw = files.get('package.json');
  if (raw === undefined) return {};
  try {
    const pkg = JSON.parse(toText(raw)) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
      peerDependencies?: Record<string, string>;
    };
    return {
      ...(pkg.peerDependencies ?? {}),
      ...(pkg.devDependencies ?? {}),
      ...(pkg.dependencies ?? {}),
    };
  } catch {
    return {};
  }
}

/** Turn a semver range such as `^19.1.0` into a CDN-friendly version like `19.1.0`. */
function versionFromRange(range: string | undefined): string | undefined {
  if (!range) return undefined;
  const cleaned = range.trim().replace(/^(?:[~^]|>=|>|=|v)+\s*/, '');
  const match = cleaned.match(/^(\d+)(?:\.(\d+|x))?(?:\.(\d+|x))?/i);
  if (!match) return undefined;
  const major = match[1]!;
  const minor = match[2];
  const patch = match[3];
  if (patch && patch.toLowerCase() !== 'x') return `${major}.${minor ?? '0'}.${patch}`;
  if (minor && minor.toLowerCase() !== 'x') return `${major}.${minor}`;
  return major;
}

function cdnPackagesFor(files: Map<string, FileContent>): Record<string, string> {
  const deps = readPackageDependencies(files);
  const reactVersion = versionFromRange(deps.react) ?? '18.3.1';
  const reactDomVersion = versionFromRange(deps['react-dom']) ?? reactVersion;
  const preactVersion = versionFromRange(deps.preact) ?? '10.29.8';
  return {
    react: `react@${reactVersion}`,
    'react/jsx-runtime': `react@${reactVersion}/jsx-runtime`,
    'react/jsx-dev-runtime': `react@${reactVersion}/jsx-dev-runtime`,
    'react-dom': `react-dom@${reactDomVersion}`,
    'react-dom/client': `react-dom@${reactDomVersion}/client?deps=react@${reactVersion}`,
    preact: `preact@${preactVersion}`,
    'preact/hooks': `preact@${preactVersion}/hooks`,
    'preact/jsx-runtime': `preact@${preactVersion}/jsx-runtime`,
    'preact/jsx-dev-runtime': `preact@${preactVersion}/jsx-dev-runtime`,
    'preact/compat': `preact@${preactVersion}/compat`,
  };
}

const RESOLVE_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.json', '.css'];
const INDEX_FILES = ['index.ts', 'index.tsx', 'index.js', 'index.jsx', 'index.mjs', 'index.json', 'index.css'];
const SCRIPT_EXTENSIONS = new Set(['.ts', '.tsx', '.mts', '.cts', '.js', '.jsx', '.mjs', '.cjs']);

export type BareResolver = (specifier: string, importer: string) => string | null | undefined;

export interface CompilePreviewOptions {
  /** HTML entry path. Auto-detected from index.html, src/index.html, frontendDist and dist/index.html. */
  entry?: string;
  /** JSX import source for automatic JSX. Auto-detected from tsconfig and package.json (default `react`). */
  jsxImportSource?: string;
  /** Base URL for bare package imports. Defaults to `https://esm.sh`. */
  cdn?: string;
  /** Extra or overriding bare-specifier to URL mappings. */
  importMap?: Record<string, string>;
  /**
   * Return a URL for a bare specifier, or null/undefined to fall back to the default mapping.
   */
  resolveBare?: BareResolver;
  /** Initial files for the in-memory filesystem shim. Keys are absolute or root-relative paths. */
  mockFs?: Record<string, string>;
  /** Replaces the document title in the preview HTML. */
  title?: string;
  /**
   * How to expose compiled modules in the import map. Defaults to `blob`.
   * Use `data` for sandboxed frames without `allow-same-origin`.
   */
  moduleUrls?: 'blob' | 'data';
  /** Reject with `PreviewCompileError` when any compile error is recorded. Defaults to false. */
  throwOnError?: boolean;
}

export interface PreviewModule {
  /** Normalized project path, virtual path or shim specifier. */
  path: string;
  /** Synthetic specifier used by the import map. */
  specifier: string;
  code: string;
  blobUrl: string;
}

export interface PreviewBuild {
  html: string;
  entry: string;
  modules: PreviewModule[];
  importMap: Record<string, string>;
  warnings: string[];
  /** Compile errors. Affected modules throw when the preview imports them. */
  errors: string[];
  /** Token used for the postMessage preview host bridge. */
  bridgeToken: string;
  /** Revoke all blob URLs created for this build. */
  revoke(): void;
}

/** Error thrown by `compilePreview` with `throwOnError: true`. */
export class PreviewCompileError extends Error {
  readonly errors: string[];

  constructor(errors: string[]) {
    super(`Preview compile failed:\n- ${errors.join('\n- ')}`);
    this.name = 'PreviewCompileError';
    this.errors = errors;
  }
}

interface ModuleRecord {
  path: string;
  code: string;
  blobUrl?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getExtension(path: string): string {
  const base = path.slice(path.lastIndexOf('/') + 1);
  const index = base.lastIndexOf('.');
  return index <= 0 ? '' : base.slice(index).toLowerCase();
}

function getAttribute(attributes: string, name: string): string | null {
  const pattern = new RegExp(
    `(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`,
    'i',
  );
  const match = attributes.match(pattern);
  if (!match) return null;
  return match[1] ?? match[2] ?? match[3] ?? '';
}

function removeAttribute(attributes: string, name: string): string {
  const pattern = new RegExp(`\\s${name}\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s"'>]+)`, 'i');
  return attributes.replace(pattern, '');
}

function isExternalUrl(value: string): boolean {
  return /^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(value) || /^(?:data|blob|mailto|tel|javascript):/i.test(value);
}

function inlineScriptSafe(code: string): string {
  return code.replace(/<\/script/gi, '<\\/script');
}

/** Find the HTML entry of a project. */
export function findPreviewEntry(
  files: Map<string, FileContent>,
  explicitEntry?: string,
): { entry: string; entryDir: string } {
  return findPreviewEntryInternal(files, explicitEntry);
}

function findPreviewEntryInternal(
  files: Map<string, FileContent>,
  explicitEntry?: string,
): { entry: string; entryDir: string } {
  if (explicitEntry) {
    const normalized = normalizeProjectPath(explicitEntry);
    if (!files.has(normalized)) throw new Error(`Preview entry not found: ${normalized}`);
    return { entry: normalized, entryDir: normalized.includes('/') ? normalized.slice(0, normalized.lastIndexOf('/')) : '' };
  }
  const candidates: string[] = [];
  // Prefer live source entries over built output when both exist.
  candidates.push('index.html', 'src/index.html');
  const config = readTauriConfig(files);
  const frontendDist = config?.build?.frontendDist;
  if (typeof frontendDist === 'string' && !isExternalUrl(frontendDist)) {
    const distDir = resolveRelativePath('src-tauri/tauri.conf.json', frontendDist);
    if (distDir !== null) candidates.push(joinProjectPath(distDir, 'index.html'));
  }
  candidates.push('dist/index.html');
  for (const candidate of candidates) {
    if (files.has(candidate)) {
      const slash = candidate.lastIndexOf('/');
      return { entry: candidate, entryDir: slash === -1 ? '' : candidate.slice(0, slash) };
    }
  }
  const htmlFiles = [...files.keys()].filter((path) => path.toLowerCase().endsWith('.html'));
  throw new Error(
    htmlFiles.length
      ? `Could not find index.html. Pass options.entry with one of: ${htmlFiles.join(', ')}`
      : 'Could not find an HTML entry file in this project.',
  );
}

function resolveAssetPath(
  url: string,
  baseFile: string,
  entryDir: string,
  files: Map<string, FileContent>,
): string | null {
  const clean = url.split(/[?#]/)[0] ?? url;
  if (!clean || isExternalUrl(clean)) return null;
  const candidates: string[] = [];
  if (clean.startsWith('/')) {
    try {
      const rootPath = normalizeProjectPath(clean);
      candidates.push(rootPath);
      // Vite serves files in public/ from the site root.
      candidates.push(joinProjectPath('public', rootPath));
    } catch {
      // Ignore paths that escape the root.
    }
    if (entryDir) {
      try {
        candidates.push(joinProjectPath(entryDir, clean));
      } catch {
        // Ignore.
      }
    }
  } else {
    const resolved = resolveRelativePath(baseFile, clean);
    if (resolved) candidates.push(resolved);
  }
  for (const candidate of candidates) {
    if (candidate && files.has(candidate)) return candidate;
  }
  return null;
}

/** Replace local `url(...)` references in CSS with data URLs. */
export function rewriteCssUrls(
  css: string,
  cssPath: string,
  files: Map<string, FileContent>,
  entryDir = '',
): string {
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (match, _quote: string, url: string) => {
    const trimmed = url.trim();
    if (!trimmed || isExternalUrl(trimmed) || trimmed.startsWith('#')) return match;
    const resolved = resolveAssetPath(trimmed, cssPath, entryDir, files);
    if (!resolved) return match;
    return `url("${bytesToDataUrl(toBytes(files.get(resolved)!), mimeTypeForPath(resolved))}")`;
  });
}

function cssToModule(path: string, css: string): string {
  return `const css = ${JSON.stringify(css)};
const style = document.createElement("style");
style.dataset.tauriPreview = ${JSON.stringify(path)};
style.textContent = css;
document.head.appendChild(style);
export default css;
`;
}

function compileErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function sucraseTransforms(path: string): ('typescript' | 'jsx')[] | null {
  const extension = getExtension(path);
  if (extension === '.ts' || extension === '.mts' || extension === '.cts') return ['typescript'];
  if (extension === '.tsx') return ['typescript', 'jsx'];
  if (extension === '.jsx') return ['jsx'];
  return null;
}

function errorModule(message: string): string {
  return `throw new Error(${JSON.stringify(message)});\n`;
}

/**
 * Compile the frontend of a Tauri project into a single self-contained preview
 * document. TypeScript and JSX are transformed in the browser with Sucrase,
 * modules become blob URLs mapped through an import map, and Tauri APIs are
 * routed to the preview shim.
 */
export async function compilePreview(
  input: FileInput | TauriProject,
  options: CompilePreviewOptions = {},
): Promise<PreviewBuild> {
  const files = toFileMap(input);
  const warnings: string[] = [];
  const errors: string[] = [];
  const bridgeToken = createBridgeToken();
  const cdn = (options.cdn ?? DEFAULT_CDN).replace(/\/+$/, '');
  const jsxImportSource =
    options.jsxImportSource ??
    (isTauriProject(input) && input.framework === 'preact'
      ? 'preact'
      : detectJsxImportSource(files));

  const { entry, entryDir } = findPreviewEntryInternal(files, options.entry);
  const cdnPackages = cdnPackagesFor(files);

  const modules = new Map<string, ModuleRecord>();
  const externalImports = new Map<string, string>();

  await init;

  const localSpecifier = (key: string): string => `${LOCAL_MODULE_PREFIX}${key}`;
  const shimSpecifier = (specifier: string): string => `${SHIM_MODULE_PREFIX}${specifier}`;

  const addVirtualModule = (key: string, code: string): string => {
    if (!modules.has(key)) modules.set(key, { path: key, code });
    return localSpecifier(key);
  };

  const ensureShim = (specifier: string): string => {
    const key = shimSpecifier(specifier);
    if (!modules.has(key)) {
      modules.set(key, { path: key, code: SHIM_MODULES[specifier]! });
    }
    return key;
  };

  const resolveBareSpecifier = (specifier: string, importer: string): string => {
    if (specifier.startsWith('node:')) {
      errors.push(
        `Cannot import "${specifier}" from "${importer}" in the browser preview.`,
      );
      return addVirtualModule(
        `__missing__/${specifier}`,
        errorModule(`Cannot import Node.js module "${specifier}" in the browser preview.`),
      );
    }
    if (SHIM_MODULES[specifier]) {
      return ensureShim(specifier);
    }
    if (options.importMap && Object.prototype.hasOwnProperty.call(options.importMap, specifier)) {
      return specifier;
    }
    if (options.resolveBare) {
      const custom = options.resolveBare(specifier, importer);
      if (typeof custom === 'string') {
        externalImports.set(specifier, custom);
        return specifier;
      }
    }
    const packagePath = cdnPackages[specifier];
    if (packagePath) {
      externalImports.set(specifier, `${cdn}/${packagePath}`);
      return specifier;
    }
    externalImports.set(specifier, `${cdn}/${specifier}`);
    return specifier;
  };

  const findModuleFile = (resolvedPath: string): string | null => {
    if (!resolvedPath) return null;
    if (files.has(resolvedPath)) return resolvedPath;
    for (const extension of RESOLVE_EXTENSIONS) {
      const candidate = resolvedPath + extension;
      if (files.has(candidate)) return candidate;
    }
    if (resolvedPath) {
      for (const indexFile of INDEX_FILES) {
        const candidate = `${resolvedPath}/${indexFile}`;
        if (files.has(candidate)) return candidate;
      }
    }
    return null;
  };

  const resolveSpecifier = async (
    rawSpecifier: string,
    importer: string,
  ): Promise<string> => {
    const hashIndex = rawSpecifier.indexOf('#');
    const withoutHash = hashIndex === -1 ? rawSpecifier : rawSpecifier.slice(0, hashIndex);
    const queryIndex = withoutHash.indexOf('?');
    const clean = queryIndex === -1 ? withoutHash : withoutHash.slice(0, queryIndex);
    const query = queryIndex === -1 ? '' : withoutHash.slice(queryIndex + 1);

    if (isExternalUrl(rawSpecifier)) return rawSpecifier;

    const isRelative = clean.startsWith('./') || clean.startsWith('../') || clean === '.' || clean === '..';
    const isRootRelative = clean.startsWith('/');
    if (isRelative || isRootRelative) {
      let resolved: string | null;
      if (isRootRelative) {
        resolved = normalizeProjectPath(clean);
        if (!findModuleFile(resolved)) {
          // Built frontends often use root-relative URLs inside dist/.
          if (entryDir) {
            const fallback = resolveRelativePath(joinProjectPath(entryDir, '__entry__.html'), clean);
            if (fallback && findModuleFile(fallback)) resolved = fallback;
          }
        }
      } else {
        resolved = resolveRelativePath(importer, clean);
      }
      if (resolved === null) {
        errors.push(`Import "${rawSpecifier}" in "${importer}" escapes the project root.`);
        return addVirtualModule(
          `__missing__/${rawSpecifier}`,
          errorModule(`Cannot resolve "${rawSpecifier}" from "${importer}".`),
        );
      }
      const filePath = findModuleFile(resolved);
      if (!filePath) {
        errors.push(`Cannot resolve "${rawSpecifier}" from "${importer}".`);
        return addVirtualModule(
          `__missing__/${resolved || rawSpecifier}`,
          errorModule(`Cannot resolve "${rawSpecifier}" from "${importer}".`),
        );
      }
      if (query) {
        const flags = query.split('&');
        if (flags.includes('raw')) {
          const content = files.get(filePath)!;
          return addVirtualModule(
            `${filePath}?raw`,
            `export default ${JSON.stringify(toText(content))};\n`,
          );
        }
        if (flags.includes('url')) {
          const content = files.get(filePath)!;
          const url = bytesToDataUrl(toBytes(content), mimeTypeForPath(filePath));
          return addVirtualModule(`${filePath}?url`, `export default ${JSON.stringify(url)};\n`);
        }
        warnings.push(`Unsupported import query "?${query}" in "${rawSpecifier}" from "${importer}".`);
      }
      await ensureFileModule(filePath);
      return localSpecifier(filePath);
    }

    return resolveBareSpecifier(rawSpecifier, importer);
  };

  const ASSET_STRING_PATTERN =
    /(['"`])((?:\.{1,2}\/|\/)[^'"`\\\s)]+\.(?:png|jpe?g|gif|webp|svg|ico|avif|bmp|woff2?|ttf|otf|eot|mp3|wav|ogg|mp4|webm))(?:\?[^'"`\\\s)]*)?\1/gi;
  // Built bundles reference assets by URL string; inline local files as data URLs.
  const rewriteAssetStrings = (code: string, importer: string): string =>
    code.replace(ASSET_STRING_PATTERN, (match, _quote: string, url: string) => {
      const resolved = resolveAssetPath(url, importer, entryDir, files);
      if (!resolved) return match;
      return JSON.stringify(bytesToDataUrl(toBytes(files.get(resolved)!), mimeTypeForPath(resolved)));
    });

  const rewriteImports = async (code: string, importer: string, label: string): Promise<string> => {
    let imports: ReturnType<typeof parse>[0];
    try {
      [imports] = parse(code);
    } catch (error) {
      errors.push(`Could not parse imports in "${label}": ${compileErrorMessage(error)}`);
      return errorModule(`Could not parse imports in "${label}": ${compileErrorMessage(error)}`);
    }
    const replacements: { start: number; end: number; text: string }[] = [];
    for (const item of imports) {
      if (item.type === 'import-meta') continue;
      if (item.type === 'static' && item.typeOnly) continue;
      const specifier = item.specifier;
      if (typeof specifier !== 'string' || !specifier) continue;
      const rewritten = await resolveSpecifier(specifier, importer);
      if (rewritten === specifier) continue;
      const slice = code.slice(item.start, item.end);
      const quoted = slice.startsWith('"') || slice.startsWith("'") || slice.startsWith('`');
      replacements.push({
        start: item.start,
        end: item.end,
        text: quoted ? JSON.stringify(rewritten) : JSON.stringify(rewritten).slice(1, -1),
      });
    }
    let output = code;
    for (const replacement of replacements.sort((a, b) => b.start - a.start)) {
      output = output.slice(0, replacement.start) + replacement.text + output.slice(replacement.end);
    }
    return rewriteAssetStrings(output, importer);
  };

  const ensureFileModule = async (filePath: string): Promise<void> => {
    if (modules.has(filePath)) return;
    // Reserve the entry so import cycles stop here.
    modules.set(filePath, { path: filePath, code: '' });
    const content = files.get(filePath);
    if (content === undefined) {
      const message = `File not found: "${filePath}".`;
      errors.push(message);
      modules.set(filePath, { path: filePath, code: errorModule(message) });
      return;
    }
    const extension = getExtension(filePath);
    try {
      if (extension === '.css') {
        const css = rewriteCssUrls(toText(content), filePath, files, entryDir);
        modules.set(filePath, { path: filePath, code: cssToModule(filePath, css) });
        return;
      }
      if (extension === '.json') {
        const text = toText(content).trim() || 'null';
        modules.set(filePath, {
          path: filePath,
          code: `export default ${text};\n`,
        });
        return;
      }
      if (!SCRIPT_EXTENSIONS.has(extension)) {
        const url = bytesToDataUrl(toBytes(content), mimeTypeForPath(filePath));
        modules.set(filePath, {
          path: filePath,
          code: `export default ${JSON.stringify(url)};\n`,
        });
        return;
      }
      let code = toText(content);
      const transforms = sucraseTransforms(filePath);
      if (transforms) {
        code = transform(code, {
          transforms,
          jsxRuntime: hasJsx(transforms) ? 'automatic' : undefined,
          jsxImportSource: hasJsx(transforms) ? jsxImportSource : undefined,
          production: true,
          disableESTransforms: true,
          filePath,
        }).code;
      }
      code = await rewriteImports(code, filePath, filePath);
      modules.set(filePath, { path: filePath, code });
    } catch (error) {
      const message = `Failed to compile "${filePath}": ${compileErrorMessage(error)}`;
      errors.push(message);
      modules.set(filePath, { path: filePath, code: errorModule(message) });
    }
  };

  let inlineCounter = 0;
  const compileInlineModule = async (code: string): Promise<string> => {
    const key = `__inline__/script-${inlineCounter}.js`;
    inlineCounter += 1;
    try {
      const rewritten = await rewriteImports(code, entry, key);
      return addVirtualModule(key, rewritten);
    } catch (error) {
      const message = `Failed to compile inline module in "${entry}": ${compileErrorMessage(error)}`;
      errors.push(message);
      return addVirtualModule(key, errorModule(message));
    }
  };

  const rewriteAssetAttribute = (
    attributes: string,
    attributeName: string,
    baseFile: string,
  ): string => {
    const pattern = new RegExp(`(\\s${attributeName}\\s*=\\s*)(["'])([^"']*)\\2`, 'gi');
    return attributes.replace(pattern, (match, prefix: string, quote: string, url: string) => {
      if (!url || isExternalUrl(url)) return match;
      const resolved = resolveAssetPath(url, baseFile, entryDir, files);
      if (!resolved) return match;
      const dataUrl = bytesToDataUrl(toBytes(files.get(resolved)!), mimeTypeForPath(resolved));
      return `${prefix}${quote}${dataUrl}${quote}`;
    });
  };

  const processStyles = (html: string): string => {
    return html.replace(
      /<style(\s[^>]*)?>([\s\S]*?)<\/style\s*>/gi,
      (match, attributes: string | undefined, css: string) => {
        const rewritten = rewriteCssUrls(css, entry, files, entryDir);
        return `<style${attributes ?? ''}>${rewritten}</style>`;
      },
    );
  };

  const processLinks = (html: string): string => {
    return html.replace(
      /<link\b([^>]*?)\/?>/gi,
      (match, rawAttributes: string) => {
        const rel = (getAttribute(rawAttributes, 'rel') ?? '').toLowerCase();
        const href = getAttribute(rawAttributes, 'href');
        if (rel.split(/\s+/).includes('modulepreload')) return '';
        if (!href || isExternalUrl(href)) return match;
        const resolved = resolveAssetPath(href, entry, entryDir, files);
        if (!resolved) return match;
        if (rel.split(/\s+/).includes('stylesheet')) {
          const css = rewriteCssUrls(toText(files.get(resolved)!), resolved, files, entryDir);
          return `<style data-tauri-preview="${escapeHtml(resolved)}">${css}</style>`;
        }
        const dataUrl = bytesToDataUrl(toBytes(files.get(resolved)!), mimeTypeForPath(resolved));
        return `<link${replaceAttribute(rawAttributes, 'href', dataUrl)}>`;
      },
    );
  };

  const processScripts = async (html: string): Promise<string> => {
    const pattern = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
    const matches = [...html.matchAll(pattern)];
    let output = '';
    let cursor = 0;
    for (const match of matches) {
      const index = match.index ?? 0;
      output += html.slice(cursor, index);
      cursor = index + match[0].length;
      const rawAttributes = match[1] ?? '';
      const inlineCode = match[2] ?? '';
      const type = (getAttribute(rawAttributes, 'type') ?? '').trim().toLowerCase();
      const src = getAttribute(rawAttributes, 'src');
      const isModule = type === 'module';
      if (src) {
        if (isExternalUrl(src)) {
          output += match[0];
          continue;
        }
        const resolved = resolveAssetPath(src, entry, entryDir, files);
        if (!resolved) {
          const message = `Cannot resolve script "${src}" from "${entry}".`;
          errors.push(message);
          output += `<script>console.error(${JSON.stringify(message)});</script>`;
          continue;
        }
        if (isModule) {
          await ensureFileModule(resolved);
          output += `<script type="module">import ${JSON.stringify(localSpecifier(resolved))};</script>`;
        } else {
          const code = inlineScriptSafe(toText(files.get(resolved)!));
          const attributes = removeAttribute(rawAttributes, 'src');
          output += `<script${attributes}>${code}</script>`;
        }
        continue;
      }
      if (isModule) {
        if (!inlineCode.trim()) {
          output += '';
          continue;
        }
        const specifier = await compileInlineModule(inlineCode);
        output += `<script type="module">import ${JSON.stringify(specifier)};</script>`;
        continue;
      }
      // Classic inline script: keep it unchanged.
      output += match[0];
    }
    output += html.slice(cursor);
    return output;
  };

  let html = toText(files.get(entry)!);
  html = processStyles(html);
  html = processLinks(html);
  html = await processScripts(html);
  // Rewrite remaining media attributes that point at project files.
  html = html.replace(
    /<(img|source|video|audio|input|track|embed)\b([^>]*)>/gi,
    (_match, tag: string, rawAttributes: string) => {
      let attributes = rewriteAssetAttribute(rawAttributes, 'src', entry);
      attributes = rewriteAssetAttribute(attributes, 'poster', entry);
      return `<${tag}${attributes}>`;
    },
  );

  let titleTag = '';
  if (options.title !== undefined) {
    const title = escapeHtml(options.title);
    if (/<title\b[^>]*>[\s\S]*?<\/title\s*>/i.test(html)) {
      html = html.replace(/<title\b[^>]*>[\s\S]*?<\/title\s*>/i, `<title>${title}</title>`);
    } else {
      titleTag = `<title>${title}</title>\n`;
    }
  }

  if (options.throwOnError && errors.length > 0) {
    throw new PreviewCompileError(errors);
  }

  // Create module URLs after the graph is complete so cycles work.
  const blobUrls: string[] = [];
  const moduleUrlMode = options.moduleUrls ?? 'blob';
  const makeModuleUrl = (code: string): string => {
    if (moduleUrlMode === 'data') {
      return `data:text/javascript;base64,${bytesToBase64(encodeText(code))}`;
    }
    const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
    blobUrls.push(url);
    return url;
  };
  const importMap: Record<string, string> = {};
  for (const [key, url] of externalImports) importMap[key] = url;
  if (options.importMap) {
    for (const [key, value] of Object.entries(options.importMap)) importMap[key] = value;
  }
  const previewModules: PreviewModule[] = [];
  for (const record of modules.values()) {
    const url = makeModuleUrl(record.code);
    record.blobUrl = url;
    // Shim records use their full synthetic specifier as the key; local records use the path.
    const isShimRecord = record.path.startsWith(SHIM_MODULE_PREFIX);
    const mapKey = isShimRecord ? record.path : LOCAL_MODULE_PREFIX + record.path;
    importMap[mapKey] = url;
    previewModules.push({
      path: isShimRecord ? record.path.slice(SHIM_MODULE_PREFIX.length) : record.path,
      specifier: mapKey,
      code: record.code,
      blobUrl: url,
    });
  }

  const inlineShim = createInlineShimScript({
    mockFs: options.mockFs,
    bridgeToken,
  }).replace(/<\/script/gi, '<\\/script');
  const importMapJson = JSON.stringify({ imports: importMap }).replace(/</g, '\\u003c');
  const injection = `${titleTag}<script>${inlineShim}</script>\n<script type="importmap">${importMapJson}</script>\n`;
  if (/<head\b[^>]*>/i.test(html)) {
    html = html.replace(/<head\b[^>]*>/i, (match) => `${match}\n${injection}`);
  } else if (/<html\b[^>]*>/i.test(html)) {
    html = html.replace(/<html\b[^>]*>/i, (match) => `${match}\n<head>\n${injection}</head>`);
  } else {
    html = injection + html;
  }

  return {
    html,
    entry,
    modules: previewModules,
    importMap,
    warnings,
    errors,
    bridgeToken,
    revoke() {
      for (const url of blobUrls) {
        try {
          URL.revokeObjectURL(url);
        } catch {
          // Ignore already-revoked URLs.
        }
      }
      blobUrls.length = 0;
    },
  };
}

function hasJsx(transforms: ('typescript' | 'jsx')[]): boolean {
  return transforms.includes('jsx');
}

function replaceAttribute(attributes: string, name: string, value: string): string {
  const pattern = new RegExp(`(\\s${name}\\s*=\\s*)(["'])([^"']*)\\2`, 'i');
  if (pattern.test(attributes)) {
    return attributes.replace(pattern, (_match, prefix: string) => `${prefix}"${value}"`);
  }
  return `${attributes} ${name}="${value}"`;
}
