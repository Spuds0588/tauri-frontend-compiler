import type { FileContent, FileInput, TauriProject } from './types.js';

export const textEncoder = new TextEncoder();
export const textDecoder = new TextDecoder();

export function encodeText(text: string): Uint8Array {
  return textEncoder.encode(text);
}

export function decodeText(bytes: Uint8Array): string {
  return textDecoder.decode(bytes);
}

export function toBytes(content: FileContent): Uint8Array {
  return typeof content === 'string' ? textEncoder.encode(content) : content;
}

export function toText(content: FileContent): string {
  return typeof content === 'string' ? content : textDecoder.decode(content);
}

/**
 * Normalize a project path to POSIX form without a leading slash.
 * Throws when the path tries to escape the project root.
 */
export function normalizeProjectPath(path: string): string {
  const parts: string[] = [];
  for (const part of path.replace(/\\/g, '/').split('/')) {
    if (part === '' || part === '.') continue;
    if (part === '..') {
      if (parts.length === 0) throw new Error(`Path escapes the project root: ${path}`);
      parts.pop();
    } else {
      parts.push(part);
    }
  }
  return parts.join('/');
}

export function isTauriProject(input: unknown): input is TauriProject {
  return (
    typeof input === 'object' &&
    input !== null &&
    'files' in input &&
    (input as TauriProject).files instanceof Map
  );
}

/** Convert a file record, map or project into a normalized file map. */
export function toFileMap(input: FileInput | TauriProject): Map<string, FileContent> {
  const files = new Map<string, FileContent>();
  if (isTauriProject(input)) {
    for (const [path, content] of input.files) {
      files.set(normalizeProjectPath(path), content);
    }
    return files;
  }
  const entries = input instanceof Map ? input.entries() : Object.entries(input);
  for (const [path, content] of entries) {
    files.set(normalizeProjectPath(path), content);
  }
  return files;
}

export function joinProjectPath(...parts: string[]): string {
  return normalizeProjectPath(parts.filter(Boolean).join('/'));
}

export function dirnameProjectPath(path: string): string {
  const normalized = normalizeProjectPath(path);
  const index = normalized.lastIndexOf('/');
  return index === -1 ? '' : normalized.slice(0, index);
}

/** Resolve an import specifier relative to an importer path. Returns null when it escapes the root. */
export function resolveRelativePath(fromFile: string, specifier: string): string | null {
  const clean = specifier.split(/[?#]/)[0] ?? specifier;
  const base = clean.startsWith('/')
    ? []
    : dirnameProjectPath(fromFile).split('/').filter(Boolean);
  // An importer that is not a real file (for example an inline script key) still resolves from its directory.
  const raw = [...base, ...clean.split('/')];
  const parts: string[] = [];
  for (const part of raw) {
    if (part === '' || part === '.' || part === '..') {
      if (part === '..') {
        if (parts.length === 0) return null;
        parts.pop();
      }
      continue;
    }
    parts.push(part);
  }
  return parts.join('/');
}

export function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

export function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

const MIME_TYPES: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
  bmp: 'image/bmp',
  avif: 'image/avif',
  woff: 'font/woff',
  woff2: 'font/woff2',
  ttf: 'font/ttf',
  otf: 'font/otf',
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  ogg: 'audio/ogg',
  mp4: 'video/mp4',
  webm: 'video/webm',
  json: 'application/json',
  txt: 'text/plain',
  html: 'text/html',
  css: 'text/css',
  js: 'text/javascript',
  wasm: 'application/wasm',
};

export function mimeTypeForPath(path: string): string {
  const extension = path.split('.').pop()?.toLowerCase() ?? '';
  return MIME_TYPES[extension] ?? 'application/octet-stream';
}

export function isAssetPath(path: string): boolean {
  const extension = path.split('.').pop()?.toLowerCase() ?? '';
  return extension in MIME_TYPES;
}

export function bytesToDataUrl(bytes: Uint8Array, mimeType: string): string {
  return `data:${mimeType};base64,${bytesToBase64(bytes)}`;
}
