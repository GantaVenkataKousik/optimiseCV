import { useState, useEffect } from "react";
import { Resume } from "@/types/resume";
import { ResumeTemplate, LayoutSettings } from "@/types/template";
import { loadResume, saveResume, getInitialResume, clearResume } from "@/lib/resumeStorage";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Download, Trash2, Plus, Layout, Palette, Settings } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import BasicsEditor from "@/components/resume-editor/BasicsEditor";
import WorkEditor from "@/components/resume-editor/WorkEditor";
import EducationEditor from "@/components/resume-editor/EducationEditor";
import SkillsEditor from "@/components/resume-editor/SkillsEditor";
import ResumePreview from "@/components/resume-editor/ResumePreview";
import ATSAnalyzer from "@/components/resume-editor/ATSAnalyzer";
import ColorThemeSelector from "@/components/resume-editor/ColorThemeSelector";
import FontSelector from "@/components/resume-editor/FontSelector";
import SectionManager from "@/components/resume-editor/SectionManager";
import TemplatePicker from "@/components/resume-editor/TemplatePicker";
import AddContentModal from "@/components/resume-editor/AddContentModal";
import LayoutCustomization from "@/components/resume-editor/LayoutCustomization";
import { exportToPDF, exportToText } from "@/lib/exportResume";
import logo from "@/assets/optimise-cv-logo.png";

