import type { IconName } from "../components/icons/types";
import {
  blogPostPath,
  normalizeInternalPath,
  productPath,
  ROUTES,
} from "../utils/path";
export type FaqTopic =
  | "all"
  | "plans"
  | "esp"
  | "scripts"
  | "safety"
  | "products"
  | "blog"
  | "setup";
export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  a: string;
  aHtml?: string;
  scopes?: string[];
}
function a(text: string): string {
  return text;
}
function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}
/** Plain tier names, avoid repeating the same anchor text across many FAQ answers. */ const lite = "Lite";
const pro = "Pro";
const productsHub = link("Overwatch 2 cheat products hub", ROUTES.products);
const productsHubAlt = link("main Overwatch 2 products catalog", ROUTES.products);
const productsHubGuides = link(
  "tier pages on the products hub",
  ROUTES.products,
);
const hwid = link("HWID Spoofer utility page", productPath("hwid-spoofer"));
const hwidAlt = link(
  "hardware ID spoofer listing",
  productPath("hwid-spoofer"),
);
const ugc = link("UGC appeal workspace", productPath("ugc"));
const ugcAlt = link("UGC ban-appeal tool page", productPath("ugc"));
const ugcInit = link("UGC recovery options", productPath("ugc"));
const skin = link("Overwatch 2 skin changer", "/go/skin-changer/");
const skinAlt = link("Pro tier (combat modules)", productPath("pro"));
const faqPage = link("pre-purchase FAQ hub", ROUTES.faq);
const faqPageAlt = link("complete buying FAQ index", ROUTES.faq);
const blog = link("Overwatch 2 buy guides archive", ROUTES.blog);
const litePage = link("Lite ESP and map overlay tier page", ROUTES.productsLite);
const proPage = link("Pro aimbot tier page", ROUTES.productsPro);
const guideFeatures = link(
  "Overwatch 2 cheats features guide",
  blogPostPath("features"),
);
const guideLiteVsPro = link("Lite vs Pro guide", blogPostPath("lite-vs-pro"));
const guideEsp = link("ESP and map overlay setup guide", blogPostPath("esp"));
const guidePatch = link(
  "Overwatch 2 patch day checklist",
  blogPostPath("patch-day"),
);
const guideBuy = link(
  "how to buy Overwatch 2 cheats in 2026",
  blogPostPath("buy-guide"),
);
const guideExternal = link("external cheat guide", blogPostPath("external"));
const guideStream = link(
  "stream-proof setup guide",
  blogPostPath("stream-proof"),
);
const guideAdmin = link(
  "practice-mode and dev commands guide",
  blogPostPath("cheat-codes"),
);
const guideHwid = link(
  "HWID spoofer vs new account guide",
  blogPostPath("hwid"),
);
const guideEacInit = link(
  "Blizzard anti-cheat failed to initialize troubleshooting guide",
  blogPostPath("eac-error"),
);
const guideRecoil = link("aimbot and soft aim guide", blogPostPath("aimbot"));
export const siteFaqs: SiteFaqItem[] = [
  {
    id: "status",
    topic: "setup",
    icon: "faqStatus",
    q: "Where do I check if Overwatch 2 cheats are online?",
    a: a(
      "The status line is on cheatsoverwatch2.com and in the Discord #status channel. Always check it after a Overwatch 2 update, a major patch, or a Blizzard anti-cheat update.",
    ),
  },
  {
    id: "after-buy",
    topic: "setup",
    icon: "faqAfterBuy",
    q: "What happens after I buy?",
    a: a(
      "Your portal unlocks the loader, setup guide and config library via our checkout. Follow the guide before launching Overwatch 2, and start the loader before the game so Blizzard anti-cheat sees a clean launch order.",
    ),
  },
  {
    id: "ban-risk",
    topic: "safety",
    icon: "faqBanRisk",
    q: "Can I get banned using Overwatch 2 cheats?",
    a: a(
      "Yes, any third-party software carries risk. Blizzard anti-cheat, server-side checks and admin reports all evolve, and Overwatch 2 bans can follow your Battle.net account and hardware. Read the current status and accept the risk before use.",
    ),
  },
  {
    id: "platforms",
    topic: "setup",
    icon: "faqPlatforms",
    q: "Which platforms are supported?",
    a: a(
      "Overwatch 2 on Battle.net for PC, Windows 10/11 64-bit only. Overwatch 2 console editions, macOS and Linux are not supported.",
    ),
  },
  {
    id: "license-move",
    topic: "setup",
    icon: "faqLicenseMove",
    q: "Can I move my license to a new PC?",
    a: a(
      "Yes, use the HWID reset in your portal or open a Discord ticket. Limits depend on your tier.",
    ),
  },
  {
    id: "products-page",
    topic: "products",
    icon: "faqProductsPage",
    q: "Where are products and utilities listed?",
    a: `${productsHub} lists ${link("Overwatch 2 Cheats in the catalog", productPath("pro"))}, ${link("HWID Spoofer in the catalog", productPath("hwid-spoofer"))}, and ${link("UGC in the catalog", productPath("ugc"))} with feature lists and checkout via our partner.`,
  },
  {
    id: "what-is-esp",
    topic: "esp",
    icon: "faqWhatIsEsp",
    q: "What is Overwatch 2 ESP and what does it show?",
    a: `Player ESP draws boxes, names, stamina, distance and role outlines through walls and cover. It also marks opponents, objectives, cover angles, ziplines, bots and enemies, and off-angle lurkers. ${lite} covers the full awareness overlay. ${pro} and ${pro} add soft aim on top. Setup details are in the ${guideEsp}. Browse the ${litePage} for module lists.`,
    scopes: ["lite", "pro"],
  },
  {
    id: "esp-vs-scripts",
    topic: "esp",
    icon: "faqEspVsScripts",
    q: "What is the difference between ESP and aimbot?",
    a: `ESP and map overlay are information overlays, they never move your mouse. Aimbot, Soft Aim and Shot timing assist are aim assist modules on ${pro} and ${pro}. You can run ESP-only on ${lite} and keep a much quieter footprint in a match.`,
  },
  {
    id: "which-tier-esp",
    topic: "plans",
    icon: "faqWhichTierEsp",
    q: "Which tier do I need for ESP only?",
    a: `${lite} is awareness only: Player ESP, Player and squad ESP, map overlay, FOV hack and stream-proof overlay. ${pro} adds Aimbot, Soft Aim and Shot timing assist. ${pro} adds farm helpers, Skin unlock and priority patches.`,
    scopes: ["lite"],
  },
  {
    id: "which-tier-scripts",
    topic: "scripts",
    icon: "faqWhichTierScripts",
    q: "Which tier includes Aimbot and Shot timing assist?",
    a: `${pro} ships soft aim / precision aimbot, target select, recoil helpers and shot timing assist. ${pro} includes everything in Pro plus objective helpers and Skin unlock. ${lite} has no aim assist, it is overlay only.`,
    scopes: ["pro"],
  },
  {
    id: "aim-modes",
    topic: "scripts",
    icon: "faqEspVsScripts",
    q: "Aimbot or Soft Aim, which should I use?",
    a: `Hard aimbot snaps aim and shot placement more aggressively and looks obvious in replays. Soft Aim only nudges shot placement toward the target with smoothing, which looks closer to a human. Start with Soft Aim, a small FOV and a humanized smoothing value. See the ${guideRecoil}.`,
    scopes: ["pro"],
  },
  {
    id: "no-shot timing",
    topic: "scripts",
    icon: "faqWhichTierScripts",
    q: "How does shot timing assist work in Overwatch 2?",
    a: `Shot timing assist compensates for team fight variance with per-weapon profiles, rifle, SMG, shotgun and pistol presets. Keep compensation below 100% so shots still look natural, and test each lineup in quick play before risking a live Competitive queue.`,
    scopes: ["pro"],
  },
  {
    id: "rank-lite-vs-pro",
    topic: "plans",
    icon: "faqRankTiers",
    q: "How do you rank Lite vs Pro?",
    a: `${lite} is ESP and map overlay. ${pro} adds soft aim, timing helpers, farm helpers, and cosmetic previews. Compare in ${guideLiteVsPro}, then checkout on ${litePage} or ${proPage}.`,
  },
  {
    id: "elite-slots",
    topic: "plans",
    icon: "faqEliteSlots",
    q: "When are Pro checkout slots limited?",
    a: `Slot caps keep patch delivery fast after Overwatch 2 or Blizzard anti-cheat updates. Check live status at /status/ before checkout, or read ${guideLiteVsPro}.`,
    scopes: ["pro"],
  },
  {
    id: "stream-proof",
    topic: "esp",
    icon: "faqStreamProof",
    q: "Can OBS capture my overlay?",
    a: `Stream-proof mode on ${pro} hides overlays from OBS, Discord share and capture cards. Record a short local test before going live. Full steps are in the ${guideStream}.`,
  },
  {
    id: "undetected",
    topic: "safety",
    icon: "faqUndetected",
    q: "Are Overwatch 2 hacks guaranteed?",
    a: a(
      "No. Online is a point-in-time label on the homepage status banner, not a permanent guarantee. Re-check after every Overwatch 2 or Overwatch 2 patch. Stop if status shows updating, testing or detected, and never play on your main account while status is unclear.",
    ),
  },
  {
    id: "esp-safer",
    topic: "safety",
    icon: "faqEspSafer",
    q: "Is ESP-only safer than aimbot?",
    a: a(
      "ESP is quieter than an obvious aimbot or perfect green-timing pattern in a replay, but it is still a cheat. Opponents, clips and Blizzard anti-cheat do not ignore overlays because aim assist is off. Conservative presets and sensible reaction timing reduce reports.",
    ),
  },
  {
    id: "hwid-when",
    topic: "products",
    icon: "faqHwidWhen",
    q: "When do I need the HWID Spoofer?",
    a: `Use ${hwid} when a fresh Battle.net account gets blocked instantly on one PC but works on another, a hardware-level restriction. It is not for account-only bans; see ${ugcAlt} for appeal workflows instead.`,
    scopes: ["hwid-spoofer"],
  },
  {
    id: "hwid-after-ban",
    topic: "safety",
    icon: "faqHwidWhen",
    q: "Do I need a new account and a spoofer after an game ban?",
    a: `Usually both: a new Battle.net account with Overwatch 2, plus ${hwidAlt} if the ban is tied to your hardware. Read the ${guideHwid} before buying anything, and never reuse the banned account on your main PC.`,
  },
  {
    id: "ugc-what",
    topic: "products",
    icon: "faqUgcWhat",
    q: "What is UGC?",
    a: `${ugc} (Unban & Governance Control) is an appeal workspace for anti-cheat and game bans and Battle.net restrictions, custom workflows and case tracking, not a guaranteed unban service.`,
    scopes: ["ugc"],
  },
  {
    id: "skin-changer",
    topic: "products",
    icon: "faqSkinChanger",
    q: "Does Skin unlock modify my Battle.net inventory?",
    a: `${skin} previews character skins and cosmetics, decals and cosmetic packs locally on your client. Other players see your real inventory. Skin unlock ships with ${pro}, see the ${guideLiteVsPro} for what is included.`,
    scopes: ["pro"],
  },
  {
    id: "external-loader",
    topic: "products",
    icon: "faqExternalLoader",
    q: "Is the loader injected into the Overwatch 2 install?",
    a: `Overwatch 2 Cheats runs external with cloud config sync, no files are written into the Overwatch 2 install directory. Blizzard anti-cheat risk still applies. See the ${guideExternal} and ${productsHubAlt}.`,
  },
  {
    id: "blog-vs-cheats",
    topic: "blog",
    icon: "faqBlogVsCheats",
    q: "Are practice-mode commands the same as Overwatch 2 cheats?",
    a: `No. Built-in practice/admin commands only work where you have host rights. Paid Overwatch 2 cheats are separate products for live matches and team fights, see the ${proPage} and the ${guideAdmin}.`,
  },
  {
    id: "blog-setup",
    topic: "blog",
    icon: "faqBlogSetup",
    q: "Where do blog setup guides point for purchase?",
    a: `Guides link to tier pages and ${productsHubGuides}. Checkout runs through our secure partner, never paste loader files from random Discord DMs. Walkthrough: ${guideBuy}.`,
  },
  {
    id: "compare-plans",
    topic: "plans",
    icon: "faqComparePlans",
    q: "Where do I compare plans side by side?",
    a: `Each cheat tier page includes a compare table. This FAQ page collects product, cheat and blog answers in one place, and the ${guideFeatures} maps every module to a tier.`,
  },
  {
    id: "who-lite",
    topic: "plans",
    icon: "faqWhoLite",
    q: "Who should stay on Lite?",
    a: `Players who only want ESP, map overlay, and stream-proof options without aim assist. Use ${litePage} and stay on ${lite}.`,
    scopes: ["lite"],
  },
  {
    id: "who-pro",
    topic: "plans",
    icon: "faqWhoPro",
    q: "Who should buy Pro?",
    a: `Buyers who want soft aim, timing helpers, farm modules, and skin previews on top of Lite ESP. See ${guideLiteVsPro}, then checkout on ${proPage}.`,
    scopes: ["pro"],
  },
  {
    id: "eac-update",
    topic: "safety",
    icon: "faqEacUpdate",
    q: "What should I do after a Blizzard anti-cheat or Overwatch 2 update?",
    a: a(
      "Check cheatsoverwatch2.com status and Discord #status. Do not launch until the banner shows online. Reload your loader, then use conservative presets and test in quick play first. The Overwatch 2 patch day checklist covers the full routine.",
    ),
  },
  {
    id: "eac-init",
    topic: "setup",
    icon: "faqEacUpdate",
    q: "Blizzard anti-cheat says it failed to initialize, is that a ban?",
    a: `Usually not. It is most often a broken Blizzard anti-cheat install, a service conflict or a blocked driver. Verify Overwatch 2 files in Battle.net, reinstall Blizzard anti-cheat from the Overwatch 2 install and restart before assuming a ban. See the ${guideEacInit}; if it is a real ban, check ${ugcInit}.`,
  },
  {
    id: "discord-help",
    topic: "setup",
    icon: "faqDiscordHelp",
    q: "How do I get install help?",
    a: a(
      "Open Discord after purchase with your order email, Windows version and Overwatch 2 client build. Staff walk through loader setup live.",
    ),
  },
  {
    id: "server-types",
    topic: "plans",
    icon: "faqServerModes",
    q: "Do tiers work on matches, ranked queues and quick play?",
    a: `Yes, ${lite} and ${pro} include presets for matches, ranked queues and quick play in the portal. Tune ESP distance, aim FOV and smoothing before your first lane duel or objective push.`,
  },
  {
    id: "zoom-hack",
    topic: "esp",
    icon: "faqZoomHack",
    q: "Which tier includes FOV Hack?",
    a: `FOV Hack ships on ${lite} and carries through ${pro}. A wider field of view helps in urban map fights and wide corner peeks, but keep it near the default range so the server does not flag it.`,
    scopes: ["lite"],
  },
  {
    id: "vehicle-esp",
    topic: "esp",
    icon: "faqWhatIsEsp",
    q: "What does Player and squad ESP highlight?",
    a: `Opponents and teammates, cover angles, ziplines, loot hotspots and escape routes, filtered by role and distance. All tiers include it, and the ${link("readable ESP layout tips", blogPostPath("esp"))} explains how to keep the screen readable.`,
    scopes: ["lite", "pro"],
  },
  {
    id: "auto-farm",
    topic: "scripts",
    icon: "faqAutoFarm",
    q: "Which tier includes objective helpers?",
    a: `Objective helpers ship on ${pro}. ${lite} stays ESP-only without farm automation.`,
    scopes: ["pro"],
  },
  {
    id: "private-cheats",
    topic: "safety",
    icon: "faqPrivateCheats",
    q: "What are private Overwatch 2 cheats?",
    a: a(
      "Private means per-user keys and maintained builds, not public zip packs. Overwatch 2 Cheats ships portal delivery for ESP, aim assist and map overlay tiers.",
    ),
  },
  {
    id: "faq-more",
    topic: "all",
    icon: "faqMore",
    q: "Where is the full FAQ?",
    a: `This site includes landing FAQs and per-page sections. See the ${faqPage} for all product, cheat and blog answers, or read ${blog} for deep guides.`,
  },
];
export function getLandingFaqs(): SiteFaqItem[] {
  return siteFaqs.filter((f) =>
    [
      "status",
      "after-buy",
      "ban-risk",
      "platforms",
      "license-move",
      "products-page",
    ].includes(f.id),
  );
}
export function getAllFaqs(): SiteFaqItem[] {
  return siteFaqs.filter((f) => f.topic !== "all");
}
/** Shared FAQ block copy + filters (home, /faq/, products, blog). */ export const SITE_FAQ_SECTION_COPY =
  {
    eyebrow: "Overwatch 2 topics",
    title: "Browse Overwatch 2 cheat answers by category",
    subtitle:
      "Filter Overwatch 2 plans, ESP, aimbot, products, setup and buy-guide answers.",
  } as const;
