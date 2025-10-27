import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "Are your templates ATS-friendly?",
    answer: "Yes! All our templates are designed to pass Applicant Tracking Systems (ATS). We use clean formatting, standard fonts, and proper heading structures that ATS software can easily parse. No complex graphics or tables that might confuse the system.",
  },
  {
    question: "How many CV templates do you offer?",
    answer: "We offer 30+ professionally designed templates covering various industries and career levels. Each template is fully customizable and ATS-optimized. Free users get access to 3 basic templates, while Pro users can use all 30+.",
  },
  {
    question: "What file formats can I export my CV in?",
    answer: "You can export your CV as PDF (recommended for most applications), DOCX (Microsoft Word), or TXT (plain text). PDF ensures your formatting stays perfect across all devices and platforms.",
  },
  {
    question: "How does the AI suggestion feature work?",
    answer: "Our AI analyzes your job title, industry, and experience to suggest role-specific bullet points, keywords, and phrasing. It helps you quantify achievements, use strong action verbs, and highlight transferable skills that resonate with recruiters.",
  },
  {
    question: "Is my data secure and private?",
    answer: "Absolutely. We use bank-level encryption (AES-256) to protect your data. We never sell or share your information with third parties. You own your data and can delete it anytime. Read our privacy policy for full details.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer: "Yes, you can cancel anytime from your account settings. There's no long-term commitment. If you cancel, you'll retain access until the end of your billing period. We also offer a 30-day money-back guarantee on all paid plans.",
  },
];

const FAQ = () => {
  const faqGradients = [
    "from-blue-200/60 via-blue-100/40 to-purple-100/40",
    "from-pink-200/60 via-pink-100/40 to-orange-100/40",
    "from-green-200/60 via-green-100/40 to-teal-100/40",
    "from-yellow-200/60 via-yellow-100/40 to-orange-100/40",
    "from-purple-200/60 via-purple-100/40 to-pink-100/40",
    "from-cyan-200/60 via-cyan-100/40 to-blue-100/40",
  ];

  return (
    <section id="faq" className="py-20 lg:py-32 bg-gradient-to-br from-orange-50/30 via-pink-50/20 to-purple-50/30 relative overflow-hidden">
      {/* Decorative gradient blobs matching testimonials */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-pink-200/40 to-orange-200/30 rounded-full blur-3xl opacity-70 animate-pulse" />
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-gradient-to-tr from-blue-200/40 to-purple-200/30 rounded-full blur-3xl opacity-70 animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-bl from-green-200/30 to-teal-200/20 rounded-full blur-3xl opacity-60" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-200/60 to-orange-200/60 backdrop-blur-sm rounded-2xl mb-6 shadow-lg">
            <HelpCircle className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-heading mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Find answers to common questions about OptimiseCV and our CV building process. 
            Can't find what you're looking for? Feel free to reach out to our support team.
          </p>
        </div>

        {/* Scattered FAQ Cards Layout */}
        <div className="max-w-7xl mx-auto mb-16 relative min-h-[1200px]">
          {faqs.map((faq, index) => {
            const positions = [
              { top: '0%', left: '5%', rotate: '-2deg' },
              { top: '10%', right: '8%', rotate: '3deg' },
              { top: '25%', left: '10%', rotate: '1deg' },
              { top: '35%', right: '5%', rotate: '-3deg' },
              { top: '55%', left: '8%', rotate: '2deg' },
              { top: '70%', right: '10%', rotate: '-1deg' },
            ];
            
            return (
              <div 
                key={index}
                className="absolute w-[calc(50%-3rem)] md:w-[calc(45%-2rem)]"
                style={positions[index]}
              >
                <div 
                  className={`bg-gradient-to-br ${faqGradients[index]} backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/60 hover:shadow-2xl hover:scale-105 transition-all duration-300 hover:-rotate-0`}
                  style={{ transform: `rotate(${positions[index].rotate})` }}
                >
                  <Accordion type="single" collapsible>
                    <AccordionItem value={`item-${index}`} className="border-none">
                      <AccordionTrigger className="text-left font-heading font-bold text-lg hover:no-underline text-foreground [&[data-state=open]>svg]:text-primary transition-colors">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed pt-4 text-sm">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact Support Card - Centered and prominent */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-200/60 via-pink-200/50 to-orange-200/60 backdrop-blur-md rounded-3xl p-12 text-center shadow-2xl border border-white/60 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] transition-all duration-300">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/60 backdrop-blur-sm rounded-2xl mb-6 shadow-lg">
              <MessageCircle className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-heading text-2xl font-bold mb-4 text-foreground">
              Still have questions?
            </h3>
            <p className="text-muted-foreground mb-8 text-lg max-w-2xl mx-auto">
              Our support team is here to help you every step of the way. 
              Get in touch and we'll respond within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="font-semibold px-8 shadow-lg hover:shadow-xl transition-all">
                Contact Support
              </Button>
              <Button size="lg" variant="outline" className="font-semibold px-8 bg-white/60 backdrop-blur-sm hover:bg-white/80 border-2 border-white/50 shadow-md hover:shadow-lg transition-all">
                Browse Help Center
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
