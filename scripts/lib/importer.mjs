/** Shared helpers for bringing real portfolio images into src/assets/projects. */
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const ALIASES = {
  'talent-tree-hrm': ['talenttree'],
  'construct-iq': ['constructiq', 'ezelog'],
  optivio: ['optivio', 'revdsm'],
  'lift-buddy': ['liftbuddy'],
  'golden-ops': ['goldenops'],
  'shl-london': ['shllondon', 'shl'],
  'smart-vend': ['smartvend', 'onkelenno', 'enno', 'vending'],
  'your-inner-voice': ['yourinnervoice', 'innervoice'],
  tecaudex: ['tecaudex'],
  neighbor: ['neighbor', 'vegasguide'],
  obm: ['obm'],
  'deal-asan': ['dealasan'],
  artistry: ['artistry'],
  consultex: ['consultex'],
  movejoy: ['movejoy'],
  gadger: ['gadger'],
  jurid: ['jurid'],
  'mousse-care': ['moussecare'],
  thestore: ['thestore'],
  'dino-painting': ['dinopainting'],
  'flawless-finishing': ['flawlessfinishing'],
  'just-bank': ['justbank'],
  'new-haven': ['newhaven'],
  preesoft: ['preesoft'],
  'social-remit': ['socialremit'],
  'site-finder': ['sitefinder'],
  'neural-canopy': ['neuralcanopy'],
  drivon: ['drivon'],
  'boulevard-construction': ['boulevard'],
  'float-bot': ['floatbot'],
  urbane: ['urbane'],
  'artificial-infinity': ['artificialinfinity', 'artifical'],
  'swifthand-painting': ['swifthand'],
  opul: ['opul', 'bankinglanding', 'bankingcard'],
  // Last, so names such as 'banking landing' match their own project first.
  bank: ['bank'],
};

export function matchSlug(name) {
  const words = name.toLowerCase().split(/[^a-z0-9]+/);
  const joined = words.join('');
  return Object.keys(ALIASES).find((slug) =>
    // Very short aliases must be a whole word, so they cannot match inside another one.
    ALIASES[slug].some((alias) => (alias.length < 6 ? words.includes(alias) : joined.includes(alias))),
  );
}

/** First image becomes the cover, later ones are numbered. Existing files are never overwritten. */
export function nextFileName(root, slug, extension) {
  const dir = join(root, slug);
  const taken = new Set((existsSync(dir) ? readdirSync(dir) : []).map((f) => f.replace(/\.\w+$/, '').toLowerCase()));
  if (!taken.has('cover')) return join(dir, `cover.${extension}`);
  let n = 1;
  while (taken.has(String(n).padStart(2, '0'))) n += 1;
  return join(dir, `${String(n).padStart(2, '0')}.${extension}`);
}
