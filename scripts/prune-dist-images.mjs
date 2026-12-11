import fs from 'node:fs';
import path from 'node:path';

/** Drop source PNGs from dist — pages serve WebP variants only. */
const distImages = path.resolve('dist/images');

/** Brand/UI PNGs linked from HTML, manifest, or favicon.svg — never prune. */
const KEEP_PNG = new Set([
  'ow-mark-transparent.png',
  'ow2-logo.png',
  'ow2-round-logo.png',
]);

let removed = 0;
let bytes = 0;

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!/\.png$/i.test(entry.name)) continue;
    if (KEEP_PNG.has(entry.name)) continue;
    // Large gameplay/blog source PNGs (WebP variants ship instead).
    const stat = fs.statSync(full);
    if (stat.size < 80_000) continue;
    bytes += stat.size;
    fs.unlinkSync(full);
    removed += 1;
  }
}

walk(distImages);
console.log(
  `Pruned ${removed} source PNG(s) from dist/images (${(bytes / 1024 / 1024).toFixed(1)} MB).`,
);
