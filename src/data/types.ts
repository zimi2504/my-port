export interface Profile {
  name: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  /** Controls whether the phone number appears on the public website. */
  showPhone: boolean;
  links: { label: string; url: string }[];
  summary: string;
  /** Short version of the summary for the website hero. */
  tagline: string;
  /** Optional badge in the hero, for example "Open to senior engineering roles". Set to '' to hide. */
  availability: string;
  stats: { value: string; label: string }[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Job {
  company: string;
  location: string;
  title: string;
  start: string;
  end: string;
  highlights: string[];
}

export interface Project {
  slug: string;
  name: string;
  context: string;
  period: string;
  stack: string[];
  summary: string;
  /** Short bullets used on the resume. */
  highlights: string[];
  /** Optional longer case-study sections shown on the project page. */
  caseStudy?: {
    problem: string;
    role: string;
    architecture: string[];
    challenges: { title: string; detail: string }[];
    outcome: string[];
  };
  /** Three-step system-flow diagram shown on the case-study page. */
  flow?: { label: string; title: string; detail: string }[];
  /** Short service chain shown on the project card, for example ['S3', 'Lambda', 'DynamoDB']. */
  pipeline?: string[];
  links?: { label: string; url: string }[];
  /** Employer-owned work: describe it, but never publish its code, screenshots, or data. */
  confidential: boolean;
  featured: boolean;
  /** Listed under 'Selected projects' on the resume (employer work is already covered under experience). */
  onResume: boolean;
}

export interface Credential {
  name: string;
  issuer: string;
  status: 'Completed' | 'In preparation';
  date?: string;
  verifyUrl?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}
