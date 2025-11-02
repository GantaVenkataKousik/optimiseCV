import React from 'react';
import { ProfessionalTemplate, getTemplateById } from '@/lib/professional-templates';
import {
    User,
    Mail,
    Phone,
    MapPin,
    Globe,
    Linkedin,
    Github,
    Calendar,
    Award,
    BookOpen,
    Briefcase,
    Code,
    Languages,
    Star,
    Circle
} from 'lucide-react';

interface ResumePreviewProps {
    resumeData: any;
    templateId: string;
}

const ProfessionalResumePreview: React.FC<ResumePreviewProps> = ({ resumeData, templateId }) => {
    const template = getTemplateById(templateId);

    if (!template) {
        return (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
                <p className="text-gray-500">Template not found</p>
            </div>
        );
    }

    const renderContactInfo = () => (
        <div className="space-y-3">
            {resumeData.basics?.email && (
                <div className="flex items-center gap-2 text-sm">
                    <Mail className="w-4 h-4" />
                    <span>{resumeData.basics.email}</span>
                </div>
            )}
            {resumeData.basics?.phone && (
                <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4" />
                    <span>{resumeData.basics.phone}</span>
                </div>
            )}
            {resumeData.basics?.location && (
                <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{resumeData.basics.location}</span>
                </div>
            )}
            {resumeData.basics?.website && (
                <div className="flex items-center gap-2 text-sm">
                    <Globe className="w-4 h-4" />
                    <span className="text-blue-600">{resumeData.basics.website}</span>
                </div>
            )}
            {resumeData.basics?.linkedin && (
                <div className="flex items-center gap-2 text-sm">
                    <Linkedin className="w-4 h-4" />
                    <span className="text-blue-600">{resumeData.basics.linkedin}</span>
                </div>
            )}
            {resumeData.basics?.github && (
                <div className="flex items-center gap-2 text-sm">
                    <Github className="w-4 h-4" />
                    <span className="text-blue-600">{resumeData.basics.github}</span>
                </div>
            )}
        </div>
    );

    const renderSkills = () => (
        <div className="space-y-4">
            <div className="flex items-center gap-2 mb-3">
                <Code className="w-5 h-5" style={{ color: template.colors.primary }} />
                <h3 className="font-semibold" style={{
                    fontFamily: template.fonts.heading,
                    fontSize: template.fonts.size.heading,
                    color: template.colors.primary
                }}>
                    Skills
                </h3>
            </div>
            {resumeData.skills?.map((skillGroup: any, index: number) => (
                <div key={index} className="space-y-2">
                    <h4 className="font-medium text-sm" style={{ fontSize: template.fonts.size.body }}>
                        {skillGroup.category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {skillGroup.items?.map((skill: string, skillIndex: number) => (
                            <span
                                key={skillIndex}
                                className="px-2 py-1 rounded text-xs"
                                style={{
                                    backgroundColor: template.colors.accent + '20',
                                    color: template.colors.primary,
                                    fontSize: template.fonts.size.small
                                }}
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );

    const renderEducation = () => (
        <div className="space-y-4">
            <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-5 h-5" style={{ color: template.colors.primary }} />
                <h3 className="font-semibold" style={{
                    fontFamily: template.fonts.heading,
                    fontSize: template.fonts.size.heading,
                    color: template.colors.primary
                }}>
                    Education
                </h3>
            </div>
            {resumeData.education?.map((edu: any, index: number) => (
                <div key={index} className="space-y-1">
                    <h4 className="font-medium" style={{ fontSize: template.fonts.size.body }}>
                        {edu.degree}
                    </h4>
                    <p className="font-medium text-sm" style={{
                        color: template.colors.secondary,
                        fontSize: template.fonts.size.small
                    }}>
                        {edu.institution}
                    </p>
                    {edu.year && (
                        <p className="text-sm flex items-center gap-1" style={{
                            color: template.colors.secondary,
                            fontSize: template.fonts.size.small
                        }}>
                            <Calendar className="w-3 h-3" />
                            {edu.year}
                        </p>
                    )}
                    {edu.gpa && (
                        <p className="text-sm" style={{
                            color: template.colors.accent,
                            fontSize: template.fonts.size.small
                        }}>
                            GPA: {edu.gpa}
                        </p>
                    )}
                </div>
            ))}
        </div>
    );

    const renderLanguages = () => (
        <div className="space-y-4">
            <div className="flex items-center gap-2 mb-3">
                <Languages className="w-5 h-5" style={{ color: template.colors.primary }} />
                <h3 className="font-semibold" style={{
                    fontFamily: template.fonts.heading,
                    fontSize: template.fonts.size.heading,
                    color: template.colors.primary
                }}>
                    Languages
                </h3>
            </div>
            {resumeData.languages?.map((lang: any, index: number) => (
                <div key={index} className="flex justify-between items-center">
                    <span style={{ fontSize: template.fonts.size.body }}>{lang.language}</span>
                    <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((level) => (
                            <Circle
                                key={level}
                                className="w-2 h-2"
                                fill={level <= (lang.fluency || 3) ? template.colors.accent : 'transparent'}
                                stroke={template.colors.accent}
                            />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );

    const renderWorkExperience = () => (
        <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
                <Briefcase className="w-5 h-5" style={{ color: template.colors.primary }} />
                <h3 className="font-semibold" style={{
                    fontFamily: template.fonts.heading,
                    fontSize: template.fonts.size.heading,
                    color: template.colors.primary
                }}>
                    Professional Experience
                </h3>
            </div>
            {resumeData.work?.map((job: any, index: number) => (
                <div key={index} className="space-y-3">
                    <div className="flex justify-between items-start">
                        <div>
                            <h4 className="font-semibold" style={{
                                fontFamily: template.fonts.heading,
                                fontSize: template.fonts.size.body
                            }}>
                                {job.position}
                            </h4>
                            <p className="font-medium" style={{
                                color: template.colors.secondary,
                                fontSize: template.fonts.size.body
                            }}>
                                {job.company}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm flex items-center gap-1" style={{
                                color: template.colors.secondary,
                                fontSize: template.fonts.size.small
                            }}>
                                <Calendar className="w-3 h-3" />
                                {job.startDate} - {job.endDate || 'Present'}
                            </p>
                        </div>
                    </div>
                    {job.summary && (
                        <p style={{
                            fontSize: template.fonts.size.body,
                            lineHeight: '1.6',
                            color: template.colors.text
                        }}>
                            {job.summary}
                        </p>
                    )}
                    {job.highlights && (
                        <ul className="space-y-1 ml-4">
                            {job.highlights.map((highlight: string, hIndex: number) => (
                                <li
                                    key={hIndex}
                                    className="flex items-start gap-2"
                                    style={{ fontSize: template.fonts.size.body }}
                                >
                                    <span style={{ color: template.colors.accent }}>•</span>
                                    <span>{highlight}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                    {template.design.dividers && index < resumeData.work.length - 1 && (
                        <hr style={{ borderColor: template.colors.secondary + '30' }} />
                    )}
                </div>
            ))}
        </div>
    );

    const renderProjects = () => (
        <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5" style={{ color: template.colors.primary }} />
                <h3 className="font-semibold" style={{
                    fontFamily: template.fonts.heading,
                    fontSize: template.fonts.size.heading,
                    color: template.colors.primary
                }}>
                    Projects
                </h3>
            </div>
            {resumeData.projects?.map((project: any, index: number) => (
                <div key={index} className="space-y-2">
                    <h4 className="font-semibold" style={{
                        fontFamily: template.fonts.heading,
                        fontSize: template.fonts.size.body
                    }}>
                        {project.name}
                    </h4>
                    {project.description && (
                        <p style={{
                            fontSize: template.fonts.size.body,
                            color: template.colors.text
                        }}>
                            {project.description}
                        </p>
                    )}
                    {project.technologies && (
                        <div className="flex flex-wrap gap-1 mt-2">
                            {project.technologies.map((tech: string, techIndex: number) => (
                                <span
                                    key={techIndex}
                                    className="px-2 py-1 rounded text-xs"
                                    style={{
                                        backgroundColor: template.colors.accent + '20',
                                        color: template.colors.primary,
                                        fontSize: template.fonts.size.small
                                    }}
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    )}
                    {template.design.dividers && index < resumeData.projects.length - 1 && (
                        <hr style={{ borderColor: template.colors.secondary + '30' }} />
                    )}
                </div>
            ))}
        </div>
    );

    const sidebarContent = () => (
        <div className="space-y-8">
            {renderContactInfo()}
            {resumeData.skills && renderSkills()}
            {resumeData.education && renderEducation()}
            {resumeData.languages && renderLanguages()}
        </div>
    );

    const mainContent = () => (
        <div className="space-y-8">
            {resumeData.work && renderWorkExperience()}
            {resumeData.projects && renderProjects()}
        </div>
    );

    // Single Column Layout
    if (template.layout === 'single-column') {
        return (
            <div
                className="w-full min-h-full"
                style={{
                    fontFamily: template.fonts.body,
                    backgroundColor: template.colors.background,
                    padding: template.spacing.padding
                }}
            >
                {/* Header */}
                <div className="text-center mb-8">
                    <h1
                        className="font-bold mb-2"
                        style={{
                            fontFamily: template.fonts.heading,
                            fontSize: template.fonts.size.name,
                            color: template.colors.primary
                        }}
                    >
                        {resumeData.basics?.name || 'Your Name'}
                    </h1>
                    <p
                        className="mb-4"
                        style={{
                            fontSize: template.fonts.size.heading,
                            color: template.colors.secondary
                        }}
                    >
                        {resumeData.basics?.label || 'Professional Title'}
                    </p>
                    {resumeData.basics?.summary && (
                        <p
                            className="max-w-3xl mx-auto leading-relaxed"
                            style={{
                                fontSize: template.fonts.size.body,
                                color: template.colors.text
                            }}
                        >
                            {resumeData.basics.summary}
                        </p>
                    )}
                </div>

                {template.design.dividers && <hr style={{ borderColor: template.colors.secondary + '30', margin: template.spacing.section + ' 0' }} />}

                {/* Contact Info */}
                <div className="mb-8">
                    {renderContactInfo()}
                </div>

                {template.design.dividers && <hr style={{ borderColor: template.colors.secondary + '30', margin: template.spacing.section + ' 0' }} />}

                {/* Main Content */}
                {mainContent()}

                {/* Skills */}
                {resumeData.skills && (
                    <>
                        {template.design.dividers && <hr style={{ borderColor: template.colors.secondary + '30', margin: template.spacing.section + ' 0' }} />}
                        {renderSkills()}
                    </>
                )}

                {/* Education */}
                {resumeData.education && (
                    <>
                        {template.design.dividers && <hr style={{ borderColor: template.colors.secondary + '30', margin: template.spacing.section + ' 0' }} />}
                        {renderEducation()}
                    </>
                )}
            </div>
        );
    }

    // Sidebar Layouts
    return (
        <div
            className="w-full min-h-full flex"
            style={{
                fontFamily: template.fonts.body,
                backgroundColor: template.colors.background
            }}
        >
            {/* Left Sidebar */}
            {(template.layout === 'sidebar-left' || template.layout === 'two-column') && (
                <div
                    className="flex-shrink-0"
                    style={{
                        width: template.design.sidebarWidth,
                        background: template.colors.sidebarBg,
                        color: template.colors.sidebarText,
                        padding: template.spacing.padding
                    }}
                >
                    {/* Profile Header */}
                    <div className="mb-8 text-center">
                        <h1
                            className="font-bold mb-2"
                            style={{
                                fontFamily: template.fonts.heading,
                                fontSize: template.fonts.size.name,
                                color: template.colors.sidebarText || template.colors.primary
                            }}
                        >
                            {resumeData.basics?.name || 'Your Name'}
                        </h1>
                        <p
                            className="mb-4"
                            style={{
                                fontSize: template.fonts.size.body,
                                color: template.colors.sidebarText || template.colors.secondary
                            }}
                        >
                            {resumeData.basics?.label || 'Professional Title'}
                        </p>
                    </div>

                    {sidebarContent()}
                </div>
            )}

            {/* Main Content Area */}
            <div
                className="flex-1"
                style={{
                    padding: template.spacing.padding
                }}
            >
                {/* Summary */}
                {resumeData.basics?.summary && (
                    <div className="mb-8">
                        <p
                            className="leading-relaxed"
                            style={{
                                fontSize: template.fonts.size.body,
                                color: template.colors.text
                            }}
                        >
                            {resumeData.basics.summary}
                        </p>
                    </div>
                )}

                {mainContent()}
            </div>

            {/* Right Sidebar */}
            {template.layout === 'sidebar-right' && (
                <div
                    className="flex-shrink-0"
                    style={{
                        width: template.design.sidebarWidth,
                        background: template.colors.sidebarBg,
                        color: template.colors.sidebarText,
                        padding: template.spacing.padding
                    }}
                >
                    {/* Profile Header */}
                    <div className="mb-8 text-center">
                        <h1
                            className="font-bold mb-2"
                            style={{
                                fontFamily: template.fonts.heading,
                                fontSize: template.fonts.size.name,
                                color: template.colors.sidebarText || template.colors.primary
                            }}
                        >
                            {resumeData.basics?.name || 'Your Name'}
                        </h1>
                        <p
                            className="mb-4"
                            style={{
                                fontSize: template.fonts.size.body,
                                color: template.colors.sidebarText || template.colors.secondary
                            }}
                        >
                            {resumeData.basics?.label || 'Professional Title'}
                        </p>
                    </div>

                    {sidebarContent()}
                </div>
            )}
        </div>
    );
};

export default ProfessionalResumePreview;