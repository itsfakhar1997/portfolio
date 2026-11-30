import { Link } from 'react-router-dom';
import type { ProjectWithMedia } from '@domain/entities/Project';
import { hueStyle } from './art/ProjectArt';

function Row({ projects }: { projects: readonly ProjectWithMedia[] }) {
  return (
    <div className="reel__row">
      <div className="reel__track" style={{ animationDuration: `${projects.length * 11}s` }}>
        {/* The second copy only closes the loop, so it is hidden from keyboard and screen readers. */}
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined}>
            {projects.map((project) => (
              <li key={project.slug}>
                <Link to={`/work/${project.slug}`} className="reel__item" style={hueStyle(project.slug)} tabIndex={copy ? -1 : undefined}>
                  <img src={project.media.cover} alt={`${project.name}: ${project.type}`} decoding="async" />
                  <span aria-hidden="true">{project.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** A tilted row of real project covers, gliding in a loop. */
export function ProjectReel({ projects }: { projects: readonly ProjectWithMedia[] }) {
  const withCovers = projects.filter((project) => project.media.cover);
  if (!withCovers.length) return null;
  return (
    <div className="reel">
      <Row projects={withCovers} />
    </div>
  );
}
