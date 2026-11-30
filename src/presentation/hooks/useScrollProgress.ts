import { useEffect, useRef } from 'react';

type Measure = (node: HTMLElement) => number;

/** Keeps a 0–1 `--progress` CSS variable in sync with scrolling, without re-rendering. */
export function useScrollProgress<T extends HTMLElement>(measure: Measure, variable = '--progress') {
  const ref = useRef<T>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const node = ref.current;
      if (node) node.style.setProperty(variable, Math.min(1, Math.max(0, measure(node))).toFixed(4));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [measure, variable]);

  return ref;
}

export const pageProgress: Measure = () =>
  window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

/** 0 at the top of an element, 1 after scrolling one screen (or its height) into it. */
export const exitProgress: Measure = (node) => {
  const box = node.getBoundingClientRect();
  return -box.top / Math.max(1, Math.min(box.height, window.innerHeight));
};

/** How far an element has travelled past the lower part of the screen. */
/** 0 as an element enters from below, 1 once it has left at the top. */
export const viewProgress: Measure = (node) => {
  const box = node.getBoundingClientRect();
  return (window.innerHeight - box.top) / (window.innerHeight + box.height);
};

export const elementProgress: Measure = (node) => {
  const box = node.getBoundingClientRect();
  return (window.innerHeight * 0.7 - box.top) / Math.max(1, box.height);
};
