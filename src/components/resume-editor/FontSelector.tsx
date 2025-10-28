import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

interface FontOption {
  name: string;
  family: string;
}

interface FontSelectorProps {
  selectedFont: string;
  onChange: (font: string) => void;
}

const fonts: FontOption[] = [
  { name: "Roboto (Classic)", family: "Roboto" },
  { name: "Open Sans (Professional)", family: "Open Sans" },
  { name: "Lato (Modern)", family: "Lato" },
  { name: "Poppins (Clean)", family: "Poppins" },
  { name: "Montserrat (Bold)", family: "Montserrat" },
];

const FontSelector = ({ selectedFont, onChange }: FontSelectorProps) => {
  return (
    <Card className="p-6 bg-card/80 backdrop-blur-sm border border-border/50">
      <Label className="text-base font-semibold mb-4 block">Resume Font</Label>
      <div className="space-y-2">
        {fonts.map((font) => (
          <button
            key={font.family}
            onClick={() => onChange(font.family)}
            className={`w-full p-3 rounded-lg border-2 transition-all hover:scale-[1.02] text-left ${
              selectedFont === font.family
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/50"
            }`}
            style={{ fontFamily: font.family }}
          >
            <p className="font-medium">{font.name}</p>
            <p className="text-sm text-muted-foreground mt-1">
              The quick brown fox jumps over the lazy dog
            </p>
          </button>
        ))}
      </div>
    </Card>
  );
};

export default FontSelector;
export { fonts };
