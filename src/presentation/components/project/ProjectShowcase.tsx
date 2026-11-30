import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import type { ProjectWithMedia } from '@domain/entities/Project';
import { usePointerVars } from '../../hooks/usePointerVars';
import { Button } from '../ui/Button';
import { hueStyle } from './art/ProjectArt';
import { ProjectCover } from './ProjectCover';

/** Large case-study cards that stack on top of one another while scrolling. */
export function ProjectShowcase({ projects }: { projects: readonly ProjectWithMedia[] }) {
  const pointer = usePointerVars();
  return (
    <ol className="stack">
      {projects.map((project, i) => (
        <li key={project.slug} className="stack__item" style={{ '--index': i } as CSSProperties}>
          <article className="show" style={hueStyle(project.slug)} {...pointer}>
            <div className="show__copy">
              <p className="show__count">{String(i + 1).padStart(2, '0')} <span>/ {String(projects.length).padStart(2, '0')}</span></p>
              <p className="show__type">{project.name} · {project.type}</p>
              <h3>{project.headline}</h3>
              <p className="show__summary">{project.summary}</p>
              <ul className="tags">{project.focus.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="actions"><Button to={`/work/${project.slug}`} icon="arrowRight">View project</Button></div>
            </div>
            <Link to={`/work/${project.slug}`} className="show__visual" tabIndex={-1} aria-hidden="true">
              <ProjectCover project={project} />
            </Link>
          </article>
        </li>
      ))}
    </ol>
  );
}
