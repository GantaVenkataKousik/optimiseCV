import { ContentSection } from "@/types/template";

export const contentSections: ContentSection[] = [
  {
    id: "profile",
    type: "profile",
    title: "Profile",
    icon: "User",
    description: "Make a great first impression by presenting yourself in a few sentences.",
    required: true
  },
  {
    id: "experience",
    type: "experience", 
    title: "Professional Experience",
    icon: "Briefcase",
    description: "A place to highlight your professional work experience - including internships.",
    required: false
  },
  {
    id: "education",
    type: "education",
    title: "Education", 
    icon: "GraduationCap",
    description: "Show off your primary education, college degrees & exchange semesters.",
    required: false
  },
  {
    id: "skills",
    type: "skills",
    title: "Skills",
    icon: "Star",
    description: "Highlight your technical, managerial or soft skills in this section.",
    required: false
  },
  {
    id: "projects",
    type: "projects", 
    title: "Projects",
    icon: "FolderOpen",
    description: "Work on a particularly challenging project in the past? Mention it here.",
    required: false
  },
  {
    id: "certifications",
    type: "certificates",
    title: "Certificates", 
    icon: "Award",
    description: "Drivers licenses and other industry-specific certifications you have belong here.",
    required: false
  },
  {
    id: "languages",
    type: "languages",
    title: "Languages",
    icon: "Globe",
    description: "You speak more than one language? Make sure to list them here.",
    required: false
  },
  {
    id: "interests",
    type: "interests",
    title: "Interests",
    icon: "Heart", 
    description: "Do you have interests that align with your career aspiration?",
    required: false
  },
  {
    id: "awards",
    type: "awards",
    title: "Awards",
    icon: "Trophy",
    description: "Awards like student competitions or industry accolades belong here.",
    required: false
  },
  {
    id: "publications",
    type: "publications", 
    title: "Publications",
    icon: "BookOpen",
    description: "Academic publications or book releases have a dedicated place here.",
    required: false
  },
  {
    id: "references",
    type: "references",
    title: "References",
    icon: "Users",
    description: "If you have former colleagues or bosses that vouch for you, list them here.",
    required: false
  },
  {
    id: "custom",
    type: "custom",
    title: "Custom",
    icon: "Plus",
    description: "You didn't find what you are looking for? Or you want to combine two sections to save space?",
    required: false
  }
];