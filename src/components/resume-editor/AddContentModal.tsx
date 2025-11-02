import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { contentSections } from "@/lib/content-sections";
import { ContentSection } from "@/types/template";
import {
    User,
    Briefcase,
    GraduationCap,
    Star,
    FolderOpen,
    Award,
    Globe,
    Heart,
    Trophy,
    BookOpen,
    Users,
    Plus,
    Upload,
    X
} from "lucide-react";

interface AddContentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddSection: (sectionType: string) => void;
    existingSections: string[];
}

const iconMap = {
    User,
    Briefcase,
    GraduationCap,
    Star,
    FolderOpen,
    Award,
    Globe,
    Heart,
    Trophy,
    BookOpen,
    Users,
    Plus
};

const AddContentModal = ({ isOpen, onClose, onAddSection, existingSections }: AddContentModalProps) => {
    const [activeTab, setActiveTab] = useState("sections");

    if (!isOpen) return null;

    const availableSections = contentSections.filter(
        section => !existingSections.includes(section.id)
    );

    const handleSectionAdd = (sectionId: string) => {
        onAddSection(sectionId);
        onClose();
    };

    const getSectionIcon = (iconName: string) => {
        const IconComponent = iconMap[iconName as keyof typeof iconMap];
        return IconComponent ? <IconComponent className="w-5 h-5" /> : <Plus className="w-5 h-5" />;
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden">
                <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Add content</h2>
                        <p className="text-gray-600 mt-1">
                            Quick start:
                            <Button
                                variant="link"
                                className="p-0 h-auto text-blue-600 hover:text-blue-700 ml-1"
                                onClick={() => setActiveTab("import")}
                            >
                                <Upload className="w-4 h-4 mr-1" />
                                Import Resume
                            </Button>
                        </p>
                    </div>
                    <Button variant="ghost" onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <X className="w-5 h-5" />
                    </Button>
                </div>

                <div className="p-6">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <TabsList className="grid grid-cols-2 w-full mb-6 bg-gray-100">
                            <TabsTrigger
                                value="sections"
                                className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
                            >
                                Add Sections
                            </TabsTrigger>
                            <TabsTrigger
                                value="import"
                                className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
                            >
                                Import Resume
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="sections" className="mt-0">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[50vh] overflow-y-auto">
                                {availableSections.map((section) => (
                                    <Card
                                        key={section.id}
                                        className="cursor-pointer transition-all hover:shadow-md hover:scale-[1.02] border-l-4"
                                        style={{ borderLeftColor: section.required ? "#ef4444" : "#3b82f6" }}
                                        onClick={() => handleSectionAdd(section.id)}
                                    >
                                        <CardContent className="p-4">
                                            <div className="flex items-start gap-3">
                                                <div className="p-2 bg-gray-100 rounded-lg flex-shrink-0">
                                                    {getSectionIcon(section.icon)}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <h3 className="font-semibold text-gray-900 text-sm truncate">
                                                            {section.title}
                                                        </h3>
                                                        {section.required && (
                                                            <Badge variant="destructive" className="text-xs px-1 py-0">
                                                                Required
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    <p className="text-xs text-gray-600 leading-relaxed">
                                                        {section.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}

                                {availableSections.length === 0 && (
                                    <div className="col-span-full text-center py-8 text-gray-500">
                                        <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                        <p className="text-lg font-medium">All sections added!</p>
                                        <p className="text-sm">You've added all available sections to your resume.</p>
                                    </div>
                                )}
                            </div>
                        </TabsContent>

                        <TabsContent value="import" className="mt-0">
                            <div className="text-center py-12">
                                <div className="max-w-md mx-auto">
                                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Upload className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Import your existing resume</h3>
                                    <p className="text-gray-600 mb-6">
                                        Upload your current resume (PDF or Word document) and we'll extract the information for you.
                                    </p>

                                    <div className="space-y-3">
                                        <Button className="w-full bg-blue-600 hover:bg-blue-700">
                                            <Upload className="w-4 h-4 mr-2" />
                                            Choose File to Upload
                                        </Button>

                                        <div className="text-xs text-gray-500">
                                            Supported formats: PDF, DOC, DOCX (Max 10MB)
                                        </div>
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-gray-200">
                                        <p className="text-sm text-gray-600 mb-4">Or import from:</p>
                                        <div className="flex justify-center gap-4">
                                            <Button variant="outline" size="sm" className="text-xs">
                                                LinkedIn
                                            </Button>
                                            <Button variant="outline" size="sm" className="text-xs">
                                                Indeed
                                            </Button>
                                            <Button variant="outline" size="sm" className="text-xs">
                                                JSON Resume
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>

                <div className="p-6 border-t border-gray-200 flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                        {activeTab === "sections" && `${availableSections.length} sections available to add`}
                        {activeTab === "import" && "Import to quickly populate multiple sections"}
                    </div>
                    <Button variant="outline" onClick={onClose}>
                        Close
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default AddContentModal;