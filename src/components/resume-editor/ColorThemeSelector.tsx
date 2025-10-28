import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

interface ColorTheme {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
}

interface ColorThemeSelectorProps {
  selectedTheme: string;
  onChange: (theme: string) => void;
}

const themes: ColorTheme[] = [
  { name: "Classic Black", primary: "#000000", secondary: "#333333", accent: "#666666" },
  { name: "Professional Blue", primary: "#1e40af", secondary: "#3b82f6", accent: "#60a5fa" },
  { name: "Modern Green", primary: "#065f46", secondary: "#059669", accent: "#10b981" },
  { name: "Executive Purple", primary: "#6b21a8", secondary: "#9333ea", accent: "#a855f7" },
  { name: "Corporate Teal", primary: "#115e59", secondary: "#0d9488", accent: "#14b8a6" },
];

const ColorThemeSelector = ({ selectedTheme, onChange }: ColorThemeSelectorProps) => {
  return (
    <Card className="p-6 bg-card/80 backdrop-blur-sm border border-border/50">
      <Label className="text-base font-semibold mb-4 block">Color Theme</Label>
      <div className="grid grid-cols-2 gap-3">
        {themes.map((theme) => (
          <button
            key={theme.name}
            onClick={() => onChange(theme.name)}
            className={`p-3 rounded-lg border-2 transition-all hover:scale-105 ${
              selectedTheme === theme.name
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/50"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-6 h-6 rounded-full"
                style={{ backgroundColor: theme.primary }}
              />
              <div
                className="w-6 h-6 rounded-full"
                style={{ backgroundColor: theme.secondary }}
              />
              <div
                className="w-6 h-6 rounded-full"
                style={{ backgroundColor: theme.accent }}
              />
            </div>
            <p className="text-xs font-medium text-left">{theme.name}</p>
          </button>
        ))}
      </div>
    </Card>
  );
};

export default ColorThemeSelector;
export { themes };
