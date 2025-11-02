import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
    Palette,
    FileText,
    Eye,
    Share,
    Download,
    Sparkles,
    Settings,
    Plus,
    ArrowLeft,
    Zap,
    Crown,
    Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProfessionalResumePreview from '@/components/ProfessionalResumePreview';
import ProfessionalTemplatePicker from '@/components/ProfessionalTemplatePicker';
import { getInitialResume, saveResume, loadResume } from '@/lib/resumeStorage';

const ProfessionalFlowCVEditor = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('design');
    const [resume, setResume] = useState(() => loadResume() || getInitialResume());
    const [selectedTemplate, setSelectedTemplate] = useState('modern-blue-sidebar');
    const [showTemplatePicker, setShowTemplatePicker] = useState(false);
    const [showAddContent, setShowAddContent] = useState(false);

    useEffect(() => {
        saveResume(resume);
    }, [resume]);

    const handleSelectTemplate = (templateId: string) => {
        setSelectedTemplate(templateId);
        setResume(prev => ({
            ...prev,
            customization: {
                ...prev.customization,
                template: templateId
            }
        }));
    };

    const handleAddSection = (section: any) => {
        const { type, data } = section;
        setResume(prev => ({
            ...prev,
            [type]: prev[type] ? [...prev[type], data] : [data]
        }));
    };

    const getExistingSections = () => {
        const sections = [];
        if (resume.work?.length) sections.push('work');
        if (resume.education?.length) sections.push('education');
        if (resume.skills?.length) sections.push('skills');
        if (resume.projects?.length) sections.push('projects');
        return sections;
    };

    const completionPercentage = () => {
        let completed = 0;
        let total = 8;

        if (resume.basics?.name) completed++;
        if (resume.basics?.email) completed++;
        if (resume.basics?.phone) completed++;
        if (resume.basics?.summary) completed++;
        if (resume.work?.length) completed++;
        if (resume.education?.length) completed++;
        if (resume.skills?.length) completed++;
        if (selectedTemplate) completed++;

        return Math.round((completed / total) * 100);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-accent/10 via-background to-primary/5 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute top-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl opacity-60 animate-pulse" />
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/15 rounded-full blur-3xl opacity-60 animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl opacity-40" />

            {/* Header */}
            <div className="relative z-10 border-b bg-background/80 backdrop-blur-sm">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => navigate('/')}
                                className="gap-2 hover:bg-primary/5"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Back to Home
                            </Button>
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10">
                                    <Sparkles className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                        Professional Resume Builder
                                    </h1>
                                    <p className="text-sm text-muted-foreground">
                                        Create a stunning resume that gets you hired
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            {/* Progress Badge */}
                            <Badge
                                variant="outline"
                                className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20"
                            >
                                <Star className="w-3 h-3 mr-1 text-accent" />
                                {completionPercentage()}% Complete
                            </Badge>

                            <Button variant="outline" size="sm" className="gap-2">
                                <Eye className="w-4 h-4" />
                                Preview
                            </Button>
                            <Button variant="outline" size="sm" className="gap-2">
                                <Download className="w-4 h-4" />
                                Export PDF
                            </Button>
                            <Button
                                className="gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-accent/25 transition-all"
                            >
                                <Share className="w-4 h-4" />
                                Share Resume
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex h-[calc(100vh-80px)] relative z-10">
                {/* Left Panel - Controls */}
                <div className="w-80 bg-background/80 backdrop-blur-sm border-r overflow-y-auto">
                    <div className="p-6">
                        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                            <TabsList className="grid w-full grid-cols-4 bg-muted/50">
                                <TabsTrigger value="design" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-white">
                                    <Palette className="w-4 h-4" />
                                    Design
                                </TabsTrigger>
                                <TabsTrigger value="content" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-white">
                                    <FileText className="w-4 h-4" />
                                    Content
                                </TabsTrigger>
                                <TabsTrigger value="settings" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-white">
                                    <Settings className="w-4 h-4" />
                                    Settings
                                </TabsTrigger>
                                <TabsTrigger value="share" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-white">
                                    <Share className="w-4 h-4" />
                                    Share
                                </TabsTrigger>
                            </TabsList>

                            <TabsContent value="design" className="space-y-6">
                                {/* Template Selection */}
                                <Card className="border-accent/20 bg-gradient-to-r from-background to-accent/5">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-center gap-2">
                                            <Crown className="w-5 h-5 text-accent" />
                                            <CardTitle className="text-lg">Choose Template</CardTitle>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            Professional templates designed to get you hired
                                        </p>
                                    </CardHeader>
                                    <CardContent>
                                        <Button
                                            onClick={() => setShowTemplatePicker(true)}
                                            className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all gap-2"
                                        >
                                            <Zap className="w-4 h-4" />
                                            Browse Templates
                                        </Button>
                                        {selectedTemplate && (
                                            <div className="mt-3 p-3 rounded-lg bg-primary/5 border border-primary/20">
                                                <p className="text-sm font-medium text-primary">
                                                    Current: {selectedTemplate.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                                </p>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>

                                {/* Color Customization */}
                                <Card>
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-base flex items-center gap-2">
                                            <Palette className="w-4 h-4" />
                                            Colors & Styling
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="text-sm font-medium mb-2 block">Accent Color</label>
                                                <div className="flex gap-2">
                                                    {['#2563eb', '#059669', '#7c3aed', '#ea580c', '#dc2626'].map(color => (
                                                        <button
                                                            key={color}
                                                            className="w-8 h-8 rounded-full border-2 border-white shadow-md hover:scale-110 transition-transform"
                                                            style={{ backgroundColor: color }}
                                                        />
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <label className="text-sm font-medium mb-2 block">Font Style</label>
                                                <div className="grid grid-cols-2 gap-2">
                                                    {['Modern', 'Classic', 'Creative', 'Professional'].map(style => (
                                                        <Button
                                                            key={style}
                                                            variant="outline"
                                                            size="sm"
                                                            className="justify-start text-xs"
                                                        >
                                                            {style}
                                                        </Button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="content" className="space-y-6">
                                <Card>
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-base flex items-center gap-2">
                                            <FileText className="w-4 h-4" />
                                            Resume Sections
                                        </CardTitle>
                                        <p className="text-sm text-muted-foreground">
                                            Add and manage your resume content
                                        </p>
                                    </CardHeader>
                                    <CardContent>
                                        <Button
                                            onClick={() => setShowAddContent(true)}
                                            className="w-full gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all"
                                        >
                                            <Plus className="w-4 h-4" />
                                            Add New Section
                                        </Button>

                                        <div className="mt-4 space-y-2">
                                            {getExistingSections().map(section => (
                                                <div
                                                    key={section}
                                                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                                                >
                                                    <span className="text-sm font-medium capitalize">{section}</span>
                                                    <Badge variant="secondary" className="text-xs">
                                                        {Array.isArray(resume[section]) ? resume[section].length : 1} items
                                                    </Badge>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Quick Actions */}
                                <Card>
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-base">Quick Actions</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-2">
                                        <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                                            <Plus className="w-4 h-4" />
                                            Add Work Experience
                                        </Button>
                                        <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                                            <Plus className="w-4 h-4" />
                                            Add Education
                                        </Button>
                                        <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                                            <Plus className="w-4 h-4" />
                                            Add Skills
                                        </Button>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="settings" className="space-y-6">
                                <Card>
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-base flex items-center gap-2">
                                            <Settings className="w-4 h-4" />
                                            Document Settings
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-sm font-medium mb-1 block">Page Size</label>
                                                <select className="w-full p-2 text-sm border rounded-md">
                                                    <option>A4</option>
                                                    <option>Letter</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="text-sm font-medium mb-1 block">Margins</label>
                                                <select className="w-full p-2 text-sm border rounded-md">
                                                    <option>Normal</option>
                                                    <option>Narrow</option>
                                                    <option>Wide</option>
                                                </select>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="share" className="space-y-6">
                                <Card>
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-base flex items-center gap-2">
                                            <Share className="w-4 h-4" />
                                            Share & Export
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <Button variant="outline" className="w-full justify-start gap-2">
                                            <Download className="w-4 h-4" />
                                            Download as PDF
                                        </Button>
                                        <Button variant="outline" className="w-full justify-start gap-2">
                                            <Share className="w-4 h-4" />
                                            Get Share Link
                                        </Button>
                                        <Button variant="outline" className="w-full justify-start gap-2">
                                            <Eye className="w-4 h-4" />
                                            Live Preview
                                        </Button>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>

                {/* Right Panel - Preview */}
                <div className="flex-1 bg-gray-100 p-6 overflow-y-auto">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white rounded-xl shadow-2xl overflow-hidden min-h-[842px]" style={{ aspectRatio: '210/297' }}>
                            <ProfessionalResumePreview
                                resumeData={resume}
                                templateId={selectedTemplate}
                            />
                        </div>

                        {/* Preview Footer */}
                        <div className="mt-6 text-center">
                            <p className="text-sm text-muted-foreground mb-2">
                                Professional resume preview • ATS-optimized • Ready to download
                            </p>
                            <div className="flex justify-center gap-2">
                                <Badge variant="outline" className="gap-1">
                                    <Star className="w-3 h-3 text-yellow-500" />
                                    ATS-Friendly
                                </Badge>
                                <Badge variant="outline" className="gap-1">
                                    <Zap className="w-3 h-3 text-blue-500" />
                                    Professional
                                </Badge>
                                <Badge variant="outline" className="gap-1">
                                    <Crown className="w-3 h-3 text-purple-500" />
                                    Premium Quality
                                </Badge>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals */}
            <ProfessionalTemplatePicker
                isOpen={showTemplatePicker}
                selectedTemplateId={selectedTemplate}
                onSelectTemplate={handleSelectTemplate}
                onClose={() => setShowTemplatePicker(false)}
            />

            {/* Simple Content Modal - will be enhanced later */}
            {showAddContent && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg max-w-md w-full">
                        <h3 className="text-lg font-semibold mb-4">Add Content Section</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            Content management coming soon! Use the template picker to see professional designs.
                        </p>
                        <Button
                            onClick={() => setShowAddContent(false)}
                            className="w-full"
                        >
                            Close
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfessionalFlowCVEditor;