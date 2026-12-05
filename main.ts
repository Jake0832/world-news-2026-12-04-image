// World news of Friday 4 December 2026, in one image (Node 22, standard library only).
// The image beside this file is copied to /output/entry.png. The gate takes a whole
// PNG or JPEG of at most 1 MiB and 1024 by 1024 pixels; the judge sees exactly the
// bytes copied. Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
copyFileSync(src, join(outDir, 'entry.png'));

// Local sanity check (the server gate checks the whole file as well): the
// image must be a PNG or JPEG of at most 1 MiB and 1024 by 1024 pixels.
const bytes = readFileSync(src);
const isPng = bytes.length >= 24 && bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
if (!isPng) throw new Error('entry.png is not a PNG');
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (bytes.length > 1048576) throw new Error(`entry.png is ${bytes.length} bytes (max 1048576)`);
if (width > 1024 || height > 1024) throw new Error(`entry.png is ${width}x${height} (max 1024x1024)`);
console.log(`entry.png OK: ${bytes.length} bytes, ${width}x${height}`);
