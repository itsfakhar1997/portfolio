export type SocialPlatform = 'linkedin' | 'behance' | 'whatsapp';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
}

/** Each photo is optional; sections adapt when one is missing. */
export interface ProfilePhotos {
  avatar?: string;
  /** Background removed. */
  heroCutout?: string;
  summit?: string;
  about?: string;
}

export interface Profile {
  name: string;
  title: string;
  headline: string;
  summary: string;
  about: readonly string[];
  email: string;
  phone: string;
  /** Full profile statement shown on the resume. */
  resumeSummary: string;
  yearsOfExperience: number;
  photos: ProfilePhotos;
  socials: readonly SocialLink[];
}
