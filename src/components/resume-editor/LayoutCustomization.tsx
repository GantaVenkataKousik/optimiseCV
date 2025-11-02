import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { LayoutSettings } from "@/types/template";
import { RotateCcw } from "lucide-react";

interface LayoutCustomizationProps {
    settings: LayoutSettings;
    onChange: (settings: LayoutSettings) => void;
}

const LayoutCustomization = ({ settings, onChange }: LayoutCustomizationProps) => {
    const [columnRatio, setColumnRatio] = useState([settings.columnRatio.left]);

    const handleColumnsChange = (columns: "one" | "two" | "mixed") => {
        const newSettings = { ...settings, columns };

        // Reset column ratio for single column
        if (columns === "one") {
            newSettings.columnRatio = { left: 100, right: 0 };
            setColumnRatio([100]);
        } else {
            newSettings.columnRatio = { left: 40, right: 60 };
            setColumnRatio([40]);
        }

        onChange(newSettings);
    };

    const handleHeaderPositionChange = (headerPosition: "top" | "left" | "right") => {
        onChange({ ...settings, headerPosition });
    };

    const handleColumnRatioChange = (values: number[]) => {
        const leftRatio = values[0];
        const rightRatio = 100 - leftRatio;

        setColumnRatio(values);
        onChange({
            ...settings,
            columnRatio: { left: leftRatio, right: rightRatio }
        });
    };

    const handleLanguageChange = (language: string) => {
        onChange({ ...settings, language });
    };

    const handleDateFormatChange = (dateFormat: string) => {
        onChange({ ...settings, dateFormat });
    };

    const handlePageFormatChange = (pageFormat: "A4" | "Letter") => {
        onChange({ ...settings, pageFormat });
    };

    const resetToDefaults = () => {
        const defaultSettings: LayoutSettings = {
            columns: "two",
            headerPosition: "top",
            columnRatio: { left: 40, right: 60 },
            pageFormat: "A4",
            language: "English (UK)",
            dateFormat: "DD/MM/YYYY"
        };
        setColumnRatio([40]);
        onChange(defaultSettings);
    };

    return (
        <div className="space-y-6">
            {/* Language & Region */}
            <Card>
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Language & Region</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">Language</label>
                            <Select value={settings.language} onValueChange={handleLanguageChange}>
                                <SelectTrigger className="h-9">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="English (UK)">English (UK)</SelectItem>
                                    <SelectItem value="English (US)">English (US)</SelectItem>
                                    <SelectItem value="Spanish">Spanish</SelectItem>
                                    <SelectItem value="French">French</SelectItem>
                                    <SelectItem value="German">German</SelectItem>
                                    <SelectItem value="Portuguese">Portuguese</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">Date Format</label>
                            <Select value={settings.dateFormat} onValueChange={handleDateFormatChange}>
                                <SelectTrigger className="h-9">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                                    <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                                    <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                                    <SelectItem value="Month YYYY">Month YYYY</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">Page Format</label>
                            <Select value={settings.pageFormat} onValueChange={handlePageFormatChange}>
                                <SelectTrigger className="h-9">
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

            {/* Layout */}
            <Card>
                <CardHeader className="pb-3 flex flex-row items-center justify-between">
                    <CardTitle className="text-lg">Layout</CardTitle>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={resetToDefaults}
                        className="text-xs h-8"
                    >
                        <RotateCcw className="w-3 h-3 mr-1" />
                        Reset
                    </Button>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Columns */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-3 block">Columns</label>
                        <div className="grid grid-cols-3 gap-3">
                            {[
                                { value: "one", label: "One", icon: "▬" },
                                { value: "two", label: "Two", icon: "⬜⬜" },
                                { value: "mixed", label: "Mixed", icon: "▬⬜" }
                            ].map((option) => (
                                <Button
                                    key={option.value}
                                    variant={settings.columns === option.value ? "default" : "outline"}
                                    onClick={() => handleColumnsChange(option.value as any)}
                                    className="flex flex-col items-center p-4 h-auto"
                                >
                                    <div className="text-lg mb-1">{option.icon}</div>
                                    <span className="text-xs">{option.label}</span>
                                </Button>
                            ))}
                        </div>
                    </div>

                    <Separator />

                    {/* Header Position */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-3 block">Header Position</label>
                        <div className="grid grid-cols-3 gap-3">
                            {[
                                { value: "top", label: "Top", icon: "⬜\n▬▬" },
                                { value: "left", label: "Left", icon: "⬜▬\n⬜▬" },
                                { value: "right", label: "Right", icon: "▬⬜\n▬⬜" }
                            ].map((option) => (
                                <Button
                                    key={option.value}
                                    variant={settings.headerPosition === option.value ? "default" : "outline"}
                                    onClick={() => handleHeaderPositionChange(option.value as any)}
                                    className="flex flex-col items-center p-4 h-auto whitespace-pre-line"
                                >
                                    <div className="text-xs mb-1 leading-tight">{option.icon}</div>
                                    <span className="text-xs">{option.label}</span>
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* Column Width - Only show for two/mixed column layouts */}
                    {(settings.columns === "two" || settings.columns === "mixed") && (
                        <>
                            <Separator />
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <label className="text-sm font-medium text-gray-700">Column Width</label>
                                    <div className="flex gap-2 text-xs text-gray-600">
                                        <Badge variant="outline">Left {settings.columnRatio.left}%</Badge>
                                        <Badge variant="outline">Right {settings.columnRatio.right}%</Badge>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <Slider
                                        value={columnRatio}
                                        onValueChange={handleColumnRatioChange}
                                        max={70}
                                        min={30}
                                        step={5}
                                        className="w-full"
                                    />

                                    <div className="flex justify-between text-xs text-gray-500">
                                        <span>30%</span>
                                        <span>50%</span>
                                        <span>70%</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2 mt-4">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleColumnRatioChange([35])}
                                        className="text-xs h-8"
                                    >
                                        35/65
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleColumnRatioChange([40])}
                                        className="text-xs h-8"
                                    >
                                        40/60
                                    </Button>
                                </div>
                            </div>
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default LayoutCustomization;