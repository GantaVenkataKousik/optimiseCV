export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  preview: string;
  category: 'classic' | 'modern' | 'creative' | 'minimal';
  layout: {
    columns: 'one' | 'two' | 'mixed';
    headerPosition: 'top' | 'left' | 'right';
    columnRatio?: {
      left: number;
      right: number;
    };
  };
  colorScheme: {
    primary: string;
    secondary: string;
    text: string;
    background: string;
  };
  sections: {
    [key: string]: {
      enabled: boolean;
      order: number;
      column?: 'left' | 'right' | 'full';
    };
  };
}

export interface ContentSection {
  id: string;
  type: 'profile' | 'education' | 'experience' | 'skills' | 'projects' | 'certificates' | 'languages' | 'interests' | 'awards' | 'publications' | 'references' | 'custom';
  title: string;
  icon: string;
  description: string;
  required: boolean;
}

export interface LayoutSettings {
  columns: 'one' | 'two' | 'mixed';
  headerPosition: 'top' | 'left' | 'right';
  columnRatio: {
    left: number;
    right: number;
  };
  pageFormat: 'A4' | 'Letter';
  language: string;
  dateFormat: string;
}