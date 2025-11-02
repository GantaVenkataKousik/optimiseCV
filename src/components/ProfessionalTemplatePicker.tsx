import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
    PROFESSIONAL_TEMPLATES,
    ProfessionalTemplate,
    getTemplatesByCategory
} from '@/lib/professional-templates';
import {
    Palette,
    Layout,
    Sparkles,
    Crown,
    Briefcase,
    GraduationCap,
    Zap,
    Eye,
    Check
} from 'lucide-react';

interface ProfessionalTemplatePickerProps {
    selectedTemplateId?: string;
    onSelectTemplate: (templateId: string) => void;
    onClose: () => void;
    isOpen: boolean;
}

const categoryIcons = {
    modern: <Sparkles className="w-4 h-4" />,
    professional: <Briefcase className="w-4 h-4" />,
    creative: <Palette className="w-4 h-4" />,
    executive: <Crown className="w-4 h-4" />,
    academic: <GraduationCap className="w-4 h-4" />,
    classic: <Layout className="w-4 h-4" />
};

const ProfessionalTemplatePicker: React.FC<ProfessionalTemplatePickerProps> = ({
    selectedTemplateId,
    onSelectTemplate,
    onClose,
    isOpen
}) => {
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [previewTemplate, setPreviewTemplate] = useState<ProfessionalTemplate | null>(null);

    const categories = [
        { id: 'all', label: 'All Templates', icon: <Layout className="w-4 h-4" /> },
        { id: 'modern', label: 'Modern', icon: <Sparkles className="w-4 h-4" /> },
        { id: 'professional', label: 'Professional', icon: <Briefcase className="w-4 h-4" /> },
        { id: 'executive', label: 'Executive', icon: <Crown className="w-4 h-4" /> },
        { id: 'creative', label: 'Creative', icon: <Palette className="w-4 h-4" /> },
        { id: 'academic', label: 'Academic', icon: <GraduationCap className="w-4 h-4" /> }
    ];

    const filteredTemplates = getTemplatesByCategory(selectedCategory);

    const handleSelectTemplate = (templateId: string) => {
        onSelectTemplate(templateId);
        onClose();
    };

    const renderTemplatePreview = (template: ProfessionalTemplate) => (
        <div
            className="w-full h-48 rounded-lg p-4 relative overflow-hidden transition-all duration-300"
            style={{
                background: template.colors.background,
                border: `1px solid ${template.colors.secondary}20`
            }}
        >
            {/* Template Layout Preview */}
            {template.layout === 'sidebar-left' && (
                <div className="flex h-full gap-2">
                    <div
                        className="w-1/3 rounded"
                        style={{ background: template.colors.sidebarBg || template.colors.primary + '10' }}
                    >
                        <div className="p-2 space-y-2">
                            <div
                                className="h-3 rounded"
                                style={{ background: template.colors.primary }}
                            />
                            <div
                                className="h-1 rounded w-3/4"
                                style={{ background: template.colors.secondary + '40' }}
                            />
                            <div
                                className="h-1 rounded w-1/2"
                                style={{ background: template.colors.secondary + '40' }}
                            />
                            <div className="space-y-1 mt-3">
                                {[1, 2, 3].map(i => (
                                    <div
                                        key={i}
                                        className="h-1 rounded"
                                        style={{ background: template.colors.accent + '60' }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 p-2 space-y-2">
                        <div
                            className="h-2 rounded w-2/3"
                            style={{ background: template.colors.primary }}
                        />
                        <div
                            className="h-1 rounded w-full"
                            style={{ background: template.colors.text + '30' }}
                        />
                        <div
                            className="h-1 rounded w-4/5"
                            style={{ background: template.colors.text + '30' }}
                        />
                        <div className="space-y-1 mt-3">
                            {[1, 2, 3, 4].map(i => (
                                <div
                                    key={i}
                                    className="h-1 rounded w-full"
                                    style={{ background: template.colors.text + '20' }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {template.layout === 'sidebar-right' && (
                <div className="flex h-full gap-2">
                    <div className="flex-1 p-2 space-y-2">
                        <div
                            className="h-2 rounded w-2/3"
                            style={{ background: template.colors.primary }}
                        />
                        <div
                            className="h-1 rounded w-full"
                            style={{ background: template.colors.text + '30' }}
                        />
                        <div
                            className="h-1 rounded w-4/5"
                            style={{ background: template.colors.text + '30' }}
                        />
                        <div className="space-y-1 mt-3">
                            {[1, 2, 3, 4].map(i => (
                                <div
                                    key={i}
                                    className="h-1 rounded w-full"
                                    style={{ background: template.colors.text + '20' }}
                                />
                            ))}
                        </div>
                    </div>
                    <div
                        className="w-1/3 rounded"
                        style={{ background: template.colors.sidebarBg || template.colors.primary + '10' }}
                    >
                        <div className="p-2 space-y-2">
                            <div
                                className="h-3 rounded"
                                style={{ background: template.colors.primary }}
                            />
                            <div
                                className="h-1 rounded w-3/4"
                                style={{ background: template.colors.secondary + '40' }}
                            />
                            <div
                                className="h-1 rounded w-1/2"
                                style={{ background: template.colors.secondary + '40' }}
                            />
                            <div className="space-y-1 mt-3">
                                {[1, 2, 3].map(i => (
                                    <div
                                        key={i}
                                        className="h-1 rounded"
                                        style={{ background: template.colors.accent + '60' }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {(template.layout === 'single-column' || template.layout === 'two-column') && (
                <div className="h-full p-2 space-y-2">
                    <div
                        className="h-4 rounded w-1/2 mx-auto"
                        style={{ background: template.colors.primary }}
                    />
                    <div
                        className="h-1 rounded w-1/3 mx-auto"
                        style={{ background: template.colors.secondary + '60' }}
                    />
                    <div className="pt-2 space-y-1">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div
                                key={i}
                                className="h-1 rounded"
                                style={{
                                    background: template.colors.text + '20',
                                    width: `${Math.random() * 40 + 60}%`
                                }}
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* Selected indicator */}
            {selectedTemplateId === template.id && (
                <div className="absolute top-2 right-2">
                    <div
                        className="w-6 h-6 rounded-full flex items-center justify-center"
                        style={{ background: template.colors.primary }}
                    >
                        <Check className="w-4 h-4 text-white" />
                    </div>
                </div>
            )}
        </div>
    );

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden">
                <DialogHeader className="pb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10">
                            <Zap className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                            <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                Choose Your Template
                            </DialogTitle>
                            <p className="text-muted-foreground mt-1">
                                Select a professional template that matches your style and industry
                            </p>
                        </div>
                    </div>
                </DialogHeader>

                <div className="flex gap-6 h-[600px]">
                    {/* Category Sidebar */}
                    <div className="w-64 space-y-2">
                        <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground mb-4">
                            Categories
                        </h3>
                        {categories.map((category) => (
                            <Button
                                key={category.id}
                                variant={selectedCategory === category.id ? "default" : "ghost"}
                                className={`w-full justify-start gap-3 transition-all duration-200 ${selectedCategory === category.id
                                        ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg"
                                        : "hover:bg-primary/5"
                                    }`}
                                onClick={() => setSelectedCategory(category.id)}
                            >
                                {category.icon}
                                {category.label}
                                <Badge
                                    variant="outline"
                                    className="ml-auto"
                                >
                                    {getTemplatesByCategory(category.id).length}
                                </Badge>
                            </Button>
                        ))}
                    </div>

                    {/* Templates Grid */}
                    <div className="flex-1 overflow-y-auto">
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 p-1">
                            {filteredTemplates.map((template) => (
                                <Card
                                    key={template.id}
                                    className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] group ${selectedTemplateId === template.id
                                            ? 'ring-2 ring-primary shadow-lg'
                                            : 'hover:ring-1 hover:ring-primary/30'
                                        }`}
                                    onClick={() => handleSelectTemplate(template.id)}
                                >
                                    <CardContent className="p-4">
                                        <div className="space-y-3">
                                            {renderTemplatePreview(template)}

                                            <div className="space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <h4 className="font-semibold text-sm">{template.name}</h4>
                                                    <Badge
                                                        variant="secondary"
                                                        className="text-xs"
                                                    >
                                                        {categoryIcons[template.category]}
                                                        <span className="ml-1 capitalize">{template.category}</span>
                                                    </Badge>
                                                </div>

                                                <p className="text-xs text-muted-foreground leading-relaxed">
                                                    {template.preview}
                                                </p>

                                                <div className="flex items-center gap-2 pt-2">
                                                    <div className="flex gap-1">
                                                        <div
                                                            className="w-3 h-3 rounded-full"
                                                            style={{ background: template.colors.primary }}
                                                        />
                                                        <div
                                                            className="w-3 h-3 rounded-full"
                                                            style={{ background: template.colors.accent }}
                                                        />
                                                        <div
                                                            className="w-3 h-3 rounded-full"
                                                            style={{ background: template.colors.secondary }}
                                                        />
                                                    </div>
                                                    <span className="text-xs text-muted-foreground ml-auto">
                                                        {template.layout.replace('-', ' ')}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex justify-between items-center pt-6 border-t">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Eye className="w-4 h-4" />
                        <span>Click any template to apply it instantly</span>
                    </div>
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default ProfessionalTemplatePicker;