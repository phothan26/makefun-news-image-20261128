// news-image-20261128 entry (Node 22, standard library only).
//
// The repository holds the finished picture as one line of base64 in
// entry.png.b64. This program decodes that line and writes the PNG to
// /output/entry.png (or to $MAKEFUN_OUTPUT_DIR when set, for local runs).
// It checks the decoded bytes really are a 1024x1024 PNG before writing
// anything, and it refuses to run when they are not.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function pngSize(bytes: Buffer): { width: number; height: number } | null {
  if (bytes.length < 24) return null;
  for (let i = 0; i < PNG_MAGIC.length; i++) {
    if (bytes[i] !== PNG_MAGIC[i]) return null;
  }
  if (bytes.toString('latin1', 12, 16) !== 'IHDR') return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

const here = new URL('.', import.meta.url).pathname;
const encoded = readFileSync(join(here, 'entry.png.b64'), 'utf8').trim();
if (!/^[A-Za-z0-9+/=]+$/.test(encoded)) {
  fail('entry.png.b64 is not a single line of base64');
}
const picture = Buffer.from(encoded, 'base64');
const size = pngSize(picture);
if (size === null) {
  fail('decoded entry.png.b64 is not a PNG');
}
if (size.width !== EXPECTED_WIDTH || size.height !== EXPECTED_HEIGHT) {
  fail(
    `decoded picture is ${size.width}x${size.height}, ` +
      `expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.png');
writeFileSync(target, picture, { mode: 0o644 });
// The container's umask strips the world-readable bit from the mode above,
// and the gate reads this file, so make the file we just created
// world-readable. Only our own file is ever chmodded, never the directory.
try {
  chmodSync(target, 0o644);
} catch {
  // A filesystem that refused the write above would already have failed.
}
console.log(`main.ts: wrote ${target} (${picture.length} bytes, 1024x1024 PNG)`);
