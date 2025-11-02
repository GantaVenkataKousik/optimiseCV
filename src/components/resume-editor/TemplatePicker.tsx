import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { resumeTemplates, getTemplatesByCategory } from "@/lib/templates";
import { ResumeTemplate } from "@/types/template";

interface TemplatePickerProps {
    selectedTemplate?: string;
    onSelectTemplate: (template: ResumeTemplate) => void;
    onClose: () => void;
}

const TemplatePicker = ({ selectedTemplate, onSelectTemplate, onClose }: TemplatePickerProps) => {
    const [activeCategory, setActiveCategory] = useState("all");

    const categories = [
        { id: "all", label: "All Templates", count: resumeTemplates.length },
        { id: "classic", label: "Classic", count: getTemplatesByCategory("classic").length },
        { id: "modern", label: "Modern", count: getTemplatesByCategory("modern").length },
        { id: "creative", label: "Creative", count: getTemplatesByCategory("creative").length },
        { id: "minimal", label: "Minimal", count: getTemplatesByCategory("minimal").length }
    ];

    const getTemplatesForCategory = (category: string) => {
        return category === "all" ? resumeTemplates : getTemplatesByCategory(category);
    };

    const handleTemplateSelect = (template: ResumeTemplate) => {
        onSelectTemplate(template);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
                <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Choose a Template</h2>
                        <p className="text-gray-600 mt-1">Get started with a template and then customize it easily 😊</p>
                    </div>
                    <Button variant="ghost" onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        ✕
                    </Button>
                </div>

                <div className="p-6">
                    <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
                        <TabsList className="grid grid-cols-5 w-full mb-6 bg-gray-100">
                            {categories.map((category) => (
                                <TabsTrigger
                                    key={category.id}
                                    value={category.id}
                                    className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm"
                                >
                                    {category.label}
                                    <Badge variant="secondary" className="text-xs">
                                        {category.count}
                                    </Badge>
                                </TabsTrigger>
                            ))}
                        </TabsList>

                        {categories.map((category) => (
                            <TabsContent key={category.id} value={category.id} className="mt-0">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[60vh] overflow-y-auto">
                                    {getTemplatesForCategory(category.id).map((template) => (
                                        <Card
                                            key={template.id}
                                            className={`cursor-pointer transition-all hover:shadow-lg hover:scale-105 ${selectedTemplate === template.id
                                                    ? "ring-2 ring-blue-500 shadow-lg"
                                                    : "hover:ring-2 hover:ring-blue-200"
                                                }`}
                                            onClick={() => handleTemplateSelect(template)}
                                        >
                                            <CardContent className="p-0">
                                                <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg flex items-center justify-center relative overflow-hidden">
                                                    {/* Template Preview Placeholder */}
                                                    <div
                                                        className="w-full h-full flex flex-col p-4"
                                                        style={{ backgroundColor: template.colorScheme.background }}
                                                    >
                                                        {/* Header Preview */}
                                                        <div className={`${template.layout.headerPosition === "top"
                                                                ? "w-full text-center"
                                                                : "w-full text-left"
                                                            } mb-4`}>
                                                            <div
                                                                className="h-3 rounded mb-2"
                                                                style={{ backgroundColor: template.colorScheme.primary, width: "60%" }}
                                                            />
                                                            <div
                                                                className="h-2 rounded"
                                                                style={{ backgroundColor: template.colorScheme.secondary, width: "40%" }}
                                                            />
                                                        </div>

                                                        {/* Content Preview */}
                                                        <div className={`flex-1 ${template.layout.columns === "two" ? "grid grid-cols-2 gap-4" : "space-y-3"
                                                            }`}>
                                                            {template.layout.columns === "two" ? (
                                                                <>
                                                                    <div className="space-y-2">
                                                                        <div className="h-1.5 bg-gray-300 rounded w-3/4" />
                                                                        <div className="h-1 bg-gray-200 rounded w-full" />
                                                                        <div className="h-1 bg-gray-200 rounded w-2/3" />
                                                                    </div>
                                                                    <div className="space-y-2">
                                                                        <div className="h-1.5 bg-gray-300 rounded w-4/5" />
                                                                        <div className="h-1 bg-gray-200 rounded w-full" />
                                                                        <div className="h-1 bg-gray-200 rounded w-3/4" />
                                                                    </div>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <div className="h-1.5 bg-gray-300 rounded w-1/2" />
                                                                    <div className="h-1 bg-gray-200 rounded w-full" />
                                                                    <div className="h-1 bg-gray-200 rounded w-4/5" />
                                                                    <div className="h-1.5 bg-gray-300 rounded w-2/3 mt-4" />
                                                                    <div className="h-1 bg-gray-200 rounded w-full" />
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {selectedTemplate === template.id && (
                                                        <div className="absolute inset-0 bg-blue-500/10 flex items-center justify-center">
                                                            <div className="bg-blue-500 text-white p-2 rounded-full">
                                                                ✓
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="p-4">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <h3 className="font-semibold text-gray-900">{template.name}</h3>
                                                        <Badge
                                                            variant="outline"
                                                            className="text-xs capitalize"
                                                            style={{
                                                                borderColor: template.colorScheme.primary,
                                                                color: template.colorScheme.primary
                                                            }}
                                                        >
                                                            {template.category}
                                                        </Badge>
                                                    </div>
                                                    <p className="text-sm text-gray-600 leading-relaxed">
                                                        {template.description}
                                                    </p>
                                                    <div className="mt-3 flex items-center gap-2">
                                                        <span className="text-xs text-gray-500">
                                                            {template.layout.columns === "one"
                                                                ? "Single Column"
                                                                : template.layout.columns === "two"
                                                                    ? "Two Columns"
                                                                    : "Mixed Layout"
                                                            }
                                                        </span>
                                                        <span className="text-xs text-gray-400">•</span>
                                                        <span className="text-xs text-gray-500 capitalize">
                                                            {template.layout.headerPosition} Header
                                                        </span>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            </TabsContent>
                        ))}
                    </Tabs>
                </div>

                <div className="p-6 border-t border-gray-200 flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                        {getTemplatesForCategory(activeCategory).length} templates available
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button
                            onClick={onClose}
                            disabled={!selectedTemplate}
                            className="bg-blue-600 hover:bg-blue-700"
                        >
                            Continue with Selected Template
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TemplatePicker;