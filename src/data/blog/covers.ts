/** Blog covers — same seven OW2 library masters as hero carousel (no legacy rebrand files). */
export const BLOG_GUIDE_COVER_IMAGES = [
  '/images/blog/overwatch-2-esp-duel.webp',
  '/images/blog/overwatch-2-aim-overlay.webp',
  '/images/blog/overwatch-2-map-control.webp',
  '/images/blog/overwatch-2-street-esp.webp',
  '/images/blog/overwatch-2-clutch-fight.webp',
  '/images/blog/overwatch-2-havana-payload.webp',
  '/images/blog/overwatch-2-courtyard-esp.webp',
] as const;

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function resolveBlogGuideCover(slug: string, _current?: string): string {
  const idx = hashSlug(slug) % BLOG_GUIDE_COVER_IMAGES.length;
  return BLOG_GUIDE_COVER_IMAGES[idx]!;
}

export function defaultBlogCoverAlt(title: string): string {
  return `${title} — Overwatch 2 cheats guide screenshot on Battle.net PC`;
}

export function resolveBlogOgImage(image: string): string {
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  return image.replace(/\.webp$/i, '-og.webp');
}

export function altForBlogCoverPath(imagePath: string, title: string): string {
  const base = imagePath.split('/').pop()?.replace(/\.webp$/i, '') ?? '';
  const alts: Record<string, string> = {
    'overwatch-2-esp-duel': 'Overwatch 2 team fight with player ESP boxes and hero name tags',
    'overwatch-2-aim-overlay': 'Overwatch 2 soft aim FOV ring and skeleton ESP on target',
    'overwatch-2-map-control': 'Overwatch 2 payload escort with ESP and soft aim overlay',
    'overwatch-2-street-esp': 'Overwatch 2 in-match ESP and loader overlay on Battle.net PC',
    'overwatch-2-clutch-fight': 'Overwatch 2 close-range duel with ESP health bars',
    'overwatch-2-havana-payload': 'Overwatch 2 Havana night payload with team ESP markers',
    'overwatch-2-courtyard-esp': 'Overwatch 2 courtyard map with gold sight ESP overlay',
  };
  return alts[base] ?? defaultBlogCoverAlt(title);
}