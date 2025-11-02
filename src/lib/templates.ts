import { ResumeTemplate } from "@/types/template";

export const resumeTemplates: ResumeTemplate[] = [
  {
    id: "classic-professional",
    name: "Classic Professional",
    description: "Traditional layout with modern typography, perfect for corporate positions",
    preview: "/templates/classic-professional.png",
    category: "classic",
    layout: {
      columns: "one",
      headerPosition: "top"
    },
    colorScheme: {
      primary: "#2563eb",
      secondary: "#64748b",
      text: "#1e293b",
      background: "#ffffff"
    },
    sections: {
      profile: { enabled: true, order: 1, column: "full" },
      experience: { enabled: true, order: 2, column: "full" },
      education: { enabled: true, order: 3, column: "full" },
      skills: { enabled: true, order: 4, column: "full" }
    }
  },
  {
    id: "modern-two-column",
    name: "Modern Two Column",
    description: "Clean two-column design with sidebar for skills and contact info",
    preview: "/templates/modern-two-column.png",
    category: "modern",
    layout: {
      columns: "two",
      headerPosition: "left",
      columnRatio: { left: 35, right: 65 }
    },
    colorScheme: {
      primary: "#059669",
      secondary: "#6b7280",
      text: "#111827",
      background: "#ffffff"
    },
    sections: {
      profile: { enabled: true, order: 1, column: "right" },
      experience: { enabled: true, order: 2, column: "right" },
      education: { enabled: true, order: 3, column: "right" },
      skills: { enabled: true, order: 1, column: "left" },
      languages: { enabled: true, order: 2, column: "left" }
    }
  },
  {
    id: "creative-header",
    name: "Creative Header",
    description: "Eye-catching header design with creative typography and colors",
    preview: "/templates/creative-header.png",
    category: "creative",
    layout: {
      columns: "one",
      headerPosition: "top"
    },
    colorScheme: {
      primary: "#7c3aed",
      secondary: "#a78bfa",
      text: "#374151",
      background: "#ffffff"
    },
    sections: {
      profile: { enabled: true, order: 1, column: "full" },
      experience: { enabled: true, order: 2, column: "full" },
      projects: { enabled: true, order: 3, column: "full" },
      skills: { enabled: true, order: 4, column: "full" },
      education: { enabled: true, order: 5, column: "full" }
    }
  },
  {
    id: "minimal-elegant",
    name: "Minimal Elegant",
    description: "Clean and simple design focusing on content and readability",
    preview: "/templates/minimal-elegant.png",
    category: "minimal",
    layout: {
      columns: "one",
      headerPosition: "top"
    },
    colorScheme: {
      primary: "#374151",
      secondary: "#9ca3af",
      text: "#1f2937",
      background: "#ffffff"
    },
    sections: {
      profile: { enabled: true, order: 1, column: "full" },
      experience: { enabled: true, order: 2, column: "full" },
      education: { enabled: true, order: 3, column: "full" },
      skills: { enabled: true, order: 4, column: "full" }
    }
  },
  {
    id: "executive-sidebar",
    name: "Executive Sidebar",
    description: "Professional sidebar layout ideal for senior positions",
    preview: "/templates/executive-sidebar.png",
    category: "classic",
    layout: {
      columns: "two",
      headerPosition: "right",
      columnRatio: { left: 40, right: 60 }
    },
    colorScheme: {
      primary: "#dc2626",
      secondary: "#6b7280",
      text: "#111827",
      background: "#ffffff"
    },
    sections: {
      profile: { enabled: true, order: 1, column: "right" },
      experience: { enabled: true, order: 2, column: "right" },
      education: { enabled: true, order: 1, column: "left" },
      skills: { enabled: true, order: 2, column: "left" },
      certifications: { enabled: true, order: 3, column: "left" }
    }
  },
  {
    id: "tech-modern",
    name: "Tech Modern",
    description: "Contemporary design perfect for technology and startup roles",
    preview: "/templates/tech-modern.png",
    category: "modern",
    layout: {
      columns: "mixed",
      headerPosition: "top",
      columnRatio: { left: 30, right: 70 }
    },
    colorScheme: {
      primary: "#0ea5e9",
      secondary: "#64748b",
      text: "#0f172a",
      background: "#ffffff"
    },
    sections: {
      profile: { enabled: true, order: 1, column: "full" },
      experience: { enabled: true, order: 2, column: "right" },
      projects: { enabled: true, order: 3, column: "right" },
      skills: { enabled: true, order: 1, column: "left" },
      education: { enabled: true, order: 2, column: "left" }
    }
  }
];

export const getTemplateById = (id: string): ResumeTemplate | undefined => {
  return resumeTemplates.find(template => template.id === id);
};

export const getTemplatesByCategory = (category: string): ResumeTemplate[] => {
  return resumeTemplates.filter(template => template.category === category);
};