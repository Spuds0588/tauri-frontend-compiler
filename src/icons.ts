import { zlibSync } from 'fflate';
import type { IconOptions } from './types.js';

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = CRC_TABLE[(crc ^ bytes[i]!) & 0xff]! ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function concatBytes(parts: Uint8Array[]): Uint8Array {
  let length = 0;
  for (const part of parts) length += part.length;
  const output = new Uint8Array(length);
  let offset = 0;
  for (const part of parts) {
    output.set(part, offset);
    offset += part.length;
  }
  return output;
}

function writeUint32BE(value: number): Uint8Array {
  return new Uint8Array([(value >>> 24) & 0xff, (value >>> 16) & 0xff, (value >>> 8) & 0xff, value & 0xff]);
}

function writeUint32LE(value: number): Uint8Array {
  return new Uint8Array([value & 0xff, (value >>> 8) & 0xff, (value >>> 16) & 0xff, (value >>> 24) & 0xff]);
}

function writeUint16LE(value: number): Uint8Array {
  return new Uint8Array([value & 0xff, (value >>> 8) & 0xff]);
}

function pngChunk(type: string, data: Uint8Array): Uint8Array {
  const typeBytes = new TextEncoder().encode(type);
  const body = concatBytes([typeBytes, data]);
  return concatBytes([writeUint32BE(data.length), body, writeUint32BE(crc32(body))]);
}

/** Encode RGBA pixels as a PNG file. */
export function encodePng(width: number, height: number, rgba: Uint8Array): Uint8Array {
  const stride = width * 4;
  const raw = new Uint8Array((stride + 1) * height);
  for (let y = 0; y < height; y += 1) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0;
    raw.set(rgba.subarray(y * stride, (y + 1) * stride), rowStart + 1);
  }
  const header = new Uint8Array(13);
  header.set(writeUint32BE(width), 0);
  header.set(writeUint32BE(height), 4);
  header[8] = 8; // bit depth
  header[9] = 6; // RGBA
  header[10] = 0;
  header[11] = 0;
  header[12] = 0;
  const signature = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const idat = zlibSync(raw, { level: 9 });
  return concatBytes([
    signature,
    pngChunk('IHDR', header),
    pngChunk('IDAT', idat),
    pngChunk('IEND', new Uint8Array(0)),
  ]);
}

function parseHex(color: string): [number, number, number] {
  const value = color.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(value)) {
    return [
      parseInt(value[0]! + value[0]!, 16),
      parseInt(value[1]! + value[1]!, 16),
      parseInt(value[2]! + value[2]!, 16),
    ];
  }
  if (/^[0-9a-fA-F]{6}$/.test(value)) {
    return [
      parseInt(value.slice(0, 2), 16),
      parseInt(value.slice(2, 4), 16),
      parseInt(value.slice(4, 6), 16),
    ];
  }
  throw new Error(`Invalid icon color: ${color}. Use a hex color such as #2563eb.`);
}

function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

/** Render a simple rounded-square app icon with a ring mark as RGBA pixels. */
export function renderIconPixels(size: number, options: IconOptions = {}): Uint8Array {
  const from = parseHex(options.color ?? '#2563eb');
  const to = parseHex(options.accent ?? '#7c3aed');
  const pixels = new Uint8Array(size * size * 4);
  const half = size / 2;
  const radius = size * 0.22;
  const ringCenter = size * 0.24;
  const ringHalfWidth = size * 0.045;
  const dotRadius = size * 0.065;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const px = x + 0.5 - half;
      const py = y + 0.5 - half;
      const qx = Math.abs(px) - (half - radius);
      const qy = Math.abs(py) - (half - radius);
      const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
      const inside = Math.min(Math.max(qx, qy), 0);
      const distance = outside + inside - radius;
      const shapeAlpha = clamp01(0.5 - distance);

      // Diagonal gradient background.
      const t = clamp01((x + y) / (2 * size));
      let r = from[0] + (to[0] - from[0]) * t;
      let g = from[1] + (to[1] - from[1]) * t;
      let b = from[2] + (to[2] - from[2]) * t;

      // White ring and center dot.
      const centerDistance = Math.hypot(px, py);
      const ringAlpha = clamp01(0.5 - (Math.abs(centerDistance - ringCenter) - ringHalfWidth));
      const dotAlpha = clamp01(0.5 - (centerDistance - dotRadius));
      const markAlpha = Math.max(ringAlpha, dotAlpha);
      r = r + (255 - r) * markAlpha;
      g = g + (255 - g) * markAlpha;
      b = b + (255 - b) * markAlpha;

      const offset = (y * size + x) * 4;
      pixels[offset] = Math.round(r);
      pixels[offset + 1] = Math.round(g);
      pixels[offset + 2] = Math.round(b);
      pixels[offset + 3] = Math.round(shapeAlpha * 255);
    }
  }
  return pixels;
}

/** Build a Windows `.ico` file that embeds PNG images. */
export function encodeIco(images: { size: number; png: Uint8Array }[]): Uint8Array {
  const header = concatBytes([
    writeUint16LE(0),
    writeUint16LE(1),
    writeUint16LE(images.length),
  ]);
  const entries: Uint8Array[] = [];
  let offset = 6 + images.length * 16;
  for (const image of images) {
    const dimension = image.size >= 256 ? 0 : image.size;
    entries.push(
      concatBytes([
        new Uint8Array([dimension, dimension, 0, 0]),
        writeUint16LE(1),
        writeUint16LE(32),
        writeUint32LE(image.png.length),
        writeUint32LE(offset),
      ]),
    );
    offset += image.png.length;
  }
  return concatBytes([header, ...entries, ...images.map((image) => image.png)]);
}

/** Build a macOS `.icns` file from PNG entries. */
export function encodeIcns(images: { type: string; png: Uint8Array }[]): Uint8Array {
  const chunks = images.map((image) =>
    concatBytes([new TextEncoder().encode(image.type), writeUint32BE(image.png.length + 8), image.png]),
  );
  const body = concatBytes(chunks);
  return concatBytes([new TextEncoder().encode('icns'), writeUint32BE(body.length + 8), body]);
}

/**
 * Generate desktop icons plus a 1024px source icon for `tauri icon`.
 * Paths are relative to the project root.
 */
export function generateIcons(options: IconOptions = {}): Record<string, Uint8Array> {
  const pngCache = new Map<number, Uint8Array>();
  const png = (size: number): Uint8Array => {
    let cached = pngCache.get(size);
    if (!cached) {
      cached = encodePng(size, size, renderIconPixels(size, options));
      pngCache.set(size, cached);
    }
    return cached;
  };

  const ico = encodeIco([16, 32, 48, 64, 128, 256].map((size) => ({ size, png: png(size) })));
  const icns = encodeIcns([
    { type: 'ic11', png: png(32) },
    { type: 'ic12', png: png(64) },
    { type: 'ic07', png: png(128) },
    { type: 'ic08', png: png(256) },
    { type: 'ic09', png: png(512) },
    { type: 'ic10', png: png(1024) },
  ]);

  return {
    'src-tauri/icons/32x32.png': png(32),
    'src-tauri/icons/128x128.png': png(128),
    'src-tauri/icons/128x128@2x.png': png(256),
    'src-tauri/icons/icon.png': png(512),
    'src-tauri/icons/icon.ico': ico,
    'src-tauri/icons/icon.icns': icns,
    'src-tauri/icons/app-icon.png': png(1024),
  };
}
