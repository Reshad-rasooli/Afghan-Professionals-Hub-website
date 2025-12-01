import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Phone, Mail, Star, Award, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  
  // Mock user data
  const [userData, setUserData] = useState({
    name: "Dr. Ahmad Zmarai",
    title: "Senior Cardiologist",
    location: "Kabul, Afghanistan",
    email: "ahmad.zmarai@email.com",
    phone: "+93 123 456 789",
    bio: "Experienced cardiologist with over 15 years of practice. Specialized in interventional cardiology and heart surgery. Committed to providing excellent healthcare services to the Afghan community.",
    experience: "15+ years",
    rating: 4.9,
    reviews: 127,
    clients: 850
  });

  const skills = ["Heart Surgery", "Interventional Cardiology", "Preventive Care", "Emergency Medicine"];
  const certifications = ["Board Certified Cardiologist", "Advanced Cardiac Life Support", "Interventional Cardiology Fellowship"];

  return (
    <div className="min-h-screen bg-section-gradient">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Profile Header */}
          <Card className="shadow-card-soft border-border/20">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex flex-col items-center md:items-start">
                  <Avatar className="h-32 w-32 mb-4">
                    <AvatarImage src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" />
                    <AvatarFallback className="text-2xl">AZ</AvatarFallback>
                  </Avatar>
                  <Button 
                    variant={isEditing ? "default" : "outline"} 
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    {isEditing ? "Save Changes" : "Edit Profile"}
                  </Button>
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h1 className="text-3xl font-bold text-foreground mb-2">{userData.name}</h1>
                      <p className="text-xl text-muted-foreground mb-2">{userData.title}</p>
                      <div className="flex items-center text-muted-foreground mb-4">
                        <MapPin className="h-4 w-4 mr-2" />
                        {userData.location}
                      </div>
                    </div>
                    
                    <div className="flex gap-4 text-center">
                      <div>
                        <div className="flex items-center mb-1">
                          <Star className="h-4 w-4 text-accent mr-1" />
                          <span className="font-semibold">{userData.rating}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{userData.reviews} reviews</p>
                      </div>
                      <div>
                        <div className="flex items-center mb-1">
                          <Users className="h-4 w-4 text-primary mr-1" />
                          <span className="font-semibold">{userData.clients}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">clients</p>
                      </div>
                      <div>
                        <div className="flex items-center mb-1">
                          <Award className="h-4 w-4 text-accent mr-1" />
                          <span className="font-semibold">{userData.experience}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">experience</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-muted-foreground">
                      <Mail className="h-4 w-4 mr-2" />
                      {userData.email}
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Phone className="h-4 w-4 mr-2" />
                      {userData.phone}
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">{userData.bio}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Profile Details */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="skills">Skills & Certifications</TabsTrigger>
              <TabsTrigger value="contact">Contact Information</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-6">
              <Card className="shadow-card-soft border-border/20">
                <CardHeader>
                  <CardTitle>Professional Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Specializations</h4>
                      <div className="flex flex-wrap gap-2">
                        {skills.map((skill, index) => (
                          <Badge key={index} variant="secondary">{skill}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Languages</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Dari</Badge>
                        <Badge variant="outline">Pashto</Badge>
                        <Badge variant="outline">English</Badge>
                        <Badge variant="outline">Urdu</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="skills" className="space-y-6">
              <Card className="shadow-card-soft border-border/20">
                <CardHeader>
                  <CardTitle>Skills & Expertise</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-3">Core Skills</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {skills.map((skill, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <span>{skill}</span>
                            <Badge variant="default">Expert</Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-3">Certifications</h4>
                      <div className="space-y-2">
                        {certifications.map((cert, index) => (
                          <div key={index} className="flex items-center p-3 bg-muted rounded-lg">
                            <Award className="h-5 w-5 text-accent mr-3" />
                            <span>{cert}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="contact" className="space-y-6">
              <Card className="shadow-card-soft border-border/20">
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                  <CardDescription>Manage your contact details and availability</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {isEditing ? (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" value={userData.email} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" value={userData.phone} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input id="location" value={userData.location} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bio">Bio</Label>
                        <Textarea id="bio" value={userData.bio} rows={4} />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <Mail className="h-5 w-5 text-muted-foreground mr-3" />
                        <span>{userData.email}</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-5 w-5 text-muted-foreground mr-3" />
                        <span>{userData.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-5 w-5 text-muted-foreground mr-3" />
                        <span>{userData.location}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Profile;