import fs from 'node:fs';

const postsPath = 'src/data/blog/posts.ts';
const enPath = 'src/i18n/en.ts';
let text = fs.readFileSync(postsPath, 'utf8');
let en = fs.readFileSync(enPath, 'utf8');

const updates = [
  {
    slug: 'cheat-codes',
    title: 'Buy Overwatch 2 Cheats vs Console Codes — What Works Online',
    seoTitle: 'Buy Overwatch 2 Cheats vs Console Codes | Online Guide',
  },
  {
    slug: 'console-tips',
    title: 'Overwatch 2 Cheats Setup Tips — From Practice to Live PvP',
    seoTitle: 'Overwatch 2 Cheats Setup Tips | Practice to Live PvP',
  },
  {
    slug: 'use-codes',
    title: 'How to Buy & Activate Overwatch 2 Cheats After Checkout',
    seoTitle: 'How to Buy & Activate Overwatch 2 Cheats | Setup',
  },
  {
    slug: 'features',
    title: 'Overwatch 2 Cheats Features — ESP Soft Aim & Utilities',
    seoTitle: 'Overwatch 2 Cheats Features | ESP Soft Aim',
  },
  {
    slug: 'console-cmds',
    title: 'Overwatch 2 Private Loader vs Offline Trainers — Buy the Right Tool',
    seoTitle: 'Overwatch 2 Private Loader vs Offline Trainers',
  },
  {
    slug: 'lite-vs-pro',
    title: 'Buy Overwatch 2 Lite vs Pro Cheats — Which Tier?',
    seoTitle: 'Buy Overwatch 2 Lite vs Pro Cheats | Tier Guide',
  },
  {
    slug: 'elite',
    title: 'Buy Overwatch 2 Elite Cheats — Full Competitive Suite',
    seoTitle: 'Buy Overwatch 2 Elite Cheats | Undetected ranked Suite',
  },
  {
    slug: 'aimbot',
    title: 'Buy Overwatch 2 Soft Aim & Aim Assist — Undetected Pro Tools',
    seoTitle: 'Buy Overwatch 2 Soft Aim & Aim Assist | Pro Tier',
  },
  {
    slug: 'esp',
    title: 'Buy Overwatch 2 ESP & Radar Cheats — Undetected Lite Setup',
    seoTitle: 'Buy Overwatch 2 ESP & Radar Cheats | Lite Setup',
  },
  {
    slug: 'fov',
    title: 'Buy Overwatch 2 FOV Camera Cheats with ESP Awareness',
    seoTitle: 'Buy Overwatch 2 FOV Camera Cheats | ESP Awareness',
  },
  {
    slug: 'skins',
    title: 'Buy Overwatch 2 Unlock All — Skin & Cosmetic Preview Utility',
    seoTitle: 'Buy Overwatch 2 Unlock All | Kit Skin Preview',
  },
  {
    slug: 'patch-day',
    title: 'Overwatch 2 Patch Day Checklist Before You Buy Hacks',
    seoTitle: 'Overwatch 2 Patch Day Checklist | Before You Buy',
  },
  {
    slug: 'hwid',
    title: 'Buy Overwatch 2 HWID Spoofer After an Game Ban — Reset Guide',
    seoTitle: 'Buy Overwatch 2 HWID Spoofer After Ban | Reset Guide',
  },
  {
    slug: 'buy-guide',
    title: 'How to Buy Overwatch 2 Cheats in 2026 — Lite Pro Elite',
    seoTitle: 'How to Buy Overwatch 2 Cheats 2026',
  },
  {
    slug: 'bones',
    title: 'Buy Overwatch 2 Soft Aim Profiles — Target Select & Weapon loadouts',
    seoTitle: 'Buy Overwatch 2 Soft Aim Profiles | Target Select',
  },
  {
    slug: 'valve-error',
    title: 'Blizzard anti-cheat Errors vs Buying Overwatch 2 UGC or HWID Help',
    seoTitle: 'Blizzard anti-cheat Errors | Overwatch 2 UGC & HWID Help',
  },
  {
    slug: 'external',
    title: 'Buy External Overwatch 2 Cheats — External Loader Delivery',
    seoTitle: 'Buy External Overwatch 2 Cheats | Undetected Loader',
  },
  {
    slug: 'stream-proof',
    title: 'Buy Stream-Proof Overwatch 2 Cheats for Creators — OBS Safe Overlay',
    seoTitle: 'Buy Stream-Proof Overwatch 2 Cheats | OBS Safe',
  },
];

for (const u of updates) {
  const titleBeforeSlug = new RegExp(
    `(title:\\s*")([^"]*)("\\s*,\\s*\\n\\s*slug:\\s*"${u.slug}")`,
  );
  const seoAfterSlug = new RegExp(
    `(slug:\\s*"${u.slug}"\\s*,\\s*\\n\\s*seoTitle:\\s*")([^"]*)(")`,
  );
  const titleBeforeSlugSingle = new RegExp(
    `(title:\\s*')([^']*)('\\s*,\\s*\\n\\s*slug:\\s*'${u.slug}')`,
  );

  if (titleBeforeSlug.test(text)) {
    text = text.replace(titleBeforeSlug, `$1${u.title}$3`);
  } else {
    console.warn('title miss posts', u.slug);
  }

  if (seoAfterSlug.test(text)) {
    text = text.replace(seoAfterSlug, `$1${u.seoTitle}$3`);
  } else {
    console.warn('seo miss posts', u.slug);
  }

  // Sync en.ts blog card titles when slug matches
  if (titleBeforeSlugSingle.test(en)) {
    en = en.replace(titleBeforeSlugSingle, `$1${u.title}$3`);
  }
}

fs.writeFileSync(postsPath, text);
fs.writeFileSync(enPath, en);
console.log('Updated blog H1s in posts.ts and synced en.ts card titles where matched.');
