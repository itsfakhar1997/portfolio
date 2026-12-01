/**
 * Downloads frames from your Figma portfolio through the official Figma API.
 *
 *   FIGMA_TOKEN=... npm run import:figma -- --list   preview frames and their matches
 *   FIGMA_TOKEN=... npm run import:figma             download the matched frames
 *
 * To map frames by hand, create scripts/figma-map.json: { "12:34": "construct-iq" }
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { createFigmaClient, listFrames } from './lib/figma.mjs';
import { ALIASES, matchSlug, nextFileName } from './lib/importer.mjs';

const FILE_KEY = 'efnuyvWl0KdPLv6slFJvLw';
const MAP_FILE = 'scripts/figma-map.json';
const MAX_PER_PROJECT = 8;

const token = process.env.FIGMA_TOKEN;
if (!token) {
  console.error('Set FIGMA_TOKEN first (Figma > Settings > Security > Personal access tokens, "File content: read").');
  process.exit(1);
}

try {
  const get = createFigmaClient(token);
  const manual = existsSync(MAP_FILE) ? JSON.parse(readFileSync(MAP_FILE, 'utf8')) : null;
  const frames = listFrames(await get(`/files/${FILE_KEY}?depth=2`), matchSlug)
    .map((frame) => (manual ? { ...frame, slug: manual[frame.id] } : frame));

  if (process.argv.includes('--list')) {
    console.table(frames.map(({ id, page, name, slug }) => ({ id, page, name, project: slug ?? '—' })));
    process.exit(0);
  }

  const counts = {};
  const selected = frames.filter((f) => Object.hasOwn(ALIASES, f.slug ?? '') && (counts[f.slug] = (counts[f.slug] ?? 0) + 1) <= MAX_PER_PROJECT);
  if (!selected.length) {
    console.log(`No frames matched a project. Run with --list, then map frame ids in ${MAP_FILE}.`);
    process.exit(0);
  }

  for (const frame of selected) {
    const { images } = await get(`/images/${FILE_KEY}?ids=${encodeURIComponent(frame.id)}&format=jpg&scale=1`);
    const url = images?.[frame.id];
    if (!url) {
      console.log(`skipped  ${frame.name} (Figma could not render it)`);
      continue;
    }
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Image download failed (${response.status}).`);
    const target = nextFileName('src/assets/projects', frame.slug, 'jpg');
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, Buffer.from(await response.arrayBuffer()));
    console.log(`added    ${frame.name} -> ${target}`);
  }
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
