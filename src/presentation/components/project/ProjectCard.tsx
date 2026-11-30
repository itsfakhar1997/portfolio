import { Link } from 'react-router-dom';
import type { ProjectWithMedia } from '@domain/entities/Project';
import { usePointerVars } from '../../hooks/usePointerVars';
import { Icon } from '../ui/Icon';
import { hueStyle } from './art/ProjectArt';
import { ProjectCover } from './ProjectCover';

export function ProjectCard({ project }: { project: ProjectWithMedia }) {
  const pointer = usePointerVars();
  return (
    <Link to={`/work/${project.slug}`} className="card" style={hueStyle(project.slug)} {...pointer}>
      <div className="card__tilt">
        <ProjectCover project={project} />
        <div className="card__content">
          <div className="card__body">
            <div>
              <p className="card__type">{project.type}</p>
              <h3>{project.name}</h3>
            </div>
            <span className="card__arrow"><Icon name="arrowUpRight" /></span>
          </div>
          <p className="card__summary">{project.summary}</p>
          <ul className="tags">
            {project.focus.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    </Link>
  );
}
