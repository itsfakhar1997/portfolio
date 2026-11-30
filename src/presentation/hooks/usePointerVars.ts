import { useCallback, type PointerEvent } from 'react';

/**
 * Writes the pointer position onto the element as CSS variables:
 * --mx / --my in pixels and --px / --py from -0.5 to 0.5. CSS decides what moves.
 */
export function usePointerVars() {
  const onPointerMove = useCallback((event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    const node = event.currentTarget;
    const box = node.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    node.style.setProperty('--mx', `${x}px`);
    node.style.setProperty('--my', `${y}px`);
    node.style.setProperty('--px', (x / box.width - 0.5).toFixed(3));
    node.style.setProperty('--py', (y / box.height - 0.5).toFixed(3));
  }, []);

  const onPointerLeave = useCallback((event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--px', '0');
    event.currentTarget.style.setProperty('--py', '0');
  }, []);

  return { onPointerMove, onPointerLeave };
}
