/**
 * Approved Overwatch 2 in-game screenshots only (`overwatch-2-*` from OW2 Supabase library).
 * Legacy `overwatch2-menu-*` / urban / showcase files are Rob Run rebrand assets — not referenced.
 */
export const mediaLibrary = [
  {
    id: 'overwatch-2-esp-duel',
    hero: true,
    src: '/images/blog/overwatch-2-esp-duel.webp',
    alt: 'Overwatch 2 ranked team fight with ESP boxes and hero outlines',
    caption: 'Ranked clash',
    captionDesc: 'ESP and hero tags in a live 5v5',
  },
  {
    id: 'overwatch-2-aim-overlay',
    hero: true,
    src: '/images/blog/overwatch-2-aim-overlay.webp',
    alt: 'Overwatch 2 competitive match with wallhack-style player ESP',
    caption: 'Competitive ESP',
    captionDesc: 'Wallhack-style awareness for pushes',
  },
  {
    id: 'overwatch-2-map-control',
    hero: true,
    src: '/images/blog/overwatch-2-map-control.webp',
    alt: 'Overwatch 2 payload escort with soft aim and ESP overlay',
    caption: 'Payload escort',
    captionDesc: 'Soft aim tuned for objective fights',
  },
  {
    id: 'overwatch-2-street-esp',
    hero: true,
    src: '/images/blog/overwatch-2-street-esp.webp',
    alt: 'Overwatch 2 undetected loader with in-match ESP on Battle.net PC',
    caption: '2026 showcase',
    captionDesc: 'Loader UI plus in-match overlays',
  },
  {
    id: 'overwatch-2-clutch-fight',
    hero: true,
    src: '/images/blog/overwatch-2-clutch-fight.webp',
    alt: 'Overwatch 2 aimbot FOV circle and ESP in stone corridor map',
    caption: 'Aim assist',
    captionDesc: 'FOV circle and smoothing on target',
  },
  {
    id: 'overwatch-2-havana-payload',
    hero: true,
    src: '/images/blog/overwatch-2-havana-payload.webp',
    alt: 'Overwatch 2 Havana night payload with team ESP and radar',
    caption: 'Havana payload',
    captionDesc: 'Night payload with full map awareness',
  },
  {
    id: 'overwatch-2-courtyard-esp',
    hero: true,
    src: '/images/blog/overwatch-2-courtyard-esp.webp',
    alt: 'Overwatch 2 sci-fi courtyard with gold sight ESP overlay',
    caption: 'ESP courtyard',
    captionDesc: 'Enemy markers before you peek',
  },
] as const;

export type MediaAsset = (typeof mediaLibrary)[number];

export function mediaById(id: string): MediaAsset {
  const hit = mediaLibrary.find((m) => m.id === id);
  if (!hit) {
    throw new Error(`Unknown media id: ${id}`);
  }
  return hit;
}

/** Homepage hero carousel — OW2 library shots only. */
export const heroMediaLibrary = [...mediaLibrary];
export const blogMediaLibrary = mediaLibrary;