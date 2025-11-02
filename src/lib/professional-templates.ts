// Professional template definitions for resume builder

export interface ProfessionalTemplate {
  id: string;
  name: string;
  category: 'modern' | 'classic' | 'creative' | 'professional' | 'academic' | 'executive';
  preview: string;
  layout: 'single-column' | 'two-column' | 'sidebar-left' | 'sidebar-right';
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    background: string;
    sidebarBg?: string;
    sidebarText?: string;
    headerBg?: string;
    headerText?: string;
  };
  fonts: {
    heading: string;
    body: string;
    size: {
      name: string;
      heading: string;
      body: string;
      small: string;
    };
  };
  spacing: {
    section: string;
    item: string;
    padding: string;
    margin: string;
  };
  design: {
    borderRadius: string;
    shadows: boolean;
    dividers: boolean;
    sidebarWidth: string;
    headerHeight?: string;
  };
}

export const PROFESSIONAL_TEMPLATES: ProfessionalTemplate[] = [
  {
    id: 'modern-blue-sidebar',
    name: 'Modern Professional',
    category: 'modern',
    preview: 'Clean modern design with blue sidebar, perfect for tech and business roles',
    layout: 'sidebar-left',
    colors: {
      primary: '#2563eb',
      secondary: '#64748b', 
      accent: '#0ea5e9',
      text: '#1e293b',
      background: '#ffffff',
      sidebarBg: '#f1f5f9',
      sidebarText: '#334155'
    },
    fonts: {
      heading: '"Inter", system-ui, sans-serif',
      body: '"Inter", system-ui, sans-serif',
      size: {
        name: '28px',
        heading: '18px',
        body: '14px',
        small: '12px'
      }
    },
    spacing: {
      section: '24px',
      item: '12px', 
      padding: '32px',
      margin: '16px'
    },
    design: {
      borderRadius: '8px',
      shadows: true,
      dividers: true,
      sidebarWidth: '280px'
    }
  },
  {
    id: 'executive-navy',
    name: 'Executive Elite', 
    category: 'executive',
    preview: 'Premium executive template with navy header and sophisticated typography',
    layout: 'two-column',
    colors: {
      primary: '#1e3a8a',
      secondary: '#3b82f6',
      accent: '#60a5fa', 
      text: '#1e293b',
      background: '#ffffff',
      headerBg: '#1e3a8a',
      headerText: '#ffffff',
      sidebarBg: '#f8fafc',
      sidebarText: '#475569'
    },
    fonts: {
      heading: '"Playfair Display", serif',
      body: '"Source Sans Pro", system-ui, sans-serif',
      size: {
        name: '32px',
        heading: '20px',
        body: '15px',
        small: '13px'
      }
    },
    spacing: {
      section: '32px',
      item: '16px',
      padding: '40px',
      margin: '20px'
    },
    design: {
      borderRadius: '12px',
      shadows: true,
      dividers: false,
      sidebarWidth: '320px',
      headerHeight: '120px'
    }
  },
  {
    id: 'creative-gradient',
    name: 'Creative Impact',
    category: 'creative', 
    preview: 'Bold creative design with gradient sidebar and modern typography',
    layout: 'sidebar-right',
    colors: {
      primary: '#7c3aed',
      secondary: '#a855f7',
      accent: '#c084fc',
      text: '#1f2937',
      background: '#ffffff',
      sidebarBg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      sidebarText: '#ffffff'
    },
    fonts: {
      heading: '"Poppins", system-ui, sans-serif',
      body: '"Inter", system-ui, sans-serif',
      size: {
        name: '30px',
        heading: '19px',
        body: '14px',
        small: '12px'
      }
    },
    spacing: {
      section: '28px',
      item: '14px',
      padding: '32px',
      margin: '18px'
    },
    design: {
      borderRadius: '16px',
      shadows: true,
      dividers: true,
      sidebarWidth: '300px'
    }
  },
  {
    id: 'minimalist-clean',
    name: 'Minimalist Pro',
    category: 'modern',
    preview: 'Ultra-clean minimalist design with subtle accents and perfect typography',
    layout: 'single-column', 
    colors: {
      primary: '#0f172a',
      secondary: '#475569',
      accent: '#06b6d4',
      text: '#334155',
      background: '#ffffff'
    },
    fonts: {
      heading: '"Inter", system-ui, sans-serif',
      body: '"Inter", system-ui, sans-serif',
      size: {
        name: '36px',
        heading: '22px',
        body: '16px',
        small: '14px'
      }
    },
    spacing: {
      section: '40px',
      item: '20px',
      padding: '48px',
      margin: '24px'
    },
    design: {
      borderRadius: '0px',
      shadows: false,
      dividers: true,
      sidebarWidth: '0px'
    }
  },
  {
    id: 'corporate-green',
    name: 'Corporate Elite',
    category: 'professional',
    preview: 'Professional corporate template with green accents and structured layout',
    layout: 'sidebar-left',
    colors: {
      primary: '#059669', 
      secondary: '#10b981',
      accent: '#34d399',
      text: '#064e3b',
      background: '#ffffff',
      sidebarBg: '#ecfdf5',
      sidebarText: '#065f46'
    },
    fonts: {
      heading: '"Roboto", system-ui, sans-serif',
      body: '"Roboto", system-ui, sans-serif',
      size: {
        name: '28px',
        heading: '18px',
        body: '14px',
        small: '12px'
      }
    },
    spacing: {
      section: '24px',
      item: '12px',
      padding: '32px',
      margin: '16px'
    },
    design: {
      borderRadius: '8px',
      shadows: true,
      dividers: true,
      sidebarWidth: '290px'
    }
  },
  {
    id: 'academic-serif',
    name: 'Academic Excellence',
    category: 'academic',
    preview: 'Traditional academic template with serif typography and formal structure',
    layout: 'single-column',
    colors: {
      primary: '#1f2937',
      secondary: '#4b5563', 
      accent: '#6366f1',
      text: '#111827',
      background: '#ffffff'
    },
    fonts: {
      heading: '"Crimson Text", serif',
      body: '"Crimson Text", serif',
      size: {
        name: '32px',
        heading: '20px',
        body: '15px',
        small: '13px'
      }
    },
    spacing: {
      section: '32px',
      item: '16px', 
      padding: '40px',
      margin: '20px'
    },
    design: {
      borderRadius: '0px',
      shadows: false,
      dividers: true,
      sidebarWidth: '0px'
    }
  }
];

export const getTemplateById = (id: string): ProfessionalTemplate | undefined => {
  return PROFESSIONAL_TEMPLATES.find(template => template.id === id);
};

export const getTemplatesByCategory = (category: string): ProfessionalTemplate[] => {
  if (category === 'all') return PROFESSIONAL_TEMPLATES;
  return PROFESSIONAL_TEMPLATES.filter(template => template.category === category);
};