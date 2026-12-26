export type ProjectCategory =
  | 'All Work'
  | 'Mobile & IoT'
  | 'Full-Stack & DB'
  | 'Systems & DSA'
  | 'Experiments';

export type ProjectVisualKind = 'aegis' | 'management' | 'history-engine' | 'motion-lab';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All Work'>;
  year: string;
  role: string;
  client: string;
  duration: string;
  stack: string;
  image?: string;
  imageAlt: string;
  visualKind?: ProjectVisualKind;
  isGenerativeArt?: boolean;
  featuredSpan?: 'wide' | 'standard';
  summary: string;
  challenge: string;
  approach: string;
  processSteps: string[];
  deliverables: string[];
  outcomes: ProjectMetric[];
  liveUrl?: string;
}

export interface CraftItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
  metaLabel: string;
  tools: string[];
  visualKind: ProjectVisualKind;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  note: string;
}

export interface EducationItem {
  period: string;
  institution: string;
  location: string;
  degree: string;
  score: string;
}

export interface HonorItem {
  title: string;
  detail: string;
}

export interface CertificationGroup {
  label: string;
  items: string[];
}

export interface PortfolioProfile {
  name: string;
  roleLabel: string;
  location: string;
  phone: string;
  email: string;
  resumeUrl: string;
  heroHeadline: string;
  heroLead: string;
  aboutHeading: string;
  aboutParagraphOne: string;
  aboutParagraphTwo: string;
  heroImage: string;
  availability: string;
  socialLinks: {
    label: string;
    href: string;
  }[];
  metrics: {
    value: string;
    label: string;
  }[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  honors: HonorItem[];
  certifications: CertificationGroup[];
}

export interface PortfolioData {
  profile: PortfolioProfile;
  projects: ProjectItem[];
  crafts: CraftItem[];
}
