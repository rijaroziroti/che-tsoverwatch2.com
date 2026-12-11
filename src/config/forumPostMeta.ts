/** * Meta titles & descriptions (≤150 chars) for forum threads (index uses PAGE_SEO). */ export interface ForumPostMeta {
  title: string;
  description: string;
}
export const FORUM_POST_META: Record<string, ForumPostMeta> = {
  "admin-official": {
    title: "Forum: Admin Commands on Official Overwatch 2 Servers?",
    description:
      "Discussion: whether admin-style commands work on live Blizzard servers vs private practice, redirects to legit cheat setup guides.",
  },
  "practice-console": {
    title: "Forum: Overwatch 2 Practice Console & Offline Tests",
    description:
      "Using practice tools safely, how forum readers separate offline drills from paid ESP loaders for real match sessions.",
  },
  "aim-drill-safe": {
    title: "Forum: Soft Aim Drills Without Getting Reported",
    description:
      "Community tips on smoothing, FOV and shot timing so Overwatch 2 aim assist stays subtle in 5v5 ranked firefights.",
  },
  "after-patch": {
    title: "Forum: What to Check After a Overwatch 2 Patch",
    description:
      "Post-update checklist, status banner, loader version, anti-cheat errors & when to wait before launching cheats again.",
  },
  "lite-or-pro": {
    title: "Forum: Lite or Pro for First-Time Overwatch 2 Buyers?",
    description:
      "Buyers debate ESP-only Lite vs Pro soft aim, thread summary links to tier comparison and Pro upgrade path.",
  },
  "aim-drill-host": {
    title: "Forum: Hosting Aim Drills on Private Sessions",
    description:
      "Setting up low-pressure aim practice before enabling full Overwatch 2 aimbot presets on live Arcade servers.",
  },
  "esp-include": {
    title: "Forum: What Is Included in Overwatch 2 Player ESP?",
    description:
      "Boxes, roles, distance & health readouts, what Lite ESP shows in matches and what needs Pro modules.",
  },
  "esp-setup": {
    title: "Forum: First Overwatch 2 ESP Overlay Setup",
    description:
      "New buyer walkthrough: loader order, opacity, distance caps & party filters before your first masked ranked queue.",
  },
  "fov-settings": {
    title: "Forum: Comfortable Aim FOV for Overwatch 2",
    description:
      "Thread on soft aim cone sizes that do not snap unnaturally, pairing targeting FOV with camera sensitivity.",
  },
  "aim-smooth": {
    title: "Forum: Soft Aim Smoothing Explained",
    description:
      "What smoothing sliders do in Overwatch 2 aim assist, delay, humanization & reducing obvious lock-on in PvP.",
  },
  "shot-timing-drill": {
    title: "Forum: Shot Timing Without Ruining Ranked Play",
    description:
      "Practice profiles for timing helpers, staying fair in party queue while testing Pro assist features.",
  },
  "elite-tools": {
    title: "Forum: Lite vs Pro — when to upgrade",
    description:
      "Loot ESP, ult charge ESP, radar & skin cosmetics, community weighs full mod menu vs Pro soft aim for daily play.",
  },
  "lite-pro": {
    title: "Forum: Lite vs Pro in plain terms",
    description:
      "Short tier explainer thread, ESP-only vs aim assist, pricing sense & who should buy HWID utilities instead.",
  },
  "skin-info": {
    title: "Forum: Overwatch 2 Skin Changer, What You Get",
    description:
      "Client preview vs in-match cosmetics, how skin cosmetics/checkout ties to Pro and the unlock-all product cart.",
  },
  "eac-init": {
    title: "Forum: anti-cheat Failed to Initialize, Ban or Install?",
    description:
      "Blizzard anti-cheat startup errors, antivirus blocks & verify-files steps before assuming a Overwatch 2 hardware ban.",
  },
  "ext-loader": {
    title: "Forum: What Is an External Overwatch 2 Loader?",
    description:
      "External process architecture, overlay safety & why loaders update after Blizzard patches, buyer education thread.",
  },
  "stream-check": {
    title: "Forum: Hide Overwatch 2 ESP from OBS Recordings",
    description:
      "Stream-proof mode tests, OBS, Discord screenshare & capture card checks for ESP overlays during matches.",
  },
  "hwid-check": {
    title: "Forum: HWID Ban, New Account or Spoofer?",
    description:
      "Hardware flag symptoms, spoofer cleanup order & when Overwatch 2 buyers should open HWID support tickets.",
  },
  "pre-install": {
    title: "Forum: Read Before Installing Overwatch 2 Cheats",
    description:
      "Pre-install checklist: status, tier choice, anti-cheat acceptance, Discord support & avoiding third-party loader links.",
  },
  "choose-tier": {
    title: "Forum: Which Overwatch 2 Cheat Tier Should I Buy?",
    description:
      "Community tier advice for ESP-only or soft aim Pro, links to products hub and live status before checkout.",
  },
};
export function getForumPostMeta(slug: string): ForumPostMeta | undefined {
  return FORUM_POST_META[slug];
}
