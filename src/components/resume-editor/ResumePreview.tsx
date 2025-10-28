import { Resume } from "@/types/resume";
import { Card } from "@/components/ui/card";
import { themes } from "./ColorThemeSelector";

interface ResumePreviewProps {
  resume: Resume;
}

const ResumePreview = ({ resume }: ResumePreviewProps) => {
  const formatDate = (date: string) => {
    if (!date) return "";
    if (date.toLowerCase() === "present") return "Present";
    const [year, month] = date.split("-");
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${months[parseInt(month) - 1]} ${year}`;
  };

  const selectedTheme = themes.find(t => t.name === resume.customization?.colorTheme) || themes[0];
  const selectedFont = resume.customization?.font || "Inter";
  const sections = resume.customization?.sections || { summary: true, work: true, education: true, skills: true };

  return (
    <Card 
      className="p-8 bg-white text-black overflow-auto max-h-full" 
      id="resume-preview"
      style={{ fontFamily: selectedFont }}
    >
      <div className="space-y-6 max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center pb-4" style={{ borderBottom: `2px solid ${selectedTheme.primary}` }}>
          <h1 className="text-3xl font-bold" style={{ color: selectedTheme.primary }}>
            {resume.basics.name || "Your Name"}
          </h1>
          {resume.basics.label && (
            <p className="text-lg text-gray-600 mt-1">{resume.basics.label}</p>
          )}
          <div className="flex justify-center gap-4 mt-3 text-sm text-gray-600 flex-wrap">
            {resume.basics.email && <span>{resume.basics.email}</span>}
            {resume.basics.phone && <span>{resume.basics.phone}</span>}
            {resume.basics.location.city && (
              <span>
                {resume.basics.location.city}
                {resume.basics.location.countryCode && `, ${resume.basics.location.countryCode}`}
              </span>
            )}
            {resume.basics.url && <span>{resume.basics.url}</span>}
          </div>
        </div>

        {/* Summary */}
        {sections.summary && resume.basics.summary && (
          <div>
            <h2 className="text-xl font-bold pb-1 mb-2" style={{ color: selectedTheme.primary, borderBottom: `1px solid ${selectedTheme.secondary}` }}>
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-gray-700 leading-relaxed">{resume.basics.summary}</p>
          </div>
        )}

        {/* Work Experience */}
        {sections.work && resume.work.length > 0 && (
          <div>
            <h2 className="text-xl font-bold pb-1 mb-3" style={{ color: selectedTheme.primary, borderBottom: `1px solid ${selectedTheme.secondary}` }}>
              WORK EXPERIENCE
            </h2>
            <div className="space-y-4">
              {resume.work.map((job) => (
                <div key={job.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-lg font-semibold" style={{ color: selectedTheme.secondary }}>{job.position}</h3>
                    <span className="text-sm text-gray-600">
                      {formatDate(job.startDate)} - {formatDate(job.endDate) || "Present"}
                    </span>
                  </div>
                  <p className="text-gray-700 font-medium">{job.company}</p>
                  {job.summary && <p className="text-gray-600 mt-1">{job.summary}</p>}
                  {job.highlights && job.highlights.length > 0 && job.highlights[0] && (
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      {job.highlights.filter(h => h).map((highlight, i) => (
                        <li key={i} className="text-gray-700">{highlight}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {sections.education && resume.education.length > 0 && (
          <div>
            <h2 className="text-xl font-bold pb-1 mb-3" style={{ color: selectedTheme.primary, borderBottom: `1px solid ${selectedTheme.secondary}` }}>
              EDUCATION
            </h2>
            <div className="space-y-3">
              {resume.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-lg font-semibold" style={{ color: selectedTheme.secondary }}>
                      {edu.studyType} in {edu.area}
                    </h3>
                    <span className="text-sm text-gray-600">
                      {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                    </span>
                  </div>
                  <p className="text-gray-700">{edu.institution}</p>
                  {edu.gpa && <p className="text-gray-600">GPA: {edu.gpa}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {sections.skills && resume.skills.length > 0 && (
          <div>
            <h2 className="text-xl font-bold pb-1 mb-3" style={{ color: selectedTheme.primary, borderBottom: `1px solid ${selectedTheme.secondary}` }}>
              SKILLS
            </h2>
            <div className="space-y-2">
              {resume.skills.map((skill) => (
                <div key={skill.id}>
                  <span className="font-semibold" style={{ color: selectedTheme.secondary }}>{skill.name}:</span>{" "}
                  <span className="text-gray-700">{skill.keywords.join(", ")}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ResumePreview;
