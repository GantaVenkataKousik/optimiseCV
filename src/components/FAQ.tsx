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
  return (
    <section id="faq" className="py-20 lg:py-32 bg-gradient-to-br from-surface via-background to-accent/5 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-50" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6">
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

        {/* FAQ Grid Layout */}
        <div className="grid lg:grid-cols-2 gap-6 max-w-7xl mx-auto mb-12">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all border border-white/50"
            >
              <Accordion type="single" collapsible>
                <AccordionItem value={`item-${index}`} className="border-none">
                  <AccordionTrigger className="text-left font-heading font-semibold text-lg hover:no-underline hover:text-primary transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pt-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          ))}
        </div>

        {/* Contact Support Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm rounded-3xl p-12 text-center shadow-lg border border-white/50">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-2xl mb-6">
              <MessageCircle className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              Still have questions?
            </h3>
            <p className="text-muted-foreground mb-8 text-lg max-w-2xl mx-auto">
              Our support team is here to help you every step of the way. 
              Get in touch and we'll respond within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="font-semibold px-8">
                Contact Support
              </Button>
              <Button size="lg" variant="outline" className="font-semibold px-8 bg-white/60 backdrop-blur-sm hover:bg-white/80">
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
