import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardFooter } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { PublicHeader } from '../components/layout/PublicHeader';
import { Footer } from '../components/layout/Footer';
import { mockRecipes, mockChefs } from '../data/mockData';
import { Star, Clock, TrendingUp, Shield, DollarSign, Users, ChevronRight, Mail } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';

export function HomePage() {
  const featuredRecipes = mockRecipes.slice(0, 4);
  const topChefs = mockChefs.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="rounded-full">New Platform Launch</Badge>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Discover, Share & Monetize Recipes
              </h1>
              <p className="text-lg text-muted-foreground">
                Join thousands of food lovers and chefs sharing their culinary creations. 
                Explore premium recipes or start earning from your cooking expertise.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/login">
                  <Button size="lg" className="rounded-xl w-full sm:w-auto">
                    Join Now
                  </Button>
                </Link>
                <Link to="/explore">
                  <Button size="lg" variant="outline" className="rounded-xl w-full sm:w-auto">
                    Explore Recipes
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <p className="text-2xl font-bold">10K+</p>
                  <p className="text-sm text-muted-foreground">Recipes</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">5K+</p>
                  <p className="text-sm text-muted-foreground">Chefs</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">50K+</p>
                  <p className="text-sm text-muted-foreground">Users</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800"
                  alt="Delicious food"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-4 shadow-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-primary/10 p-3">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Trending Recipe</p>
                    <p className="font-semibold">Chocolate Lava Cake</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Recipes</h2>
              <p className="text-muted-foreground">Handpicked by our culinary experts</p>
            </div>
            <Link to="/explore">
              <Button variant="ghost" className="rounded-xl">
                View All <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredRecipes.map((recipe) => (
              <Card key={recipe.id} className="rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-3 right-3 rounded-full">
                    {recipe.category}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {recipe.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span>{recipe.rating}</span>
                      <span className="text-muted-foreground">({recipe.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{recipe.cookTime}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0 flex justify-between items-center">
                  <span className="text-lg font-bold">${recipe.price}</span>
                  <Link to={`/recipe/${recipe.id}`}>
                    <Button size="sm" className="rounded-xl">View Recipe</Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Top Chefs */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Top Chefs</h2>
            <p className="text-muted-foreground">Learn from the best in the culinary world</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topChefs.map((chef) => (
              <Card key={chef.id} className="rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
                <Avatar className="h-24 w-24 mx-auto mb-4">
                  <AvatarImage src={chef.avatar} alt={chef.name} />
                  <AvatarFallback>{chef.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h3 className="font-semibold mb-1">{chef.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{chef.specialty}</p>
                <div className="flex justify-center gap-6 mb-4">
                  <div>
                    <p className="text-xl font-bold">{chef.recipes}</p>
                    <p className="text-xs text-muted-foreground">Recipes</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold">{chef.followers}</p>
                    <p className="text-xs text-muted-foreground">Followers</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    <span className="text-xl font-bold">{chef.rating}</span>
                  </div>
                </div>
                <Link to={`/chef/${chef.id}`}>
                  <Button variant="outline" className="rounded-xl w-full">
                    View Profile
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose RecipeNest */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Why Choose RecipeNest</h2>
            <p className="text-muted-foreground">Everything you need in one platform</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="inline-block rounded-2xl bg-primary/10 p-6">
                <Shield className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Quality Guaranteed</h3>
              <p className="text-muted-foreground">
                All recipes are reviewed and tested by our culinary experts
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="inline-block rounded-2xl bg-secondary/10 p-6">
                <DollarSign className="h-12 w-12 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold">Monetize Your Skills</h3>
              <p className="text-muted-foreground">
                Turn your culinary passion into a profitable business
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="inline-block rounded-2xl bg-accent/30 p-6">
                <Users className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Vibrant Community</h3>
              <p className="text-muted-foreground">
                Connect with food lovers and chefs from around the world
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4">
          <Card className="rounded-3xl p-8 md:p-12 max-w-3xl mx-auto text-center">
            <div className="inline-block rounded-2xl bg-primary/10 p-4 mb-6">
              <Mail className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-muted-foreground mb-6">
              Get weekly recipe updates, cooking tips, and exclusive offers delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="rounded-xl flex-1"
              />
              <Button className="rounded-xl">Subscribe</Button>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}