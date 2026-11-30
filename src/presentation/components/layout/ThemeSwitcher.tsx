import { useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { applyTheme, isTheme, THEMES, type Theme } from '../../theme/theme';
import { Icon } from '../ui/Icon';

const current = (): Theme => {
  const value = document.documentElement.dataset.theme;
  return isTheme(value) ? value : 'dark';
};

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<Theme>(current);

  const choose = (next: Theme, event: MouseEvent<HTMLButtonElement>) => {
    if (next === theme) return;
    const update = () => {
      applyTheme(next);
      flushSync(() => setTheme(next));
    };
    const animate = 'startViewTransition' in document && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!animate) return update();
    const box = event.currentTarget.getBoundingClientRect();
    document.documentElement.style.setProperty('--tx', `${box.left + box.width / 2}px`);
    document.documentElement.style.setProperty('--ty', `${box.top + box.height / 2}px`);
    document.startViewTransition(update);
  };

  return (
    <div className="themes" role="group" aria-label="Colour theme">
      {THEMES.map(({ id, name, label }) => (
        <span key={id} className="themes__item">
          <button type="button" aria-label={label} aria-pressed={theme === id} onClick={(event) => choose(id, event)}>
            <Icon name={id} size={20} />
          </button>
          <span className="themes__tip" aria-hidden="true">{name}</span>
        </span>
      ))}
    </div>
  );
}
