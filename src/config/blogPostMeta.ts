/** * Unique meta titles & descriptions (≤150 chars) for each blog article. * On-page H1 stays `post.title`; meta title can differ for SERP fit. */ export interface BlogPostMeta {
  title: string;
  description: string;
}
export const BLOG_POST_META: Record<string, BlogPostMeta> = {
  "what-are-overwatch-2-cheats": {
    title: "What Are Overwatch 2 Cheats? ESP & Aimbot Explained",
    description:
      "What Overwatch 2 cheats actually are on Battle.net PC, how loaders differ from trainer codes, and when Lite or Pro fits your play style.",
  },
  "overwatch-2-aimbot-esp-explained": {
    title: "Overwatch 2 Aimbot Guide | Hitscan, Projectile & Shotgun",
    description:
      "Tune Overwatch 2 aimbot for hitscan, projectile and shotgun heroes—FOV, smoothing, bones and Ranked-safe presets on Battle.net PC.",
  },
  "undetected-overwatch-2-cheats": {
    title: "Undetected Overwatch 2 Cheats? anti-cheat & Status Labels",
    description:
      "What “undetected” means with Blizzard anti-cheat kernel protection, patch-day pauses, status banners & realistic ban risk in Overwatch 2.",
  },
  "overwatch-2-cheats-ranked-party-queue": {
    title: "Overwatch 2 Cheats for Ranked & Party Play",
    description:
      "Preset ESP distance, aim smoothing & radar for squad matches vs solo ranked queues, modes, party play & when to tighten overlays.",
  },
  "are-overwatch-2-cheats-safe": {
    title: "Are Overwatch 2 Cheats Safe? Ban Risk Before You Buy",
    description:
      "anti-cheat permanent bans, player reports & what cheatsoverwatch2.com status labels mean, no “unbannable” claims, honest buyer checklist.",
  },
  "cheat-codes": {
    title: "Overwatch 2 Cheat Codes? Why Console Tricks Fail Online",
    description:
      "No official Overwatch 2 cheat menu on live servers, why console codes fail online and what private ESP/aimbot loaders actually change.",
  },
  "console-tips": {
    title: "Overwatch 2 Console Tips vs Real Hacks on Battle.net",
    description:
      "Legit graphics & control tips vs third-party Overwatch 2 hacks, what helps FPS and awareness without violating Blizzard ToS on PC.",
  },
  "use-codes": {
    title: "Activate Overwatch 2 Cheats After Checkout",
    description:
      "Portal login, loader order, first match test & preset saves, post-payment setup for Overwatch 2 ESP and soft aim without leaked builds.",
  },
  features: {
    title: "Overwatch 2 Cheat Features by Lite & Pro",
    description:
      "Compare Lite ESP and Pro soft aim before checkout—module list for each tier in plain language.",
  },
  "console-cmds": {
    title: "Overwatch 2 Admin Commands vs Paid Cheats",
    description:
      "Admin tools on private hosts do not equal live-match Overwatch 2 hacks, why buyers choose external ESP/aimbot loaders on Battle.net PC.",
  },
  "lite-vs-pro": {
    title: "Overwatch 2 Lite vs Pro | ESP or Soft Aim?",
    description:
      "Lite vs Pro in simple terms: awareness-only vs combat assist, who should upgrade, and links to buy each tier.",
  },
  elite: {
    title: "Overwatch 2 Tier Guide (Legacy Elite Redirect)",
    description:
      "Elite tier was retired—see Lite vs Pro for current tiers, modules, and checkout on cheatsoverwatch2.com.",
  },
  aimbot: {
    title: "Overwatch 2 Soft Aim & Aimbot Setup Guide",
    description:
      "FOV circles, bone select, smoothing & humanized delay for Overwatch 2 shootouts, tune soft aim without obvious camera snaps.",
  },
  esp: {
    title: "Overwatch 2 ESP & Wallhack Setup for Ranked",
    description:
      "Player, enemy & loot ESP through walls, distance caps, party filters & readable overlays for Arcade modes on Battle.net.",
  },
  fov: {
    title: "Overwatch 2 Aim FOV vs Camera FOV | Cheat Settings",
    description:
      "Targeting FOV is not camera zoom, set Overwatch 2 soft aim cones, ESP range & minimap radar without killing framerate.",
  },
  skins: {
    title: "Overwatch 2 Skin Changer & Unlock Guide",
    description:
      "Buy the skin changer for local cosmetic previews—what changes on your screen vs what other players see online.",
  },
  "patch-day": {
    title: "Overwatch 2 Patch Day Checklist for Cheat Users",
    description:
      "After Blizzard updates: check status, verify game files, pause loader & read Discord #status, avoid blind launches on anti-cheat patch day.",
  },
  hwid: {
    title: "Overwatch 2 HWID Spoofer Guide After anti-cheat Flag",
    description:
      "Hardware ban signs, cleanup steps, fresh Battle.net account tips & when to run HWID spoofer before relaunching Overwatch 2.",
  },
  "buy-guide": {
    title: "How to Buy Overwatch 2 Cheats Safely Online",
    description:
      "Official site checkout, portal delivery, tier pick & first-session test, avoid fake APKs, DMs and cracked Overwatch 2 loaders.",
  },
  bones: {
    title: "Overwatch 2 Aimbot Bone Select & Hitbox Guide",
    description:
      "Head vs chest profiles by weapon type, bone select, visibility checks & PvP presets for Overwatch 2 enemy heroes fights.",
  },
  "eac-error": {
    title: "Overwatch 2 anti-cheat Error Fix vs HWID / UGC Help",
    description:
      "Blizzard anti-cheat init failures (E-0501 style), driver, overlay & Battle.net launch fixes before blaming cheats or buying recovery tools.",
  },
  external: {
    title: "External Overwatch 2 Loader Architecture Explained",
    description:
      "Why Overwatch 2 cheats run outside the game process, overlay injection, stream-proof modes & what external means at checkout.",
  },
  "stream-proof": {
    title: "Stream-Proof Overwatch 2 Overlays for OBS",
    description:
      "Hide ESP from capture cards & OBS while keeping on-screen visuals, stream-proof toggle tips for Overwatch 2 content creators.",
  },
  "map-overlay": {
    title: "Overwatch 2 Radar & Map Overlay ESP Guide",
    description:
      "Minimap radar, distance rings & entity dots, map overlay vs on-screen boxes for objective pushes and ult tracking.",
  },
  loot: {
    title: "Overwatch 2 Cheats Product Guide | Modules & Utilities",
    description:
      "Lite vs Pro vs utilities explained—ESP, aimbot, HWID spoofer and skin tools on cheatsoverwatch2.com in plain buyer language.",
  },
  vehicles: {
    title: "Overwatch 2 ESP Settings | Boxes, Skeletons & Colors",
    description:
      "Boxes vs skeletons, snaplines, team colors and distance caps—readable Overwatch 2 ESP settings for Ranked on Battle.net.",
  },
  cameras: {
    title: "Overwatch 2 Overlay Tips | ESP Distance & Radar",
    description:
      "Draw distance, radar zoom and FOV cone tuning for Overwatch 2 ESP overlays—performance-friendly settings for Ranked queues.",
  },
  recoil: {
    title: "Overwatch 2 Recoil Control & Aim Profiles",
    description:
      "Per-weapon recoil helpers with soft aim, smoothing drills, sensitivity pairing & team vs team loadout presets.",
  },
  roles: {
    title: "Overwatch 2 ESP Filters: Cop, Enemy & Ally",
    description:
      "Role-based ESP colors for enemy players, enemy heroes & supports, party checks and target priority in Competitive.",
  },
  "buy-overwatch-2-aimbot-ranked": {
    title: "Buy Overwatch 2 Aimbot Cheats for Ranked | Pro Checkout",
    description:
      "Safe checkout flow for Overwatch 2 Pro aimbot—status checks, portal delivery and Ranked tuning before you queue on Battle.net.",
  },
  money: {
    title: "Buy Overwatch 2 Aimbot Cheats for Ranked | Pro Checkout",
    description:
      "Redirects to the Ranked aimbot buyer guide—status, Pro tier checkout and first-match presets on cheatsoverwatch2.com.",
  },
  dupe: {
    title: "Overwatch 2 Dupe & Exploit Rumors, Fact Check",
    description:
      "Unverified dupe chatter vs server-side checks, why Overwatch 2 buyers should ignore scam posts and use legit tiered cheats.",
  },
  free: {
    title: "Free Overwatch 2 Cheats? GitHub & itch.io Risks",
    description:
      "Why free Overwatch 2 hack downloads are risky—use official checkout, portal loaders, and status checks after patches.",
  },
  steam: {
    title: "Overwatch 2 Cheats on Battle.net PC | anti-cheat Requirements",
    description:
      "Launch only through Battle.net, accept anti-cheat EULA & meet Windows 10/11 specs, baseline setup before installing Overwatch 2 hacks.",
  },
  settings: {
    title: "Overwatch 2 Cheat Settings: ESP, Aimbot & Radar",
    description:
      "Starter presets for player ESP, loot ESP, soft aim FOV & radar scale, safe defaults for first match after loader install.",
  },
  "overwatch-2-aimbot-silent-magic-bullet": {
    title: "Overwatch 2 Silent Aim & Magic Bullet Myths",
    description:
      "What silent aim claims mean in Overwatch 2, server validation limits, visible shots & realistic soft aim vs impossible bullets.",
  },
  "overwatch-2-loot-aim": {
    title: "Overwatch 2 Loot ESP + Aim Assist Combo Tips",
    description:
      "Pair loot markers with soft aim for fast bag fills, ranges, ultimate awareness & party comms during Arcade modes.",
  },
  "overwatch-2-esp-wallhack": {
    title: "Buy Overwatch 2 ESP for Ranked | Lite Checkout",
    description:
      "High-intent guide: what Lite ESP shows in Arcade, how to buy, and when to add Pro for soft aim later.",
  },
  "overwatch-2-auto-parry-scripts": {
    title: "Overwatch 2 Auto-Parry Scripts vs Soft Aim",
    description:
      "Melee timing helpers vs soft aim on Pro—what to enable in close fights and when to stay off during anti-cheat-heavy sessions.",
  },
  "overwatch-2-map-modes-pvp": {
    title: "Overwatch 2 Cheats Patch Day Checklist | Before Launch",
    description:
      "Patch day checklist for Overwatch 2 cheats—status banner, portal download, conservative presets and when not to queue after Blizzard updates.",
  },
  "overwatch-2-anti-cheat-undetected": {
    title: "Overwatch 2 Anti-Cheat Undetected? Blizzard + anti-cheat Truth",
    description:
      "Kernel anti-cheat plus server checks in Overwatch 2, what cheats can still do, what Blizzard blocks & how status labels update post-patch.",
  },
  "overwatch-2-cheats-aimbot-esp": {
    title: "Buy Overwatch 2 Cheats: ESP + Soft Aim Path",
    description:
      "Featured buyer guide—check status, pick Lite or Pro, checkout safely, and tune presets before public matches.",
  },
  "overwatch-2-accounts": {
    title: "Overwatch 2 Accounts After Bans | HWID & Fresh Battle.net",
    description:
      "Hardware vs account bans, new Battle.net IDs, spoofer timing & UGC appeals, rebuild access before buying Overwatch 2 cheats again.",
  },
};
export function getBlogPostMeta(slug: string): BlogPostMeta | undefined {
  return BLOG_POST_META[slug];
}
