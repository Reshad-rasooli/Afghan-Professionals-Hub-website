import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Star, Phone, Mail, Award, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const FindProfessionals = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("");

  const categories = {
    medical: {
      name: "Medical",
      subcategories: ["Cardiologist", "Surgeon", "Pediatrician", "Dentist", "Nurse", "Pharmacist", "Radiologist", "Psychiatrist"]
    },
    tech: {
      name: "Technology", 
      subcategories: ["Software Engineer", "Web Developer", "Mobile Developer", "Data Scientist", "IT Support", "Network Engineer", "Cybersecurity", "UI/UX Designer"]
    },
    trades: {
      name: "Skilled Trades",
      subcategories: ["Carpenter", "Electrician", "Plumber", "Mason", "Painter", "Welder", "Mechanic", "HVAC Technician"]
    },
    education: {
      name: "Education",
      subcategories: ["Teacher", "Professor", "Principal", "Tutor", "Curriculum Developer", "School Counselor", "Librarian", "Special Education"]
    },
    business: {
      name: "Business",
      subcategories: ["Accountant", "Marketing Manager", "Sales Representative", "HR Manager", "Project Manager", "Financial Advisor", "Consultant", "Business Analyst"]
    },
    creative: {
      name: "Creative",
      subcategories: ["Graphic Designer", "Photographer", "Videographer", "Artist", "Writer", "Journalist", "Translator", "Content Creator"]
    }
  };

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    setSelectedSubcategory(""); // Reset subcategory when category changes
  };

  const professionals = [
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
      name: "Fatima Rezaei",
      profession: "Software Engineer",
      location: "Herat",
      rating: 4.8,
      reviews: 89,
      experience: "8+ years",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      verified: true
    },
    {
      id: 3,
      name: "Mohammad Karimi",
      profession: "Master Carpenter",
      location: "Mazar-i-Sharif",
      rating: 4.7,
      reviews: 203,
      experience: "20+ years",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      verified: true
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Search Section */}
      <section className="py-12 bg-hero-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Find Afghan Professionals
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Connect with verified professionals across all fields
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            {/* Quick Search */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search professionals..." 
                    className="pl-10 bg-white/90 border-white/20"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => setShowAdvancedSearch(!showAdvancedSearch)}
                  className="bg-white/20 border-white/30 text-white hover:bg-white/30 whitespace-nowrap"
                >
                  Advanced Search Options
                  {showAdvancedSearch ? (
                    <ChevronUp className="w-4 h-4 ml-2" />
                  ) : (
                    <ChevronDown className="w-4 h-4 ml-2" />
                  )}
                </Button>
                <Button variant="hero" className="whitespace-nowrap">
                  Search
                </Button>
              </div>

              {/* Advanced Search Options */}
              {showAdvancedSearch && !searchQuery && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-white/20">
                  <Select onValueChange={handleCategoryChange} value={selectedCategory}>
                    <SelectTrigger className="bg-white/90 border-white/20">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(categories).map(([key, category]) => (
                        <SelectItem key={key} value={key}>{category.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select onValueChange={setSelectedSubcategory} value={selectedSubcategory} disabled={!selectedCategory}>
                    <SelectTrigger className="bg-white/90 border-white/20">
                      <SelectValue placeholder="Subcategory" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedCategory && categories[selectedCategory as keyof typeof categories]?.subcategories.map((subcategory) => (
                        <SelectItem key={subcategory} value={subcategory}>{subcategory}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select onValueChange={setSelectedLocation} value={selectedLocation}>
                    <SelectTrigger className="bg-white/90 border-white/20">
                      <SelectValue placeholder="Location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kabul">Kabul</SelectItem>
                      <SelectItem value="herat">Herat</SelectItem>
                      <SelectItem value="mazar">Mazar-i-Sharif</SelectItem>
                      <SelectItem value="kandahar">Kandahar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Show message when search query is used */}
              {searchQuery && showAdvancedSearch && (
                <div className="text-center text-white/80 text-sm">
                  Advanced search options are disabled when using text search
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-foreground">
              {professionals.length} Professionals Found
            </h2>
            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rating</SelectItem>
                <SelectItem value="reviews">Most Reviews</SelectItem>
                <SelectItem value="experience">Most Experience</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {professionals.map((professional) => (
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
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default FindProfessionals;