import { Resume } from "@/types/resume";

const RESUME_STORAGE_KEY = "optimise-cv-resume-data";
const JD_STORAGE_KEY = "optimise-cv-job-description";

export const saveResume = (resume: Resume): void => {
  try {
    localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(resume));
  } catch (error) {
    console.error("Failed to save resume:", error);
  }
};

export const loadResume = (): Resume | null => {
  try {
    const data = localStorage.getItem(RESUME_STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Failed to load resume:", error);
    return null;
  }
};

export const clearResume = (): void => {
  try {
    localStorage.removeItem(RESUME_STORAGE_KEY);
    localStorage.removeItem(JD_STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear resume:", error);
  }
};

export const saveJobDescription = (jd: string): void => {
  try {
    localStorage.setItem(JD_STORAGE_KEY, jd);
  } catch (error) {
    console.error("Failed to save job description:", error);
  }
};

export const loadJobDescription = (): string | null => {
  try {
    return localStorage.getItem(JD_STORAGE_KEY);
  } catch (error) {
    console.error("Failed to load job description:", error);
    return null;
  }
};

export const getInitialResume = (): Resume => ({
  basics: {
    name: "Jane Carter",
    label: "Senior Product Designer",
    email: "jane.carter@email.com",
    phone: "+1 415 555 0167",
    summary: "Passionate designer blending creativity & usability. 8+ years operationalizing design for SaaS platforms. Experienced in team leadership and cross-functional collaboration.",
    location: {
      city: "Berkeley",
      countryCode: "US",
    },
    profiles: [
      {
        network: "LinkedIn",
        url: "https://linkedin.com/in/janecarter",
        username: "janecarter"
      },
      {
        network: "Portfolio",
        url: "https://jane-designs.com",
        username: "jane-designs"
      }
    ],
  },
  work: [
    {
      id: "1",
      company: "TechCorp Inc",
      position: "Senior Product Designer",
      startDate: "2022-01",
      endDate: "present",
      summary: "Led design for enterprise SaaS platform serving 10k+ users",
      highlights: [
        "Increased user engagement by 40% through UX redesign",
        "Managed cross-functional team of 8 designers and developers"
      ]
    },
    {
      id: "2", 
      company: "StartupXYZ",
      position: "Product Designer",
      startDate: "2020-03",
      endDate: "2021-12",
      summary: "First design hire, built design system from ground up",
      highlights: [
        "Established design workflows and processes",
        "Designed mobile app with 4.8 star rating"
      ]
    }
  ],
  education: [
    {
      id: "1",
      institution: "UC Berkeley",
      area: "Design",
      studyType: "Bachelor of Arts",
      startDate: "2016-09",
      endDate: "2020-05",
      gpa: "3.8"
    }
  ],
  skills: [
    {
      id: "1",
      name: "Design Tools",
      keywords: ["Figma", "Adobe Creative Suite", "Sketch"]
    },
    {
      id: "2",
      name: "Frontend",
      keywords: ["React", "CSS", "HTML", "TypeScript"]
    },
    {
      id: "3",
      name: "Soft Skills", 
      keywords: ["Leadership", "Communication", "Problem Solving"]
    }
  ],
  projects: [
    {
      id: "1",
      name: "Mobile Banking App",
      description: "Redesigned mobile banking experience for 2M+ users",
      highlights: ["Increased mobile adoption by 60%", "Won Design Excellence Award"],
      url: "https://jane-designs.com/banking-app"
    }
  ],
  certificates: [],
  languages: [
    {
      id: "1",
      language: "English",
      fluency: "Native"
    },
    {
      id: "2", 
      language: "Spanish",
      fluency: "Conversational"
    }
  ],
  customization: {
    colorTheme: "Classic Black",
    font: "Roboto",
    sections: {
      summary: true,
      work: true,
      education: true,
      skills: true,
    },
  },
});
