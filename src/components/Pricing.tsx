import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: { monthly: 0, yearly: 0 },
    description: "Perfect for getting started",
    features: [
      "1 CV",
      "3 basic templates",
      "PDF export",
      "Email support",
    ],
    cta: "Start Free",
    variant: "outline" as const,
    gradient: "from-gray-100/80 to-gray-200/60"
  },
  {
    name: "Pro",
    price: { monthly: 12, yearly: 96 },
    description: "Best for active job seekers",
    features: [
      "Unlimited CVs",
      "All 30+ templates",
      "AI-powered suggestions",
      "PDF & DOCX export",
      "Priority support",
      "ATS optimization score",
    ],
    cta: "Start Pro Trial",
    variant: "default" as const,
    popular: true,
    gradient: "from-primary/20 to-accent/20"
  },
  {
    name: "Lifetime",
    price: { monthly: 199, yearly: 199 },
    description: "One-time payment, forever access",
    features: [
      "Everything in Pro",
      "Lifetime updates",
      "Cover letter builder",
      "LinkedIn optimization",
      "Interview prep guide",
      "Dedicated support",
    ],
    cta: "Get Lifetime Access",
    variant: "outline" as const,
    gradient: "from-amber-100/80 to-amber-200/60"
  },
];

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <section id="pricing" className="py-20 lg:py-32 bg-gradient-to-br from-orange-50/30 via-pink-50/20 to-purple-50/30 relative overflow-hidden">
      {/* Decorative gradient blobs matching testimonials */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-pink-200/40 to-orange-200/30 rounded-full blur-3xl opacity-70 animate-pulse" />
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-gradient-to-tr from-blue-200/40 to-purple-200/30 rounded-full blur-3xl opacity-70 animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-gradient-to-bl from-green-200/30 to-cyan-200/20 rounded-full blur-3xl opacity-60" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6">
            <Zap className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-heading mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Choose the OptimiseCV plan that works best for your job search journey. 
            Start free, upgrade when you're ready. 30-day money-back guarantee.
          </p>

          {/* Billing Toggle with Glassmorphism */}
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full p-1.5 shadow-sm border border-white/50">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                !isYearly ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                isYearly ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Yearly
              <span className="ml-2 text-xs bg-accent text-accent-foreground px-2.5 py-1 rounded-full font-bold">
                Save 33%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative transition-all duration-300 ${
                plan.popular ? "md:scale-105" : "hover:scale-105"
              }`}
            >
              {/* 3D Folder Tab */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                  <Badge className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-2 text-sm font-bold shadow-lg">
                    Most Popular
                  </Badge>
                </div>
              )}

              <div className={`bg-gradient-to-br ${plan.gradient} backdrop-blur-sm rounded-3xl p-8 shadow-xl border-2 ${
                plan.popular ? "border-primary/50" : "border-white/50"
              } hover:shadow-2xl transition-all h-full flex flex-col`}>
                <div className="text-center mb-8">
                  <h3 className="font-heading text-3xl font-bold mb-3 text-foreground">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-5xl font-heading font-bold text-foreground">
                      ${isYearly ? plan.price.yearly : plan.price.monthly}
                    </span>
                    {plan.name !== "Lifetime" && (
                      <span className="text-muted-foreground ml-2 text-lg">
                        /{isYearly ? "year" : "month"}
                      </span>
                    )}
                  </div>
                  <Button 
                    variant={plan.variant} 
                    className="w-full font-semibold h-12 text-base shadow-lg hover:shadow-xl transition-all" 
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </div>

                <ul className="space-y-4 flex-grow">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="h-3.5 w-3.5 text-primary" strokeWidth={3} />
                      </div>
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            All plans include our 30-day money-back guarantee. No questions asked.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
