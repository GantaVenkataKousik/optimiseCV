import { Button } from "@/components/ui/button";
import { ArrowRight, Star, CheckCircle2, TrendingUp, Users, Sparkles, Zap } from "lucide-react";
import heroProduct from "@/assets/hero-product.png";

const Hero = () => {
  return (
    <section className="pt-24 pb-20 lg:pt-32 lg:pb-32 bg-gradient-to-br from-background via-surface/50 to-accent/5 relative overflow-hidden">
      {/* Subtle gradient orbs */}
      <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Heading */}
        <div className="text-center max-w-5xl mx-auto mb-12 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 backdrop-blur-sm rounded-full border border-accent/20 mb-4">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold text-accent">AI-Powered CV Builder</span>
          </div>
          
          <h1 className="font-heading text-balance leading-tight px-4">
            Create a CV That Opens Doors to Your Dream Career
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Build professional, ATS-optimized CVs in minutes with AI-powered suggestions. 
            Join thousands of job seekers landing 38% more interviews.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="text-base font-semibold group px-8 h-12 shadow-lg hover:shadow-xl transition-all">
              Build My CV for Free
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-base font-semibold px-8 h-12 bg-background/60 backdrop-blur-sm hover:bg-background border-2"
            >
              Explore Templates
            </Button>
          </div>

          {/* Social Proof */}
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center pt-4">
            <div className="flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground text-lg">4.9/5</span> from 14,765+ reviews
            </p>
          </div>
        </div>

        {/* Modern Feature Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-16">
          {/* Card 1 - ATS Optimized */}
          <div className="group relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              {/* Icon with gradient background */}
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              
              {/* Content */}
              <h3 className="font-heading text-2xl font-bold mb-3 text-foreground">
                ATS-Friendly
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Pass automated resume screens with templates engineered for Applicant Tracking Systems
              </p>
              
              {/* Stats */}
              <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <span className="text-lg font-bold text-blue-600">98%</span>
                </div>
                <span className="text-sm text-muted-foreground">Pass Rate</span>
              </div>
            </div>
          </div>

          {/* Card 2 - AI-Powered (Center, Featured) */}
          <div className="group relative bg-gradient-to-br from-primary via-primary to-accent rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 lg:scale-105 overflow-hidden">
            {/* Animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              {/* Icon with white background */}
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="w-8 h-8 text-primary" strokeWidth={2.5} />
              </div>
              
              {/* Badge */}
              <div className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full mb-4">
                <Zap className="w-3 h-3 text-white" />
                <span className="text-xs font-semibold text-white">Most Popular</span>
              </div>
              
              {/* Content */}
              <h3 className="font-heading text-2xl font-bold mb-3 text-white">
                AI-Powered
              </h3>
              <p className="text-white/90 leading-relaxed mb-6">
                Get intelligent suggestions for content, keywords, and phrasing that make your experience shine
              </p>
              
              {/* Stats */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/20">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-white" />
                  <span className="text-lg font-bold text-white">14,765+</span>
                </div>
                <span className="text-sm text-white/90">Active Users</span>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/30 rounded-full blur-2xl" />
          </div>

          {/* Card 3 - Privacy First */}
          <div className="group relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              {/* Icon with gradient background */}
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              
              {/* Content */}
              <h3 className="font-heading text-2xl font-bold mb-3 text-foreground">
                Privacy First
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Your data stays yours. Bank-level encryption with zero third-party sharing
              </p>
              
              {/* Stats */}
              <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="text-lg font-bold text-green-600">100%</span>
                </div>
                <span className="text-sm text-muted-foreground">Secure</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Preview */}
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/50 bg-white/40 backdrop-blur-sm p-6">
            <img
              src={heroProduct}
              alt="OptimiseCV product interface"
              className="w-full h-auto rounded-2xl shadow-xl"
            />
            {/* Decorative gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Company Logos */}
        <div className="text-center mt-16">
          <p className="text-sm text-muted-foreground mb-6 font-medium">Trusted by candidates hired at:</p>
          <div className="flex flex-wrap items-center gap-8 lg:gap-12 justify-center opacity-50">
            <span className="font-semibold text-xl lg:text-2xl">Google</span>
            <span className="font-semibold text-xl lg:text-2xl">Microsoft</span>
            <span className="font-semibold text-xl lg:text-2xl">Apple</span>
            <span className="font-semibold text-xl lg:text-2xl">Amazon</span>
            <span className="font-semibold text-xl lg:text-2xl">Meta</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
