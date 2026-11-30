import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { ProjectWithMedia } from '@domain/entities/Project';
import { usePointerVars } from '../../hooks/usePointerVars';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { hueStyle } from './art/ProjectArt';
import { ProjectCover } from './ProjectCover';

/** Typographic list; on desktop a preview follows the pointer, on small screens it sits inline. */
export function ProjectIndex({ projects, startAt = 1 }: { projects: readonly ProjectWithMedia[]; startAt?: number }) {
  const pointer = usePointerVars();
  const [active, setActive] = useState<ProjectWithMedia>();

  return (
    <div className="index" onPointerMove={pointer.onPointerMove} onPointerLeave={() => setActive(undefined)}>
      <ol>
        {projects.map((project, i) => (
          <li key={project.slug}>
            <Reveal>
              <Link to={`/work/${project.slug}`} className="index__row" style={hueStyle(project.slug)} onPointerEnter={() => setActive(project)}>
                <span className="index__number">{String(startAt + i).padStart(2, '0')}</span>
                <span className="index__thumb"><ProjectCover project={project} /></span>
                <span className="index__name">{project.name}</span>
                <span className="index__type">{project.type}</span>
                <Icon name="arrowUpRight" size={24} />
              </Link>
            </Reveal>
          </li>
        ))}
      </ol>
      <div className={`index__preview ${active ? 'is-on' : ''}`} aria-hidden="true">
        {active && <ProjectCover key={active.slug} project={active} />}
      </div>
    </div>
  );
}
