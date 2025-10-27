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
    <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
      {/* Organic gradient blobs */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-pink-200/40 via-orange-200/30 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/40 via-cyan-200/30 to-transparent rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-gradient-to-br from-purple-200/30 to-transparent rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-heading mb-4">
            Here's what customers have to say about our resume builder:
          </h2>
        </div>

        {/* Central Stats Card */}
        <div className="max-w-5xl mx-auto mb-16 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-green-100/80 to-teal-100/60 rounded-3xl blur-xl" />
          <div className="relative bg-gradient-to-br from-green-50/90 to-teal-50/80 backdrop-blur-sm rounded-3xl p-8 text-center border border-white/60 shadow-2xl">
            <div className="flex gap-1 justify-center mb-3">
              {[...Array(4)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-green-600 text-green-600" />
              ))}
              <Star className="h-6 w-6 fill-green-600 text-green-600" style={{ clipPath: 'inset(0 50% 0 0)' }} />
            </div>
            <div className="text-2xl font-heading font-bold text-foreground mb-1">4.5 Rating</div>
            <div className="text-lg text-muted-foreground">4,923 happy customers shared their experience.</div>
          </div>
        </div>

        {/* Scattered Testimonial Cards - Masonry Layout */}
        <div className="max-w-6xl mx-auto relative" style={{ minHeight: '600px' }}>
          {/* Card 1 - Top Left */}
          <div className="absolute top-0 left-0 w-80 transform -rotate-2 hover:rotate-0 transition-all duration-300 hover:scale-105 hover:z-50">
            <div className="bg-gradient-to-br from-emerald-50/95 to-teal-50/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/60 hover:shadow-2xl">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-emerald-600 text-emerald-600" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-1">16 hours ago</p>
              <p className="text-foreground leading-relaxed mb-4">
                Rumena was very professional and supportive. She ensured 100% resolution.
              </p>
              <p className="text-sm font-semibold text-foreground">— Jay M</p>
            </div>
          </div>

          {/* Card 2 - Middle Left */}
          <div className="absolute top-48 left-8 w-80 transform rotate-1 hover:rotate-0 transition-all duration-300 hover:scale-105 hover:z-50">
            <div className="bg-gradient-to-br from-blue-50/95 to-indigo-50/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/60 hover:shadow-2xl">
              <div className="flex gap-1 mb-3">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-blue-600 text-blue-600" />
                ))}
                <Star className="h-4 w-4 text-blue-300" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">3 days ago</p>
              <p className="text-foreground leading-relaxed mb-4">
                I wish there was a way to edit the resume on free plan
              </p>
              <p className="text-sm font-semibold text-foreground">— Mercy</p>
            </div>
          </div>

          {/* Card 3 - Center */}
          <div className="absolute top-24 left-1/2 -translate-x-1/2 w-72 transform -rotate-1 hover:rotate-0 transition-all duration-300 hover:scale-105 hover:z-50">
            <div className="bg-gradient-to-br from-amber-50/95 to-orange-50/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/60 hover:shadow-2xl">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-600 text-amber-600" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-1">3 days ago</p>
              <p className="text-foreground leading-relaxed mb-4">
                Easy to use, nice templates.
              </p>
              <p className="text-sm font-semibold text-foreground">— Kavya</p>
            </div>
          </div>

          {/* Card 4 - Top Right */}
          <div className="absolute top-0 right-0 w-80 transform rotate-2 hover:rotate-0 transition-all duration-300 hover:scale-105 hover:z-50">
            <div className="bg-gradient-to-br from-pink-50/95 to-rose-50/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/60 hover:shadow-2xl">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-pink-600 text-pink-600" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-1">3 days ago</p>
              <p className="text-foreground leading-relaxed mb-4">
                Easy to use, it saves a lot a time and give you valuable suggestions.
              </p>
              <p className="text-sm font-semibold text-foreground">— Anonymous</p>
            </div>
          </div>

          {/* Card 5 - Bottom Right */}
          <div className="absolute top-52 right-8 w-80 transform -rotate-2 hover:rotate-0 transition-all duration-300 hover:scale-105 hover:z-50">
            <div className="bg-gradient-to-br from-purple-50/95 to-violet-50/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/60 hover:shadow-2xl">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-purple-600 text-purple-600" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-1">6 days ago</p>
              <p className="text-foreground leading-relaxed mb-4">
                Enhancv is a great tool, I quite enjoyed using it. It was easy to create, edit and export CVs. The templates are well-structured and look good.
              </p>
              <p className="text-sm font-semibold text-foreground">—</p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-32 pt-8">
          <p className="text-lg text-muted-foreground mb-2">Read reviews or leave yours at:</p>
          <a href="#" className="text-primary font-semibold hover:underline">Reviews.io ↗</a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
