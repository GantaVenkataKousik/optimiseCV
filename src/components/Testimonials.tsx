import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Software Engineer at Google",
    content: "I landed 5 interviews in 2 weeks after using ResumeAI. The AI suggestions helped me frame my experience in a way that really resonated with recruiters.",
    rating: 5,
  },
  {
    name: "Michael Rodriguez",
    role: "Product Manager at Microsoft",
    content: "The templates are incredibly professional and the ATS optimization actually works. I went from 2% to 40% response rate on my applications.",
    rating: 5,
  },
  {
    name: "Emily Watson",
    role: "Marketing Lead at Amazon",
    content: "Best resume builder I've used. The AI-powered content suggestions saved me hours of work and helped me articulate my achievements clearly.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 lg:py-24 bg-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading mb-4">
            Loved by Job Seekers Worldwide
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands who've transformed their job search with ResumeAI
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-heading font-bold text-primary">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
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
