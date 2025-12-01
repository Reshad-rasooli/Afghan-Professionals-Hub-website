import { Button } from "@/components/ui/button";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="bg-glass-gradient backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b border-white/10 shadow-card-soft">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              className="md:hidden p-2" 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-hero-gradient rounded-full flex items-center justify-center shadow-glow animate-float">
                <span className="text-primary-foreground font-bold text-sm">A</span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold text-foreground bg-hero-gradient bg-clip-text text-transparent">
                Afghan Professionals Hub
              </h1>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link to="/find-professionals" className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105 font-medium">Find Professionals</Link>
            <Link to="/categories" className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105 font-medium">Categories</Link>
            <Link to="/resources" className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105 font-medium">Resources</Link>
            <Link to="/about" className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105 font-medium">About</Link>
          </nav>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              className="p-2"
              onClick={() => navigate('/find-professionals')}
            >
              <Search className="h-4 w-4" />
            </Button>
            <Button 
              variant="glass" 
              size="sm" 
              className="hidden sm:inline-flex"
              onClick={() => navigate('/signin')}
            >
              Sign In
            </Button>
            <Button 
              variant="hero" 
              size="sm" 
              className="text-xs sm:text-sm px-3 sm:px-4"
              onClick={() => navigate('/signup')}
            >
              Join Now
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border shadow-lg animate-slide-up z-50">
            <nav className="container mx-auto px-4 py-6 space-y-4">
              <Link to="/find-professionals" className="block text-foreground hover:text-primary transition-colors font-medium py-2">Find Professionals</Link>
              <Link to="/categories" className="block text-foreground hover:text-primary transition-colors font-medium py-2">Categories</Link>
              <Link to="/resources" className="block text-foreground hover:text-primary transition-colors font-medium py-2">Resources</Link>
              <Link to="/about" className="block text-foreground hover:text-primary transition-colors font-medium py-2">About</Link>
              <div className="pt-4 border-t border-white/10">
                <Button variant="glass" size="sm" className="w-full mb-2">
                  Sign In
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;