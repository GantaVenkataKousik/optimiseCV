import { FileText, Sparkles, Download } from "lucide-react";

const steps = [
  {
    number: "{1}",
    icon: FileText,
    title: "Choose Your Template",
    description: "Select from 30+ professionally designed, ATS-optimized templates tailored to your industry and career level.",
    color: "from-blue-100/80 to-blue-200/60",
    tabColor: "bg-blue-300"
  },
  {
    number: "{2}",
    icon: Sparkles,
    title: "Build with AI Assistance",
    description: "Import your existing CV or start fresh. Our AI suggests impactful content, quantifies achievements, and optimizes keywords.",
    color: "from-pink-100/80 to-pink-200/60",
    tabColor: "bg-pink-300"
  },
  {
    number: "{3}",
    icon: Download,
    title: "Export & Apply",
    description: "Download your polished CV in PDF or DOCX format—perfectly formatted and ready to help you land interviews.",
    color: "from-green-100/80 to-green-200/60",
    tabColor: "bg-green-300"
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 lg:py-32 bg-gradient-to-br from-orange-50/30 via-pink-50/20 to-purple-50/30 relative overflow-hidden">
      {/* Decorative gradient blobs matching testimonials */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-pink-200/40 to-orange-200/30 rounded-full blur-3xl opacity-70 animate-pulse" />
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-gradient-to-tr from-blue-200/40 to-purple-200/30 rounded-full blur-3xl opacity-70 animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-green-200/20 to-teal-200/20 rounded-full blur-3xl opacity-60" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading mb-4">
            Build Your CV in 3 Simple Steps
          </h2>
          <p className="text-lg text-muted-foreground">
            From zero to interview-ready in under 15 minutes
          </p>
        </div>

        {/* Steps Grid with Card Layout */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={step.number} className="relative group hover:-translate-y-2 transition-all duration-300">
              {/* 3D Folder Tab */}
              <div className={`absolute -top-4 left-8 w-24 h-8 ${step.tabColor} rounded-t-xl shadow-sm z-20`} />
              
              {/* Main Card */}
              <div className={`bg-gradient-to-br ${step.color} backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 hover:shadow-2xl transition-all h-full`}>
                {/* Step Number */}
                <div className="text-accent text-6xl font-heading font-bold mb-4 opacity-50">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-14 h-14 bg-white/60 backdrop-blur-sm rounded-xl flex items-center justify-center mb-6 shadow-sm">
                  <step.icon className="w-7 h-7 text-primary" strokeWidth={2} />
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="font-heading text-xl font-bold text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{step.description}</p>
                </div>

                {/* Decorative element */}
                <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
