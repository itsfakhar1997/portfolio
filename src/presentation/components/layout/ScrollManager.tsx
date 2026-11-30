import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToTarget } from '../../hooks/smoothScroll';

/** Scrolls to the #anchor after navigation, or to the top of a new page. */
export function ScrollManager() {
  const { hash, key, state } = useLocation();
  useEffect(() => {
    if (state?.keepScroll) return;
    // Wait a frame so the new route has been laid out.
    const frame = requestAnimationFrame(() => {
      const target = hash ? document.getElementById(hash.slice(1)) : null;
      scrollToTarget(target ?? 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, key, state]);
  return null;
}