export const SITE_FAQ_FILTER_TOPICS: FaqTopic[] = [
  "all",
  "plans",
  "esp",
  "scripts",
  "safety",
  "products",
  "blog",
  "setup",
];
/** Section copy when FAQ list is scoped to the current page (not /faq/). */ export const CONTEXTUAL_FAQ_SECTION_COPY =
  {
    eyebrow: "FAQ",
    title: "Questions about this page",
    subtitle:
      "Answers tied to what you are reading, visit the FAQ page for every topic.",
  } as const;
export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ["all"];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== "all" && present.has(topic)) topics.push(topic);
  }
  return topics;
}
export function getProductFaqs(
  slug: string,
  kind: "tier" | "utility",
): SiteFaqItem[] {
  const general = siteFaqs.filter(
    (f) =>
      !f.scopes &&
      ["setup", "safety", "plans", "esp", "scripts"].includes(f.topic),
  );
  const scoped = siteFaqs.filter((f) => f.scopes?.includes(slug));
  const tierCompare = siteFaqs.filter((f) =>
    ["rank-lite-vs-pro", "compare-plans", "undetected", "eac-update"].includes(
      f.id,
    ),
  );
  const combined =
    kind === "tier"
      ? [...scoped, ...tierCompare, ...general.slice(0, 8)]
      : [...scoped, ...general.slice(0, 6)];
  const seen = new Set<string>();
  return combined.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}
