/**
 * One primary URL per search intent — use on hub pages and internal linking.
 * Secondary URLs support the primary; long-tail supporting blogs stay indexable with self-canonicals.
 */
export interface SeoIntentRow {
  intent: string;
  primaryPath: string;
  primaryLabel: string;
  secondary: { path: string; label: string }[];
  rule: string;
}

export const SEO_INTENT_MAP: SeoIntentRow[] = [
  {
    intent: 'Buy / transactional Overwatch 2 cheats',
    primaryPath: '/products/overwatch-2-cheats/',
    primaryLabel: 'Products hub',
    secondary: [
      { path: '/products/overwatch-2-cheats/pro/', label: 'Pro soft aim' },
      { path: '/products/overwatch-2-cheats/lite/', label: 'Lite ESP' },
      { path: '/blog/buy-guide/', label: 'Buy guide' },
      { path: '/status/', label: 'Loader status' },
    ],
    rule: 'Money intent → hub or tier page; always check status before checkout.',
  },
  {
    intent: 'Safe / status / ban risk',
    primaryPath: '/blog/are-overwatch-2-cheats-safe/',
    primaryLabel: 'Are Overwatch 2 cheats safe?',
    secondary: [
      { path: '/status/', label: 'Live status' },
      { path: '/blog/patch-day/', label: 'Patch day' },
    ],
    rule: 'Safety hub is primary; undetected / anti-cheat keyword posts are separate indexable support URLs.',
  },
  {
    intent: 'HWID / hardware ban recovery',
    primaryPath: '/products/overwatch-2-cheats/hwid-spoofer/',
    primaryLabel: 'HWID Spoofer product',
    secondary: [
      { path: '/blog/hwid/', label: 'HWID setup guide' },
      { path: '/products/overwatch-2-cheats/utilities/', label: 'Utilities hub' },
    ],
    rule: 'Commercial HWID queries → product; how-to → blog.',
  },
  {
    intent: 'Account / UGC recovery',
    primaryPath: '/products/overwatch-2-cheats/ugc/',
    primaryLabel: 'UGC product',
    secondary: [{ path: '/products/overwatch-2-cheats/utilities/', label: 'Utilities hub' }],
    rule: 'UGC buy intent stays on UGC.',
  },
  {
    intent: 'Aim assist / soft aim how-to',
    primaryPath: '/blog/aimbot/',
    primaryLabel: 'Soft aim guide',
    secondary: [
      { path: '/blog/bones/', label: 'Bone priority' },
      { path: '/blog/fov/', label: 'FOV tuning' },
      { path: '/products/overwatch-2-cheats/pro/', label: 'Pro tier' },
    ],
    rule: 'Silent/magic bullet post is indexable for myth queries; deep tuning stays on /blog/aimbot/.',
  },
  {
    intent: 'ESP / wallhack how-to',
    primaryPath: '/blog/esp/',
    primaryLabel: 'ESP guide',
    secondary: [
      { path: '/blog/loot/', label: 'Loot ESP' },
      { path: '/blog/map-overlay/', label: 'Map overlay' },
      { path: '/products/overwatch-2-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Wallhack / ranked ESP post is indexable; setup depth stays on /blog/esp/.',
  },
  {
    intent: 'Tier comparison / what to buy',
    primaryPath: '/blog/lite-vs-pro/',
    primaryLabel: 'Lite vs Pro',
    secondary: [
      { path: '/products/overwatch-2-cheats/', label: 'Products hub' },
      { path: '/blog/buy-guide/', label: 'Checkout walkthrough' },
    ],
    rule: 'Legacy /elite/ URL redirects or noindexes here.',
  },
  {
    intent: 'Loader status / patch day',
    primaryPath: '/status/',
    primaryLabel: 'Live status',
    secondary: [{ path: '/blog/patch-day/', label: 'Patch-day checklist' }],
    rule: 'Status is the single source of truth after anti-cheat updates.',
  },
  {
    intent: 'Map overlay / minimap hack',
    primaryPath: '/blog/map-overlay/',
    primaryLabel: 'Map overlay guide',
    secondary: [
      { path: '/blog/esp/', label: 'ESP guide' },
      { path: '/blog/vehicles/', label: 'Vehicle ESP' },
    ],
    rule: 'Map overlay intent stays on map-overlay guide.',
  },
  {
    intent: 'Buy aimbot / Ranked cheats',
    primaryPath: '/blog/buy-overwatch-2-aimbot-ranked/',
    primaryLabel: 'Buy Ranked aimbot',
    secondary: [
      { path: '/blog/overwatch-2-aimbot-esp-explained/', label: 'Hitscan & projectile tuning' },
      { path: '/blog/loot/', label: 'Product guide' },
    ],
    rule: 'High-intent buyers → Ranked checkout guide; tune on aimbot article.',
  },
  {
    intent: 'Free cheats / downloads',
    primaryPath: '/blog/free/',
    primaryLabel: 'Free cheats risks',
    secondary: [
      { path: '/blog/are-overwatch-2-cheats-safe/', label: 'Safety guide' },
      { path: '/blog/buy-guide/', label: 'Official checkout' },
    ],
    rule: 'Free-download intent → risk education, then safe checkout path.',
  },
];