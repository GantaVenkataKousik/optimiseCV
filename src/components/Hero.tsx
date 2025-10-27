import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Sparkles, Zap } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import resume1 from "@/assets/resume-1.png";
import resume2 from "@/assets/resume-2.png";
import resume3 from "@/assets/resume-3.png";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  const [api, setApi] = useState<any>();
  const [current, setCurrent] = useState(0);
  
  const resumes = [
    { src: resume1, alt: "Professional blue-themed CV template for Software Engineer" },
    { src: resume2, alt: "Modern CV template with professional summary" },
    { src: resume3, alt: "Clean CV template with photo and skills section" }
  ];

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-primary/5" />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl opacity-60 animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/15 rounded-full blur-3xl opacity-60 animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl opacity-40" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-accent/10 backdrop-blur-sm border border-accent/20 rounded-full px-4 py-2 text-sm font-medium text-accent">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered CV Builder</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-6">
              <h1 className="font-heading text-balance leading-tight">
                Create a CV That Opens Doors to Your Dream Career
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
                Build professional, ATS-optimized CVs in minutes with AI-powered suggestions. 
                Join thousands of job seekers landing <span className="text-accent font-semibold">38% more interviews</span> at top companies.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 lg:justify-start justify-center">
              <Button 
                size="lg" 
                className="text-base font-semibold group px-8 h-11 relative overflow-hidden animate-shine shadow-lg hover:shadow-xl transition-all animate-pulse-glow"
                onClick={() => navigate("/editor")}
              >
                <span className="relative z-10 flex items-center text-primary-foreground">
                  Build My CV for Free
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-base font-semibold px-8 h-11 bg-background/60 backdrop-blur-sm hover:bg-background/80 border-2 border-accent/20 hover:border-accent/40 transition-all group"
              >
                <Zap className="mr-2 h-5 w-5 text-accent group-hover:scale-110 transition-transform" />
                Explore Templates
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-6 pt-4">
              <div className="flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground text-lg">4.9/5</span> from 14,765+ reviews
              </p>
            </div>

            {/* Company Logos */}
            <div className="pt-6">
              <p className="text-xs text-muted-foreground mb-4 font-medium uppercase tracking-wide">Trusted by candidates at:</p>
              <div className="flex flex-wrap items-center gap-6 lg:justify-start justify-center opacity-50">
                <span className="font-semibold text-lg hover:opacity-100 transition-opacity cursor-default">Google</span>
                <span className="font-semibold text-lg hover:opacity-100 transition-opacity cursor-default">Microsoft</span>
                <span className="font-semibold text-lg hover:opacity-100 transition-opacity cursor-default">Apple</span>
                <span className="font-semibold text-lg hover:opacity-100 transition-opacity cursor-default">Amazon</span>
                <span className="font-semibold text-lg hover:opacity-100 transition-opacity cursor-default">Meta</span>
              </div>
            </div>
          </div>

          {/* Right content - Resume Carousel */}
          <div className="relative flex flex-col items-center lg:items-end gap-6">
            <Carousel
              setApi={setApi}
              opts={{
                align: "center",
                loop: true,
              }}
              plugins={[
                Autoplay({
                  delay: 2000,
                  stopOnInteraction: false,
                }),
              ]}
              className="w-full max-w-xs lg:max-w-md"
            >
              <CarouselContent>
                {resumes.map((resume, index) => (
                  <CarouselItem key={index}>
                    <div className="relative transform hover:scale-105 transition-all duration-500 animate-fade-in">
                      <img
                        src={resume.src}
                        alt={resume.alt}
                        className="w-full h-auto drop-shadow-2xl hover:drop-shadow-[0_25px_50px_rgba(0,0,0,0.25)] transition-all duration-500"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
            
            {/* Dots Navigation */}
            <div className="flex gap-2">
              {resumes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    current === index 
                      ? "w-8 bg-accent" 
                      : "w-2 bg-accent/30 hover:bg-accent/50"
                  }`}
                  aria-label={`Go to resume ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
