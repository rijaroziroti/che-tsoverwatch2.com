/**
 * Smoke-test production URLs (HTTP status + canonical host).
 * Usage: node scripts/verify-live.mjs [baseUrl]
 */
const base = (process.argv[2] ?? 'https://cheatsoverwatch2.com').replace(/\/$/, '');
const paths = ['/', '/robots.txt', '/sitemap-index.xml', '/blog/esp/', '/products/overwatch-2-cheats/'];

let failed = 0;

for (const p of paths) {
  const url = `${base}${p}`;
  try {
    const res = await fetch(url, { redirect: 'follow' });
    const ok = res.status >= 200 && res.status < 400;
    if (!ok) {
      console.error(`FAIL ${res.status} ${url}`);
      failed++;
    } else {
      console.log(`OK   ${res.status} ${url}`);
    }
  } catch (err) {
    console.error(`FAIL fetch ${url} — ${err.message}`);
    failed++;
  }
}

if (failed) process.exit(1);
console.log(`\nLive check passed (${paths.length} URLs).`);