import { useEffect, useRef } from 'react';
import { pageProgress, useScrollProgress } from '../../hooks/useScrollProgress';

const SPACING = 54;
const STEP = 18;
const FRAME_MS = 1000 / 30;

/**
 * Site-wide background: slowly flowing contour lines (a nod to the mountain photography)
 * that drift with scrolling and rise around the pointer, over soft moving light.
 */
export function Backdrop() {
  const root = useScrollProgress<HTMLDivElement>(pageProgress);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let colour = '';
    const readColour = () => {
      colour = getComputedStyle(document.documentElement).getPropertyValue('--line').trim();
    };
    readColour();

    const draw = (time: number) => {
      const t = still ? 0 : time * 0.00016;
      const drift = still ? 0 : window.scrollY * 0.12;
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      context.clearRect(0, 0, width, height);

      const first = Math.floor(drift / SPACING) - 2;
      const count = Math.ceil(height / SPACING) + 5;
      for (let n = first; n < first + count; n += 1) {
        const base = n * SPACING - drift;
        context.beginPath();
        for (let x = -STEP; x <= width + STEP; x += STEP) {
          const wave =
            Math.sin(x * 0.0042 + t * 2 + n * 0.46) * 24 +
            Math.sin(x * 0.0107 - t * 1.3 + n * 0.91) * 11 +
            Math.sin(x * 0.0019 + n * 0.23) * 30;
          const distance = (x - pointer.x) ** 2 + (base - pointer.y) ** 2;
          const y = base + wave - 46 * Math.exp(-distance / 26000);
          if (x === -STEP) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        // Every fifth line is brighter, like the index contours on a map.
        context.strokeStyle = `rgba(${colour}, ${n % 5 === 0 ? 0.17 : 0.07})`;
        context.stroke();
      }
    };

    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      if (time - last < FRAME_MS) return;
      last = time;
      draw(time);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(last);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointer.tx = event.clientX;
      pointer.ty = event.clientY;
      if (pointer.x < -9000) Object.assign(pointer, { x: event.clientX, y: event.clientY });
    };

    resize();
    const themes = new MutationObserver(() => {
      readColour();
      draw(last);
    });
    themes.observe(document.documentElement, { attributeFilter: ['data-theme'] });
    window.addEventListener('resize', resize);
    if (!still) {
      window.addEventListener('pointermove', move, { passive: true });
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      themes.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <div ref={root} className="backdrop" aria-hidden="true">
      <i />
      <i />
      <canvas ref={canvasRef} />
      <span />
    </div>
  );
}
