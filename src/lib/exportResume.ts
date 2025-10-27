import { Resume } from "@/types/resume";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export const exportToPDF = async (resume: Resume): Promise<void> => {
  const element = document.getElementById("resume-preview");
  if (!element) return;

  // Temporarily set white background and remove shadows for PDF
  const originalBg = element.style.background;
  const originalShadow = element.style.boxShadow;
  element.style.background = "white";
  element.style.boxShadow = "none";

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: "#ffffff",
      logging: false,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    let heightLeft = imgHeight;
    let position = 0;

    // Add first page
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= 297; // A4 height in mm

    // Add additional pages if needed
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= 297;
    }

    const fileName = resume.basics.name
      ? `${resume.basics.name.replace(/\s+/g, "_")}_Resume.pdf`
      : "Resume.pdf";
    
    pdf.save(fileName);
  } finally {
    // Restore original styles
    element.style.background = originalBg;
    element.style.boxShadow = originalShadow;
  }
};

export const exportToText = (resume: Resume): void => {
  let text = "";

  // Header
  text += `${resume.basics.name}\n`;
  if (resume.basics.label) text += `${resume.basics.label}\n`;
  text += `${resume.basics.email} | ${resume.basics.phone}`;
  if (resume.basics.location.city) {
    text += ` | ${resume.basics.location.city}${
      resume.basics.location.countryCode ? `, ${resume.basics.location.countryCode}` : ""
    }`;
  }
  if (resume.basics.url) text += ` | ${resume.basics.url}`;
  text += "\n\n";

  // Summary
  if (resume.basics.summary) {
    text += "PROFESSIONAL SUMMARY\n";
    text += `${resume.basics.summary}\n\n`;
  }

  // Work Experience
  if (resume.work.length > 0) {
    text += "WORK EXPERIENCE\n\n";
    resume.work.forEach((job) => {
      text += `${job.position}\n`;
      text += `${job.company}\n`;
      text += `${job.startDate} - ${job.endDate || "Present"}\n`;
      if (job.summary) text += `${job.summary}\n`;
      if (job.highlights && job.highlights.length > 0) {
        job.highlights.filter(h => h).forEach((highlight) => {
          text += `• ${highlight}\n`;
        });
      }
      text += "\n";
    });
  }

  // Education
  if (resume.education.length > 0) {
    text += "EDUCATION\n\n";
    resume.education.forEach((edu) => {
      text += `${edu.studyType} in ${edu.area}\n`;
      text += `${edu.institution}\n`;
      text += `${edu.startDate} - ${edu.endDate}\n`;
      if (edu.gpa) text += `GPA: ${edu.gpa}\n`;
      text += "\n";
    });
  }

  // Skills
  if (resume.skills.length > 0) {
    text += "SKILLS\n\n";
    resume.skills.forEach((skill) => {
      text += `${skill.name}: ${skill.keywords.join(", ")}\n`;
    });
  }

  // Create and download file
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = resume.basics.name
    ? `${resume.basics.name.replace(/\s+/g, "_")}_Resume.txt`
    : "Resume.txt";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
