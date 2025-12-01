import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  Globe, 
  Award,
  TrendingUp,
  Shield,
  Handshake,
  Star,
  Mail,
  Phone
} from "lucide-react";

const About = () => {
  const stats = [
    { icon: Users, label: "Registered Professionals", value: "1,742+" },
    { icon: Globe, label: "Cities Covered", value: "34" },
    { icon: Award, label: "Verified Profiles", value: "856" },
    { icon: Handshake, label: "Successful Connections", value: "3,240+" }
  ];

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To create the most comprehensive professional network in Afghanistan, connecting talented individuals with opportunities and fostering economic growth through professional collaboration."
    },
    {
      icon: Eye,
      title: "Our Vision",
      description: "A united Afghanistan where every professional has access to opportunities, resources, and a supportive community that helps them thrive and contribute to national development."
    },
    {
      icon: Heart,
      title: "Our Values",
      description: "We believe in integrity, inclusivity, excellence, and the power of community. Every Afghan professional deserves recognition and the chance to showcase their talents."
    }
  ];

  const team = [
    {
      name: "Ahmad Zmarai",
      role: "Founder & CEO",
      description: "Tech entrepreneur with 15+ years experience in building platforms for emerging markets.",
      image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Soraya Ahmadi",
      role: "Head of Community",
      description: "Community builder passionate about connecting Afghan professionals worldwide.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Rashid Karimi",
      role: "CTO",
      description: "Software architect dedicated to building scalable solutions for professional networking.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Verified Professionals",
      description: "Every professional profile is verified to ensure authenticity and trust in our community."
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Access resources, training, and opportunities designed to advance your professional journey."
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Connect with like-minded professionals and build meaningful relationships across industries."
    },
    {
      icon: Globe,
      title: "Nationwide Reach",
      description: "Covering all provinces and cities in Afghanistan, bringing professionals together regardless of location."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="py-16 bg-hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About Afghan Professionals Hub
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Empowering Afghan professionals to connect, grow, and contribute to the rebuilding and development of our nation through a unified professional network.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="bg-white text-primary hover:bg-white/90">
              Join Our Mission
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-glass-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <Card key={index} className="text-center bg-card-gradient border-white/10">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary-gradient rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-foreground mb-2">{stat.value}</h3>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="text-center bg-card-gradient border-white/10 group hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary-gradient rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow group-hover:scale-110 transition-transform">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-glass-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Our Platform?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We've built a platform specifically designed for the needs of Afghan professionals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="bg-card-gradient border-white/10 group hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary-gradient rounded-lg flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                        <p className="text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Passionate individuals dedicated to empowering Afghan professionals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center bg-card-gradient border-white/10 group hover:shadow-lg transition-all duration-300 hover:scale-105">
                <CardHeader>
                  <div className="w-24 h-24 bg-primary-gradient rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow">
                    <span className="text-white text-2xl font-bold">{member.name.charAt(0)}</span>
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <Badge variant="secondary" className="bg-primary-gradient text-white mx-auto">
                    {member.role}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Get in Touch
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Have questions or suggestions? We'd love to hear from you and improve our platform together.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8">
            <div className="bg-white/10 backdrop-blur-xl rounded-lg p-6 border border-white/20">
              <Mail className="w-8 h-8 text-white mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Email Us</h3>
              <p className="text-white/80">info@afghanprofessionals.com</p>
            </div>
            <div className="bg-white/10 backdrop-blur-xl rounded-lg p-6 border border-white/20">
              <Phone className="w-8 h-8 text-white mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Call Us</h3>
              <p className="text-white/80">+93 (0) 20 123 4567</p>
            </div>
          </div>
          
          <Button variant="hero" size="lg" className="bg-white text-primary hover:bg-white/90">
            Contact Support
          </Button>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default About;