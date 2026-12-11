# Supporting blog indexation (cannibalization review)

Five long-tail URLs are **indexable** with **self-canonicals** (see `scripts/seo-support-config.mjs`).

| URL | Primary guide | Unique query angle | Decision |
|-----|---------------|-------------------|----------|
| `/blog/undetected-overwatch-2-cheats/` | `/blog/are-overwatch-2-cheats-safe/` | “undetected overwatch 2 cheats” + status labels | **Keep indexable** (~1k words) |
| `/blog/overwatch-2-anti-cheat-undetected/` | same | “anti-cheat undetected” / Blizzard stack | **Keep indexable** (distinct title & SERP intent) |
| `/blog/overwatch-2-aimbot-silent-magic-bullet/` | `/blog/aimbot/` | silent aim / magic bullet myths | **Keep indexable** |
| `/blog/overwatch-2-esp-wallhack/` | `/blog/esp/` | ranked ESP / wallhack + checkout intent | **Keep indexable** |
| `/blog/overwatch-2-loot-aim/` | `/blog/loot/` | loot ESP + aim combo | **Keep indexable** |

Re-run after content changes:

```bash
npm run build
node scripts/audit-supporting-blogs.mjs
```

Report: `dist/_reports/supporting-blogs-audit.json`