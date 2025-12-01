import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Stethoscope, 
  Hammer, 
  Code, 
  GraduationCap, 
  Calculator, 
  Palette,
  Car,
  ChefHat,
  Building,
  Scissors,
  TrendingUp
} from "lucide-react";

const categories = [
  { name: "Medical", icon: Stethoscope, count: "2,340", gradient: "from-red-500 to-rose-600" },
  { name: "Skilled Trades", icon: Hammer, count: "1,890", gradient: "from-orange-500 to-amber-600" },
  { name: "Technology", icon: Code, count: "1,250", gradient: "from-blue-500 to-cyan-600" },
  { name: "Education", icon: GraduationCap, count: "980", gradient: "from-green-500 to-emerald-600" },
  { name: "Business", icon: Calculator, count: "756", gradient: "from-purple-500 to-violet-600" },
  { name: "Creative", icon: Palette, count: "643", gradient: "from-pink-500 to-rose-600" },
  { name: "Automotive", icon: Car, count: "432", gradient: "from-gray-500 to-slate-600" },
  { name: "Culinary", icon: ChefHat, count: "398", gradient: "from-yellow-500 to-orange-600" },
  { name: "Construction", icon: Building, count: "789", gradient: "from-stone-500 to-gray-600" },
  { name: "Beauty & Wellness", icon: Scissors, count: "245", gradient: "from-rose-500 to-pink-600" },
];

const Categories = () => {
  return (
    <section className="py-12 sm:py-20 bg-section-gradient relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-10 right-10 w-20 h-20 bg-accent-gradient rounded-full blur-2xl opacity-20 animate-float"></div>
        <div className="absolute bottom-10 left-10 w-16 h-16 bg-hero-gradient rounded-full blur-xl opacity-25 animate-float" style={{animationDelay: '1.5s'}}></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 sm:mb-12 animate-fade-in">
          <div className="inline-flex items-center px-4 py-2 bg-glass-gradient backdrop-blur border border-white/20 rounded-full text-sm font-medium text-foreground mb-4">
            <TrendingUp className="h-4 w-4 mr-2 text-accent" />
            10+ Professional Categories
          </div>
          
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4">
            Explore Professional 
            <span className="bg-hero-gradient bg-clip-text text-transparent"> Categories</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover talented professionals across every field. From traditional crafts to modern technology - 
            find the expertise you need.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 mb-8 sm:mb-12">
          {categories.map((category, index) => (
            <Card 
              key={category.name} 
              className="group hover:shadow-glow transition-all duration-300 cursor-pointer bg-card-gradient border-white/20 hover:scale-105 animate-scale-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <CardContent className="p-3 sm:p-4 lg:p-6 text-center">
                <div className="mb-3 sm:mb-4">
                  <div className={`h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 mx-auto bg-gradient-to-br ${category.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    <category.icon className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-white" />
                  </div>
                </div>
                <h3 className="font-semibold text-foreground mb-1 text-xs sm:text-sm lg:text-base">{category.name}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">{category.count} professionals</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center animate-slide-up">
          <Button variant="glass" size="lg" className="px-8 py-4 text-base sm:text-lg">
            View All Categories
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Categories;