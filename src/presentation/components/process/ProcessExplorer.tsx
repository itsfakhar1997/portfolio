import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import type { ProcessStep } from '@domain/entities/Career';
import { Icon, type IconName } from '../ui/Icon';
import { ProcessVisual } from './ProcessVisual';

/** Colour and icon for each step, in order. */
const LOOKS: { hue: number; icon: IconName }[] = [
  { hue: 28, icon: 'user' },
  { hue: 168, icon: 'route' },
  { hue: 262, icon: 'layers' },
  { hue: 96, icon: 'check' },
];

const look = (i: number) => LOOKS[i % LOOKS.length];

/**
 * Tabbed walk-through of the design process. It plays by itself while on screen,
 * pauses under the pointer or keyboard focus, and stops once the visitor picks a step.
 */
export function ProcessExplorer({ steps }: { steps: readonly ProcessStep[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const node = root.current;
    if (!node || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const choose = (index: number) => {
    setAutoplay(false);
    setActive(index);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const last = steps.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next);
    root.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  return (
    <div ref={root} className={`process ${onScreen ? 'is-playing' : ''}`} style={{ '--hue': look(active).hue } as CSSProperties}>
      <div className="process__tabs" role="tablist" aria-label="Design process steps" onKeyDown={onKeyDown}>
        {steps.map((step, i) => (
          <button
            key={step.title}
            id={`process-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`process-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            className={`process__tab ${i < active ? 'is-done' : ''}`}
            style={{ '--hue': look(i).hue } as CSSProperties}
            onClick={() => choose(i)}
          >
            <span className="process__icon"><Icon name={look(i).icon} size={20} /></span>
            <span className="process__name">
              <small>Step {String(i + 1).padStart(2, '0')}</small>
              {step.title}
            </span>
            <span className="process__bar" aria-hidden="true">
              <i
                className={i === active && autoplay ? 'is-timing' : ''}
                onAnimationEnd={() => setActive((i + 1) % steps.length)}
              />
            </span>
          </button>
        ))}
      </div>

      <div className="process__stage">
        {steps.map((step, i) => (
          <div
            key={step.title}
            id={`process-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`process-tab-${i}`}
            className={`process__panel ${i === active ? 'is-active' : ''}`}
          >
            <div className="process__copy">
              <span className="process__giant" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <ul>
                {step.deliverables.map((item, n) => (
                  <li key={item} style={{ '--n': n } as CSSProperties}><Icon name="check" size={14} />{item}</li>
                ))}
              </ul>
            </div>
            <ProcessVisual index={i} />
          </div>
        ))}
      </div>
    </div>
  );
}
