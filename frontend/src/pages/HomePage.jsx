import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardFooter } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { PublicHeader } from '../components/layout/PublicHeader';
import { Footer } from '../components/layout/Footer';
import { Star, Clock, TrendingUp, Shield, DollarSign, Users, ChevronRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { useApp } from '../context/AppContext';

import { useState, useEffect } from 'react';
import { recipeService } from '../services/recipeService';
import { chefService } from '../services/chefService';

function HomePage() {
  const { user } = useApp();
  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [topChefs, setTopChefs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const recipes = await recipeService.getAll();
        const chefs = await chefService.getAll();
        
        // Data is already normalized by services, but let's be double safe
        const safeRecipes = Array.isArray(recipes) ? recipes : [];
        const safeChefs = Array.isArray(chefs) ? chefs : [];

        setFeaturedRecipes(safeRecipes.slice(0, 4));
        setTopChefs(safeChefs.slice(0, 3));
        setError(null);
      } catch (error) {
        console.error('Error fetching homepage data:', error);
        setError('Failed to load homepage data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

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
                {user ? (
                  <>
                    <Link to={`/${user.role}/dashboard`}>
                      <Button size="lg" className="rounded-xl w-full sm:w-auto">
                        Go to {user.role === 'admin' ? 'Admin' : user.role === 'chef' ? 'Chef' : 'User'} Dashboard
                      </Button>
                    </Link>
                    {user.role === 'chef' ? (
                      <Link to="/chef/add-recipe">
                        <Button size="lg" variant="outline" className="rounded-xl w-full sm:w-auto">
                          Add Recipe
                        </Button>
                      </Link>
                    ) : user.role === 'admin' ? (
                      <Link to="/admin/users">
                        <Button size="lg" variant="outline" className="rounded-xl w-full sm:w-auto">
                          Manage Users
                        </Button>
                      </Link>
                    ) : (
                      <Link to="/explore">
                        <Button size="lg" variant="outline" className="rounded-xl w-full sm:w-auto">
                          Explore Recipes
                        </Button>
                      </Link>
                    )}
                  </>
                ) : (
                  <>
                    <Link to="/signup">
                      <Button size="lg" className="rounded-xl w-full sm:w-auto">
                        Join Now / Sign Up
                      </Button>
                    </Link>
                    <Link to="/explore">
                      <Button size="lg" variant="outline" className="rounded-xl w-full sm:w-auto">
                        Explore Recipes
                      </Button>
                    </Link>
                  </>
                )}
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
                  className="w-full h-[400px] object-cover" />
                
              </div>
              <Link to="/recipe/1">
                <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-4 shadow-lg border border-border hover:shadow-xl transition-shadow cursor-pointer">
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
              </Link>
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
          {error && (
            <div className="bg-destructive/10 text-destructive p-4 rounded-xl text-center mb-8">
              {error}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading ? (
              [1, 2, 3, 4].map((i) => (
                <div key={i} className="h-80 bg-muted animate-pulse rounded-2xl" />
              ))
            ) : (
              featuredRecipes.map((recipe) => (
                <Card key={recipe.id} className="rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48">
                    <img
                      src={recipe.imageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                      alt={recipe.title}
                      className="w-full h-full object-cover" />
                    <Badge className="absolute top-3 right-3 rounded-full">
                      {recipe.categoryName || "Uncategorized"}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title || "Untitled Recipe"}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {recipe.description || "No description available"}
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-primary text-primary" />
                        <span>{recipe.rating || "5.0"}</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{recipe.cookTime || "N/A"}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-4 pt-0 flex justify-between items-center">
                    <span className="text-lg font-bold">${recipe.price || 0}</span>
                    <Link to={`/recipe/${recipe.id}`}>
                      <Button size="sm" className="rounded-xl">View Recipe</Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))
            )}
            {!loading && !error && featuredRecipes.length === 0 && (
              <div className="col-span-full py-20 text-center">
                <p className="text-muted-foreground">No featured recipes available at the moment.</p>
              </div>
            )}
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
            {loading ? (
              [1, 2, 3].map((i) => (
                <div key={i} className="h-64 bg-muted animate-pulse rounded-2xl" />
              ))
            ) : (
              topChefs.map((chef) => (
                <Card key={chef.id} className="rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
                    <Avatar className="h-24 w-24 mx-auto mb-4">
                    <AvatarImage src={chef.profileImage || chef.imageUrl} alt={chef.fullName || chef.name || "Chef"} />
                    <AvatarFallback>{(chef.fullName || chef.name || "C").charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="font-semibold mb-1">{chef.fullName || chef.name || "Unknown Chef"}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{chef.specialty || 'Chef'}</p>
                  <div className="flex justify-center gap-6 mb-4">
                    <div>
                      <p className="text-xl font-bold">{chef.recipeCount || 0}</p>
                      <p className="text-xs text-muted-foreground">Recipes</p>
                    </div>
                    <div>
                      <p className="text-xl font-bold">{chef.followers || 0}</p>
                      <p className="text-xs text-muted-foreground">Followers</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="text-xl font-bold">{chef.rating || '5.0'}</span>
                    </div>
                  </div>
                  <Link to={`/chef/${chef.id}`}>
                    <Button variant="outline" className="rounded-xl w-full">
                      View Profile
                    </Button>
                  </Link>
                </Card>
              ))
            )}
            {!loading && !error && topChefs.length === 0 && (
              <div className="col-span-full py-10 text-center">
                <p className="text-muted-foreground">No top chefs found.</p>
              </div>
            )}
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



      <Footer />
    </div>);

}
export default HomePage;
