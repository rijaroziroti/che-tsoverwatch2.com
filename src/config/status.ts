/**
 * Live product status — operators flip levels after loader checks.
 * Build date refreshes on each deploy; the status page also shows client "checked just now".
 */

export type StatusLevel = 'online' | 'updating' | 'offline';

export interface StatusProductLine {
  id: string;
  name: string;
  status: StatusLevel;
  detail: string;
  href: string;
}

export const STATUS_LABEL: Record<StatusLevel, string> = {
  online: 'Online',
  updating: 'Updating',
  offline: 'Offline',
};

/** Overall store health shown on /status/ and the hero pill when online. */
export const LIVE_STATUS_OVERALL: StatusLevel = 'online';

export const LIVE_STATUS_HEADLINE =
  'Loader and portal are online for the current Battle.net Overwatch 2 build.';

export const LIVE_STATUS_PRODUCTS: StatusProductLine[] = [
  {
    id: 'lite',
    name: 'Overwatch 2 Lite',
    status: 'online',
    detail: 'Player ESP, map overlay, FOV',
    href: '/products/overwatch-2-cheats/lite/',
  },
  {
    id: 'pro',
    name: 'Overwatch 2 Pro',
    status: 'online',
    detail: 'Soft aim + full Lite stack',
    href: '/products/overwatch-2-cheats/pro/',
  },
  {
    id: 'skin',
    name: 'Skin Changer',
    status: 'online',
    detail: 'Local cosmetic preview',
    href: '/products/overwatch-2-cheats/unlock-all/',
  },
  {
    id: 'hwid',
    name: 'HWID Spoofer',
    status: 'online',
    detail: 'Spoof workflow + portal guide',
    href: '/products/overwatch-2-cheats/hwid-spoofer/',
  },
  {
    id: 'ugc',
    name: 'UGC recovery',
    status: 'online',
    detail: 'Appeal workspace tools',
    href: '/products/overwatch-2-cheats/ugc/',
  },
];

/** Blog editorial freshness — bump when guides are re-checked. */
export const STATUS_VERIFIED_ISO = '2026-11-11';

/** Shown as “published” stamp on the status page (updates each build). */
export function getStatusBuildStamp(): string {
  const now = new Date();
  return now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}