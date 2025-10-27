import { Work } from "@/types/resume";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, GripVertical } from "lucide-react";

interface WorkEditorProps {
  work: Work[];
  onChange: (work: Work[]) => void;
}

const WorkEditor = ({ work, onChange }: WorkEditorProps) => {
  const addWork = () => {
    onChange([
      ...work,
      {
        id: Date.now().toString(),
        company: "",
        position: "",
        startDate: "",
        endDate: "",
        summary: "",
        highlights: [""],
      },
    ]);
  };

  const updateWork = (index: number, field: keyof Work, value: any) => {
    const updated = [...work];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeWork = (index: number) => {
    onChange(work.filter((_, i) => i !== index));
  };

  const updateHighlight = (workIndex: number, highlightIndex: number, value: string) => {
    const updated = [...work];
    const highlights = [...updated[workIndex].highlights];
    highlights[highlightIndex] = value;
    updated[workIndex] = { ...updated[workIndex], highlights };
    onChange(updated);
  };

  const addHighlight = (workIndex: number) => {
    const updated = [...work];
    updated[workIndex].highlights.push("");
    onChange(updated);
  };

  const removeHighlight = (workIndex: number, highlightIndex: number) => {
    const updated = [...work];
    updated[workIndex].highlights = updated[workIndex].highlights.filter((_, i) => i !== highlightIndex);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Work Experience</h3>
        <Button onClick={addWork} size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Position
        </Button>
      </div>

      {work.map((job, index) => (
        <Card key={job.id}>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <GripVertical className="w-4 h-4 text-muted-foreground" />
              <CardTitle className="text-base">Position {index + 1}</CardTitle>
            </div>
            <Button variant="destructive" size="sm" onClick={() => removeWork(index)}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Company *</Label>
                <Input
                  value={job.company}
                  onChange={(e) => updateWork(index, "company", e.target.value)}
                  placeholder="Company Name"
                />
              </div>
              <div>
                <Label>Position *</Label>
                <Input
                  value={job.position}
                  onChange={(e) => updateWork(index, "position", e.target.value)}
                  placeholder="Job Title"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Start Date</Label>
                <Input
                  type="month"
                  value={job.startDate}
                  onChange={(e) => updateWork(index, "startDate", e.target.value)}
                />
              </div>
              <div>
                <Label>End Date (or "Present")</Label>
                <Input
                  type="month"
                  value={job.endDate}
                  onChange={(e) => updateWork(index, "endDate", e.target.value)}
                  placeholder="Present"
                />
              </div>
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                value={job.summary}
                onChange={(e) => updateWork(index, "summary", e.target.value)}
                placeholder="Brief description of your role..."
                rows={2}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Key Achievements (use action verbs & quantify results)</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => addHighlight(index)}
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Add
                </Button>
              </div>
              {job.highlights.map((highlight, hIndex) => (
                <div key={hIndex} className="flex gap-2 mb-2">
                  <Input
                    value={highlight}
                    onChange={(e) => updateHighlight(index, hIndex, e.target.value)}
                    placeholder="Led team of 5 to increase revenue by 30%"
                  />
                  {job.highlights.length > 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeHighlight(index, hIndex)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {work.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center text-muted-foreground">
            <p>No work experience added yet.</p>
            <Button onClick={addWork} className="mt-4">
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Position
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default WorkEditor;