const NewResumeEditor = () => {
    const [resume, setResume] = useState<Resume>(getInitialResume());
    const [activeTab, setActiveTab] = useState("overview");
    const [customizeTab, setCustomizeTab] = useState("template");
    const [showTemplatePicker, setShowTemplatePicker] = useState(false);
    const [showAddContent, setShowAddContent] = useState(false);
    const { toast } = useToast();

    // Get existing sections from resume
    const getExistingSections = (): string[] => {
        const sections = ["profile"]; // Profile is always present

        if (resume.work && resume.work.length > 0) sections.push("experience");
        if (resume.education && resume.education.length > 0) sections.push("education");
        if (resume.skills && resume.skills.length > 0) sections.push("skills");
        if (resume.projects && resume.projects.length > 0) sections.push("projects");
        if (resume.certificates && resume.certificates.length > 0) sections.push("certifications");
        if (resume.languages && resume.languages.length > 0) sections.push("languages");

        return sections;
    };

    useEffect(() => {
        const savedResume = loadResume();
        if (savedResume) {
            setResume(savedResume);
            toast({
                title: "Resume loaded",
                description: "Your previous work has been restored.",
            });
        }
    }, []);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            saveResume(resume);
        }, 1000);

        return () => clearTimeout(timeoutId);
    }, [resume]);

    const handleClearData = () => {
        if (confirm("Are you sure you want to clear all resume data? This cannot be undone.")) {
            clearResume();
            setResume(getInitialResume());
            toast({
                title: "Data cleared",
                description: "All resume data has been removed from your browser.",
            });
        }
    };

    const handleExportPDF = async () => {
        try {
            await exportToPDF(resume);
            toast({
                title: "PDF exported",
                description: "Your resume has been downloaded as PDF.",
            });
        } catch (error) {
            toast({
                title: "Export failed",
                description: "Could not generate PDF. Please try again.",
                variant: "destructive",
            });
        }
    };

    const handleExportText = () => {
        try {
            exportToText(resume);
            toast({
                title: "Text exported",
                description: "Your resume has been downloaded as TXT.",
            });
        } catch (error) {
            toast({
                title: "Export failed",
                description: "Could not generate text file. Please try again.",
                variant: "destructive",
            });
        }
    };

    const handleSelectTemplate = (template: ResumeTemplate) => {
        setResume({
            ...resume,
            customization: {
                ...resume.customization!,
                template: template.id,
                layout: {
                    columns: template.layout.columns,
                    headerPosition: template.layout.headerPosition,
                    columnRatio: template.layout.columnRatio || { left: 40, right: 60 },
                    pageFormat: 'A4',
                    language: 'English (UK)',
                    dateFormat: 'DD/MM/YYYY'
                }
            }
        });

        toast({
            title: "Template applied",
            description: `${template.name} template has been applied to your resume.`,
        });
    };

    const handleAddSection = (sectionType: string) => {
        // Logic to add different section types would go here
        // For now, we'll just show a toast
        toast({
            title: "Section added",
            description: `${sectionType} section has been added to your resume.`,
        });
    };

    const handleLayoutChange = (layoutSettings: LayoutSettings) => {
        setResume({
            ...resume,
            customization: {
                ...resume.customization!,
                layout: layoutSettings
            }
        });
    };

    const getCurrentLayoutSettings = (): LayoutSettings => {
        return resume.customization?.layout || {
            columns: "two",
            headerPosition: "top",
            columnRatio: { left: 40, right: 60 },
            pageFormat: "A4",
            language: "English (UK)",
            dateFormat: "DD/MM/YYYY"
        };
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <img src={logo} alt="OptimiseCV" className="h-10 w-auto" />
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <span>Resume 1</span>
                                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                    <span className="sr-only">Change resume name</span>
                                    ✏️
                                </Button>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Button variant="ghost" size="sm" onClick={handleExportText}>
                                <FileText className="w-4 h-4 mr-2" />
                                Export TXT
                            </Button>
                            <Button
                                variant="default"
                                size="sm"
                                onClick={handleExportPDF}
                                className="bg-purple-600 hover:bg-purple-700"
                            >
                                <Download className="w-4 h-4 mr-2" />
                                Download
                            </Button>
                            <Button variant="ghost" size="sm">
                                <span className="sr-only">More options</span>
                                ⋯
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <div className="flex h-[calc(100vh-73px)]">
                {/* Left Sidebar - Navigation */}
                <aside className="w-64 bg-white border-r border-gray-200 overflow-y-auto">
                    <div className="p-4">
                        <Tabs value={activeTab} onValueChange={setActiveTab} orientation="vertical" className="w-full">
                            <TabsList className="grid w-full grid-rows-4 h-auto bg-transparent p-0 gap-1">
                                <TabsTrigger
                                    value="overview"
                                    className="justify-start w-full data-[state=active]:bg-purple-50 data-[state=active]:text-purple-700 data-[state=active]:border-purple-200 border border-transparent"
                                >
                                    <Layout className="w-4 h-4 mr-2" />
                                    Overview
                                </TabsTrigger>
                                <TabsTrigger
                                    value="content"
                                    className="justify-start w-full data-[state=active]:bg-red-50 data-[state=active]:text-red-700 data-[state=active]:border-red-200 border border-transparent"
                                >
                                    <FileText className="w-4 h-4 mr-2" />
                                    Content
                                </TabsTrigger>
                                <TabsTrigger
                                    value="customize"
                                    className="justify-start w-full data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 data-[state=active]:border-blue-200 border border-transparent"
                                >
                                    <Palette className="w-4 h-4 mr-2" />
                                    Customize
                                </TabsTrigger>
                                <TabsTrigger
                                    value="links"
                                    className="justify-start w-full data-[state=active]:bg-green-50 data-[state=active]:text-green-700 data-[state=active]:border-green-200 border border-transparent"
                                >
                                    <Settings className="w-4 h-4 mr-2" />
                                    Links
                                </TabsTrigger>
                            </TabsList>
                        </Tabs>
                    </div>

                    {/* Tab Content in Sidebar */}
                    <div className="px-4 pb-4">
                        {activeTab === "overview" && (
                            <div className="space-y-4">
                                <div className="text-center p-6 bg-gray-50 rounded-lg">
                                    <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-3 flex items-center justify-center">
                                        <span className="text-2xl">📄</span>
                                    </div>
                                    <h3 className="font-medium text-gray-900 mb-1">{resume.basics.name || "Your Name"}</h3>
                                    <p className="text-sm text-gray-600">{resume.basics.label || "Job Title"}</p>
                                    <p className="text-xs text-gray-500 mt-2">📧 {resume.basics.email || "email@example.com"}</p>
                                    <p className="text-xs text-gray-500">📞 {resume.basics.phone || "Phone"}</p>
                                    <p className="text-xs text-gray-500">📍 {resume.basics.location?.city || "Location"}</p>
                                </div>

                                <Button
                                    onClick={() => setShowAddContent(true)}
                                    className="w-full bg-pink-500 hover:bg-pink-600 text-white"
                                >
                                    <Plus className="w-4 h-4 mr-2" />
                                    Add Content
                                </Button>
                            </div>
                        )}

                        {activeTab === "content" && (
                            <div className="space-y-4">
                                <Button
                                    onClick={() => setShowAddContent(true)}
                                    className="w-full bg-pink-500 hover:bg-pink-600 text-white mb-4"
                                >
                                    <Plus className="w-4 h-4 mr-2" />
                                    Add Content
                                </Button>

                                <div className="space-y-2">
                                    <Tabs value="basics" onValueChange={() => { }} className="w-full">
                                        <TabsList className="grid w-full grid-cols-1 h-auto bg-transparent p-0 gap-1">
                                            <TabsTrigger value="basics" className="justify-start w-full bg-gray-100 hover:bg-gray-200">
                                                Contact & Profile
                                            </TabsTrigger>
                                        </TabsList>
                                    </Tabs>
                                </div>
                            </div>
                        )}

                        {activeTab === "customize" && (
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Button
                                        variant="outline"
                                        className="w-full justify-start"
                                        onClick={() => setShowTemplatePicker(true)}
                                    >
                                        📄 Apply a template
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="w-full justify-start"
                                        onClick={() => setCustomizeTab("layout")}
                                    >
                                        🎨 Layout Settings
                                    </Button>
                                </div>

                                {customizeTab === "layout" && (
                                    <div className="mt-4">
                                        <LayoutCustomization
                                            settings={getCurrentLayoutSettings()}
                                            onChange={handleLayoutChange}
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === "links" && (
                            <div className="text-center p-6 text-gray-500">
                                <Settings className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                <p className="text-sm">Links and sharing options</p>
                            </div>
                        )}
                    </div>
                </aside>

                {/* Main Content Area */}
                <div className="flex-1 flex">
                    {/* Editor Panel */}
                    <div className="flex-1 p-6 overflow-y-auto">
                        {activeTab === "content" && (
                            <Tabs value="basics" className="w-full">
                                <TabsContent value="basics" className="mt-0">
                                    <BasicsEditor
                                        basics={resume.basics}
                                        onChange={(basics) => setResume({ ...resume, basics })}
                                    />
                                </TabsContent>
                            </Tabs>
                        )}

                        {activeTab === "customize" && customizeTab === "colors" && (
                            <div className="space-y-6">
                                <ColorThemeSelector
                                    selectedTheme={resume.customization?.colorTheme || "Classic Black"}
                                    onChange={(theme) =>
                                        setResume({
                                            ...resume,
                                            customization: { ...resume.customization!, colorTheme: theme },
                                        })
                                    }
                                />

                                <FontSelector
                                    selectedFont={resume.customization?.font || "Roboto"}
                                    onChange={(font) =>
                                        setResume({
                                            ...resume,
                                            customization: { ...resume.customization!, font },
                                        })
                                    }
                                />
                            </div>
                        )}

                        {activeTab === "overview" && (
                            <div className="text-center py-12">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to your resume!</h2>
                                <p className="text-gray-600 mb-6">Start by adding content sections to build your professional resume.</p>
                                <Button
                                    onClick={() => setShowAddContent(true)}
                                    size="lg"
                                    className="bg-pink-500 hover:bg-pink-600 text-white"
                                >
                                    <Plus className="w-5 h-5 mr-2" />
                                    Add Your First Section
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Preview Panel */}
                    <div className="w-1/2 border-l border-gray-200 bg-green-900 p-6 overflow-y-auto">
                        <div className="bg-white rounded-lg shadow-lg h-full">
                            <ResumePreview resume={resume} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals */}
            {showTemplatePicker && (
                <TemplatePicker
                    selectedTemplate={resume.customization?.template}
                    onSelectTemplate={handleSelectTemplate}
                    onClose={() => setShowTemplatePicker(false)}
                />
            )}

            <AddContentModal
                isOpen={showAddContent}
                onClose={() => setShowAddContent(false)}
                onAddSection={handleAddSection}
                existingSections={getExistingSections()}
            />
        </div>
    );
};

export default NewResumeEditor;