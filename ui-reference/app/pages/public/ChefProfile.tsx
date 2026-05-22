import { useState } from 'react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { mockChefs, mockRecipes } from '../../data/mockData';
import { 
  Star, 
  MapPin, 
  ChefHat,
  Users,
  Mail,
  Globe,
  Instagram,
  Facebook,
  Twitter,
  Clock,
  Heart,
  Share2
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';

export function ChefProfile() {
  // In a real app, get chef ID from URL params
  const chef = mockChefs[0];
  const chefRecipes = mockRecipes.filter(r => r.chef === chef.name);
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/20 via-secondary/10 to-background py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                {/* Chef Image */}
                <div className="relative">
                  <Avatar className="h-40 w-40 md:h-48 md:w-48 border-4 border-background shadow-xl">
                    <AvatarImage src={chef.image} alt={chef.name} />
                    <AvatarFallback className="text-4xl">{chef.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-3">
                    <ChefHat className="h-6 w-6" />
                  </div>
                </div>

                {/* Chef Info */}
                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold mb-2">{chef.name}</h1>
                      <p className="text-lg text-primary font-medium mb-3">
                        {chef.specialty}
                      </p>
                      <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground mb-3">
                        <MapPin className="h-4 w-4" />
                        <span>{chef.location}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        className="rounded-xl"
                        onClick={() => setIsFollowing(!isFollowing)}
                      >
                        {isFollowing ? 'Following' : 'Follow'}
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-xl">
                        <Mail className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 mb-6">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">{chef.recipes}</p>
                      <p className="text-sm text-muted-foreground">Recipes</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-secondary">{chef.followers}</p>
                      <p className="text-sm text-muted-foreground">Followers</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center gap-1 justify-center">
                        <Star className="h-5 w-5 fill-primary text-primary" />
                        <p className="text-2xl font-bold">{chef.rating}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">Rating</p>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-muted-foreground mb-6">
                    Passionate chef with over 10 years of experience in creating authentic and innovative {chef.specialty.toLowerCase()} dishes. 
                    I believe in using fresh, locally-sourced ingredients to bring out the best flavors in every recipe. 
                    Join me on a culinary journey where tradition meets creativity!
                  </p>

                  {/* Social Links */}
                  <div className="flex items-center justify-center md:justify-start gap-3">
                    <Button variant="outline" size="icon" className="rounded-full">
                      <Globe className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full">
                      <Instagram className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full">
                      <Facebook className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full">
                      <Twitter className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <Tabs defaultValue="recipes" className="w-full">
                <TabsList className="rounded-xl mb-8">
                  <TabsTrigger value="recipes" className="rounded-lg">
                    Recipes ({chefRecipes.length})
                  </TabsTrigger>
                  <TabsTrigger value="about" className="rounded-lg">
                    About
                  </TabsTrigger>
                  <TabsTrigger value="reviews" className="rounded-lg">
                    Reviews
                  </TabsTrigger>
                </TabsList>

                {/* Recipes Tab */}
                <TabsContent value="recipes">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {chefRecipes.map((recipe) => (
                      <Card 
                        key={recipe.id} 
                        className="rounded-2xl overflow-hidden hover:shadow-lg transition-all group cursor-pointer"
                        onClick={() => window.location.href = `/recipe/${recipe.id}`}
                      >
                        <div className="relative h-48">
                          <img
                            src={recipe.image}
                            alt={recipe.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                          <Badge className="absolute top-3 left-3 rounded-full">
                            {recipe.category}
                          </Badge>
                          <Button
                            size="icon"
                            variant="secondary"
                            className="absolute top-3 right-3 rounded-full h-8 w-8"
                          >
                            <Heart className="h-4 w-4" />
                          </Button>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                            {recipe.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-sm">
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 fill-primary text-primary" />
                                <span className="font-medium">{recipe.rating}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{recipe.cookTime}</span>
                              </div>
                            </div>
                            <p className="font-bold text-primary">${recipe.price}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                {/* About Tab */}
                <TabsContent value="about">
                  <Card className="rounded-2xl">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-4">About {chef.name}</h3>
                      <div className="space-y-4 text-muted-foreground">
                        <p>
                          Welcome to my culinary world! I'm {chef.name}, a passionate chef specializing in {chef.specialty.toLowerCase()}. 
                          My journey in the kitchen started over a decade ago, and I've been perfecting my craft ever since.
                        </p>
                        <p>
                          I believe that food is more than just sustenance—it's an expression of culture, creativity, and love. 
                          Every recipe I create tells a story, combining traditional techniques with modern innovations.
                        </p>
                        <p>
                          Through RecipeNest, I'm excited to share my favorite recipes with you and help you discover 
                          the joy of cooking. Whether you're a beginner or an experienced cook, you'll find something 
                          inspiring in my collection.
                        </p>

                        <div className="mt-6 pt-6 border-t">
                          <h4 className="font-semibold text-foreground mb-3">Specialties</h4>
                          <div className="flex flex-wrap gap-2">
                            <Badge className="rounded-full">Authentic Flavors</Badge>
                            <Badge className="rounded-full">Farm-to-Table</Badge>
                            <Badge className="rounded-full">Seasonal Ingredients</Badge>
                            <Badge className="rounded-full">Traditional Techniques</Badge>
                          </div>
                        </div>

                        <div className="mt-6 pt-6 border-t">
                          <h4 className="font-semibold text-foreground mb-3">Achievements</h4>
                          <ul className="space-y-2 list-disc list-inside">
                            <li>Featured in Culinary Magazine (2023)</li>
                            <li>Best {chef.specialty} Chef Award (2022)</li>
                            <li>Published Cookbook Author</li>
                            <li>10+ Years Professional Experience</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Reviews Tab */}
                <TabsContent value="reviews">
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <Card key={i} className="rounded-2xl">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <Avatar>
                              <AvatarFallback>U{i}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-semibold">User {i}</h4>
                                <div className="flex items-center gap-1">
                                  {[...Array(5)].map((_, j) => (
                                    <Star key={j} className="h-3 w-3 fill-primary text-primary" />
                                  ))}
                                </div>
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">
                                Amazing recipes! The instructions are clear and easy to follow. 
                                I've tried several dishes and they all turned out perfectly.
                              </p>
                              <p className="text-xs text-muted-foreground">2 days ago</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
