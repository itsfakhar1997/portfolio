export type ProjectCategory = 'saas' | 'enterprise' | 'mobile' | 'web';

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
  /** What a full-page design contains, from top to bottom. */
  pageSections?: readonly string[];
  /** Captions for the gallery images, in file order. */
  galleryLabels?: readonly string[];
  /** Short project facts such as role, platform or duration. */
  facts?: readonly (readonly [label: string, value: string])[];
}

export interface ProjectMedia {
  cover?: string;
  gallery: readonly string[];
}

export type ProjectWithMedia = Project & { media: ProjectMedia };
