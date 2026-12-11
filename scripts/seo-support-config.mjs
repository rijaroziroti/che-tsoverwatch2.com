/**
 * Supporting blog slugs (indexable, self-canonical) + thin forum mirrors (noindex → guide).
 * Used by audit-seo-duplicates.mjs and audit-indexation.mjs after build.
 */
export const BLOG_SUPPORT_OF = [
  { slug: 'undetected-overwatch-2-cheats', canonical: '/blog/are-overwatch-2-cheats-safe/' },
  { slug: 'overwatch-2-aimbot-silent-magic-bullet', canonical: '/blog/aimbot/' },
  { slug: 'overwatch-2-loot-aim', canonical: '/blog/loot/' },
  { slug: 'overwatch-2-esp-wallhack', canonical: '/blog/esp/' },
  { slug: 'overwatch-2-anti-cheat-undetected', canonical: '/blog/are-overwatch-2-cheats-safe/' },
];

/** `/blog/elite/` is a meta-refresh duplicate of lite-vs-pro — not a supporting article. */
export const BLOG_REDIRECT_DUPLICATES = ['elite'];

/** Thin forum stubs (`thinMirror` in forum data) — noindex, canonical to guide. */
export const FORUM_MIRROR_THREADS = [
  { slug: 'esp-include', canonical: '/blog/esp/' },
  { slug: 'esp-setup', canonical: '/blog/esp/' },
  { slug: 'fov-settings', canonical: '/blog/fov/' },
  { slug: 'aim-smooth', canonical: '/blog/aimbot/' },
  { slug: 'shot-timing-drill', canonical: '/blog/bones/' },
  { slug: 'elite-tools', canonical: '/blog/lite-vs-pro/' },
  { slug: 'lite-pro', canonical: '/blog/lite-vs-pro/' },
  { slug: 'skin-info', canonical: '/blog/skins/' },
  { slug: 'eac-init', canonical: '/blog/eac-error/' },
  { slug: 'ext-loader', canonical: '/blog/external/' },
  { slug: 'stream-check', canonical: '/blog/stream-proof/' },
  { slug: 'hwid-check', canonical: '/blog/hwid/' },
  { slug: 'pre-install', canonical: '/blog/features/' },
  { slug: 'choose-tier', canonical: '/blog/buy-guide/' },
];

/** Full forum discussions (indexable, self-canonical). */
export const FORUM_UNIQUE_THREADS = [
  'admin-official',
  'practice-console',
  'aim-drill-safe',
  'after-patch',
  'lite-or-pro',
  'aim-drill-host',
];