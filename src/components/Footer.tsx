import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import logo from "@/assets/optimise-cv-logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-transparent border-t border-border py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand Column - Larger Logo */}
          <div className="md:col-span-1 space-y-6">
            <a href="#" className="flex items-center">
              <img src={logo} alt="OptimiseCV" className="h-16 lg:h-20" />
            </a>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              Build professional, ATS-optimized CVs in minutes with AI-powered suggestions. 
              Join thousands landing their dream jobs.
            </p>
            
            {/* Social Media */}
            <div className="flex gap-4 pt-2">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-accent/10 backdrop-blur-sm hover:bg-accent/20 flex items-center justify-center transition-all hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-accent/10 backdrop-blur-sm hover:bg-accent/20 flex items-center justify-center transition-all hover:scale-110" 
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-accent/10 backdrop-blur-sm hover:bg-accent/20 flex items-center justify-center transition-all hover:scale-110" 
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-accent/10 backdrop-blur-sm hover:bg-accent/20 flex items-center justify-center transition-all hover:scale-110" 
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#templates" className="text-muted-foreground hover:text-foreground transition-colors">
                  Templates
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Legal</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} OptimiseCV. All rights reserved.</p>
            <p>Made with ❤️ for job seekers worldwide</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
