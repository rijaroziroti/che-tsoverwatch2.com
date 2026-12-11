import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const dir = join(process.cwd(), 'src/data/blog');
const files = ['posts.ts', 'feature-guide-posts.ts', 'keyword-posts.ts'].map((f) => join(dir, f));

function wordCountFromBodySlice(bodySlice) {
  const texts = [];
  for (const m of bodySlice.matchAll(/\{\s*type:\s*["']h2["'],\s*text:\s*["']([^"']*)["']/g))
    texts.push(m[1]);
  for (const m of bodySlice.matchAll(/\{\s*type:\s*["']h3["'],\s*text:\s*["']([^"']*)["']/g))
    texts.push(m[1]);
  for (const m of bodySlice.matchAll(/\{\s*type:\s*["']p["'],\s*text:\s*["']([^"']*)["']/g))
    texts.push(m[1]);
  for (const m of bodySlice.matchAll(/\{\s*type:\s*["']ul["'],\s*items:\s*\[([\s\S]*?)\]\s*,/g)) {
    for (const item of m[1].matchAll(/["']([^"']*)["']/g)) texts.push(item[1]);
  }
  for (const m of bodySlice.matchAll(/q:\s*["']([^"']*)["'][\s\S]*?a:\s*["']([^"']*)["']/g)) {
    texts.push(m[1], m[2]);
  }
  return texts.join(' ').split(/\s+/).filter(Boolean).length;
}

function readMins(words) {
  return Math.max(4, Math.min(18, Math.ceil(words / 200)));
}

const report = [];

for (const file of files) {
  let s = readFileSync(file, 'utf8');
  const slugMatches = [...s.matchAll(/slug:\s*["']([^"']+)["']/g)];

  for (const { 1: slug, index: slugIdx } of slugMatches) {
    const bodyStart = s.indexOf('body:', slugIdx);
    if (bodyStart < 0) continue;
    const bodyOpen = s.indexOf('[', bodyStart);
    let depth = 0;
    let i = bodyOpen;
    for (; i < s.length; i++) {
      if (s[i] === '[') depth++;
      else if (s[i] === ']') {
        depth--;
        if (depth === 0) {
          i++;
          break;
        }
      }
    }
    const bodySlice = s.slice(bodyOpen, i);
    const words = wordCountFromBodySlice(bodySlice);
    const mins = readMins(words);
    report.push({ slug, words, mins });
    const rt = `${mins} min read`;

    const postOpen = s.lastIndexOf('{', slugIdx);
    const postClose = s.indexOf('},', slugIdx);
    if (postOpen < 0 || postClose < 0) continue;
    const section = s.slice(postOpen, postClose + 2);
    if (!/readTime:\s*["']/.test(section)) continue;
    const newSection = section.replace(/readTime:\s*["'][^"']*["']/, `readTime: "${rt}"`);
    if (newSection !== section) {
      s = s.slice(0, postOpen) + newSection + s.slice(postClose + 2);
    }
  }

  s = s.replace(/\*\*([^*]+)\*\*/g, '$1');
  writeFileSync(file, s);
  console.log('updated', file);
}

report.sort((a, b) => b.mins - a.mins);
console.log('top', report.slice(0, 5));
console.log('bottom', report.slice(-3));
console.log('distinct mins', [...new Set(report.map((r) => r.mins))].sort((a, b) => a - b));