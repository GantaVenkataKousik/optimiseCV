import { useState } from "react";
import { Resume } from "@/types/resume";
import { getInitialResume } from "@/lib/resumeStorage";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Download } from "lucide-react";
import TemplatePicker from "@/components/resume-editor/TemplatePicker";
import AddContentModal from "@/components/resume-editor/AddContentModal";
import { ResumeTemplate } from "@/types/template";

const FlowCVEditorMinimal = () => {
    const [resume, setResume] = useState<Resume>(getInitialResume());
    const [activeTab, setActiveTab] = useState("customize");
    const [showTemplatePicker, setShowTemplatePicker] = useState(false);
    const [showAddContent, setShowAddContent] = useState(false);
    const [language, setLanguage] = useState("English (UK)");
    const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");
    const [pageFormat, setPageFormat] = useState("A4");

    const getExistingSections = (): string[] => {
        const sections = ["profile"];
        if (resume.work && resume.work.length > 0) sections.push("experience");
        if (resume.education && resume.education.length > 0) sections.push("education");
        if (resume.skills && resume.skills.length > 0) sections.push("skills");
        return sections;
    };

    const handleSelectTemplate = (template: ResumeTemplate) => {
        setResume({
            ...resume,
            customization: {
                ...resume.customization!,
                template: template.id
            }
        });
    };

    const handleAddSection = (sectionType: string) => {
        console.log("Adding section:", sectionType);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        {/* Tabs */}
                        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
                            <TabsList className="bg-transparent border-0 h-auto p-0 space-x-6">
                                <TabsTrigger
                                    value="overview"
                                    className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-purple-500 rounded-none"
                                >
                                    📊 Overview
                                </TabsTrigger>
                                <TabsTrigger
                                    value="content"
                                    className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-red-500 rounded-none"
                                >
                                    📄 Content
                                </TabsTrigger>
                                <TabsTrigger
                                    value="customize"
                                    className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-pink-500 rounded-none"
                                >
                                    🎨 Customize
                                </TabsTrigger>
                                <TabsTrigger
                                    value="links"
                                    className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-green-500 rounded-none"
                                >
                                    🔗 Links
                                </TabsTrigger>
                            </TabsList>
                        </Tabs>

                        {/* Right side */}
                        <div className="flex gap-2 ml-6">
                            <Select defaultValue="resume1">
                                <SelectTrigger className="w-32">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="resume1">Resume 1</SelectItem>
                                </SelectContent>
                            </Select>
                            <Button
                                size="sm"
                                className="bg-purple-600 hover:bg-purple-700"
                            >
                                <Download className="w-4 h-4 mr-2" />
                                Download
                            </Button>
                            <Button variant="ghost" size="sm">⋯</Button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex h-[calc(100vh-73px)]">
                {/* Left Sidebar */}
                <aside className="w-80 bg-gray-100 p-6">
                    <Card className="mb-4">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                                    {resume.basics.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="flex-1">
                                    <h2 className="font-semibold text-lg">{resume.basics.name}</h2>
                                    <p className="text-sm text-gray-600">{resume.basics.label}</p>
                                </div>
                            </div>

                            <div className="space-y-2 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                    <span>📧</span>
                                    <span className="text-blue-600 underline">{resume.basics.email}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span>📞</span>
                                    <span>Phone</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span>📍</span>
                                    <span>Address</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Button
                        onClick={() => setShowAddContent(true)}
                        className="w-full bg-pink-500 hover:bg-pink-600 text-white"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Content
                    </Button>
                </aside>

                {/* Main Content */}
                <div className="flex-1 p-6 overflow-y-auto">
                    {activeTab === "customize" && (
                        <div className="space-y-6 max-w-2xl">
                            {/* Language & Region */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">Language & Region</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Language</label>
                                            <Select value={language} onValueChange={setLanguage}>
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="English (UK)">English (UK)</SelectItem>
                                                    <SelectItem value="English (US)">English (US)</SelectItem>
                                                    <SelectItem value="Spanish">Spanish</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Date Format</label>
                                            <Select value={dateFormat} onValueChange={setDateFormat}>
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                                                    <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Page Format</label>
                                            <Select value={pageFormat} onValueChange={setPageFormat}>
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="A4">A4</SelectItem>
                                                    <SelectItem value="Letter">Letter</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Apply a Template */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">Apply a template</CardTitle>
                                    <p className="text-sm text-gray-600 mt-1">Get started with a template and then customize it easily 😊</p>
                                </CardHeader>
                                <CardContent>
                                    <Button
                                        variant="outline"
                                        onClick={() => setShowTemplatePicker(true)}
                                    >
                                        See all templates
                                    </Button>
                                </CardContent>
                            </Card>

                            {/* Layout */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">Layout</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-3">Columns</label>
                                            <div className="grid grid-cols-3 gap-3">
                                                {[
                                                    { label: "One", symbol: "▬" },
                                                    { label: "Two", symbol: "⬜⬜" },
                                                    { label: "Mix", symbol: "▬⬜" }
                                                ].map((opt) => (
                                                    <Button
                                                        key={opt.label}
                                                        variant="outline"
                                                        className="flex flex-col items-center p-4 h-20"
                                                    >
                                                        <div className="mb-2">{opt.symbol}</div>
                                                        <span className="text-xs">{opt.label}</span>
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-3">Header Position</label>
                                            <div className="grid grid-cols-3 gap-3">
                                                {[
                                                    { label: "Top" },
                                                    { label: "Left" },
                                                    { label: "Right" }
                                                ].map((opt) => (
                                                    <Button
                                                        key={opt.label}
                                                        variant="outline"
                                                        className="flex flex-col items-center p-4 h-20"
                                                    >
                                                        <span className="text-xs">{opt.label}</span>
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-3">Column Width</label>
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm text-gray-600">Left 40%</span>
                                                    <div className="flex-1 bg-gray-300 rounded h-1">
                                                        <div className="bg-blue-500 h-1 w-2/5 rounded"></div>
                                                    </div>
                                                    <span className="text-sm text-gray-600">Right 60%</span>
                                                </div>
                                            </div>
                                            <div className="flex gap-2 mt-3">
                                                <Button variant="outline" size="sm">+</Button>
                                                <Button variant="outline" size="sm">+</Button>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    )}

                    {activeTab === "content" && (
                        <div className="text-center py-12">
                            <h2 className="text-xl font-semibold mb-4">Content Management</h2>
                            <p className="text-gray-600 mb-6">Add and edit your resume sections here.</p>
                            <Button
                                onClick={() => setShowAddContent(true)}
                                className="bg-pink-500 hover:bg-pink-600 text-white"
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                Add Content
                            </Button>
                        </div>
                    )}

                    {activeTab === "overview" && (
                        <div className="text-center py-12">
                            <h2 className="text-xl font-semibold mb-4">Resume Overview</h2>
                            <p className="text-gray-600">Overview of your resume structure and completeness.</p>
                        </div>
                    )}

                    {activeTab === "links" && (
                        <div className="text-center py-12">
                            <h2 className="text-xl font-semibold mb-4">Links & Sharing</h2>
                            <p className="text-gray-600">Share your resume and manage links.</p>
                        </div>
                    )}
                </div>

                {/* Preview */}
                <div className="w-1/2 bg-green-800 p-6 overflow-y-auto">
                    <div className="bg-white rounded-lg shadow-lg h-full p-6">
                        <h2 className="text-2xl font-bold mb-2">{resume.basics.name}</h2>
                        <p className="text-gray-600 mb-4">{resume.basics.label}</p>
                        <p className="text-sm text-gray-500 mb-4">{resume.basics.email}</p>

                        {/* Show sample work experience */}
                        {resume.work && resume.work.length > 0 && (
                            <div className="mt-6">
                                <h3 className="text-lg font-semibold mb-3">Professional Experience</h3>
                                {resume.work.map((job, idx) => (
                                    <div key={idx} className="mb-4">
                                        <div className="flex justify-between">
                                            <h4 className="font-medium">{job.position}</h4>
                                            <span className="text-sm text-gray-500">{job.startDate}</span>
                                        </div>
                                        <p className="text-gray-600 text-sm">{job.company}</p>
                                        {job.summary && <p className="text-sm text-gray-700 mt-1">{job.summary}</p>}
                                    </div>
                                ))}
                            </div>
                        )}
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

export default FlowCVEditorMinimal;