import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, CheckCircle, Award, Users } from "lucide-react";

const professionals = [
  {
    id: 1,
    name: "Dr. Fatima Ahmadi",
    profession: "Cardiologist",
    location: "Kabul",
    rating: 4.9,
    reviews: 127,
    verified: true,
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    specialties: ["Heart Surgery", "Preventive Care"],
    gradient: "from-red-500 to-rose-600"
  },
  {
    id: 2,
    name: "Ahmad Razaq",
    profession: "Master Carpenter",
    location: "Herat",
    rating: 4.8,
    reviews: 89,
    verified: true,
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    specialties: ["Custom Furniture", "Home Renovation"],
    gradient: "from-orange-500 to-amber-600"
  },
  {
    id: 3,
    name: "Mariam Nasiri",
    profession: "Software Developer",
    location: "Mazar-i-Sharif",
    rating: 4.9,
    reviews: 156,
    verified: true,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    specialties: ["Web Development", "Mobile Apps"],
    gradient: "from-blue-500 to-cyan-600"
  },
  {
    id: 4,
    name: "Prof. Hassan Karimi",
    profession: "Mathematics Teacher",
    location: "Kandahar",
    rating: 4.7,
    reviews: 203,
    verified: true,
    image: "https://images.unsplash.com/photo-1473091534298-04dcbce3278c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    specialties: ["Advanced Math", "University Prep"],
    gradient: "from-green-500 to-emerald-600"
  }
];

const FeaturedProfessionals = () => {
  return (
    <section className="py-12 sm:py-20 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-32 h-32 bg-hero-gradient rounded-full blur-3xl opacity-10 animate-float"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-accent-gradient rounded-full blur-2xl opacity-15 animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 sm:mb-12 animate-fade-in">
          <div className="inline-flex items-center px-4 py-2 bg-glass-gradient backdrop-blur border border-white/20 rounded-full text-sm font-medium text-foreground mb-4">
            <Award className="h-4 w-4 mr-2 text-accent" />
            Top Rated Professionals
          </div>
          
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4">
            Featured 
            <span className="bg-hero-gradient bg-clip-text text-transparent"> Professionals</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Meet some of our top-rated verified professionals who are making a difference 
            in their communities across Afghanistan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {professionals.map((professional, index) => (
            <Card 
              key={professional.id} 
              className="group hover:shadow-glow transition-all duration-300 bg-card-gradient border-white/20 hover:scale-105 animate-scale-in"
              style={{animationDelay: `${index * 0.15}s`}}
            >
              <CardContent className="p-4 sm:p-6">
                <div className="text-center">
                  <div className="relative mb-4 sm:mb-6">
                    <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full mx-auto bg-gradient-to-br ${professional.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300`}>
                      <Users className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                    </div>
                    {professional.verified && (
                      <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-primary rounded-full flex items-center justify-center shadow-lg">
                        <CheckCircle className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  
                  <h3 className="font-semibold text-foreground mb-1 text-sm sm:text-base">{professional.name}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3">{professional.profession}</p>
                  
                  <div className="flex items-center justify-center space-x-1 mb-3">
                    <Star className="h-4 w-4 fill-current text-accent" />
                    <span className="text-sm font-medium text-foreground">{professional.rating}</span>
                    <span className="text-xs sm:text-sm text-muted-foreground">({professional.reviews})</span>
                  </div>

                  <div className="flex items-center justify-center text-xs sm:text-sm text-muted-foreground mb-4">
                    <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    {professional.location}
                  </div>

                  <div className="flex flex-wrap gap-1 justify-center mb-4">
                    {professional.specialties.map((specialty) => (
                      <Badge key={specialty} variant="secondary" className="text-xs bg-glass-gradient border-white/20">
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  <Button variant="glass" size="sm" className="w-full text-xs sm:text-sm">
                    View Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center animate-slide-up">
          <Button variant="hero" size="lg" className="px-8 py-4 text-base sm:text-lg">
            Explore All Professionals
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProfessionals;