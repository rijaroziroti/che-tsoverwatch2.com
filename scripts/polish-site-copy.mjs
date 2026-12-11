/**
 * Light copy polish: blogs (TS data), forum, reviews — natural tone helpers.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');

const files = [
  'src/data/blog/posts.ts',
  'src/data/blog/feature-guide-posts.ts',
  'src/data/blog/keyword-posts.ts',
  'src/data/forum.ts',
  'src/data/reviews.ts',
  'src/i18n/en.ts',
];

function polishText(s) {
  let out = s;
  out = out.replace(/\*\*([^*]+)\*\*/g, '$1');
  out = out.replace(/—/g, ' - ');
  out = out.replace(/\s{2,}/g, ' ');
  out = out.replace(/,{2,}/g, ',');
  out = out.replace(/\.{3,}/g, '...');
  return out;
}

function stripInlineImageBlocks(content) {
  return content.replace(
    /\{\s*type:\s*["']image["'],[\s\S]*?\},?\s*\n/g,
    '',
  );
}

let total = 0;
for (const rel of files) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) continue;
  let text = fs.readFileSync(file, 'utf8');
  const before = text;
  if (rel.includes('blog/')) {
    text = stripInlineImageBlocks(text);
  }
  text = polishText(text);
  if (text !== before) {
    fs.writeFileSync(file, text, 'utf8');
    total++;
  }
}

console.log(`Polished ${total} files.`);