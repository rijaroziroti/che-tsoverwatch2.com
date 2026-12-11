import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const src =
  process.argv[2] ||
  'C:/Users/Admin/.cursor/projects/c-Users-Admin-Downloads-che-tsoverwatch2-com-main/assets/image-67e3cc9d-17ac-41f5-a388-10af017be8b7.png';
const pub = path.join(root, 'public');
const roundPng = path.join(pub, 'images/ow2-round-logo.png');

await sharp(src)
  .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 1 } })
  .png()
  .toFile(roundPng);

for (const s of [16, 32, 48]) {
  await sharp(src).resize(s, s, { fit: 'cover' }).png().toFile(path.join(pub, `favicon-${s}.png`));
}
await sharp(src).resize(32, 32, { fit: 'cover' }).toFile(path.join(pub, 'favicon.ico'));
await sharp(src).resize(180, 180, { fit: 'cover' }).png().toFile(path.join(pub, 'apple-touch-icon.png'));
await sharp(src).resize(192, 192, { fit: 'cover' }).png().toFile(path.join(pub, 'android-chrome-192x192.png'));
await sharp(src).resize(512, 512, { fit: 'cover' }).png().toFile(path.join(pub, 'android-chrome-512x512.png'));
await sharp(src).resize(96, 96, { fit: 'cover' }).webp({ quality: 90 }).toFile(path.join(pub, 'forum-logo.webp'));

console.log('Wrote ow2-round-logo, favicons, forum-logo.webp');