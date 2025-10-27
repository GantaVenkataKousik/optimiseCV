import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  },
  {
    id: 2,
    name: "Modern",
    category: "Creative",
    image: template2,
    tags: ["Two-Column", "Visual"],
  },
  {
    id: 3,
    name: "Executive",
    category: "Corporate",
    image: template3,
    tags: ["Traditional", "Elegant"],
  },
];

const Templates = () => {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Corporate", "Creative", "Technical"];

  return (
    <section id="templates" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading mb-4">
            Pick from World-Class Templates
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose from 30+ recruiter-approved templates designed to pass ATS screens
            and impress hiring managers.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={filter === category ? "default" : "outline"}
              onClick={() => setFilter(category)}
              className="font-medium"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Template Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <div
              key={template.id}
              className="group relative bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[3/4] overflow-hidden bg-surface">
                <img
                  src={template.image}
                  alt={`${template.name} resume template`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center space-y-4 p-6">
                  <h3 className="font-heading text-white text-2xl">{template.name}</h3>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {template.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-white/20 text-white border-white/40">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="secondary" size="lg" className="font-semibold">
                    Use This Template
                  </Button>
                </div>
              </div>

              {/* Template Info */}
              <div className="p-4">
                <h3 className="font-heading font-semibold text-lg">{template.name}</h3>
                <p className="text-sm text-muted-foreground">{template.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="font-semibold">
            View All 30+ Templates
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Templates;
