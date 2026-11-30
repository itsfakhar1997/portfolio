import Lenis from 'lenis';
import { useEffect } from 'react';

let lenis: Lenis | null = null;

/** Inertia scrolling for wheel input. Touch scrolling stays native. */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
    return () => {
      lenis?.destroy();
      lenis = null;
    };
  }, []);
}

export function scrollToTarget(target: HTMLElement | 0) {
  if (target === 0) {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  } else if (lenis) {
    lenis.resize();
    lenis.scrollTo(target, { offset: -40, duration: 1.4 });
  } else {
    target.scrollIntoView();
  }
}
