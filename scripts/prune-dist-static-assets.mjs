/**
 * Drop unreferenced legacy static files from dist/ and compress oversized icons.
 * UI unchanged — removes duplicate copies left in public/ (not linked in HTML/manifest).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');

if (!fs.existsSync(dist)) {
  console.warn('prune-dist-static-assets: dist/ missing, skip');
  process.exit(0);
}

function walkHtml(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(full, out);
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const corpus = walkHtml(dist).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const manifestPath = path.join(dist, 'site.webmanifest');
const manifest = fs.existsSync(manifestPath) ? fs.readFileSync(manifestPath, 'utf8') : '';

function referenced(assetPath) {
  const name = assetPath.replace(/^\//, '');
  return corpus.includes(assetPath) || corpus.includes(name) || manifest.includes(assetPath);
}

const orphanCandidates = [
  'logo.png',
  'forum-logo.png',
  'favicon.png',
  'favicon-512.png',
  'favicon-192.png',
  'android-chrome-512x512.png',
  'android-chrome-192x192.png',
  'robrun-icon.jpg',
];

let removed = 0;
let saved = 0;

for (const file of orphanCandidates) {
  const full = path.join(dist, file);
  if (!fs.existsSync(full)) continue;
  if (referenced(`/${file}`)) continue;
  const stat = fs.statSync(full);
  saved += stat.size;
  fs.unlinkSync(full);
  removed += 1;
}

const compressTargets = [
  path.join(dist, 'android-chrome-512.png'),
  path.join(dist, 'android-chrome-512x512.png'),
  path.join(dist, 'images', 'ow2-round-logo.png'),
];

let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  sharp = null;
}

if (sharp) {
  for (const file of compressTargets) {
    if (!fs.existsSync(file)) continue;
    const before = fs.statSync(file).size;
    if (before < 120_000) continue;
    try {
      const buf = await sharp(file).png({ compressionLevel: 9, palette: true, quality: 80 }).toBuffer();
      if (buf.length < before) {
        fs.writeFileSync(file, buf);
        saved += before - buf.length;
      }
    } catch (err) {
      console.warn(`PNG compress skipped for ${path.relative(dist, file)}: ${err.message}`);
    }
  }
} else {
  console.warn('prune-dist-static-assets: sharp unavailable; skipped PNG recompression.');
}

console.log(
  `Pruned ${removed} unreferenced static asset(s); saved ~${(saved / 1024).toFixed(0)} KiB in dist/.`,
);