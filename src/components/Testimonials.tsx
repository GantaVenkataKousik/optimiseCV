import { Star, Quote } from "lucide-react";
import testimonialsVisual from "@/assets/testimonials-visual.png";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Software Engineer at Google",
    content: "OptimiseCV helped me land 5 interviews in just 2 weeks. The AI suggestions transformed how I presented my experience—recruiters actually noticed the difference.",
    rating: 5,
    avatar: "SC"
  },
  {
    name: "Michael Rodriguez",
    role: "Product Manager at Microsoft",
    content: "My response rate jumped from 2% to 40% after rebuilding my resume here. The ATS optimization really works, and the templates look incredibly professional.",
    rating: 5,
    avatar: "MR"
  },
  {
    name: "Emily Watson",
    role: "Marketing Lead at Amazon",
    content: "Best resume builder I've ever used. The AI-powered suggestions saved me hours and helped me articulate my achievements in ways I never thought of.",
    rating: 5,
    avatar: "EW"
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-surface to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading mb-4">
            Loved by Job Seekers Worldwide
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands who've transformed their job search with OptimiseCV
          </p>
        </div>

        {/* Success Stories Visual */}
        <div className="mb-16 max-w-4xl mx-auto">
          <div className="relative rounded-xl overflow-hidden shadow-lg">
            <img 
              src={testimonialsVisual} 
              alt="Happy OptimiseCV users" 
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 max-w-5xl mx-auto">
          <div className="text-center p-6 bg-card rounded-lg shadow-sm">
            <div className="text-3xl font-heading font-bold text-primary mb-1">14,765+</div>
            <div className="text-sm text-muted-foreground">Happy Users</div>
          </div>
          <div className="text-center p-6 bg-card rounded-lg shadow-sm">
            <div className="text-3xl font-heading font-bold text-primary mb-1">38%</div>
            <div className="text-sm text-muted-foreground">More Interviews</div>
          </div>
          <div className="text-center p-6 bg-card rounded-lg shadow-sm">
            <div className="text-3xl font-heading font-bold text-primary mb-1">4.9/5</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center p-6 bg-card rounded-lg shadow-sm">
            <div className="text-3xl font-heading font-bold text-primary mb-1">15min</div>
            <div className="text-sm text-muted-foreground">Avg. Build Time</div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="bg-card rounded-xl p-8 shadow-sm hover:shadow-lg transition-all relative">
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 h-8 w-8 text-accent/20" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-muted-foreground mb-6 leading-relaxed relative z-10">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center font-heading font-bold text-white shadow-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
