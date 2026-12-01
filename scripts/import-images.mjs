/** Sorts images from ./portfolio-inbox into project folders, based on their file or folder name. */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { matchSlug, nextFileName } from './lib/importer.mjs';

const INBOX = 'portfolio-inbox';
const ASSETS = 'src/assets/projects';

if (!existsSync(INBOX)) {
  mkdirSync(INBOX);
  console.log(`Created ${INBOX}/. Put your exported images there (e.g. "constructiq-1.png"), then run this again.`);
  process.exit(0);
}

const files = readdirSync(INBOX, { recursive: true, encoding: 'utf8' })
  .filter((file) => /\.(png|jpe?g|webp|avif)$/i.test(file))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

if (!files.length) console.log(`No images found in ${INBOX}/.`);

for (const file of files) {
  const slug = matchSlug(file);
  if (!slug) {
    console.log(`skipped  ${file} (no project name in the file or folder name)`);
    continue;
  }
  const source = join(INBOX, file);
  const folder = join(ASSETS, slug);
  const bytes = readFileSync(source);
  const duplicate = existsSync(folder) && readdirSync(folder).some((f) => readFileSync(join(folder, f)).equals(bytes));
  if (duplicate) continue;
  const target = nextFileName(ASSETS, slug, extname(file).slice(1).toLowerCase());
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(source, target);
  console.log(`added    ${file} -> ${target}`);
}
