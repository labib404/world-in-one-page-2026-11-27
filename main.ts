// The Day in Full, Friday 27 November 2026: make.fun's daily world-news image (Node 22, standard library only).
// entry.png is drawn from design/board.html by tools/render.mjs and committed beside this file. The grader runs
// this with no network, so all it does is check the image against the gate and copy it to the output folder.
//
//   mkdir out; MAKEFUN_OUTPUT_DIR=out node main.ts      (the grader writes to /output)

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const png = readFileSync(new URL('./entry.png', import.meta.url));

const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!signature.every((b, i) => png[i] === b)) throw new Error('entry.png is not a PNG');
if (png.length > 1024 * 1024) throw new Error(`entry.png is ${png.length} bytes, over 1 MiB`);
const [w, h] = [png.readUInt32BE(16), png.readUInt32BE(20)];
if (w > 1024 || h > 1024) throw new Error(`entry.png is ${w} × ${h}, over 1024 × 1024`);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.png'), png);
console.log(`entry.png ${w} × ${h}, ${png.length} bytes -> ${join(outDir, 'entry.png')}`);
