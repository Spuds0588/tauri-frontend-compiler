import { zipSync } from 'fflate';
import { isTauriProject, toBytes, toFileMap } from './files.js';
import type { FileInput, TauriProject } from './types.js';

export interface ZipOptions {
  /** Deflate compression level from 0 (store) to 9 (best). Defaults to 6. */
  compressLevel?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
}

/** Pack a project or file set into a ZIP archive. */
export function exportProjectZip(input: FileInput | TauriProject, options: ZipOptions = {}): Uint8Array {
  const files = toFileMap(input);
  const level = options.compressLevel ?? 6;
  const entries: Record<string, [Uint8Array, { level: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 }]> = {};
  for (const path of [...files.keys()].sort()) {
    entries[path] = [toBytes(files.get(path)!), { level }];
  }
  return zipSync(entries);
}

/** Download a project ZIP in a browser. Requires a DOM. */
export function downloadProjectZip(
  input: FileInput | TauriProject,
  filename?: string,
): void {
  if (typeof document === 'undefined' || typeof URL === 'undefined') {
    throw new Error('downloadProjectZip needs a browser environment. Use exportProjectZip instead.');
  }
  const name =
    filename ?? (isTauriProject(input) ? `${input.name}.zip` : 'tauri-project.zip');
  const zip = exportProjectZip(input);
  const blob = new Blob([zip as unknown as BlobPart], { type: 'application/zip' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = name.endsWith('.zip') ? name : `${name}.zip`;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
