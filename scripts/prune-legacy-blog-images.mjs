/**
 * Remove rebrand-era blog images (Rob Run menus, GTA-style gameplay) from public/ and dist/.
 * Only /images/blog/overwatch-2-*.{webp} should ship.
 */
import fs from 'node:fs';
import path from 'node:path';

const roots = [
  path.resolve('public/images/blog'),
  path.resolve('dist/images/blog'),
];

let removed = 0;
for (const dir of roots) {
  if (!fs.existsSync(dir)) continue;
  for (const name of fs.readdirSync(dir)) {
    if (!/\.webp$/i.test(name)) continue;
    if (name.startsWith('overwatch-2-')) continue;
    fs.unlinkSync(path.join(dir, name));
    removed++;
  }
}

console.log(`Pruned ${removed} legacy blog image file(s) (kept overwatch-2-* only).`);