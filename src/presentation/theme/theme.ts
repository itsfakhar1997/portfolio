export const THEMES = [
  { id: 'dark', name: 'Dark', label: 'Dark theme', color: '#0c0b0a' },
  { id: 'light', name: 'Light', label: 'Light theme', color: '#f5f1e8' },
  { id: 'contrast', name: 'High contrast', label: 'High contrast theme', color: '#000000' },
] as const;

export type Theme = (typeof THEMES)[number]['id'];

/** Also read by the inline script in index.html, which applies the theme before first paint. */
export const THEME_STORAGE_KEY = 'theme';

export const isTheme = (value: unknown): value is Theme => THEMES.some((theme) => theme.id === value);

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEMES.find((t) => t.id === theme)!.color);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}
