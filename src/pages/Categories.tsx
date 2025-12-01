import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Stethoscope, 
  Code, 
  Hammer, 
  GraduationCap, 
  Calculator, 
  Palette,
  Car,
  Scale,
  Heart,
  Building,
  Camera,
  Utensils,
  ArrowLeft,
  Star,
  MapPin,
  Phone,
  Mail,
  Award
} from "lucide-react";
import { useState } from "react";

const Categories = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  
  // Mock professionals data based on categories
  const professionalsByCategory = {
    "Medical & Healthcare": [
      {
        id: 1,
        name: "Dr. Ahmad Samadi",
        profession: "Cardiologist",
        location: "Kabul",
        rating: 4.9,
        reviews: 127,
        experience: "15+ years",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        verified: true
      },
      {
        id: 2,
        name: "Dr. Mariam Azizi",
        profession: "Pediatrician", 
        location: "Herat",
        rating: 4.8,
        reviews: 89,
        experience: "12+ years",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        verified: true
      }
    ],
    "Technology & IT": [
      {
        id: 3,
        name: "Fatima Rezaei",
        profession: "Software Engineer",
        location: "Kabul",
        rating: 4.8,
        reviews: 89,
        experience: "8+ years",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        verified: true
      },
      {
        id: 4,
        name: "Hassan Ahmadi",
        profession: "Data Scientist",
        location: "Mazar-i-Sharif",
        rating: 4.7,
        reviews: 156,
        experience: "10+ years",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        verified: true
      }
    ],
    "Skilled Trades": [
      {
        id: 5,
        name: "Mohammad Karimi",
        profession: "Master Carpenter",
        location: "Herat",
        rating: 4.7,
        reviews: 203,
        experience: "20+ years",
        image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        verified: true
      },
      {
        id: 6,
        name: "Abdul Rahman",
        profession: "Electrician",
        location: "Kandahar",
        rating: 4.6,
        reviews: 178,
        experience: "15+ years",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        verified: true
      }
    ]
  };

  const handleCategoryClick = (categoryTitle: string) => {
    setSelectedCategory(categoryTitle);
    setSelectedSubcategory(null);
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSelectedSubcategory(null);
  };

  const getCurrentProfessionals = () => {
    if (!selectedCategory) return [];
    return professionalsByCategory[selectedCategory as keyof typeof professionalsByCategory] || [];
  };
  const categories = [
    {
      icon: Stethoscope,
      title: "Medical & Healthcare",
      count: 234,
      subcategories: ["Doctors", "Nurses", "Dentists", "Pharmacists", "Therapists"],
      gradient: "from-blue-600 to-blue-800"
    },
    {
      icon: Code,
      title: "Technology & IT",
      count: 189,
      subcategories: ["Software Developers", "System Administrators", "Data Scientists", "Cybersecurity"],
      gradient: "from-purple-600 to-purple-800"
    },
    {
      icon: Hammer,
      title: "Skilled Trades",
      count: 312,
      subcategories: ["Carpenters", "Electricians", "Plumbers", "Masons", "Welders"],
      gradient: "from-orange-600 to-orange-800"
    },
    {
      icon: GraduationCap,
      title: "Education & Training",
      count: 156,
      subcategories: ["Teachers", "Professors", "Tutors", "Trainers", "Researchers"],
      gradient: "from-green-600 to-green-800"
    },
    {
      icon: Calculator,
      title: "Business & Finance",
      count: 98,
      subcategories: ["Accountants", "Consultants", "Analysts", "Managers", "Auditors"],
      gradient: "from-indigo-600 to-indigo-800"
    },
    {
      icon: Palette,
      title: "Creative & Design",
      count: 87,
      subcategories: ["Graphic Designers", "Artists", "Photographers", "Writers", "Architects"],
      gradient: "from-pink-600 to-pink-800"
    },
    {
      icon: Car,
      title: "Transportation",
      count: 143,
      subcategories: ["Drivers", "Mechanics", "Logistics", "Delivery", "Fleet Management"],
      gradient: "from-red-600 to-red-800"
    },
    {
      icon: Scale,
      title: "Legal Services",
      count: 67,
      subcategories: ["Lawyers", "Paralegals", "Legal Advisors", "Notaries", "Mediators"],
      gradient: "from-gray-600 to-gray-800"
    },
    {
      icon: Heart,
      title: "Social Services",
      count: 78,
      subcategories: ["Social Workers", "Counselors", "Community Workers", "NGO Staff"],
      gradient: "from-teal-600 to-teal-800"
    },
    {
      icon: Building,
      title: "Construction & Real Estate",
      count: 201,
      subcategories: ["Engineers", "Contractors", "Real Estate Agents", "Property Managers"],
      gradient: "from-yellow-600 to-yellow-800"
    },
    {
      icon: Camera,
      title: "Media & Communications",
      count: 54,
      subcategories: ["Journalists", "Broadcasters", "Videographers", "PR Specialists"],
      gradient: "from-cyan-600 to-cyan-800"
    },
    {
      icon: Utensils,
      title: "Hospitality & Services",
      count: 123,
      subcategories: ["Chefs", "Hotel Staff", "Event Planners", "Tour Guides", "Cleaners"],
      gradient: "from-emerald-600 to-emerald-800"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {!selectedCategory ? (
        <>
          {/* Hero Section */}
          <section className="py-12 bg-hero-gradient">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Professional Categories
              </h1>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Explore professionals across all fields and industries in Afghanistan
              </p>
              <div className="bg-white/10 backdrop-blur-xl rounded-lg p-4 inline-block border border-white/20">
                <p className="text-white font-medium">
                  Total Professionals: <span className="text-2xl font-bold">1,742</span>
                </p>
              </div>
            </div>
          </section>

          {/* Categories Grid */}
          <section className="py-12">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {categories.map((category, index) => {
                  const IconComponent = category.icon;
                  return (
                    <Card 
                      key={index} 
                      className="group hover:shadow-lg transition-all duration-300 hover:scale-105 bg-card-gradient border-white/10 cursor-pointer"
                      onClick={() => handleCategoryClick(category.title)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-glow`}>
                            <IconComponent className="w-6 h-6 text-white" />
                          </div>
                          <Badge variant="secondary" className="bg-primary-gradient text-white">
                            {category.count}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {category.title}
                        </CardTitle>
                      </CardHeader>
                      
                      <CardContent>
                        <div className="space-y-3">
                          <div className="space-y-1">
                            {category.subcategories.map((sub, subIndex) => (
                              <p key={subIndex} className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                                • {sub}
                              </p>
                            ))}
                          </div>
                          
                          <Button variant="outline" className="w-full mt-4 group-hover:bg-primary group-hover:text-white transition-all">
                            View Professionals
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-12 bg-glass-gradient">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Don't See Your Profession?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                We're constantly expanding our categories. Join our platform and help us build the most comprehensive professional network in Afghanistan.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="lg">
                  Join as Professional
                </Button>
                <Button variant="outline" size="lg">
                  Suggest New Category
                </Button>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          {/* Professionals View */}
          <section className="py-12 bg-hero-gradient">
            <div className="container mx-auto px-4">
              <Button 
                variant="outline" 
                onClick={handleBackToCategories}
                className="mb-6 bg-white/20 border-white/30 text-white hover:bg-white/30"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Categories
              </Button>
              <div className="text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  {selectedCategory} Professionals
                </h1>
                <p className="text-xl text-white/90 mb-8">
                  {getCurrentProfessionals().length} professionals found in this category
                </p>
              </div>
            </div>
          </section>

          <section className="py-12">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getCurrentProfessionals().map((professional) => (
                  <Card key={professional.id} className="group hover:shadow-lg transition-all duration-300 hover:scale-105 bg-card-gradient border-white/10">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-primary-gradient rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-lg">
                              {professional.name.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <CardTitle className="text-lg">{professional.name}</CardTitle>
                            <p className="text-muted-foreground">{professional.profession}</p>
                          </div>
                        </div>
                        {professional.verified && (
                          <Badge variant="default" className="bg-success-gradient">
                            <Award className="w-3 h-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>{professional.location}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{professional.rating}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            ({professional.reviews} reviews)
                          </span>
                        </div>
                        
                        <div className="text-sm text-muted-foreground">
                          Experience: {professional.experience}
                        </div>
                        
                        <div className="flex space-x-2 pt-3">
                          <Button variant="outline" size="sm" className="flex-1">
                            <Phone className="w-4 h-4 mr-1" />
                            Call
                          </Button>
                          <Button variant="default" size="sm" className="flex-1">
                            <Mail className="w-4 h-4 mr-1" />
                            Message
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {getCurrentProfessionals().length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    No professionals found in this category yet.
                  </p>
                  <Button variant="hero" className="mt-4">
                    Be the First to Join
                  </Button>
                </div>
              )}
            </div>
          </section>
        </>
      )}
      
      <Footer />
    </div>
  );
};

export default Categories;