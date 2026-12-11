/**
 * Fetch working OW2 Supabase library images into public/images/blog/overwatch-2-*.webp
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const blogDir = path.join(root, 'public', 'images', 'blog');
const widths = [320, 400, 512, 640, 960];
const OW = 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/ow2';
const G = `${OW}/05c202fe-8171-4881-bc3a-b25833919850`;
const F = `${OW}/a9f4c0ff-33ca-4a16-975b-30648c04cb8c`;

const FETCH = [
  {
    id: 'overwatch-2-esp-duel',
    url: `${G}/1796644497373-xxftja-overwatch4.webp`,
    alt: 'Overwatch 2 ranked team fight with ESP boxes and hero outlines',
  },
  {
    id: 'overwatch-2-aim-overlay',
    url: `${G}/1796644488960-nqp4op-overwatch3.webp`,
    alt: 'Overwatch 2 competitive match with wallhack-style player ESP',
  },
  {
    id: 'overwatch-2-map-control',
    url: `${G}/1796644483263-dyux1q-overwatch2.webp`,
    alt: 'Overwatch 2 payload escort with soft aim and ESP overlay',
  },
  {
    id: 'overwatch-2-street-esp',
    url: `${G}/1796644478940-vj7vup-overwatch1.webp`,
    alt: 'Overwatch 2 undetected loader with in-match ESP on Battle.net PC',
  },
  {
    id: 'overwatch-2-clutch-fight',
    url: `${F}/1794338026228-0clvk9-neon-aim-in-sunlit-stone-corridor.webp`,
    alt: 'Overwatch 2 aimbot FOV circle and ESP in stone corridor map',
  },
  {
    id: 'overwatch-2-havana-payload',
    url: `${F}/1794337973484-20hart-havana-night-payload-showdown.webp`,
    alt: 'Overwatch 2 Havana night payload with team ESP and radar',
  },
  {
    id: 'overwatch-2-courtyard-esp',
    url: `${F}/1794338023300-sd46eb-crisp-gold-sight-sci-fi-courtyard-1.webp`,
    alt: 'Overwatch 2 sci-fi courtyard with gold sight ESP overlay',
  },
];

fs.mkdirSync(blogDir, { recursive: true });

function mastersPresent() {
  return FETCH.every((item) => fs.existsSync(path.join(blogDir, `${item.id}.webp`)));
}

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

const forceFetch = process.env.FORCE_OW2_FETCH === '1';
if (mastersPresent() && !forceFetch) {
  console.log(
    'OW2 blog masters already in public/images/blog; skipping Supabase fetch (set FORCE_OW2_FETCH=1 to refresh).',
  );
} else {
  const { default: sharp } = await import('sharp');
  for (const item of FETCH) {
    process.stdout.write(item.id);
    const buf = await download(item.url);
    const master = path.join(blogDir, `${item.id}.webp`);
    await sharp(buf).webp({ quality: 82, effort: 6 }).toFile(master);
    await sharp(buf)
      .resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' })
      .webp({ quality: 78 })
      .toFile(path.join(blogDir, `${item.id}-og.webp`));
    for (const width of widths) {
      await sharp(buf)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 68 })
        .toFile(path.join(blogDir, `${item.id}-${width}.webp`));
    }
    console.log(' ok');
  }
  console.log(`Fetched ${FETCH.length} OW2 library images from Supabase.`);
}

/** Drop every non-OW2-library file in blog/ (menus, rob2, urban-roam, etc.). */
let pruned = 0;
for (const name of fs.readdirSync(blogDir)) {
  if (!/\.webp$/i.test(name)) continue;
  if (name.startsWith('overwatch-2-')) continue;
  fs.unlinkSync(path.join(blogDir, name));
  pruned++;
}

console.log(`Pruned ${pruned} legacy rebrand blog image(s).`);