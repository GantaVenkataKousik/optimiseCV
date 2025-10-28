import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

interface SectionManagerProps {
  sections: {
    summary: boolean;
    work: boolean;
    education: boolean;
    skills: boolean;
  };
  onChange: (sections: any) => void;
}

const SectionManager = ({ sections, onChange }: SectionManagerProps) => {
  const toggleSection = (key: string) => {
    onChange({ ...sections, [key]: !sections[key] });
  };

  return (
    <Card className="p-6 bg-card/80 backdrop-blur-sm border border-border/50">
      <Label className="text-base font-semibold mb-4 block">Visible Sections</Label>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Professional Summary</p>
            <p className="text-xs text-muted-foreground">Brief overview of your career</p>
          </div>
          <Switch
            checked={sections.summary}
            onCheckedChange={() => toggleSection("summary")}
          />
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Work Experience</p>
            <p className="text-xs text-muted-foreground">Your employment history</p>
          </div>
          <Switch
            checked={sections.work}
            onCheckedChange={() => toggleSection("work")}
          />
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Education</p>
            <p className="text-xs text-muted-foreground">Your academic background</p>
          </div>
          <Switch
            checked={sections.education}
            onCheckedChange={() => toggleSection("education")}
          />
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Skills</p>
            <p className="text-xs text-muted-foreground">Your technical & soft skills</p>
          </div>
          <Switch
            checked={sections.skills}
            onCheckedChange={() => toggleSection("skills")}
          />
        </div>
      </div>
    </Card>
  );
};

export default SectionManager;
