import type { BlogPostFull } from './types';

const BY_TAG: Record<string, string[]> = {
  Features: [
    'I keep these notes after patch days when sliders stop making sense for ten minutes.',
    'Wrote this between two match runs where the radar was lying to me — your mileage may vary.',
    'Nothing here is copy-paste from the menu; it is what support actually tells people in Discord.',
  ],
  Guides: [
    'Started as a checklist I send friends who panic-buy before checking anti-cheat status.',
    'If one section feels obvious, skip it — I split steps so nervous first-timers do not miss a cold reboot.',
    'Updated whenever a buyer DMs “loader says offline” for the third time that week.',
  ],
  Keywords: [
    'Search-term post, but the steps are the same ones I used on my alt account.',
    'Short on hype on purpose — ranked lobbies punish wishful thinking.',
    'Paired with the longer guide linked up top so you are not stuck in SEO fluff.',
  ],
  Updates: [
    'Patch-week scribbles — read the status line before you treat any screenshot as current.',
    'Blizzard moves fast; dates in here track when we last re-tested, not when the meme started.',
  ],
};

const BY_SLUG: Record<string, string> = {
  'buy-guide':
    'First purchase I timed on a stopwatch: payment to portal was under four minutes when status was green.',
  'lite-vs-pro':
    'I stayed on Lite eight months before Pro — not because Lite is weak, because I hate explaining sus shots to my squad.',
  'patch-day':
    'The checklist lives on my second monitor every Tuesday Blizzard drops something.',
  skins:
    'Skin preview is client-only — learned that the awkward way streaming to two viewers.',
  hwid:
    'Spoof flow here matches what support made me do on a ticket, not a YouTube montage.',
  esp: 'ESP distances in the shots are what I run in Arcade, not max-range rage settings.',
  'are-overwatch-2-cheats-safe':
    'No “safe forever” claim — this is the honest talk we give before checkout, not after a ban.',
};

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h + slug.charCodeAt(i) * (i + 1)) % 9973;
  return h;
}

export function getBlogContextNote(post: BlogPostFull): string {
  if (BY_SLUG[post.slug]) return BY_SLUG[post.slug];
  const pool = BY_TAG[post.tag] ?? BY_TAG.Guides;
  return pool[hashSlug(post.slug) % pool.length]!;
}

const OUTROS = [
  'Stale numbers after a patch? Glance at the homepage status line before you reopen the loader — Discord moves faster when you paste build version, not vibes.',
  'If checkout already went through and the portal looks empty, wait five minutes and refresh once. Still broken? Support wants order email and tier (Lite or Pro), not a screen recording of your whole desktop.',
  'We test on Windows Battle.net builds. If your mate runs a cracked port or an ancient GPU driver, half this guide will not line up — fix the boring stuff first.',
];

export function getBlogEditorOutro(post: BlogPostFull): string {
  return OUTROS[hashSlug(post.slug) % OUTROS.length]!;
}