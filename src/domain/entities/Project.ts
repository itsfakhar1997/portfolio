export type ProjectCategory = 'saas' | 'enterprise' | 'mobile';

export interface CaseStudy {
  overview?: string;
  challenge?: string;
  approach?: string;
  outcome?: string;
}

export interface Project {
  slug: string;
  name: string;
  type: string;
  category: ProjectCategory;
  /** One line describing what the design set out to do. */
  headline: string;
  summary: string;
  focus: readonly string[];
  featured: boolean;
  /** This project’s own Behance page. Without it, links go to the Behance profile. */
  behanceUrl?: string;
  /** Shown in the portfolio but not listed on the resume. */
  portfolioOnly?: boolean;
  /** Kept in the content but not shown anywhere on the site. */
  hidden?: boolean;
  /** Optional long-form story. Only the parts that are filled in are shown. */
  caseStudy?: CaseStudy;
}

export interface ProjectMedia {
  cover?: string;
  gallery: readonly string[];
}

export type ProjectWithMedia = Project & { media: ProjectMedia };
