import { CheckCircle2, Zap, Shield, FileCheck, TrendingUp, Globe } from "lucide-react";

const features = [
  {
    icon: CheckCircle2,
    title: "ATS-Optimized",
    description: "Pass automated resume screens with templates engineered for Applicant Tracking Systems.",
  },
  {
    icon: Zap,
    title: "AI-Powered Suggestions",
    description: "Get role-specific bullet points, keywords, and phrasing that highlight your achievements.",
  },
  {
    icon: TrendingUp,
    title: "Impact-Driven Content",
    description: "Automatically suggests metrics and action verbs to quantify your accomplishments.",
  },
  {
    icon: FileCheck,
    title: "Live Formatting",
    description: "See changes in real-time with a visual editor that ensures perfect layout every time.",
  },
  {
    icon: Globe,
    title: "Multiple Formats",
    description: "Export to PDF, DOCX, or TXT—compatible with any application system or portal.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your data stays yours. We never share your information with third parties or recruiters.",
  },
];

const Features = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading mb-4">
            Features Built to Get You Hired
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to create a professional resume that stands out
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature) => (
            <div key={feature.title} className="space-y-4">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center">
                <feature.icon className="w-7 h-7 text-primary" strokeWidth={2} />
              </div>
              <div className="space-y-2">
                <h3 className="font-heading text-lg font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
