import { useState, useEffect } from "react";
import { Resume } from "@/types/resume";
import { ResumeTemplate, LayoutSettings } from "@/types/template";
import { loadResume, saveResume, getInitialResume, clearResume } from "@/lib/resumeStorage";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Download, Plus, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import EnhancedResumePreview from "@/components/resume-editor/EnhancedResumePreview";
import TemplatePicker from "@/components/resume-editor/TemplatePicker";
import AddContentModal from "@/components/resume-editor/AddContentModal";
import { exportToPDF, exportToText } from "@/lib/exportResume";
import logo from "@/assets/optimise-cv-logo.png";

const FlowCVEditor = () => {
    const [resume, setResume] = useState<Resume>(getInitialResume());
    const [activeTab, setActiveTab] = useState("customize");
    const [showTemplatePicker, setShowTemplatePicker] = useState(false);
    const [showAddContent, setShowAddContent] = useState(false);
    const { toast } = useToast();

    // Layout state
    const [layoutSettings, setLayoutSettings] = useState<LayoutSettings>({
        columns: "two",
        headerPosition: "top",
        columnRatio: { left: 40, right: 60 },
        pageFormat: "A4",
        language: "English (UK)",
        dateFormat: "DD/MM/YYYY"
    });

    const getExistingSections = (): string[] => {
        const sections = ["profile"];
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
        }
    }, [toast]);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            saveResume(resume);
        }, 1000);
        return () => clearTimeout(timeoutId);
    }, [resume]);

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

        setLayoutSettings({
            columns: template.layout.columns,
            headerPosition: template.layout.headerPosition,
            columnRatio: template.layout.columnRatio || { left: 40, right: 60 },
            pageFormat: 'A4',
            language: 'English (UK)',
            dateFormat: 'DD/MM/YYYY'
        });

        toast({
            title: "Template applied",
            description: `${template.name} template has been applied to your resume.`,
        });
    };

    const handleAddSection = (sectionType: string) => {
        toast({
            title: "Section added",
            description: `${sectionType} section has been added to your resume.`,
        });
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

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex items-center justify-between">
                        {/* Navigation Tabs */}
                        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
                            <TabsList className="bg-transparent border-0 h-auto p-0 space-x-0">
                                <TabsTrigger
                                    value="overview"
                                    className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-purple-500 data-[state=active]:text-purple-600 rounded-none bg-transparent"
                                >
                                    📊 Overview
                                </TabsTrigger>
                                <TabsTrigger
                                    value="content"
                                    className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-red-500 data-[state=active]:text-red-600 rounded-none bg-transparent"
                                >
                                    📄 Content
                                </TabsTrigger>
                                <TabsTrigger
                                    value="customize"
                                    className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-pink-500 data-[state=active]:text-pink-600 rounded-none bg-transparent"
                                >
                                    🎨 Customize
                                </TabsTrigger>
                                <TabsTrigger
                                    value="links"
                                    className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-green-500 data-[state=active]:text-green-600 rounded-none bg-transparent"
                                >
                                    🔗 Links
                                </TabsTrigger>
                            </TabsList>
                        </Tabs>

                        {/* Right side header */}
                        <div className="flex items-center gap-3">
                            <Select defaultValue="resume1">
                                <SelectTrigger className="w-32">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="resume1">Resume 1</SelectItem>
                                </SelectContent>
                            </Select>
                            <Button
                                variant="default"
                                size="sm"
                                onClick={handleExportPDF}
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
                {/* Left Sidebar - Contact Card */}
                <aside className="w-80 bg-gray-100 p-6">
                    {/* Contact Info Card */}
                    <Card className="mb-4">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                                    {resume.basics.name ? resume.basics.name.charAt(0).toUpperCase() : "?"}
                                </div>
                                <div className="flex-1">
                                    <h2 className="font-semibold text-lg text-gray-900">
                                        {resume.basics.name || "sdfdsf"}
                                    </h2>
                                    <p className="text-gray-600 text-sm">
                                        {resume.basics.label || "dsfdfsf"}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-2 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                    <span>📧</span>
                                    <span className="text-blue-600 underline">
                                        {resume.basics.email || "sdfdsf"}
                                    </span>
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

                    {/* Add Content Button */}
                    <Button
                        onClick={() => setShowAddContent(true)}
                        className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-lg font-medium"
                    >
                        <Plus className="w-5 h-5 mr-2" />
                        Add Content
                    </Button>
                </aside>

                {/* Main Content Area */}
                <div className="flex-1 p-6 overflow-y-auto">
                    <TabsContent value="customize" className="mt-0 space-y-6">
                        {/* Language & Region */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Language & Region</CardTitle>
                            </CardHeader>
                            <CardContent className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Language</label>
                                    <Select value={layoutSettings.language} onValueChange={(value) => setLayoutSettings({ ...layoutSettings, language: value })}>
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
                                    <Select value={layoutSettings.dateFormat} onValueChange={(value) => setLayoutSettings({ ...layoutSettings, dateFormat: value })}>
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
                                    <Select value={layoutSettings.pageFormat} onValueChange={(value) => setLayoutSettings({ ...layoutSettings, pageFormat: value as "A4" | "Letter" })}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="A4">A4</SelectItem>
                                            <SelectItem value="Letter">Letter</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Apply a Template */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Apply a template</CardTitle>
                                <p className="text-sm text-gray-600">Get started with a template and then customize it easily 😊</p>
                            </CardHeader>
                            <CardContent>
                                <Button
                                    variant="outline"
                                    onClick={() => setShowTemplatePicker(true)}
                                    className="w-full sm:w-auto"
                                >
                                    See all templates
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Layout */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Layout</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {/* Columns */}
                                <div>
                                    <label className="block text-sm font-medium mb-3">Columns</label>
                                    <div className="grid grid-cols-3 gap-3">
                                        {[
                                            { value: "one", label: "One", active: layoutSettings.columns === "one" },
                                            { value: "two", label: "Two", active: layoutSettings.columns === "two" },
                                            { value: "mixed", label: "Mix", active: layoutSettings.columns === "mixed" }
                                        ].map((option) => (
                                            <Button
                                                key={option.value}
                                                variant={option.active ? "default" : "outline"}
                                                onClick={() => setLayoutSettings({ ...layoutSettings, columns: option.value as any })}
                                                className="flex flex-col items-center p-4 h-20"
                                            >
                                                <div className="mb-2">
                                                    {option.value === "one" && "▬"}
                                                    {option.value === "two" && "⬜⬜"}
                                                    {option.value === "mixed" && "▬⬜"}
                                                </div>
                                                <span className="text-xs">{option.label}</span>
                                            </Button>
                                        ))}
                                    </div>
                                </div>

                                {/* Header Position */}
                                <div>
                                    <label className="block text-sm font-medium mb-3">Header Position</label>
                                    <div className="grid grid-cols-3 gap-3">
                                        {[
                                            { value: "top", label: "Top", active: layoutSettings.headerPosition === "top" },
                                            { value: "left", label: "Left", active: layoutSettings.headerPosition === "left" },
                                            { value: "right", label: "Right", active: layoutSettings.headerPosition === "right" }
                                        ].map((option) => (
                                            <Button
                                                key={option.value}
                                                variant={option.active ? "default" : "outline"}
                                                onClick={() => setLayoutSettings({ ...layoutSettings, headerPosition: option.value as any })}
                                                className="flex flex-col items-center p-4 h-20"
                                            >
                                                <div className="mb-2 text-xs">
                                                    {option.value === "top" && "█\n▬▬"}
                                                    {option.value === "left" && "█▬\n█▬"}
                                                    {option.value === "right" && "▬█\n▬█"}
                                                </div>
                                                <span className="text-xs">{option.label}</span>
                                            </Button>
                                        ))}
                                    </div>
                                </div>

                                {/* Column Width */}
                                {(layoutSettings.columns === "two" || layoutSettings.columns === "mixed") && (
                                    <div>
                                        <label className="block text-sm font-medium mb-3">Column Width</label>
                                        <div className="flex items-center gap-4">
                                            <span className="text-sm text-gray-600">Left {layoutSettings.columnRatio.left}%</span>
                                            <div className="flex-1 bg-gray-200 rounded h-2 relative">
                                                <div
                                                    className="bg-blue-500 h-2 rounded"
                                                    style={{ width: `${layoutSettings.columnRatio.left}%` }}
                                                />
                                            </div>
                                            <span className="text-sm text-gray-600">Right {layoutSettings.columnRatio.right}%</span>
                                        </div>
                                        <div className="flex gap-2 mt-3">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setLayoutSettings({ ...layoutSettings, columnRatio: { left: 40, right: 60 } })}
                                            >
                                                +
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setLayoutSettings({ ...layoutSettings, columnRatio: { left: 60, right: 40 } })}
                                            >
                                                +
                                            </Button>
                                        </div>
                                    </div>
                                )}

                                {/* Reset Button */}
                                <div className="flex justify-center pt-4">
                                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                                        <RotateCcw className="w-4 h-4" />
                                        <span className="text-gray-400">↻</span>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="content" className="mt-0">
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
                    </TabsContent>

                    <TabsContent value="overview" className="mt-0">
                        <div className="text-center py-12">
                            <h2 className="text-xl font-semibold mb-4">Resume Overview</h2>
                            <p className="text-gray-600">Overview of your resume structure and completeness.</p>
                        </div>
                    </TabsContent>

                    <TabsContent value="links" className="mt-0">
                        <div className="text-center py-12">
                            <h2 className="text-xl font-semibold mb-4">Links & Sharing</h2>
                            <p className="text-gray-600">Share your resume and manage links.</p>
                        </div>
                    </TabsContent>
                </div>

                {/* Right Panel - Preview */}
                <div className="w-1/2 bg-green-800 p-6 overflow-y-auto">
                    <div className="bg-white rounded-lg shadow-lg h-full p-6">
                        <EnhancedResumePreview resume={resume} />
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

export default FlowCVEditor;