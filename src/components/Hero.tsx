import { Button } from "@/components/ui/button";
import { ArrowRight, Star, CheckCircle2, TrendingUp, Users } from "lucide-react";
import heroProduct from "@/assets/hero-product.png";

const Hero = () => {
  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-br from-accent/20 via-background to-primary/10 relative overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/30 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-8">
          {/* Main Heading */}
          <div className="space-y-6">
            <h1 className="font-heading text-balance leading-tight">
              Create a CV That Opens Doors to Your Dream Career
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Build professional, ATS-optimized CVs in minutes with AI-powered suggestions. 
              Join thousands of job seekers landing 38% more interviews at top companies worldwide.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-base font-semibold group px-8 py-6 h-auto shadow-lg hover:shadow-xl transition-all">
              Build My CV for Free
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-base font-semibold px-8 py-6 h-auto bg-white/60 backdrop-blur-sm hover:bg-white/80 border-2"
            >
              Explore Templates
            </Button>
          </div>

          {/* Social Proof */}
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center pt-6">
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

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {/* Card 1 */}
          <div className="bg-gradient-to-br from-blue-50/80 to-blue-100/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 relative overflow-hidden">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-200/40 rounded-full blur-2xl" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4">
                <CheckCircle2 className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3 text-foreground">
                ATS-Friendly Templates
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Pass automated resume screens with templates engineered for Applicant Tracking Systems.
              </p>
              <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm">
                <span>98% Pass Rate</span>
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Card 2 - Center (Image) */}
          <div className="bg-gradient-to-br from-accent/20 to-primary/20 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent/10 to-primary/10 blur-xl" />
            <div className="relative z-10 h-full flex items-center justify-center">
              <img
                src={heroProduct}
                alt="OptimiseCV product interface"
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-gradient-to-br from-green-50/80 to-green-100/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 relative overflow-hidden">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-green-200/40 rounded-full blur-2xl" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-green-500/20 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3 text-foreground">
                Trusted by Thousands
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Join professionals at Google, Microsoft, Amazon, and other leading companies.
              </p>
              <div className="flex items-center gap-2 text-green-600 font-semibold text-sm">
                <span>14,765+ Users</span>
                <Users className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Company Logos */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-6 font-medium">Trusted by candidates hired at:</p>
          <div className="flex flex-wrap items-center gap-8 justify-center opacity-60">
            <span className="font-semibold text-xl">Google</span>
            <span className="font-semibold text-xl">Microsoft</span>
            <span className="font-semibold text-xl">Apple</span>
            <span className="font-semibold text-xl">Amazon</span>
            <span className="font-semibold text-xl">Meta</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
