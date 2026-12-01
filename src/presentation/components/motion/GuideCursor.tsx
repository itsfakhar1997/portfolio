import { useEffect, useRef, useState } from 'react';
import { GUIDE_MESSAGES } from './guideMessages';

const messageFor = (element: Element) =>
  GUIDE_MESSAGES.find(([selector]) => element.closest(selector))?.[1] ?? '';

/** Reveals new messages one character at a time. */
function useTyped(text: string) {
  const [length, setLength] = useState(0);
  useEffect(() => {
    setLength(0);
    if (!text) return;
    const timer = window.setInterval(() => {
      setLength((current) => {
        if (current >= text.length) window.clearInterval(timer);
        return current + 1;
      });
    }, 24);
    return () => window.clearInterval(timer);
  }, [text]);
  return text.slice(0, length);
}

const CLICKABLE = 'a[href], button, summary';
/** Marks the page while this cursor stands in for the system one. */
const ACTIVE_CLASS = 'has-figma-cursor';

/**
 * A Figma-style collaborator cursor that replaces the system pointer for mouse users:
 * a named arrow with a short hint on items whose action is not spelled out.
 * Touch devices keep their normal behaviour.
 */
export function GuideCursor({ name }: { name: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState('');
  const typed = useTyped(message);

  useEffect(() => {
    const node = root.current;
    if (!node || !window.matchMedia('(any-pointer: fine)').matches) return;
    const buddy = node.querySelector<HTMLElement>('.guide__buddy')!;
    const pointer = { x: 0, y: 0 };

    const place = () => {
      // No easing: this is the real pointer, so it must sit exactly under the mouse.
      buddy.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;
      buddy.classList.toggle('is-flipped', pointer.x > window.innerWidth - 260);
      buddy.classList.toggle('is-raised', pointer.y > window.innerHeight - 90);
    };

    const inspect = (element: Element | null) => {
      if (!element) return;
      setMessage(messageFor(element));
      buddy.classList.toggle('is-clickable', Boolean(element.closest(CLICKABLE)));
    };

    const leave = () => {
      node.classList.remove('is-on');
      document.documentElement.classList.remove(ACTIVE_CLASS);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return leave();
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      place();
      node.classList.add('is-on');
      document.documentElement.classList.add(ACTIVE_CLASS);
      inspect(event.target as Element);
    };
    const scroll = () => {
      if (node.classList.contains('is-on')) inspect(document.elementFromPoint(pointer.x, pointer.y));
    };
    const down = () => buddy.classList.add('is-down');
    // A click can change what is under the pointer, such as opening a panel.
    const click = () => requestAnimationFrame(scroll);
    const up = () => buddy.classList.remove('is-down');

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('click', click);
    window.addEventListener('blur', leave);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      leave();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('click', click);
      window.removeEventListener('blur', leave);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div ref={root} className="guide" aria-hidden="true">
      <div className="guide__buddy">
        <svg viewBox="0 0 16 16" width="22" height="22"><path d="M1 1l5 14 2.2-5.8L14 7z" /></svg>
        <p className="guide__tag">
          <b>{name}</b>
          {typed && <span>{typed}</span>}
        </p>
      </div>
    </div>
  );
}
