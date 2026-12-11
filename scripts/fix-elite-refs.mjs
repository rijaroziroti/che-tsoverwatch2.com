/**
 * Replace dead Elite product URLs with live catalog targets.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === 'dist' || e.name === '.astro') continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full);
    else if (/\.(ts|astro|mjs|md|txt)$/.test(e.name)) files.push(full);
  }
};
walk(path.join(root, 'src'));
for (const f of [path.join(root, 'public/llms.txt')]) if (fs.existsSync(f)) files.push(f);

const replacements = [
  [/\/products\/overwatch-2-cheats\/elite\//g, '/products/overwatch-2-cheats/pro/'],
  [/\/products\/overwatch-2-cheats\/elite/g, '/products/overwatch-2-cheats/pro/'],
  [/\[Elite\]\(\/blog\/elite\/\)/g, '[Lite vs Pro](/blog/lite-vs-pro/)'],
  [/\[Elite tier guide\]\(\/blog\/elite\/\)/g, '[Lite vs Pro](/blog/lite-vs-pro/)'],
  [/\[elite tier guide\]\(\/blog\/elite\/\)/gi, '[Lite vs Pro](/blog/lite-vs-pro/)'],
  [/\/blog\/elite\//g, '/blog/lite-vs-pro/'],
  [/\/forum\/what-is-in-the-elite-tier\//g, '/blog/lite-vs-pro/'],
  [/productPath\("elite"\)/g, 'productPath("pro")'],
  [/blogPostPath\("elite"\)/g, 'blogPostPath("lite-vs-pro")'],
];

let touched = 0;
for (const file of files) {
  if (file.includes('path-redirects.mjs')) continue;
  let text = fs.readFileSync(file, 'utf8');
  const before = text;
  for (const [re, to] of replacements) text = text.replace(re, to);
  if (text !== before) {
    fs.writeFileSync(file, text);
    touched++;
  }
}
console.log(`Updated ${touched} files (Elite → Pro / lite-vs-pro).`);