import { Skill } from "@/types/resume";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, X } from "lucide-react";
import { useState } from "react";

interface SkillsEditorProps {
  skills: Skill[];
  onChange: (skills: Skill[]) => void;
}

const SkillsEditor = ({ skills, onChange }: SkillsEditorProps) => {
  const [newKeyword, setNewKeyword] = useState<{ [key: string]: string }>({});

  const addSkill = () => {
    onChange([
      ...skills,
      {
        id: Date.now().toString(),
        name: "",
        keywords: [],
      },
    ]);
  };

  const updateSkill = (index: number, field: keyof Skill, value: any) => {
    const updated = [...skills];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeSkill = (index: number) => {
    onChange(skills.filter((_, i) => i !== index));
  };

  const addKeyword = (skillIndex: number) => {
    const keyword = newKeyword[skillIndex]?.trim();
    if (!keyword) return;

    const updated = [...skills];
    updated[skillIndex].keywords = [...updated[skillIndex].keywords, keyword];
    onChange(updated);
    setNewKeyword({ ...newKeyword, [skillIndex]: "" });
  };

  const removeKeyword = (skillIndex: number, keywordIndex: number) => {
    const updated = [...skills];
    updated[skillIndex].keywords = updated[skillIndex].keywords.filter((_, i) => i !== keywordIndex);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Skills</h3>
        <Button onClick={addSkill} size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Skill Category
        </Button>
      </div>

      {skills.map((skill, index) => (
        <Card key={skill.id}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Skill Category {index + 1}</CardTitle>
            <Button variant="destructive" size="sm" onClick={() => removeSkill(index)}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Category Name *</Label>
              <Input
                value={skill.name}
                onChange={(e) => updateSkill(index, "name", e.target.value)}
                placeholder="e.g., Programming Languages, Tools, Soft Skills"
              />
            </div>

            <div>
              <Label>Skills</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={newKeyword[index] || ""}
                  onChange={(e) => setNewKeyword({ ...newKeyword, [index]: e.target.value })}
                  placeholder="Add a skill and press Enter"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addKeyword(index);
                    }
                  }}
                />
                <Button onClick={() => addKeyword(index)} size="sm">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {skill.keywords.map((keyword, kIndex) => (
                  <Badge key={kIndex} variant="secondary" className="gap-1">
                    {keyword}
                    <button
                      onClick={() => removeKeyword(index, kIndex)}
                      className="ml-1 hover:text-destructive"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {skills.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center text-muted-foreground">
            <p>No skills added yet.</p>
            <Button onClick={addSkill} className="mt-4">
              <Plus className="w-4 h-4 mr-2" />
              Add Skills
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SkillsEditor;
