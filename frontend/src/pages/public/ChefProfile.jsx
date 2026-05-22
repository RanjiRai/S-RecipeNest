import { useState, useEffect } from 'react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import {
  Star,
  MapPin,
  ChefHat,
  Mail,
  Globe,
  Camera,
  Heart,
  Clock
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { useNavigate, useParams } from 'react-router';
import { chefService } from '../../services/chefService';
import { recipeService } from '../../services/recipeService';

function ChefProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [chef, setChef] = useState(null);
  const [chefRecipes, setChefRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    const fetchChefData = async () => {
      try {
        setLoading(true);
        const chefData = await chefService.getById(id);
        if (!chefData) {
          setError('Chef not found');
          setLoading(false);
          return;
        }
        setChef(chefData);
        
        // Fetch recipes by this chef
        const recipesData = await recipeService.getAll(`chef=${chefData.name || chefData.fullName}`);
        setChefRecipes(Array.isArray(recipesData) ? recipesData : []);
        setError(null);
      } catch (error) {
        console.error('Error fetching chef profile:', error);
        setError('Failed to load chef profile. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchChefData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-xl">Loading chef profile...</div>
      </div>
    );
  }

  if (!chef || error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">{error || "Chef not found"}</h2>
            <Button onClick={() => navigate(-1)}>Go Back</Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const safeRecipes = Array.isArray(chefRecipes) ? chefRecipes : [];
  const safeReviews = [1, 2, 3]; // Keeping existing mock data but preparing for real data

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
                    <AvatarImage src={chef.profileImage} alt={chef.name || chef.fullName} />
                    <AvatarFallback className="text-4xl">{(chef.name || chef.fullName || "U")[0]}</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-3">
                    <ChefHat className="h-6 w-6" />
                  </div>
                </div>

                {/* Chef Info */}
                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold mb-2">{chef.name || chef.fullName || "Unknown Chef"}</h1>
                      <p className="text-lg text-primary font-medium mb-3">
                        {chef.specialty || "Professional Chef"}
                      </p>
                      <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground mb-3">
                        <MapPin className="h-4 w-4" />
                        <span>{chef.location || "Global"}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        className="rounded-xl"
                        onClick={() => setIsFollowing(!isFollowing)}>
                        {isFollowing ? 'Following' : 'Follow'}
                      </Button>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 mb-6">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">{chef.recipeCount || 0}</p>
                      <p className="text-sm text-muted-foreground">Recipes</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-secondary">{chef.followers || 0}</p>
                      <p className="text-sm text-muted-foreground">Followers</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center gap-1 justify-center">
                        <Star className="h-5 w-5 fill-primary text-primary" />
                        <p className="text-2xl font-bold">{chef.rating || "5.0"}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">Rating</p>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-muted-foreground mb-6">
                    {chef.bio || `Passionate chef with years of experience in creating authentic and innovative ${(chef.specialty || "culinary").toLowerCase()} dishes. I believe in using fresh, locally-sourced ingredients to bring out the best flavors in every recipe.`}
                  </p>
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
                    Recipes ({safeRecipes.length})
                  </TabsTrigger>
                  <TabsTrigger value="about" className="rounded-lg">
                    About
                  </TabsTrigger>
                  <TabsTrigger value="reviews" className="rounded-lg">
                    Reviews ({safeReviews.length})
                  </TabsTrigger>
                </TabsList>

                {/* Recipes Tab */}
                <TabsContent value="recipes">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {safeRecipes.length > 0 ? (
                      safeRecipes.map((recipe) => (
                        <Card
                          key={recipe.id}
                          className="rounded-2xl overflow-hidden hover:shadow-lg transition-all group cursor-pointer"
                          onClick={() => navigate(`/recipe/${recipe.id}`)}>
                            <div className="relative h-48">
                              <img
                                src={recipe.imageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                                alt={recipe.title || "Recipe"}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                              <Badge className="absolute top-3 left-3 rounded-full">
                                {recipe.categoryName || "Uncategorized"}
                              </Badge>
                            </div>
                            <CardContent className="p-4">
                              <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title || "Untitled Recipe"}</h3>
                              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                                {recipe.description || "No description available"}
                              </p>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 text-sm">
                                  <div className="flex items-center gap-1">
                                    <Star className="h-3 w-3 fill-primary text-primary" />
                                    <span className="font-medium">{recipe.rating || "5.0"}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    <span>{recipe.cookTime || "N/A"}</span>
                                  </div>
                                </div>
                                <p className="font-bold text-primary">${recipe.price || 0}</p>
                              </div>
                            </CardContent>
                          </Card>
                      ))
                    ) : (
                      <div className="col-span-full py-12 text-center text-muted-foreground">
                        No recipes found for this chef.
                      </div>
                    )}
                  </div>
                </TabsContent>

                {/* About Tab */}
                <TabsContent value="about">
                  <Card className="rounded-2xl">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-4">About {chef.name || chef.fullName || "the Chef"}</h3>
                      <div className="space-y-4 text-muted-foreground">
                        <p>
                          {chef.bio || "Welcome to my culinary world!"}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Reviews Tab */}
                <TabsContent value="reviews">
                  <div className="space-y-4">
                    {safeReviews.map((i) => (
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
export default ChefProfile;
