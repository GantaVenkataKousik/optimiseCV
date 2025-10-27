import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";
import template1 from "@/assets/template-1.png";
import template2 from "@/assets/template-2.png";
import template3 from "@/assets/template-3.png";

const templates = [
  {
    id: 1,
    name: "Professional",
    category: "Corporate",
    image: template1,
    tags: ["ATS-Friendly", "Classic"],
    color: "from-blue-100/80 to-blue-200/60"
  },
  {
    id: 2,
    name: "Modern",
    category: "Creative",
    image: template2,
    tags: ["Two-Column", "Visual"],
    color: "from-pink-100/80 to-pink-200/60"
  },
  {
    id: 3,
    name: "Executive",
    category: "Corporate",
    image: template3,
    tags: ["Traditional", "Elegant"],
    color: "from-green-100/80 to-green-200/60"
  },
];

const Templates = () => {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Corporate", "Creative", "Technical"];

  return (
    <section id="templates" className="py-20 lg:py-32 bg-gradient-to-br from-orange-50/30 via-pink-50/20 to-purple-50/30 relative overflow-hidden">
      {/* Decorative gradient blobs matching testimonials */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-pink-200/40 to-orange-200/30 rounded-full blur-3xl opacity-70 animate-pulse" />
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-gradient-to-tr from-blue-200/40 to-purple-200/30 rounded-full blur-3xl opacity-70 animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-gradient-to-tl from-yellow-200/30 to-orange-200/20 rounded-full blur-3xl opacity-60" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-6">
            <Sparkles className="w-8 h-8 text-accent" />
          </div>
          <h2 className="font-heading mb-6">
            Pick from World-Class Templates
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Choose from 30+ recruiter-approved templates designed to pass ATS screens and impress hiring managers. 
            Each template is crafted for maximum impact.
          </p>
        </div>

        {/* Filter Buttons with Glassmorphism */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <Button
              key={category}
              variant={filter === category ? "default" : "outline"}
              onClick={() => setFilter(category)}
              className={`font-medium px-6 transition-all ${
                filter !== category 
                  ? "bg-white/60 backdrop-blur-sm hover:bg-white/80 border border-white/50" 
                  : "shadow-lg"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Template Grid with Card Design */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {templates.map((template, index) => (
            <div
              key={template.id}
              className="group relative"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* 3D Folder Tab */}
              <div className={`absolute -top-4 left-8 w-24 h-8 bg-gradient-to-br ${template.color} rounded-t-xl border-t border-x border-white/50 shadow-sm z-20`} />
              
              {/* Main Card */}
              <div className={`bg-gradient-to-br ${template.color} backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg border border-white/50 transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-2`}>
                <div className="aspect-[3/4] overflow-hidden bg-white/40 m-4 rounded-xl">
                  <img
                    src={template.image}
                    alt={`${template.name} CV template`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                {/* Template Info */}
                <div className="p-6 bg-white/40 backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-heading font-bold text-xl text-foreground">{template.name}</h3>
                      <p className="text-sm text-muted-foreground">{template.category}</p>
                    </div>
                    <Button 
                      size="sm" 
                      className="opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                    >
                      Use
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {template.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-white/60 backdrop-blur-sm text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <Button 
            size="lg" 
            variant="outline" 
            className="font-semibold px-10 bg-white/60 backdrop-blur-sm hover:bg-white/80 border-2 shadow-sm hover:shadow-lg transition-all"
          >
            View All 30+ Templates
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Templates;
