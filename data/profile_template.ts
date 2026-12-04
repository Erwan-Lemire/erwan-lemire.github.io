// data/profile_template.ts
// ============= TYPES / INTERFACES =============

export interface Profile {
  name: string;
  summary: string;
  location: string;
  specialty: string;
  availability: string;
  email: string;
  phone?: string;
  linkedinUrl: string;
  githubUrl: string;
  cvPath: string;
}

export interface TimelineDates {
  start: string;
  end?: string;
}

export interface Formation {
  timeline?: TimelineDates;
  period: string;
  title: string;
  organization: string;
  location?: string;
  link?: string;
  gpa?: string;
  details?: string;
}

export interface Certification {
  timeline?: TimelineDates;
  title: string;
  issuer: string;
  date: string;
  link?: string;
}

export interface Experience {
  timeline?: TimelineDates;
  period: string;
  title: string;
  organization: string;
  location?: string;
  description: string;
  tasks: string[];
  type?: 'stage' | 'emploi' | 'bénévolat';
}

export interface Project {
  timeline?: TimelineDates;
  title: string;
  organization: string;
  location?: string;
  description: string;
  tasks: string[];
  tags: string[];
  link?: string;
  period?: string;
}

export interface Skill {
  title: string;
  description?: string;
  items: string[];
}

export interface Language {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'native';
}