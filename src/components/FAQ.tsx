import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
  {
    question: "Do you offer refunds?",
    answer: "Yes! We offer a 30-day money-back guarantee on all paid plans. If you're not satisfied for any reason, just contact support within 30 days of purchase for a full refund.",
  },
  {
    question: "What kind of support do you provide?",
    answer: "Free users get email support (48-hour response time). Pro users get priority email support (24-hour response time). Lifetime users get dedicated support with same-day responses. We also have extensive documentation and video tutorials.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-16 lg:py-24 bg-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about OptimiseCV and our CV building process
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-lg px-6 shadow-sm"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact Support */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Still have questions? We're here to help.
          </p>
          <a
            href="mailto:support@optimisecv.com"
            className="text-primary font-semibold hover:underline"
          >
            Contact Support →
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
