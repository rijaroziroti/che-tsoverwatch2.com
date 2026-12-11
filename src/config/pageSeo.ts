/**
 * Unique titles, meta descriptions (≤150 chars), and on-page H1/H2 per route.
 * Aligned to Overwatch 2 cheat SERPs: ESP, aimbot, radar, anti-cheat, HWID.
 */
export interface PageSeoEntry {
  title: string;
  description: string;
  h1: string;
  /** Optional visible subheading (e.g. blog index). */
  h2?: string;
}

export const META_DESC_MAX = 150;

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Overwatch 2 Cheats 2026 | ESP, Soft Aim & Spoofer',
    description:
      'Lite ESP, Pro soft aim, HWID spoofer & skin tools for Battle.net PC. Check live status, pick a tier, checkout when the loader is online.',
    h1: 'Overwatch 2 Cheats',
    h2: 'Undetected ESP, Aimbot & Wallhack',
  },
  '/products/overwatch-2-cheats/': {
    title: 'Buy Overwatch 2 Cheats | Lite, Pro & Utilities',
    description:
      'Compare OW2 cheat tiers—Lite ESP, Pro aimbot, skin changer, HWID spoofer & UGC. Live status, secure checkout, patch-day loader updates.',
    h1: 'Buy Overwatch 2 Cheats for PC',
    h2: 'ESP, Aimbot & HWID Spoofer',
  },
  '/products/overwatch-2-cheats/lite/': {
    title: 'Overwatch 2 Lite Cheats | ESP Wallhack & Radar',
    description:
      'OW2 Lite: player ESP, map overlay & FOV cam for Quick Play and Ranked. Entry tier without soft aim—Windows Battle.net checkout.',
    h1: 'Overwatch 2 ESP Cheat — Wallhack & Radar',
  },
  '/products/overwatch-2-cheats/pro/': {
    title: 'Overwatch 2 Pro Cheats | Soft Aim + Full ESP',
    description:
      'OW2 Pro adds humanized soft aim on top of Lite ESP. Popular pick for Ranked and team fights on Battle.net PC—check status first.',
    h1: 'Overwatch 2 Aimbot Cheats — Soft Aim & ESP',
  },
  '/products/overwatch-2-cheats/unlock-all/': {
    title: 'Overwatch 2 Skin Changer | Local Skin Preview',
    description:
      'Preview OW2 skins and cosmetics on your client for clips and testing. Standalone checkout—see what others see online before you buy.',
    h1: 'Overwatch 2 Skin Changer Hack — Unlock Skins',
  },
  '/products/overwatch-2-cheats/hwid-spoofer/': {
    title: 'Overwatch 2 HWID Spoofer | After Hardware Ban',
    description:
      'Rotate disk, MAC & GPU IDs after Blizzard hardware flags. OW2 HWID spoofer with portal guides and Discord setup help.',
    h1: 'Overwatch 2 HWID Spoofer — Bypass Hardware Ban',
  },
  '/products/overwatch-2-cheats/ugc/': {
    title: 'Overwatch 2 UGC | Ban Appeal & Account Help',
    description:
      'Organize Battle.net ban appeals—case notes, docs & follow-up for OW2 account holds. Know limits before you rebuy cheats.',
    h1: 'Overwatch 2 Ban Appeal & Account Recovery Tools',
  },
  '/products/overwatch-2-cheats/utilities/': {
    title: 'Overwatch 2 Utilities | Spoofer vs UGC',
    description:
      'Pick HWID spoofer or UGC recovery for OW2 access problems. Compare features, requirements & checkout paths in one place.',
    h1: 'Overwatch 2 Cheat Utilities — Spoofer & Recovery',
  },
  '/blog/': {
    title: 'Overwatch 2 Cheat Guides | ESP, Aimbot & Setup',
    description:
      'OW2 buyer guides: ESP vs aimbot, patch-day checks, HWID resets, checkout safety & Ranked presets for Battle.net PC.',
    h1: 'Overwatch 2 cheats guides',
    h2: 'Aimbot, ESP wallhack & loader setup',
  },
  '/forum/': {
    title: 'Overwatch 2 Cheats Forum | Buyer Q&A',
    description:
      'Real threads on OW2 ESP tuning, Lite vs Pro, patch downtime, HWID bans & loader fixes—summaries link to full guides.',
    h1: 'Overwatch 2 Cheats Forum',
    h2: 'ESP, loader & patch talk',
  },
  '/reviews/': {
    title: 'Overwatch 2 Cheats Reviews | Buyer Feedback',
    description:
      'Honest OW2 buyer notes on Lite, Pro, spoofer & utilities—setup time, patch speed, support replies & what still annoys people.',
    h1: 'Overwatch 2 Cheats Reviews',
    h2: 'Verified Buyer Ratings',
  },
  '/faq/': {
    title: 'Overwatch 2 Cheats FAQ | Bans, Loader & Tiers',
    description:
      'Pre-purchase OW2 answers: Windows setup, Battle.net-only play, ban risk, loader delivery, HWID tools & refund basics.',
    h1: 'Overwatch 2 Cheats FAQ',
    h2: 'Setup, Loader & Tiers',
  },
  '/terms/': {
    title: 'Terms of Sale | Overwatch 2 Cheats Store',
    description:
      'License rules for OW2 hack purchases—personal use, delivery, refunds, ban disclaimer & acceptable use on cheatsoverwatch2.com.',
    h1: 'Terms of Sale',
  },
  '/about/': {
    title: 'About Us | cheatsoverwatch2.com',
    description:
      'Who runs OW2 Cheats: tiered ESP & aim products, utilities, patch-day updates & Discord support when the loader acts up.',
    h1: 'About Overwatch 2 Cheats',
  },
  '/status/': {
    title: 'OW2 Cheat Status | Loader Online Check',
    description:
      'See if Overwatch 2 Lite, Pro, skin changer, HWID spoofer & UGC are online before you pay or launch the loader.',
    h1: 'Overwatch 2 Cheat Loader Status — Live Online Check',
  },
  '/support/': {
    title: 'Overwatch 2 Support | Loader & Checkout Help',
    description:
      'Discord tickets for OW2 loader errors, spoofer setup & missing portal keys. Have your order ID ready when you write.',
    h1: 'Overwatch 2 Cheats Support — Loader & Checkout Help',
  },
  '/privacy/': {
    title: 'Privacy Policy | cheatsoverwatch2.com',
    description:
      'How we use cookies, analytics, Discord tickets & checkout partners—and what we keep when you browse or buy OW2 tools.',
    h1: 'Privacy Policy',
  },
  '/404/': {
    title: 'Page Not Found | Overwatch 2 Cheats',
    description:
      'That link is dead. Head back to OW2 products, guides, status or support on cheatsoverwatch2.com.',
    h1: 'Page not found',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}

export function getPageH1(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h1;
}

export function getPageH2(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h2;
}