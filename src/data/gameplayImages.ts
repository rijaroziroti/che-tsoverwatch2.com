import { mediaLibrary, mediaById, type MediaAsset } from './mediaLibrary';

export interface GameplayImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

function fromMedia(asset: MediaAsset): GameplayImage {
  return {
    id: asset.id,
    src: asset.src,
    alt: asset.alt,
    caption: asset.caption,
    captionDesc: asset.captionDesc,
  };
}

/** Product galleries — OW2 in-game shots only (no Rob Run menu PNGs). */
export const gameplayImages = {
  espMapOverlay: fromMedia(mediaById('overwatch-2-havana-payload')),
  vehicleEsp: fromMedia(mediaById('overwatch-2-courtyard-esp')),
  combatOverlay: fromMedia(mediaById('overwatch-2-esp-duel')),
  aimbotFov: fromMedia(mediaById('overwatch-2-aim-overlay')),
  airEsp: fromMedia(mediaById('overwatch-2-street-esp')),
  groundEsp: fromMedia(mediaById('overwatch-2-clutch-fight')),
  mapOverlayIcon: fromMedia(mediaById('overwatch-2-map-control')),
  hackResults: fromMedia(mediaById('overwatch-2-esp-duel')),
  menuVisuals: fromMedia(mediaById('overwatch-2-courtyard-esp')),
  menuWorld: fromMedia(mediaById('overwatch-2-map-control')),
  menuAimbot: fromMedia(mediaById('overwatch-2-aim-overlay')),
  menuMisc: fromMedia(mediaById('overwatch-2-street-esp')),
} as const satisfies Record<string, GameplayImage>;

export type GameplayImageId = keyof typeof gameplayImages;

export function getGameplayImage(id: GameplayImageId): GameplayImage {
  return gameplayImages[id];
}

export const gameplayImageList = Object.values(gameplayImages);

export const NEW_BLOG_COVERS = mediaLibrary.map((m) => m.src);

export const NEW_BLOG_ALTS: Record<string, string> = Object.fromEntries(
  mediaLibrary.map((m) => [m.src, m.alt]),
);