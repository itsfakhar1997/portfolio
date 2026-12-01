import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JavaScript module
import { listFrames } from '../scripts/lib/figma.mjs';
// @ts-expect-error plain JavaScript module
import { ALIASES, matchSlug } from '../scripts/lib/importer.mjs';

describe('image import', () => {
  it('knows every project folder', () => {
    const folders = readdirSync('src/assets/projects').filter((f) => !f.startsWith('.'));
    expect(Object.keys(ALIASES).sort()).toEqual(folders.sort());
  });

  it('matches names loosely but not by accident', () => {
    expect(matchSlug('Talent Tree HRM - Dashboard.png')).toBe('talent-tree-hrm');
    expect(matchSlug('lift_buddy/01.jpg')).toBe('lift-buddy');
    expect(matchSlug('SHL London')).toBe('shl-london');
    expect(matchSlug('Washlist screens')).toBeUndefined();
  });

  it('uses the page name when a frame name says nothing', () => {
    const file = { document: { children: [{ name: 'ConstructIQ', children: [{ id: '1:2', name: 'Frame 4', type: 'FRAME' }, { id: '1:3', name: 'note', type: 'TEXT' }] }] } };
    expect(listFrames(file, matchSlug)).toEqual([{ id: '1:2', name: 'Frame 4', page: 'ConstructIQ', slug: 'construct-iq' }]);
  });
});
