import type { ProjectWithMedia } from '@domain/entities/Project';
import { useReveal } from '../../hooks/useReveal';
import { hueStyle, ProjectArt } from './art/ProjectArt';

/** A project's cover image, unveiled as it scrolls into view. Falls back to concept art. */
export function ProjectCover({ project, eager = false }: { project: ProjectWithMedia; eager?: boolean }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const { cover } = project.media;

  return (
    <div ref={ref} className={`cover ${cover ? 'cover--image' : 'cover--art'} ${visible ? 'is-visible' : ''}`} style={hueStyle(project.slug)}>
      {cover ? (
        <>
          {/* A blurred copy fills any space left by images with a different shape. */}
          <span className="cover__fill" aria-hidden="true" style={{ backgroundImage: `url("${cover}")` }} />
          <span className="cover__frame">
            <img src={cover} alt={`${project.name} design showcase`} loading={eager ? 'eager' : 'lazy'} decoding="async" />
          </span>
        </>
      ) : (
        <>
          <ProjectArt project={project} />
          <span className="cover__badge">Concept art</span>
        </>
      )}
    </div>
  );
}
