/**
 * Soften AI-heavy phrasing site-wide (strings only — skips import paths).
 * Run: node scripts/humanize-voice.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
/** en.ts is huge — humanize via prettier-safe files only; patch en.ts manually */
const targets = [
  'src/data/faq.ts',
  'src/data/forum.ts',
  'src/data/products.ts',
  'src/data/reviews.ts',
  'src/data/blog/posts.ts',
  'src/data/blog/keyword-posts.ts',
  'src/data/blog/feature-guide-posts.ts',
  'src/config/pageSeo.ts',
  'src/config/blogPostMeta.ts',
  'src/config/forumPostMeta.ts',
  'src/pages/blog/index.astro',
  'src/pages/faq.astro',
  'src/pages/forum/index.astro',
  'src/pages/reviews.astro',
  'src/pages/404.astro',
  'public/llms.txt',
];

const rules = [
  [/secure checkout/gi, 'checkout'],
  [/High-intent/gi, 'Practical'],
  [/high-intent/gi, 'practical'],
  [/Module explainers/gi, 'Plain explainers'],
  [/live status banner/gi, 'status line'],
  [/Check the live status banner/gi, 'Check the status line'],
  [/check the live status banner/gi, 'check the status line'],
  [/Confirm the live status banner/gi, 'Glance at the status line'],
  [/always check the live status banner/gi, 'always check the status line first'],
  [/Re-check status after every/gi, 'Check status after'],
  [/delivered after checkout/gi, 'unlocked right after you pay'],
  [/via our secure checkout/gi, 'through checkout'],
  [/Shop Overwatch 2/g, 'Buy Overwatch 2'],
  [/Story and Competitive/g, 'matches and team fights'],
  [/Story, Competitive/g, 'matches, ranked queues'],
  [/for Story and/g, 'for'],
  [/for Story,/g, 'for'],
  [/Competitive ranked Competitive/g, 'online PvP'],
  [/Competitive and Competitive/g, 'matches'],
  [/free roam/gi, 'quick play'],
  [/lawmen/gi, 'cops'],
  [/gang tags/gi, 'team tags'],
  [/Posse and/gi, 'Party and'],
  [/posse/gi, 'party'],
  [/mounting indicators/gi, 'vehicle state'],
  [/Win shootouts\. Look Human\./g, "Aim help that still looks like you."],
  [/See Every Opponent\./g, "Know who's in the fight."],
  [/Read the Map Before They Do\./g, 'Map info before you commit.'],
  [/Finish Under Pressure\./g, 'Clutch shots without panic flicks.'],
  [/Extra Tools for Clutch Moments\./g, 'Extras when things get messy.'],
  [/Efficient Grind\. Zero Burnout\./g, 'Farm smarter, not obvious.'],
  [/Creators Stay Safe\./g, 'Stream without leaking overlays.'],
  [/See More of the Map\./g, 'Widen the camera a bit.'],
  [/Patch Day Ready\./g, 'Built for patch days.'],
  [/This guide walks/gi, "Here's how"],
  [/This page is supporting overview copy\./g, 'Quick overview — the deep dive is linked below.'],
  [/Primary guide:/g, 'Main write-up:'],
  [/Overwatch 2 Cheats Editorial/g, 'Editorial team'],
  [/without unbannable claims/gi, 'no fake “undetected forever” hype'],
  [/in plain language/gi, 'in plain terms'],
  [/Utilize/g, 'Use'],
  [/utilize/g, 'use'],
  [/Additionally,/g, 'Also,'],
  [/Furthermore,/g, 'Plus,'],
  [/In conclusion,/gi, 'Bottom line,'],
  [/It is important to note that/gi, 'Worth knowing:'],
  [/comprehensive/gi, 'full'],
  [/robust/gi, 'solid'],
  [/leverage/gi, 'use'],
  [/ensure/gi, 'make sure'],
  [/facilitate/gi, 'help'],
  [/—/g, ', '],
  [/ – /g, ', '],
  [/ · /g, ' · '],
  [/check live status/gi, 'check status'],
  [/Overwatch 2 hacks & cheats · check live status/gi, 'Overwatch 2 cheats · status before you launch'],
  [/Arthur Morgan/gi, 'hero squad'],
  [/Horseshoe Overlook/gi, 'Arcade'],
  [/ ,/g, ','],
  [/, ,/g, ', '],
];

let touched = 0;
for (const rel of targets) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) continue;
  let text = fs.readFileSync(file, 'utf8');
  const before = text;
  for (const [re, rep] of rules) {
    text = text.replace(re, rep);
  }
  if (text !== before) {
    fs.writeFileSync(file, text);
    touched++;
    console.log('humanized:', rel);
  }
}
console.log(`Done. Updated ${touched} files.`);