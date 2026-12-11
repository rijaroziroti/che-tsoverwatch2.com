import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';
import { CHECKOUT_PATH_REDIRECTS } from './src/config/checkout-redirects.mjs';

/** Build-time + preview redirects for /go/* (static build has no middleware at request time). */
const checkoutRedirects = Object.fromEntries(
  [...CHECKOUT_PATH_REDIRECTS.entries()]
    .filter(([from]) => from.endsWith('/'))
    .map(([from, destination]) => [from, { status: 302, destination }]),
);

// Path + checkout redirects live in one map (scripts/redirects.mjs +
// src/config/checkout-redirects.mjs) and are emitted to public/_redirects
// via scripts/write-redirects.mjs. Node serve.mjs and Astro middleware use
// the same maps for real 301/302 responses.
// trailingSlash is ignored so middleware can 301 unsashed legacy URLs
// instead of Astro hard-404ing them under trailingSlash:'always'.
export default defineConfig({
  site: 'https://cheatsoverwatch2.com',
  server: {
    host: true,
    port: 4321,
  },
  redirects: checkoutRedirects,
  trailingSlash: 'ignore',
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/go/'),
      serialize: sitemapSerialize,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: true,
      minify: 'esbuild',
      target: 'es2022',
      cssCodeSplit: true,
      modulePreload: { polyfill: false },
      rollupOptions: {
        output: {
          manualChunks: undefined,
        },
      },
    },
  },
  build: {
    /** External CSS — smaller HTML, cacheable bundles (same UI). */
    inlineStylesheets: 'never',
    assets: '_astro',
  },
});
