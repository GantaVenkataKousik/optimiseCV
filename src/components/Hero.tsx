import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import heroProduct from "@/assets/hero-product.png";

const Hero = () => {
  return (
    <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-b from-surface to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="font-heading text-balance">
                Create a Resume That Gets You Hired
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground max-w-prose mx-auto lg:mx-0">
                Build professional, ATS-optimized resumes in minutes with AI-powered suggestions. 
                Join thousands landing 38% more interviews at top companies.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="text-base font-semibold group">
                Build My Resume
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="text-base font-semibold">
                Try a Template
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">4.9/5</span> from 14,765 reviews
              </p>
            </div>

            {/* Company Logos */}
            <div className="pt-4">
              <p className="text-sm text-muted-foreground mb-4">Trusted by candidates hired at:</p>
              <div className="flex flex-wrap items-center gap-6 justify-center lg:justify-start opacity-60">
                <span className="font-semibold text-lg">Google</span>
                <span className="font-semibold text-lg">Microsoft</span>
                <span className="font-semibold text-lg">Apple</span>
                <span className="font-semibold text-lg">Amazon</span>
              </div>
            </div>
          </div>

          {/* Right Column - Product Image */}
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img
                src={heroProduct}
                alt="ResumeAI product interface showing resume builder"
                className="w-full h-auto"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-accent/10 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
