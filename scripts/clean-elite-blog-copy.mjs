/**
 * Remove retired Elite tier from blog copy (tiers are Lite + Pro only).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = [
  'src/data/blog/posts.ts',
  'src/data/blog/keyword-posts.ts',
  'src/data/blog/feature-guide-posts.ts',
];

const rules = [
  [/Pro\/Elite/gi, 'Pro'],
  [/Lite, Pro,? and Elite/gi, 'Lite or Pro'],
  [/Lite, Pro, Elite/gi, 'Lite or Pro'],
  [/Lite or Pro or Elite/gi, 'Lite or Pro'],
  [/pick Lite for awareness or Pro\/Elite/gi, 'pick Lite for awareness or Pro'],
  [/checkout via Pro\/Elite/gi, 'checkout via Pro'],
  [/bundled with Elite/gi, 'on the skin changer product'],
  [/ships with Elite/gi, 'ships on Pro'],
  [/included with Elite/gi, 'available on Pro'],
  [/Elite pairs this/gi, 'Pro pairs this'],
  [/Elite adds/gi, 'Pro adds'],
  [/on Elite/gi, 'on Pro'],
  [/to Elite/gi, 'to Pro'],
  [/skip straight to Elite/gi, 'upgrade to Pro'],
  [/want Elite/gi, 'want Pro'],
  [/full suite,? Elite/gi, 'Pro'],
  [/\"Elite tier guide\"/g, '"Lite vs Pro guide"'],
  [/Elite tier/gi, 'Pro tier'],
  [/Elite slots/gi, 'Pro slots'],
  [/Buy Elite/gi, 'Buy Pro'],
  [/Choose Lite, Pro or Elite/gi, 'Choose Lite or Pro'],
  [/Lite \/ Pro \/ Elite/gi, 'Lite or Pro'],
  [/review Lite Pro Elite/gi, 'review Lite and Pro'],
  [/Lite Pro Elite checkout/gi, 'Lite or Pro checkout'],
  [/Pro vs Elite/gi, 'Lite vs Pro'],
  [/Safe Elite tuning/gi, 'Safe Pro tuning'],
  [/Skin unlock in Elite/gi, 'Skin unlock on Pro'],
  [/Get Elite/gi, 'Get Pro'],
  [/Elite extras/gi, 'Pro extras'],
  [/Elite Cosmetic/gi, 'Pro cosmetic'],
  [/headers: \["Module", "Lite", "Pro", "Elite"\]/g, 'headers: ["Module", "Lite", "Pro"]'],
  [/headers: \["Tier", "Lite", "Pro", "Elite"\]/g, 'headers: ["Tier", "Lite", "Pro"]'],
  [/headers: \["Feature", "Lite", "Pro", "Elite"\]/g, 'headers: ["Feature", "Lite", "Pro"]'],
  [/\[Elite\]\(\/products\/overwatch-2-cheats\/pro\/\)/g, '[Pro](/products/overwatch-2-cheats/pro/)'],
  [/Pro and Elite/gi, 'Pro'],
  [/with Pro or Elite/gi, 'with Pro'],
  [/if you bought Pro or Elite/gi, 'if you bought Pro'],
];

function stripEliteTableColumn(text) {
  return text.replace(
    /(\[\s*(?:"[^"]*"|'[^']*'|\{[^}]*\}),?\s*){3}"[^"]*",?\s*"([^"]*)",?\s*\]/g,
    (row) => {
      if (!/Elite/.test(row)) return row;
      const cells = [...row.matchAll(/"([^"]*)"/g)].map((m) => m[1]);
      if (cells.length === 4 && row.includes('Lite') && row.includes('Pro')) {
        return `["${cells[0]}", "${cells[1]}", "${cells[2]}"]`;
      }
      return row;
    },
  );
}

let n = 0;
for (const rel of files) {
  const file = path.join(root, rel);
  let text = fs.readFileSync(file, 'utf8');
  const before = text;
  for (const [re, to] of rules) text = text.replace(re, to);
  text = stripEliteTableColumn(text);
  if (text !== before) {
    fs.writeFileSync(file, text);
    n++;
  }
}
console.log(`Elite blog cleanup touched ${n} file(s).`);