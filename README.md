# cheatsoverwatch2.com

Overwatch 2 cheats marketing site (Astro static + Cloudflare Worker).

## Run locally

```bash
npm install
npm run dev
```

Dev URL: **http://localhost:4321/** (`astro.config.mjs`).

## Build & QA

```bash
npm run build
npm run qa:full
npm run submission:check
```

## Production

Canonical host: **cheatsoverwatch2.com**

Legacy Red Dead / Rob Run URLs redirect to Overwatch 2 paths (`src/config/path-redirects.mjs`, `public/_redirects`).

## Submitting (under 100 MB)

See [SUBMIT.md](./SUBMIT.md). Zip source only—exclude `node_modules/`, `dist/`, and `.astro/`.