import fs from 'node:fs';

const map = {
  'cheat-codes': 'Buy Overwatch 2 Cheats vs Console Codes — What Works Online',
  'console-tips': 'Overwatch 2 Cheats Setup Tips — From Practice to Live PvP',
  'use-codes': 'How to Buy & Activate Overwatch 2 Cheats After Checkout',
  features: 'Overwatch 2 Cheats Features — ESP Soft Aim & Utilities',
  'console-cmds': 'Overwatch 2 Private Loader vs Offline Trainers — Buy the Right Tool',
  'lite-vs-pro': 'Buy Overwatch 2 Lite vs Pro Cheats — Which Tier?',
  elite: 'Buy Overwatch 2 Elite Cheats — Full Competitive Suite',
  aimbot: 'Buy Overwatch 2 Soft Aim & Aim Assist — Undetected Pro Tools',
  esp: 'Buy Overwatch 2 ESP & Radar Cheats — Undetected Lite Setup',
  fov: 'Buy Overwatch 2 FOV Camera Cheats with ESP Awareness',
  skins: 'Buy Overwatch 2 Unlock All — Skin & Cosmetic Preview Utility',
  'patch-day': 'Overwatch 2 Patch Day Checklist Before You Buy Hacks',
  hwid: 'Buy Overwatch 2 HWID Spoofer After an Game Ban — Reset Guide',
  'buy-guide': 'How to Buy Overwatch 2 Cheats in 2026 — Lite Pro Elite',
  bones: 'Buy Overwatch 2 Soft Aim Profiles — Target Select & Weapon loadouts',
  'valve-error': 'Blizzard anti-cheat Errors vs Buying Overwatch 2 UGC or HWID Help',
  external: 'Buy External Overwatch 2 Cheats — External Loader Delivery',
  'stream-proof': 'Buy Stream-Proof Overwatch 2 Cheats for Creators — OBS Safe Overlay',
};

const seoMap = {
  'cheat-codes': 'Buy Overwatch 2 Cheats vs Console Codes | Online Guide',
  'console-tips': 'Overwatch 2 Cheats Setup Tips | Practice to Live PvP',
  'use-codes': 'How to Buy & Activate Overwatch 2 Cheats | Setup',
  features: 'Overwatch 2 Cheats Features | ESP Soft Aim',
  'console-cmds': 'Overwatch 2 Private Loader vs Offline Trainers',
  'lite-vs-pro': 'Buy Overwatch 2 Lite vs Pro Cheats | Tier Guide',
  elite: 'Buy Overwatch 2 Elite Cheats | Undetected ranked Suite',
  aimbot: 'Buy Overwatch 2 Soft Aim & Aim Assist | Pro Tier',
  esp: 'Buy Overwatch 2 ESP & Radar Cheats | Lite Setup',
  fov: 'Buy Overwatch 2 FOV Camera Cheats | ESP Awareness',
  skins: 'Buy Overwatch 2 Unlock All | Kit Skin Preview',
  'patch-day': 'Overwatch 2 Patch Day Checklist | Before You Buy',
  hwid: 'Buy Overwatch 2 HWID Spoofer After Ban | Reset Guide',
  'buy-guide': 'How to Buy Overwatch 2 Cheats 2026',
  bones: 'Buy Overwatch 2 Soft Aim Profiles | Target Select',
  'valve-error': 'Blizzard anti-cheat Errors | Overwatch 2 UGC & HWID Help',
  external: 'Buy External Overwatch 2 Cheats | Undetected Loader',
  'stream-proof': 'Buy Stream-Proof Overwatch 2 Cheats | OBS Safe',
};

let posts = fs.readFileSync('src/data/blog/posts.ts', 'utf8');
let en = fs.readFileSync('src/i18n/en.ts', 'utf8');

for (const [slug, title] of Object.entries(map)) {
  // posts: title may use " or '; slug may use " or '
  posts = posts.replace(
    new RegExp(`(title:\\s*["'])([^"']*)(["']\\s*,\\s*\\n\\s*slug:\\s*["']${slug}["'])`),
    `$1${title}$3`,
  );
  posts = posts.replace(
    new RegExp(`(slug:\\s*["']${slug}["']\\s*,\\s*\\n\\s*seoTitle:\\s*["'])([^"']*)(["'])`),
    `$1${seoMap[slug]}$3`,
  );

  en = en.replace(
    new RegExp(`(title:\\s*["'])([^"']*)(["']\\s*,\\s*\\n\\s*slug:\\s*["']${slug}["'])`),
    `$1${title}$3`,
  );
}

fs.writeFileSync('src/data/blog/posts.ts', posts);
fs.writeFileSync('src/i18n/en.ts', en);
console.log('Synced remaining titles/seoTitles');
