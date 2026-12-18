import { SectionLabel } from '../components/ui/SectionLabel';
import type { CSSProperties } from 'react';
import { ProjectCover } from '../components/project/ProjectCover';
import { usePortfolio } from '../context/PortfolioContext';
import { useScrollProgress, viewProgress } from '../hooks/useScrollProgress';

const STATEMENT = 'I turn complex SaaS, enterprise and mobile workflows into products that feel clear, consistent and effortless to use.';
const FLOATING = ['optivio', 'lift-buddy', 'smart-vend', 'your-inner-voice'];

/** Words light up as the reader scrolls, while project visuals drift past. */
export function StatementSection() {
  const projects = usePortfolio().getProjects();
  const ref = useScrollProgress<HTMLElement>(viewProgress);
  const words = STATEMENT.split(' ');

  return (
    <section ref={ref} className="statement">
      <div className="statement__floats" aria-hidden="true">
        {FLOATING.flatMap((slug) => projects.filter((p) => p.slug === slug)).map((project, i) => (
          <div key={project.slug} className={`statement__float statement__float--${i + 1}`}>
            <ProjectCover project={project} />
          </div>
        ))}
      </div>
      <div className="container statement__body">
        <SectionLabel icon="spark">What I do</SectionLabel>
        <p className="statement__text" style={{ '--count': words.length } as CSSProperties}>
          {words.map((word, i) => (
            <span key={i} style={{ '--i': i } as CSSProperties}>{word} </span>
          ))}
        </p>
      </div>
    </section>
  );
}
