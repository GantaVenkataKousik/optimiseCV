import { FileText, Sparkles, Download } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: FileText,
    title: "Choose Your Template",
    description: "Pick from 30+ ATS-optimized templates tailored to your industry and role.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Import or Build with AI",
    description: "Paste your experience or upload an old resume—our AI suggests improvements instantly.",
  },
  {
    number: "03",
    icon: Download,
    title: "Export & Apply",
    description: "Download as PDF or DOCX, perfectly formatted and ready to land interviews.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading mb-4">
            Build Your Resume in 3 Simple Steps
          </h2>
          <p className="text-lg text-muted-foreground">
            From zero to interview-ready in under 15 minutes
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector Line - Desktop Only */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-full h-0.5 bg-border -z-10" />
              )}

              <div className="text-center space-y-4">
                {/* Icon Circle */}
                <div className="relative inline-block">
                  <div className="w-32 h-32 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                    <step.icon className="w-14 h-14 text-primary" strokeWidth={1.5} />
                  </div>
                  <div className="absolute -top-2 -right-2 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-heading font-bold text-sm">
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="font-heading text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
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
