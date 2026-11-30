export interface YearMonth {
  year: number;
  /** 1–12 */
  month: number;
}

export interface Experience {
  role: string;
  company: string;
  note?: string;
  start: YearMonth;
  /** Omitted while the role is current. */
  end?: YearMonth;
  highlights: readonly string[];
}

export interface Education {
  degree: string;
  completed: YearMonth;
}

export interface SkillGroup {
  title: string;
  /** Tools and individual skills. */
  skills: readonly string[];
  /** Ways of working that build on those tools. */
  practices?: readonly string[];
}

export interface ProcessStep {
  title: string;
  description: string;
  deliverables: readonly string[];
}

export interface Service {
  title: string;
  description: string;
}
