import { Basics } from "@/types/resume";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface BasicsEditorProps {
  basics: Basics;
  onChange: (basics: Basics) => void;
}

const BasicsEditor = ({ basics, onChange }: BasicsEditorProps) => {
  const updateField = (field: keyof Basics, value: any) => {
    onChange({ ...basics, [field]: value });
  };

  const updateLocation = (field: keyof Basics["location"], value: string) => {
    onChange({
      ...basics,
      location: { ...basics.location, [field]: value },
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              value={basics.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="John Doe"
            />
          </div>
          <div>
            <Label htmlFor="label">Job Title *</Label>
            <Input
              id="label"
              value={basics.label}
              onChange={(e) => updateField("label", e.target.value)}
              placeholder="Software Engineer"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={basics.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="john@example.com"
            />
          </div>
          <div>
            <Label htmlFor="phone">Phone *</Label>
            <Input
              id="phone"
              type="tel"
              value={basics.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="+1 234 567 8900"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              value={basics.location.city}
              onChange={(e) => updateLocation("city", e.target.value)}
              placeholder="San Francisco"
            />
          </div>
          <div>
            <Label htmlFor="country">Country Code</Label>
            <Input
              id="country"
              value={basics.location.countryCode}
              onChange={(e) => updateLocation("countryCode", e.target.value)}
              placeholder="US"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="url">Website / Portfolio</Label>
          <Input
            id="url"
            type="url"
            value={basics.url || ""}
            onChange={(e) => updateField("url", e.target.value)}
            placeholder="https://yoursite.com"
          />
        </div>

        <div>
          <Label htmlFor="summary">Professional Summary *</Label>
          <Textarea
            id="summary"
            value={basics.summary}
            onChange={(e) => updateField("summary", e.target.value)}
            placeholder="Write a compelling 2-3 sentence summary highlighting your key skills and experience..."
            rows={4}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default BasicsEditor;
