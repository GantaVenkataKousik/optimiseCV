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
    name: "",
    label: "",
    email: "",
    phone: "",
    summary: "",
    location: {
      city: "",
      countryCode: "",
    },
    profiles: [],
  },
  work: [],
  education: [],
  skills: [],
  projects: [],
  certificates: [],
  languages: [],
  customization: {
    colorTheme: "Classic Black",
    font: "Inter",
    sections: {
      summary: true,
      work: true,
      education: true,
      skills: true,
    },
  },
});
