import type { Education, Experience, ProcessStep, Service, SkillGroup } from '../entities/Career';
import type { Profile } from '../entities/Profile';
import type { ProjectWithMedia } from '../entities/Project';

/**
 * Contract for reading portfolio content. It is synchronous because the content
 * ships with the bundle; a CMS-backed adapter would make these return promises.
 */
export interface PortfolioRepository {
  getProfile(): Profile;
  getProjects(): readonly ProjectWithMedia[];
  getExperience(): readonly Experience[];
  getEducation(): readonly Education[];
  getSkillGroups(): readonly SkillGroup[];
  getServices(): readonly Service[];
  getProcess(): readonly ProcessStep[];
}
