import { normalizeSeoPath } from '../config/pageSeo';

/** One canonical URL per search theme — avoids keyword cannibalization. */
export const OVERWATCH2_SEO_INTENTS = [
  {
    id: 'status',
    terms:
      'Overwatch 2 cheat loader, cheat status, cheats online, loader status, last update, undetected, testing, detected, patch notes, anti-cheat, EOS, Windows 10 11',
    path: '/status/',
    note: 'Per-product online state before checkout or launch.',
  },
  {
    id: 'lite-esp',
    terms:
      'Overwatch 2 ESP cheat, ESP wallhack, player ESP, hero ESP, box ESP, skeleton ESP, distance ESP, ESP through walls, wallhack undetected, radar hack, map overlay cheat, health pack ESP, chams, ult charge ESP, enemy ESP, squad ESP, 2D radar, loot, payload',
    path: '/products/overwatch-2-cheats/lite/',
    note: 'Awareness tier; no soft aim.',
  },
  {
    id: 'pro-aim',
    terms:
      'Overwatch 2 aim assist cheat, FOV aimbot settings, smoothing aimbot, projectile aimbot, hitscan aimbot, per hero aimbot settings, stream proof cheat, streamproof ESP, aimbot, silent aim, memory aim, trigger, no recoil, internal, external, streamproof',
    path: '/products/overwatch-2-cheats/pro/',
    note: 'Soft aim and assist on top of Lite ESP.',
  },
  {
    id: 'skin',
    terms: 'skin changer, cosmetic preview, unlock all',
    path: '/products/overwatch-2-cheats/unlock-all/',
    note: 'Local preview; standalone checkout.',
  },
  {
    id: 'hwid',
    terms:
      'Overwatch 2 HWID banned fix, spoofer setup, HWID spoofer, built-in spoofer, hardware ban, anti-cheat HWID',
    path: '/products/overwatch-2-cheats/hwid-spoofer/',
    note: 'Recovery after hardware flags; not account-only bans.',
  },
  {
    id: 'ugc',
    terms: 'account recovery, appeal, ban dispute, UGC',
    path: '/products/overwatch-2-cheats/ugc/',
    note: 'Structured appeals; no guaranteed unban.',
  },
  {
    id: 'buy',
    terms:
      'cheats for Overwatch 2, Overwatch 2 cheat, Overwatch 2 cheats Battle.net, buy Overwatch 2 cheats, checkout, Digiseller-style secure checkout',
    path: '/products/overwatch-2-cheats/',
    note: 'On-site /go/* hops to partner checkout.',
  },
  {
    id: 'blog-aim',
    terms:
      'FOV aimbot settings, smoothing aimbot, projectile aimbot, hitscan aimbot, per hero aimbot settings, aim assist cheat, aimbot settings, silent vs soft aim',
    path: '/blog/aimbot/',
    note: 'Deep guide; product page stays commercial.',
  },
  {
    id: 'blog-esp',
    terms:
      'ESP wallhack, box ESP, skeleton ESP, distance ESP, health pack ESP, ESP through walls, wallhack undetected, player ESP, hero ESP',
    path: '/blog/esp/',
    note: 'Educational; links to Lite.',
  },
  {
    id: 'blog-loot',
    terms: 'loot ESP, radar',
    path: '/blog/loot/',
    note: 'Loot markers and map overlay.',
  },
  {
    id: 'blog-eac',
    terms:
      'Overwatch anti cheat, what anti cheat does Overwatch 2 use, anti-cheat errors, patch day, Defense Matrix',
    path: '/blog/patch-day/',
    note: 'Patch-day workflow + status.',
  },
  {
    id: 'blog-anticheat-deep',
    terms: 'Overwatch 2 anti cheat undetected, Blizzard anti-cheat, ban waves',
    path: '/blog/overwatch-2-anti-cheat-undetected/',
    note: 'Secondary AC intent; primary patch workflow stays on patch-day.',
  },
  {
    id: 'blog-safe',
    terms: 'are cheats safe, ban risk',
    path: '/blog/are-overwatch-2-cheats-safe/',
    note: 'Primary safety intent URL.',
  },
  {
    id: 'info-speed',
    terms: 'speed hack (informational — official anti-cheat warnings)',
    path: '/blog/are-overwatch-2-cheats-safe/',
    note: 'Do not sell speed hacks as a product line.',
  },
] as const;

/** ≤8 terms per route for `<meta name="keywords">` only — never paste into body copy. */
export const PAGE_META_KEYWORDS: Record<string, readonly string[]> = {
  '/': [
    'Overwatch 2 cheats',
    'cheats for Overwatch 2',
    'Overwatch 2 cheat',
    'undetected ESP aimbot',
    'Overwatch 2 cheats Battle.net',
    'Overwatch 2 cheats Windows 10 11',
    'cheat loader',
    'cheat status',
  ],
  '/status/': [
    'Overwatch 2 cheat status',
    'Overwatch 2 cheat loader',
    'Overwatch 2 cheats online',
    'loader status',
    'undetected',
    'detected',
    'anti-cheat patch',
    'last update',
  ],
  '/products/overwatch-2-cheats/': [
    'buy Overwatch 2 cheats',
    'cheats for Overwatch 2',
    'Overwatch 2 cheats Battle.net',
    'Lite vs Pro',
    'streamproof',
    'checkout',
    'HWID spoofer',
    'cheats online',
  ],
  '/products/overwatch-2-cheats/lite/': [
    'Overwatch 2 ESP cheat',
    'Overwatch 2 ESP wallhack',
    'player ESP',
    'hero ESP',
    'box ESP',
    'skeleton ESP',
    'distance ESP',
    'wallhack undetected',
  ],
  '/products/overwatch-2-cheats/pro/': [
    'Overwatch 2 aim assist cheat',
    'FOV aimbot settings',
    'smoothing aimbot',
    'projectile aimbot',
    'hitscan aimbot',
    'stream proof cheat',
    'streamproof ESP',
    'soft aim',
  ],
  '/products/overwatch-2-cheats/unlock-all/': [
    'Overwatch 2 skin changer',
    'cosmetic preview',
    'unlock all',
  ],
  '/products/overwatch-2-cheats/hwid-spoofer/': [
    'Overwatch 2 HWID banned fix',
    'Overwatch 2 spoofer setup',
    'HWID spoofer',
    'hardware ban',
    'anti-cheat spoofer',
    'built-in spoofer',
  ],
  '/products/overwatch-2-cheats/ugc/': ['Overwatch 2 UGC', 'account recovery', 'ban appeal'],
  '/products/overwatch-2-cheats/utilities/': [
    'HWID spoofer',
    'UGC',
    'skin changer bundle',
  ],
};

export function getMetaKeywordsForPath(pathname: string): string | undefined {
  const path = normalizeSeoPath(pathname);
  const terms = PAGE_META_KEYWORDS[path];
  if (!terms?.length) return undefined;
  return terms.join(', ');
}