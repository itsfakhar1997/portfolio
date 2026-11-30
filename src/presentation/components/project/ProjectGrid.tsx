import type { ProjectWithMedia } from '@domain/entities/Project';
import { Reveal } from '../ui/Reveal';
import { ProjectCard } from './ProjectCard';

export function ProjectGrid({ projects }: { projects: readonly ProjectWithMedia[] }) {
  return (
    <div className="grid grid--projects">
      {projects.map((project, i) => (
        <Reveal key={project.slug} delay={(i % 2) * 90}>
          <ProjectCard project={project} />
        </Reveal>
      ))}
    </div>
  );
}
