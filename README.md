# cheatsoverwatch2.com

Overwatch 2 cheats marketing site (Astro static + Cloudflare Worker).

## Run locally

```bash
npm install
npm run dev
```

Dev URL: **http://localhost:4321/** (`astro.config.mjs`).

Run commands from the **repository root** (this folder), not a nested copy.

**Troubleshooting**

- Blank page or **404** on `:4321` — a stuck dev server is often the cause. Run `npm run dev` again (`--force` replaces it), or `npm run dev:stop` then `npm run dev`.
- **`npm run preview`** / **`npm start`** need a build first: `npm run build`, then preview (port **4321** by default) or `npm start` (port **3000**, serves `dist/`).
- Use **Node 22** when possible (see `.nvmrc`); Node 24+ can break `sharp` during `npm run build`, but `npm run dev` does not need sharp.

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