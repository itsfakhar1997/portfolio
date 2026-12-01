import type { Project, ProjectCategory, ProjectWithMedia } from '../../domain/entities/Project';
import type { PortfolioRepository } from '../../domain/repositories/PortfolioRepository';

export type ProjectFilter = ProjectCategory | 'all';

export const getFeaturedProjects = (repo: PortfolioRepository) =>
  repo.getProjects().filter((project) => project.featured);

export const filterProjects = (repo: PortfolioRepository, filter: ProjectFilter) =>
  repo.getProjects().filter((project) => filter === 'all' || project.category === filter);

/** The project count rounded down to a ten, for "30+" style headlines. Always below the real total. */
export const getProjectMilestone = (repo: PortfolioRepository) =>
  Math.floor((repo.getProjects().length - 1) / 10) * 10;

export interface ProjectDetail {
  project: ProjectWithMedia;
  next: ProjectWithMedia;
}

/** Returns the project and the one after it, wrapping around at the end. */
export function getProjectDetail(repo: PortfolioRepository, slug: string): ProjectDetail | undefined {
  const projects = repo.getProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return undefined;
  return { project: projects[index], next: projects[(index + 1) % projects.length] };
}

export interface BehanceLink {
  url: string;
  /** True when it opens this project rather than the profile. */
  direct: boolean;
}

export function getBehanceLink(repo: PortfolioRepository, project: Project): BehanceLink | undefined {
  if (project.behanceUrl) return { url: project.behanceUrl, direct: true };
  const profile = repo.getProfile().socials.find((social) => social.platform === 'behance');
  return profile && { url: profile.url, direct: false };
}
