import { FileText, Sparkles, Download } from "lucide-react";
import howItWorksVisual from "@/assets/how-it-works-visual.png";

const steps = [
  {
    number: "01",
    icon: FileText,
    title: "Choose Your Template",
    description: "Select from 30+ professionally designed, ATS-optimized templates tailored to your industry and career level.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Build with AI Assistance",
    description: "Import your existing resume or start fresh. Our AI suggests impactful content, quantifies achievements, and optimizes keywords.",
  },
  {
    number: "03",
    icon: Download,
    title: "Export & Apply",
    description: "Download your polished resume in PDF or DOCX format—perfectly formatted and ready to help you land interviews.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-gradient-to-b from-background to-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading mb-4">
            Build Your Resume in 3 Simple Steps
          </h2>
          <p className="text-lg text-muted-foreground">
            From zero to interview-ready in under 15 minutes
          </p>
        </div>

        {/* Visual Illustration */}
        <div className="mb-16 max-w-5xl mx-auto">
          <img 
            src={howItWorksVisual} 
            alt="How OptimiseCV works - three simple steps" 
            className="w-full h-auto rounded-xl shadow-lg"
          />
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={step.number} className="relative bg-card rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              {/* Step Number Badge */}
              <div className="absolute -top-4 left-8 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-heading font-bold text-lg shadow-lg">
                {step.number}
              </div>

              <div className="space-y-4 pt-4">
                {/* Icon */}
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-accent" strokeWidth={1.5} />
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="font-heading text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
