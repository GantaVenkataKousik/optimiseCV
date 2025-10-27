import { CheckCircle2, Zap, Shield, FileCheck, TrendingUp, Globe } from "lucide-react";
import featuresVisual from "@/assets/features-visual.png";

const features = [
  {
    icon: CheckCircle2,
    title: "ATS-Optimized Templates",
    description: "Beat applicant tracking systems with templates engineered to pass automated resume screens and reach human recruiters.",
  },
  {
    icon: Zap,
    title: "AI-Powered Content",
    description: "Get intelligent suggestions for bullet points, action verbs, and industry-specific keywords that make your experience shine.",
  },
  {
    icon: TrendingUp,
    title: "Quantified Achievements",
    description: "Our AI helps you identify and highlight metrics that prove your impact—turning responsibilities into accomplishments.",
  },
  {
    icon: FileCheck,
    title: "Real-Time Formatting",
    description: "Watch your resume take shape with live preview. Perfect spacing, alignment, and typography—automatically handled.",
  },
  {
    icon: Globe,
    title: "Universal Export Options",
    description: "Download in PDF, DOCX, or plain text formats. Compatible with every job application system and recruiter preference.",
  },
  {
    icon: Shield,
    title: "Privacy Guaranteed",
    description: "Your personal information stays completely private. We never sell, share, or access your data without permission.",
  },
];

const Features = () => {
  return (
    <section className="py-16 lg:py-24 bg-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading mb-4">
            Features Built to Get You Hired
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to create a professional resume that stands out from the competition
          </p>
        </div>

        {/* Hero Visual */}
        <div className="mb-16 max-w-5xl mx-auto">
          <img 
            src={featuresVisual} 
            alt="OptimiseCV features overview" 
            className="w-full h-auto rounded-xl shadow-lg"
          />
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature) => (
            <div key={feature.title} className="bg-card rounded-xl p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 duration-300">
              <div className="space-y-4">
                {/* Icon with gradient background */}
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center shadow-sm">
                  <feature.icon className="w-7 h-7 text-white" strokeWidth={2} />
                </div>
                
                {/* Content */}
                <div className="space-y-2">
                  <h3 className="font-heading text-lg font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
