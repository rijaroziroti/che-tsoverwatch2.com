/**
 * Navbar: OW2 heroes badge (black corners → transparent).
 * Favicon / manifest / schema: Overwatch mark (checkerboard → transparent).
 *
 * Sources: assets/user-nav-heroes.png, assets/user-ow-mark.png (copied from chat uploads).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const assets = path.join(root, 'assets');
const navSrc = path.join(assets, 'user-nav-heroes.png');
const markSrc = path.join(assets, 'user-ow-mark.png');
const pub = path.join(root, 'public');

function isCheckerBg(r, g, b) {
  const avg = (r + g + b) / 3;
  const spread = Math.max(r, g, b) - Math.min(r, g, b);
  return avg >= 195 && spread <= 28;
}

function isBlackBg(r, g, b) {
  return r <= 28 && g <= 28 && b <= 28;
}

async function loadRgba(file) {
  const { default: sharp } = await import('sharp');
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height, sharp };
}

async function writePngFromRgba(outPath, data, width, height, sharp) {
  await sharp(data, { raw: { width, height, channels: 4 } }).png().toFile(outPath);
}

async function processMark() {
  const { data, width, height, sharp } = await loadRgba(markSrc);
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (isCheckerBg(r, g, b)) data[i + 3] = 0;
  }
  const transparent = path.join(pub, 'images', 'ow-mark-transparent.png');
  fs.mkdirSync(path.dirname(transparent), { recursive: true });
  await sharp(data, { raw: { width, height, channels: 4 } })
    .resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(transparent);

  const sizes = [
    [16, 'favicon-16.png'],
    [32, 'favicon-32.png'],
    [48, 'favicon-48.png'],
    [192, 'android-chrome-192.png'],
    [512, 'android-chrome-512.png'],
    [180, 'apple-touch-icon.png'],
  ];
  for (const [size, name] of sizes) {
    await sharp(transparent)
      .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(path.join(pub, name));
  }
  await sharp(transparent)
    .resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toFile(path.join(pub, 'favicon.ico'));
  console.log('Wrote favicon + touch icons from Overwatch mark.');
}

async function processNav() {
  const { data, width, height, sharp } = await loadRgba(navSrc);
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (isBlackBg(r, g, b)) data[i + 3] = 0;
  }
  const out = path.join(pub, 'images', 'nav-ow2-heroes.webp');
  await sharp(data, { raw: { width, height, channels: 4 } })
    .webp({ quality: 88, alphaQuality: 100 })
    .toFile(out);
  console.log(`Wrote ${path.relative(root, out)} (navbar only).`);
}

if (!fs.existsSync(navSrc) || !fs.existsSync(markSrc)) {
  console.error('Missing assets/user-nav-heroes.png or assets/user-ow-mark.png');
  process.exit(1);
}

await processMark();
await processNav();