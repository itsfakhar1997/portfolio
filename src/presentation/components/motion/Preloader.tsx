import { useEffect, useState } from 'react';

const KEY = 'intro-seen';

const shouldPlay = () => {
  try {
    return !sessionStorage.getItem(KEY) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
};

/** Short counting intro, shown once per browser session. */
export function Preloader({ name }: { name: string }) {
  const [active, setActive] = useState(shouldPlay);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    root.classList.add('is-loading');
    const start = performance.now();
    let frame = 0;
    let done = 0;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1100));
      setCount(Math.round(100 * t * t * (3 - 2 * t)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    // Hero animations are released as the curtain starts to lift.
    const release = window.setTimeout(() => root.classList.remove('is-loading'), 1200);
    done = window.setTimeout(() => {
      sessionStorage.setItem(KEY, '1');
      setActive(false);
    }, 1900);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(release);
      clearTimeout(done);
      root.classList.remove('is-loading');
    };
  }, [active]);

  if (!active) return null;
  return (
    <div className="preloader" aria-hidden="true">
      <span>{name}</span>
      <strong>{count}</strong>
    </div>
  );
}
