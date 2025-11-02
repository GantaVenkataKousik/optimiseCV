// JSON Resume Schema v1.0.0 types
export interface Resume {
  basics: Basics;
  work: Work[];
  education: Education[];
  skills: Skill[];
  projects?: Project[];
  certificates?: Certificate[];
  languages?: Language[];
  customization?: ResumeCustomization;
}

export interface ResumeCustomization {
  colorTheme: string;
  font: string;
  template?: string;
  layout?: {
    columns: 'one' | 'two' | 'mixed';
    headerPosition: 'top' | 'left' | 'right';
    columnRatio: {
      left: number;
      right: number;
    };
    pageFormat: 'A4' | 'Letter';
    language: string;
    dateFormat: string;
  };
  sections: {
    summary: boolean;
    work: boolean;
    education: boolean;
    skills: boolean;
    [key: string]: boolean;
  };
}

export interface Basics {
  name: string;
  label: string;
  email: string;
  phone: string;
  url?: string;
  summary: string;
  location: Location;
  profiles?: Profile[];
}

export interface Location {
  city: string;
  countryCode: string;
  region?: string;
}

export interface Profile {
  network: string;
  username: string;
  url: string;
}

export interface Work {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  summary: string;
  highlights: string[];
}

export interface Education {
  id: string;
  institution: string;
  area: string;
  studyType: string;
  startDate: string;
  endDate: string;
  gpa?: string;
}

export interface Skill {
  id: string;
  name: string;
  level?: string;
  keywords: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  highlights: string[];
  url?: string;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface Language {
  id: string;
  language: string;
  fluency: string;
}

export interface ATSScore {
  overall: number;
  parsability: number;
  keywordMatch: number;
  sectionCompleteness: number;
  formatCompliance: number;
  contentQuality: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
}
