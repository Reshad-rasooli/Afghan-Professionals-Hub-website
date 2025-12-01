import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Video, 
  Users, 
  Award, 
  TrendingUp, 
  FileText,
  Calendar,
  MessageCircle,
  Download,
  ExternalLink
} from "lucide-react";

const Resources = () => {
  const resourceCategories = [
    {
      icon: BookOpen,
      title: "Professional Development",
      description: "Courses and guides to advance your career",
      items: [
        { title: "Leadership Skills for Afghan Professionals", type: "Course", duration: "4 weeks" },
        { title: "Digital Marketing in Afghanistan", type: "Workshop", duration: "2 days" },
        { title: "Project Management Basics", type: "Guide", duration: "Self-paced" }
      ]
    },
    {
      icon: Video,
      title: "Training Videos",
      description: "Video tutorials and masterclasses",
      items: [
        { title: "Building Your Professional Network", type: "Video", duration: "45 min" },
        { title: "Effective Communication Skills", type: "Masterclass", duration: "2 hours" },
        { title: "Time Management Techniques", type: "Tutorial", duration: "30 min" }
      ]
    },
    {
      icon: Award,
      title: "Certifications",
      description: "Get certified in various professional skills",
      items: [
        { title: "Afghan Professional Excellence Certificate", type: "Certification", duration: "6 weeks" },
        { title: "Digital Literacy Certification", type: "Certificate", duration: "4 weeks" },
        { title: "Customer Service Excellence", type: "Badge", duration: "2 weeks" }
      ]
    },
    {
      icon: Users,
      title: "Community Forums",
      description: "Connect and learn from other professionals",
      items: [
        { title: "Medical Professionals Network", type: "Forum", members: "1,234" },
        { title: "Tech Innovators Afghanistan", type: "Group", members: "856" },
        { title: "Skilled Trades Community", type: "Discussion", members: "2,103" }
      ]
    }
  ];

  const quickLinks = [
    { title: "Professional Standards Guide", icon: FileText, category: "Guidelines" },
    { title: "Industry Salary Reports", icon: TrendingUp, category: "Research" },
    { title: "Job Search Strategies", icon: BookOpen, category: "Career" },
    { title: "Networking Events Calendar", icon: Calendar, category: "Events" },
    { title: "Mentorship Program", icon: Users, category: "Support" },
    { title: "Professional Templates", icon: Download, category: "Tools" }
  ];

  const featuredResources = [
    {
      title: "Afghanistan Professional Development Report 2024",
      description: "Comprehensive analysis of professional growth opportunities in Afghanistan",
      type: "Report",
      downloadCount: "2.3k",
      featured: true
    },
    {
      title: "Building Resilient Professional Networks",
      description: "A guide to creating lasting professional relationships in challenging times",
      type: "E-book",
      downloadCount: "1.8k",
      featured: true
    },
    {
      title: "Digital Transformation for Afghan Businesses",
      description: "How professionals can leverage technology for growth",
      type: "Webinar Series",
      downloadCount: "3.1k",
      featured: true
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="py-12 bg-hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Professional Resources
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Access training, guides, and tools to advance your professional career in Afghanistan
          </p>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8">Featured Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {featuredResources.map((resource, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:scale-105 bg-card-gradient border-white/10">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <Badge variant="default" className="bg-success-gradient">
                      Featured
                    </Badge>
                    <Badge variant="outline">{resource.type}</Badge>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {resource.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{resource.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {resource.downloadCount} downloads
                    </span>
                    <Button variant="default" size="sm">
                      <Download className="w-4 h-4 mr-1" />
                      Access
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Website Learning Resources */}
      <section className="py-12 bg-glass-gradient">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Learn About Our Platform</h2>
          
          {/* Manual and Video Tutorial Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="bg-card-gradient border-white/10">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary-gradient rounded-xl flex items-center justify-center shadow-glow">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Manual & Guides</CardTitle>
                    <p className="text-muted-foreground">PDF guides and documentation to help you navigate our platform</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer group">
                    <div>
                      <h4 className="font-medium group-hover:text-primary transition-colors">Getting Started Guide</h4>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Badge variant="secondary" className="text-xs">PDF</Badge>
                        <span>• 24 pages</span>
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer group">
                    <div>
                      <h4 className="font-medium group-hover:text-primary transition-colors">Professional Profile Setup</h4>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Badge variant="secondary" className="text-xs">PDF</Badge>
                        <span>• 16 pages</span>
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer group">
                    <div>
                      <h4 className="font-medium group-hover:text-primary transition-colors">Search & Connect Manual</h4>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Badge variant="secondary" className="text-xs">PDF</Badge>
                        <span>• 12 pages</span>
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card-gradient border-white/10">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary-gradient rounded-xl flex items-center justify-center shadow-glow">
                    <Video className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Video Tutorials</CardTitle>
                    <p className="text-muted-foreground">YouTube video guides to master our platform features</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer group">
                    <div>
                      <h4 className="font-medium group-hover:text-primary transition-colors">Platform Overview</h4>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Badge variant="secondary" className="text-xs">YouTube</Badge>
                        <span>• 8 min</span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer group">
                    <div>
                      <h4 className="font-medium group-hover:text-primary transition-colors">Creating Your Profile</h4>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Badge variant="secondary" className="text-xs">YouTube</Badge>
                        <span>• 12 min</span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer group">
                    <div>
                      <h4 className="font-medium group-hover:text-primary transition-colors">Finding & Connecting with Professionals</h4>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Badge variant="secondary" className="text-xs">YouTube</Badge>
                        <span>• 15 min</span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Professional Development Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resourceCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <Card key={index} className="bg-card-gradient border-white/10">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-primary-gradient rounded-xl flex items-center justify-center shadow-glow">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{category.title}</CardTitle>
                        <p className="text-muted-foreground">{category.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {category.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer group">
                          <div>
                            <h4 className="font-medium group-hover:text-primary transition-colors">{item.title}</h4>
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <Badge variant="secondary" className="text-xs">{item.type}</Badge>
                              <span>• {item.duration || `${item.members} members`}</span>
                            </div>
                          </div>
                          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Quick Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickLinks.map((link, index) => {
              const IconComponent = link.icon;
              return (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:scale-105 bg-card-gradient border-white/10 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-gradient rounded-lg flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-medium group-hover:text-primary transition-colors">{link.title}</h3>
                        <p className="text-sm text-muted-foreground">{link.category}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-12 bg-hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Updated
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Get the latest professional development resources and opportunities delivered to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
            />
            <Button variant="hero" className="bg-white text-primary hover:bg-white/90">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Resources;