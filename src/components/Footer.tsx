import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Mail, Phone, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-hero-gradient text-primary-foreground overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-border-gradient"></div>
        <div className="absolute top-10 right-10 w-32 h-32 bg-accent-gradient rounded-full blur-3xl opacity-30 animate-float"></div>
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-glass-gradient rounded-full blur-2xl opacity-40 animate-float" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4 sm:mb-6">
              <div className="h-10 w-10 bg-accent-gradient rounded-full flex items-center justify-center shadow-lg animate-float">
                <span className="text-accent-foreground font-bold">A</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold bg-accent-gradient bg-clip-text text-transparent">
                Afghan Professionals Hub
              </h3>
            </div>
            <p className="text-primary-foreground/80 mb-6 max-w-md text-sm sm:text-base leading-relaxed">
              Connecting Afghanistan's talented professionals across every field. 
              Building a stronger economy through professional networks.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <Button variant="glass" size="sm" className="bg-white/10 border-white/20 text-primary-foreground hover:bg-white/20">
                For Professionals
              </Button>
              <Button variant="glass" size="sm" className="bg-white/10 border-white/20 text-primary-foreground hover:bg-white/20">
                For Employers
              </Button>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-primary-foreground/70">
                <Heart className="h-4 w-4 mr-1 text-accent" />
                Made with love for Afghanistan
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-lg">Categories</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li><a href="#" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1 inline-block">Medical</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1 inline-block">Skilled Trades</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1 inline-block">Technology</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1 inline-block">Education</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1 inline-block">Business</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-lg">Contact & Support</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-accent" />
                <a href="#" className="hover:text-primary-foreground transition-colors">Help Center</a>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-accent" />
                <a href="#" className="hover:text-primary-foreground transition-colors">Contact Us</a>
              </li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 sm:mt-12 pt-6 sm:pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <p className="text-sm text-primary-foreground/60 text-center lg:text-left">
              © 2024 Afghan Professionals Hub. All rights reserved.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4 text-accent" />
                <span className="text-sm text-primary-foreground/60">Language:</span>
              </div>
              <div className="flex space-x-2">
                <Button variant="ghost" size="sm" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10 transition-all duration-300">
                  English
                </Button>
                <Button variant="ghost" size="sm" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10 transition-all duration-300">
                  دری
                </Button>
                <Button variant="ghost" size="sm" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10 transition-all duration-300">
                  پښتو
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;