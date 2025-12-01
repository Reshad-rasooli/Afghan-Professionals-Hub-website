import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Users, Star, MapPin, Sparkles, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-professionals.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-section-gradient min-h-screen flex items-center">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-hero-gradient rounded-full blur-xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-accent-gradient rounded-full blur-xl opacity-30 animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-border-gradient rounded-full blur-lg opacity-25 animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left animate-fade-in">
            <div className="space-y-4 sm:space-y-6">
              <div className="inline-flex items-center px-4 py-2 bg-glass-gradient backdrop-blur border border-white/20 rounded-full text-sm font-medium text-foreground mb-4">
                <Sparkles className="h-4 w-4 mr-2 text-accent animate-pulse" />
                Afghanistan's Premier Professional Network
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight">
                Connecting Afghanistan's
                <span className="block bg-hero-gradient bg-clip-text text-transparent animate-glow"> 
                  Professionals
                </span>
              </h1>
              
              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed">
                One platform for all talents. From skilled craftspeople to medical professionals - 
                discover and connect with verified professionals across Afghanistan.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="lg" className="text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 w-full sm:w-auto">
                <TrendingUp className="h-5 w-5 mr-2" />
                Join the Network
              </Button>
              <Button variant="glass" size="lg" className="text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 w-full sm:w-auto">
                Find Professionals
              </Button>
            </div>

            {/* Enhanced Search Box */}
            {/* <div className="bg-glass-gradient backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20 shadow-glow animate-scale-in">
              <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-4">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input 
                    placeholder="Search by profession, location, or name..." 
                    className="pl-10 border-white/20 bg-white/10 backdrop-blur text-base h-12"
                  />
                </div>
                <Button variant="accent" size="lg" className="w-full sm:w-auto px-8">
                  Search
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                {["Doctors", "Engineers", "Carpenters", "Teachers", "Designers"].map((profession) => (
                  <Button key={profession} variant="ghost" size="sm" className="text-xs sm:text-sm hover:bg-white/20 transition-all duration-300">
                    {profession}
                  </Button>
                ))}
              </div>
            </div> */}

            {/* Stats with enhanced mobile layout */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4">
              <div className="text-center bg-glass-gradient backdrop-blur p-3 sm:p-4 rounded-xl border border-white/10 hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-center mb-2">
                  <Users className="h-5 w-5 sm:h-6 sm:w-6 text-primary mr-1 sm:mr-2" />
                  <span className="text-xl sm:text-2xl font-bold text-foreground">10K+</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">Professionals</p>
              </div>
              <div className="text-center bg-glass-gradient backdrop-blur p-3 sm:p-4 rounded-xl border border-white/10 hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-center mb-2">
                  <Star className="h-5 w-5 sm:h-6 sm:w-6 text-accent mr-1 sm:mr-2" />
                  <span className="text-xl sm:text-2xl font-bold text-foreground">4.9</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">Average Rating</p>
              </div>
              <div className="text-center bg-glass-gradient backdrop-blur p-3 sm:p-4 rounded-xl border border-white/10 hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-center mb-2">
                  <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-primary mr-1 sm:mr-2" />
                  <span className="text-xl sm:text-2xl font-bold text-foreground">34</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">Provinces</p>
              </div>
            </div>
          </div>

          {/* Enhanced Hero Image */}
          <div className="relative mt-8 lg:mt-0 animate-slide-up">
            <div className="absolute inset-0 bg-hero-gradient rounded-3xl blur-3xl opacity-30 scale-110 animate-glow"></div>
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Afghan professionals at work" 
                className="relative rounded-3xl shadow-professional w-full h-auto hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-border-gradient rounded-3xl opacity-20"></div>
              <div className="absolute bottom-4 left-4 right-4 bg-glass-gradient backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-white/20">
                <p className="text-sm sm:text-base font-medium text-foreground text-white">
                  Showcasing Afghanistan's diverse professional talent
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground  mt-1 text-white">
                  From healthcare to skilled trades - we celebrate all professions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;