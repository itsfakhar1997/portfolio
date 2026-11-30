import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { isTheme, THEME_STORAGE_KEY, THEMES } from '../src/presentation/theme/theme';

describe('themes', () => {
  const html = readFileSync('index.html', 'utf8');
  const css = readFileSync('src/presentation/styles/themes.css', 'utf8');

  it('keeps the pre-paint script in step with the theme list', () => {
    expect(html).toContain(`getItem('${THEME_STORAGE_KEY}')`);
    for (const { id, color } of THEMES) expect(html).toContain(`${id}: '${color}'`);
  });

  it('styles every alternative theme and rejects unknown values', () => {
    for (const { id } of THEMES.filter((t) => t.id !== 'dark')) expect(css).toContain(`:root[data-theme='${id}']`);
    expect(isTheme('sepia')).toBe(false);
  });
});
