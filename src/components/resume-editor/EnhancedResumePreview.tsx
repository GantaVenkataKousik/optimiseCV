import { Resume } from "@/types/resume";
import { Card } from "@/components/ui/card";
import { themes } from "./ColorThemeSelector";
import { getTemplateById } from "@/lib/templates";

interface ResumePreviewProps {
    resume: Resume;
}

const EnhancedResumePreview = ({ resume }: ResumePreviewProps) => {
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

    // Get template layout settings
    const template = resume.customization?.template ? getTemplateById(resume.customization.template) : null;
    const layout = resume.customization?.layout || template?.layout || {
        columns: "one",
        headerPosition: "top",
        columnRatio: { left: 40, right: 60 }
    };

    const renderHeader = () => (
        <div className={`${layout.headerPosition === "top" ? "w-full text-center" : "w-full text-left"} pb-4`}
            style={{ borderBottom: layout.headerPosition === "top" ? `2px solid ${selectedTheme.primary}` : "none" }}>
            <h1 className="text-3xl font-bold" style={{ color: selectedTheme.primary }}>
                {resume.basics.name || "Your Name"}
            </h1>
            {resume.basics.label && (
                <p className="text-lg text-gray-600 mt-1">{resume.basics.label}</p>
            )}
            <div className={`flex ${layout.headerPosition === "top" ? "justify-center" : "justify-start"} gap-4 mt-3 text-sm text-gray-600 flex-wrap`}>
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
    );

    const renderSection = (title: string, content: React.ReactNode) => (
        <div className="mb-6">
            <h2 className="text-xl font-semibold mb-3" style={{ color: selectedTheme.primary }}>
                {title}
            </h2>
            {content}
        </div>
    );

    const renderSummary = () =>
        resume.basics.summary && sections.summary ? (
            renderSection("Professional Summary", (
                <p className="text-gray-700 leading-relaxed">{resume.basics.summary}</p>
            ))
        ) : null;

    const renderExperience = () =>
        resume.work && resume.work.length > 0 && sections.work ? (
            renderSection("Professional Experience", (
                <div className="space-y-4">
                    {resume.work.map((job) => (
                        <div key={job.id} className="border-l-2 pl-4" style={{ borderColor: selectedTheme.secondary }}>
                            <div className="flex justify-between items-start mb-1">
                                <h3 className="font-semibold text-gray-900">{job.position}</h3>
                                <span className="text-sm text-gray-500">
                                    {formatDate(job.startDate)} - {formatDate(job.endDate)}
                                </span>
                            </div>
                            <p className="text-gray-700 font-medium mb-2">{job.company}</p>
                            {job.summary && <p className="text-gray-600 mb-2">{job.summary}</p>}
                            {job.highlights && job.highlights.length > 0 && (
                                <ul className="list-disc list-inside text-gray-600 space-y-1">
                                    {job.highlights.map((highlight, index) => (
                                        <li key={index}>{highlight}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>
            ))
        ) : null;

    const renderEducation = () =>
        resume.education && resume.education.length > 0 && sections.education ? (
            renderSection("Education", (
                <div className="space-y-3">
                    {resume.education.map((edu) => (
                        <div key={edu.id}>
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-semibold text-gray-900">{edu.studyType} in {edu.area}</h3>
                                    <p className="text-gray-700">{edu.institution}</p>
                                </div>
                                <span className="text-sm text-gray-500">
                                    {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                                </span>
                            </div>
                            {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
                        </div>
                    ))}
                </div>
            ))
        ) : null;

    const renderSkills = () =>
        resume.skills && resume.skills.length > 0 && sections.skills ? (
            renderSection("Skills", (
                <div className="grid grid-cols-2 gap-4">
                    {resume.skills.map((skill) => (
                        <div key={skill.id}>
                            <h4 className="font-medium text-gray-900 mb-1">{skill.name}</h4>
                            {skill.keywords && skill.keywords.length > 0 && (
                                <p className="text-sm text-gray-600">{skill.keywords.join(", ")}</p>
                            )}
                        </div>
                    ))}
                </div>
            ))
        ) : null;

    const leftColumnContent = () => (
        <div className="space-y-6">
            {template?.sections.skills?.column === "left" && renderSkills()}
            {template?.sections.education?.column === "left" && renderEducation()}
            {template?.sections.languages?.column === "left" && (
                resume.languages && resume.languages.length > 0 ? (
                    renderSection("Languages", (
                        <div className="space-y-2">
                            {resume.languages.map((lang) => (
                                <div key={lang.id} className="flex justify-between">
                                    <span className="text-gray-900">{lang.language}</span>
                                    <span className="text-gray-600 text-sm">{lang.fluency}</span>
                                </div>
                            ))}
                        </div>
                    ))
                ) : null
            )}
        </div>
    );

    const rightColumnContent = () => (
        <div className="space-y-6">
            {layout.headerPosition !== "top" && renderHeader()}
            {template?.sections.profile?.column === "right" && renderSummary()}
            {template?.sections.experience?.column === "right" && renderExperience()}
            {template?.sections.education?.column === "right" && renderEducation()}
            {template?.sections.skills?.column === "right" && renderSkills()}
            {template?.sections.projects?.column === "right" && (
                resume.projects && resume.projects.length > 0 ? (
                    renderSection("Projects", (
                        <div className="space-y-4">
                            {resume.projects.map((project) => (
                                <div key={project.id}>
                                    <h3 className="font-semibold text-gray-900">{project.name}</h3>
                                    <p className="text-gray-600 text-sm mb-2">{project.description}</p>
                                    {project.highlights && (
                                        <ul className="list-disc list-inside text-gray-600 space-y-1">
                                            {project.highlights.map((highlight, index) => (
                                                <li key={index} className="text-xs">{highlight}</li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            ))}
                        </div>
                    ))
                ) : null
            )}
        </div>
    );

    const fullWidthContent = () => (
        <div className="space-y-6">
            {layout.headerPosition === "top" && renderHeader()}
            {(!template || template?.sections.profile?.column === "full") && renderSummary()}
            {(!template || template?.sections.experience?.column === "full") && renderExperience()}
            {(!template || template?.sections.education?.column === "full") && renderEducation()}
            {(!template || template?.sections.skills?.column === "full") && renderSkills()}
        </div>
    );

    return (
        <Card
            className="p-8 bg-white text-black overflow-auto max-h-full"
            id="resume-preview"
            style={{
                fontFamily: selectedFont,
                backgroundColor: template?.colorScheme.background || "#ffffff"
            }}
        >
            <div className="space-y-6 max-w-4xl mx-auto">
                {layout.columns === "one" && fullWidthContent()}

                {layout.columns === "two" && (
                    <div className="grid grid-cols-12 gap-6">
                        {/* Left Column */}
                        <div
                            className={`col-span-${Math.round(layout.columnRatio.left / 10)} space-y-6`}
                            style={{
                                backgroundColor: template?.colorScheme.secondary ? `${template.colorScheme.secondary}10` : "transparent",
                                padding: template?.colorScheme.secondary ? "1rem" : "0"
                            }}
                        >
                            {layout.headerPosition === "left" && renderHeader()}
                            {leftColumnContent()}
                        </div>

                        {/* Right Column */}
                        <div className={`col-span-${Math.round(layout.columnRatio.right / 10)} space-y-6`}>
                            {rightColumnContent()}
                        </div>
                    </div>
                )}

                {layout.columns === "mixed" && (
                    <div>
                        {layout.headerPosition === "top" && renderHeader()}
                        <div className="grid grid-cols-12 gap-6 mt-6">
                            <div className={`col-span-${Math.round(layout.columnRatio.left / 10)} space-y-6`}>
                                {leftColumnContent()}
                            </div>
                            <div className={`col-span-${Math.round(layout.columnRatio.right / 10)} space-y-6`}>
                                {rightColumnContent()}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Card>
    );
};

export default EnhancedResumePreview;