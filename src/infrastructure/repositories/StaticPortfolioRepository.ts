import type { PortfolioRepository } from '../../domain/repositories/PortfolioRepository';
import { resolvePhotos, resolveProjectMedia } from '../assets/mediaResolver';
import { education, experience, processSteps, services, skillGroups } from '../data/career';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

export function createStaticPortfolioRepository(): PortfolioRepository {
  const fullProfile = { ...profile, photos: resolvePhotos() };
  const fullProjects = projects.filter((project) => !project.hidden).map((project) => ({
    ...project,
    media: resolveProjectMedia(project.slug),
  }));

  return {
    getProfile: () => fullProfile,
    getProjects: () => fullProjects,
    getExperience: () => experience,
    getEducation: () => education,
    getSkillGroups: () => skillGroups,
    getServices: () => services,
    getProcess: () => processSteps,
  };
}
