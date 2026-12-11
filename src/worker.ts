/**
 * Cloudflare Worker: 301 www/http (+ alternate hosts) → https://cheatsoverwatch2.com,
 * 302 /go/* checkout hops, then static assets.
 * Requires assets.run_worker_first = true so this runs before index.html is served.
 */
import { resolveCheckoutPathRedirect } from './config/checkout-redirects.mjs';

export interface Env {
  ASSETS: Fetcher;
}

const CANONICAL_HOST = 'cheatsoverwatch2.com';
const LEGACY_HOSTS = new Set([
  'getrobruncheats.net',
  'www.getrobruncheats.net',
  'reddead2cheats.net',
  'www.reddead2cheats.net',
]);

function needsHostRedirect(request: Request, url: URL): boolean {
  const host = url.hostname.toLowerCase();
  if (LEGACY_HOSTS.has(host)) return true;
  if (host !== CANONICAL_HOST && host !== `www.${CANONICAL_HOST}`) return false;

  const forwarded = (request.headers.get('x-forwarded-proto') ?? '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  const proto = forwarded || url.protocol.replace(':', '');
  return host.startsWith('www.') || proto === 'http';
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (needsHostRedirect(request, url)) {
      url.protocol = 'https:';
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }

    const checkoutTarget = resolveCheckoutPathRedirect(url.pathname);
    if (checkoutTarget) {
      return Response.redirect(checkoutTarget, 302);
    }

    const response = await env.ASSETS.fetch(request);
    if (response.status !== 200 || response.headers.get('content-encoding')) {
      return response;
    }

    const headers = new Headers(response.headers);
    headers.set('X-Content-Type-Options', 'nosniff');
    const pathname = url.pathname;
    if (pathname.includes('/_astro/')) {
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (/\.(webp|png|jpg|jpeg|svg|ico|woff2)$/i.test(pathname)) {
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (pathname.endsWith('.html') || pathname.endsWith('/')) {
      headers.set('Cache-Control', 'public, max-age=3600, must-revalidate');
    }

    return new Response(response.body, { status: response.status, headers });
  },
};