const blogTopicFaqs: Record<string, SiteFaqItem[]> = {
  Guides: [
    {
      id: "blog-guide-start",
      topic: "blog",
      icon: "faqBlogGuideStart",
      q: "Should I use practice-mode commands in live Quick Play or Competitive?",
      a: a(
        "No. quick play-mode and offline trainer tools only work when you host quick play offline. Live Competitive, matches and team fights need separate Overwatch 2 cheats from cheatsoverwatch2.com tiers, and carries ban risk.",
      ),
    },
    {
      id: "blog-guide-tier",
      topic: "blog",
      icon: "faqBlogGuideTier",
      q: "Which tier matches this guide?",
      a: `ESP and map overlay guides → ${lite}. Aimbot and shot timing guides → ${pro}. Farm helpers and Skin unlock topics → ${pro}.`,
    },
    {
      id: "blog-guide-status",
      topic: "blog",
      icon: "faqBlogGuideStatus",
      q: "Is this guide still valid after a patch?",
      a: a(
        "Check the article date and the status line. Patch-day articles note when modules change, Discord #status has the latest build notes after each Overwatch 2 update or major patch.",
      ),
    },
  ],
  Setup: [
    {
      id: "blog-setup-loader",
      topic: "blog",
      icon: "faqBlogSetupLoader",
      q: "Where do I download the loader?",
      a: a(
        "Only from your operator portal after checkout, not from third-party links in comments or DMs.",
      ),
    },
    {
      id: "blog-setup-lobby",
      topic: "blog",
      icon: "faqBlogSetupLobby",
      q: "Should I test in the quick play first?",
      a: a(
        "Yes. Load conservative presets in quick play or low-pop bot matches before busy matches, ranked queues and PvPs. Tune aim FOV, smoothing and ESP distance caps over several sessions.",
      ),
    },
  ],
  Features: [
    {
      id: "blog-features-modules",
      topic: "blog",
      icon: "faqBlogGuideTier",
      q: "Are all modules in this article on every tier?",
      a: `No. Lite is ESP, map overlay and FOV only; ${pro} adds Aimbot, Soft Aim and Shot timing assist; ${pro} adds farm helpers and Skin unlock. Check the compare table before checkout.`,
    },
  ],
  Updates: [
    {
      id: "blog-updates-eac",
      topic: "blog",
      icon: "faqBlogSecVac",
      q: "How fast do builds update after a Overwatch 2 patch?",
      a: `Pro builds get priority delivery when slots are open; Lite follows once the build is verified. Do not launch until the banner is green, see the ${guidePatch}.`,
    },
  ],
  Troubleshooting: [
    {
      id: "blog-trouble-eac",
      topic: "blog",
      icon: "faqBlogSecVac",
      q: "Is a Blizzard anti-cheat error always a ban?",
      a: a(
        "No. Start with Battle.net file verification, a Blizzard anti-cheat reinstall and a clean restart. A ban message names the account or hardware; startup errors usually do not.",
      ),
    },
  ],
  Security: [
    {
      id: "blog-sec-eac",
      topic: "blog",
      icon: "faqBlogSecVac",
      q: "Does this article guarantee Online status?",
      a: a(
        "No article replaces the status line. Online is a point-in-time label, stop if status shows updating or detected.",
      ),
    },
  ],
};
const defaultBlogFaqs: SiteFaqItem[] = [
  {
    id: "blog-default-1",
    topic: "blog",
    icon: "faqBlogDefault1",
    q: "Are blog guides official product documentation?",
    a: `Articles explain workflows and link to Lite and Pro and the ${link("checkout-ready products overview", ROUTES.products)}. Feature lists on product pages are authoritative for checkout.`,
  },
  {
    id: "blog-default-2",
    topic: "blog",
    icon: "faqBlogDefault2",
    q: "Need help applying this guide?",
    a: a(
      "Open Discord with your order email and the article slug. Staff reference the same portal presets mentioned in guides.",
    ),
  },
  {
    id: "blog-default-3",
    topic: "blog",
    icon: "faqBlogDefault3",
    q: "Will settings in this article work next patch?",
    a: a(
      "Check status after Overwatch 2 update. Portal presets update with patch notes, reload configs instead of copying old sliders.",
    ),
  },
];
export function getBlogFaqs(tag: string, slug: string): SiteFaqItem[] {
  const topicFaqs = blogTopicFaqs[tag] ?? [];
  const slugHints: SiteFaqItem[] = [];
  if (
    slug.includes("map-hack") ||
    slug.includes("esp") ||
    slug.includes("map-overlay") ||
    slug.includes("zoom")
  ) {
    slugHints.push({
      id: "blog-slug-esp",
      topic: "esp",
      icon: "faqBlogSlugEsp",
      q: "Which tier covers ESP and map overlay from this article?",
      a: `${lite} includes Player ESP, Player and squad ESP, map overlay and FOV hack. ${pro} adds aim assist on the same overlay stack.`,
    });
  }
  if (
    slug.includes("script") ||
    slug.includes("combo") ||
    slug.includes("shot timing") ||
    slug.includes("aim")
  ) {
    slugHints.push({
      id: "blog-slug-scripts",
      topic: "scripts",
      icon: "faqBlogSlugScripts",
      q: "Which tier includes the aimbot and shot timing modules in this article?",
      a: `${pro} and ${pro} ship soft aim, target select and shot timing assist. ${lite} is ESP and map overlay only.`,
    });
  }
  if (slug.includes("hwid") || slug.includes("ban") || slug.includes("eac")) {
    slugHints.push({
      id: "blog-slug-hwid",
      topic: "products",
      icon: "faqBlogSlugHwid",
      q: "Does this article replace HWID or UGC products?",
      a: `Recovery and Blizzard anti-cheat guides complement ${link("HWID recovery product details", productPath("hwid-spoofer"))} and ${link("UGC case-tracking page", productPath("ugc"))}, read product pages for workflow scope and realistic outcomes.`,
    });
  }
  if (slug.includes("stream")) {
    slugHints.push({
      id: "blog-slug-stream",
      topic: "esp",
      icon: "faqStreamProof",
      q: "Does stream-proof mode hide everything from OBS?",
      a: `It hides the cheat overlay on supported capture methods. Always record a local test with your exact OBS scene first, see the ${guideStream}.`,
    });
  }
  if (slug.includes("skin")) {
    slugHints.push({
      id: "blog-slug-skin",
      topic: "products",
      icon: "faqSkinChanger",
      q: "Do other players see my changed skins?",
      a: `No. ${skinAlt} is a local preview on your client; other players see your real inventory.`,
    });
  }
  return [...slugHints, ...topicFaqs, ...defaultBlogFaqs].slice(0, 8);
}
export const compareRows = [
  {
    feature: "Player ESP (boxes, names, stamina)",
    icon: "comparePlayerEsp" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Player outlines & team tags",
    icon: "skeletonEsp" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Role & opponent ESP",
    icon: "lootEsp" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Map overlay",
    icon: "compareMinimapHack" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "FOV camera hack",
    icon: "compareZoomHack" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Stream Proof overlay",
    icon: "compareStreamproof" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Cloud config backup",
    icon: "compareCloudBackup" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Precision aimbot / soft aim",
    icon: "featureAimbot" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Soft Aim (smoothed)",
    icon: "softAim" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Target select (head/chest/body)",
    icon: "boneSelect" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Shot FOV & target selector",
    icon: "compareTargetSelector" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Shot timing / power-bar assist",
    icon: "noRecoil" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Playstyle profiles (matches, ranked queues, quick play)",
    icon: "stepCrosshair" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Timed shot helper",
    icon: "triggerBot" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "objective helpers",
    icon: "compareAutoFarm" as const,
    lite: false,
    pro: false,
  },
  {
    feature: "Full minimap overlay suite",
    icon: "uavMapOverlay" as const,
    lite: false,
    pro: false,
  },
  {
    feature: "Skin unlock (Unlock All)",
    icon: "compareSkinChanger" as const,
    lite: false,
    pro: false,
  },
  {
    feature: "Priority patch queue",
    icon: "comparePriorityPatch" as const,
    lite: false,
    pro: false,
  },
  {
    feature: "Direct Discord support",
    icon: "compareDevSupport" as const,
    lite: false,
    pro: false,
  },
];
