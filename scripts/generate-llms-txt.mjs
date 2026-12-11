/**
 * Optional: refresh public/llms.txt intent table from src (run after intent edits).
 * Manual llms.txt is source of truth; this script only verifies intent count.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const intentFile = path.join(root, 'src/data/overwatch2SeoIntents.ts');
const llms = path.join(root, 'public/llms.txt');

if (!fs.existsSync(llms)) {
  console.warn('public/llms.txt missing — create it before running build.');
  process.exit(0);
}

const src = fs.readFileSync(intentFile, 'utf8');
const count = (src.match(/id:/g) ?? []).length;
console.log(`OVERWATCH2_SEO_INTENTS entries: ${count}. llms.txt present (${fs.statSync(llms).size} bytes).`);