import { pageProgress, useScrollProgress } from '../../hooks/useScrollProgress';

export function ScrollProgressBar() {
  const ref = useScrollProgress<HTMLDivElement>(pageProgress);
  return <div ref={ref} className="progress" aria-hidden="true" />;
}
