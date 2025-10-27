import { CheckCircle2, Zap, Shield, FileCheck, TrendingUp, Globe } from "lucide-react";

const features = [
  {
    icon: CheckCircle2,
    title: "ATS-Optimized Templates",
    description: "Beat applicant tracking systems with templates engineered to pass automated resume screens and reach human recruiters.",
    color: "from-blue-100/80 to-blue-200/60",
    tabColor: "bg-blue-300"
  },
  {
    icon: Zap,
    title: "AI-Powered Content",
    description: "Get intelligent suggestions for bullet points, action verbs, and industry-specific keywords that make your experience shine.",
    color: "from-orange-100/80 to-orange-200/60",
    tabColor: "bg-orange-300"
  },
  {
    icon: TrendingUp,
    title: "Quantified Achievements",
    description: "Our AI helps you identify and highlight metrics that prove your impact—turning responsibilities into accomplishments.",
    color: "from-green-100/80 to-green-200/60",
    tabColor: "bg-green-300"
  },
  {
    icon: FileCheck,
    title: "Real-Time Formatting",
    description: "Watch your CV take shape with live preview. Perfect spacing, alignment, and typography—automatically handled.",
    color: "from-purple-100/80 to-purple-200/60",
    tabColor: "bg-purple-300"
  },
  {
    icon: Globe,
    title: "Universal Export Options",
    description: "Download in PDF, DOCX, or plain text formats. Compatible with every job application system and recruiter preference.",
    color: "from-cyan-100/80 to-cyan-200/60",
    tabColor: "bg-cyan-300"
  },
  {
    icon: Shield,
    title: "Privacy Guaranteed",
    description: "Your personal information stays completely private. We never sell, share, or access your data without permission.",
    color: "from-pink-100/80 to-pink-200/60",
    tabColor: "bg-pink-300"
  },
];

const Features = () => {
  return (
    <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
      {/* Enhanced Decorative elements with PDF motifs */}
      <div className="absolute top-0 right-20 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-purple-200/20 rounded-full blur-3xl opacity-60 animate-pulse" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-gradient-to-tr from-orange-200/30 to-pink-200/20 rounded-full blur-3xl opacity-60 animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
      
      {/* Floating PDF-like elements */}
      <div className="absolute top-40 left-10 w-16 h-20 bg-white/40 backdrop-blur-sm rounded-lg shadow-lg border border-white/60 animate-pdf-float" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-40 right-20 w-16 h-20 bg-white/40 backdrop-blur-sm rounded-lg shadow-lg border border-white/60 animate-pdf-float" style={{ animationDelay: '1.5s' }} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading mb-4">
            Features Built to Get You Hired
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to create a professional CV that stands out from the competition
          </p>
        </div>

        {/* Features Grid with Card Layout */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={feature.title} className="relative group hover:-translate-y-2 transition-all duration-300 animate-pdf-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
              {/* 3D Folder Tab with PDF accent */}
              <div className={`absolute -top-4 left-8 w-24 h-8 ${feature.tabColor} rounded-t-xl shadow-sm z-20 transition-all group-hover:h-10`} />
              
              {/* Main Card */}
              <div className={`bg-gradient-to-br ${feature.color} backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 hover:shadow-2xl transition-all h-full flex flex-col relative overflow-hidden`}>
                {/* Animated PDF stack effect on hover */}
                <div className="absolute top-2 right-2 w-8 h-10 bg-white/30 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity animate-pdf-stack" />
                
                {/* Icon */}
                <div className="w-14 h-14 bg-white/60 backdrop-blur-sm rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-primary" strokeWidth={2} />
                </div>
                
                {/* Content */}
                <div className="space-y-3 flex-grow">
                  <h3 className="font-heading text-lg font-bold text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{feature.description}</p>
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

export default Features;
