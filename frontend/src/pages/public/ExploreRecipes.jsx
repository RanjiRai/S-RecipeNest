import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router';
import { recipeService } from '../../services/recipeService';
import { categoryService } from '../../services/categoryService';
import { bookmarkService } from '../../services/bookmarkService';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Card, CardContent, CardFooter } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import {
  Search,
  Star,
  Clock,
  Heart,
  ChefHat
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '../../components/ui/select';

function ExploreRecipes() {
  const navigate = useNavigate();
  const { user, addNotification } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('popular');
  const [recipes, setRecipes] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleSaveRecipe = async (e, recipe) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      navigate("/login");
      return;
    }

    console.log("Saving recipe id:", recipe.id);

    try {
      await bookmarkService.addBookmark(recipe.id);
      addNotification('Recipe saved successfully.', 'success');
    } catch (error) {
      console.error('Error saving recipe:', error);
      addNotification(error.message || 'Failed to save recipe.', 'error');
    }
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryService.getAll();
        setCategoriesList(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error fetching categories:', error);
        setCategoriesList([]);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams();
        if (searchQuery) params.append('search', searchQuery);
        if (selectedCategory !== 'all') params.append('category', selectedCategory);
        if (sortBy) params.append('sort', sortBy);
        
        const data = await recipeService.getRecipes(params.toString());
        setRecipes(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error fetching recipes:', error);
        setError("Failed to load recipes. Please try again.");
        setRecipes([]);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipes();
  }, [searchQuery, selectedCategory, sortBy]);

  const filteredRecipes = recipes;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-secondary/5 to-background py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4 rounded-full">
                <ChefHat className="h-3 w-3 mr-1" />
                {(recipes || []).length} Recipes Available
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Explore Delicious Recipes
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Discover amazing recipes from talented chefs around the world. Find your next culinary adventure!
              </p>
            </div>
          </div>
        </section>

        {/* Search & Filter Section */}
        <section className="py-8 border-b bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <Card className="rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-4 mb-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search recipes, chefs, ingredients..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 rounded-xl" />
                      
                    </div>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="rounded-xl md:w-48">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {categoriesList.map((cat) =>
                          <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="rounded-xl md:w-48">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="popular">Most Popular</SelectItem>
                        <SelectItem value="newest">Newest First</SelectItem>
                        <SelectItem value="price-low">Price: Low to High</SelectItem>
                        <SelectItem value="price-high">Price: High to Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Category Pills */}
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    <Button
                      variant={selectedCategory === 'all' ? 'default' : 'outline'}
                      onClick={() => setSelectedCategory('all')}
                      className="rounded-full whitespace-nowrap"
                      size="sm">
                      All Recipes
                    </Button>
                    {categoriesList.map((cat) =>
                      <Button
                        key={cat.id}
                        variant={selectedCategory === cat.name ? 'default' : 'outline'}
                        onClick={() => setSelectedCategory(cat.name)}
                        className="rounded-full whitespace-nowrap"
                        size="sm">
                        {cat.name}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex justify-between items-center mb-6">
                <p className="text-sm text-muted-foreground">
                  {loading ? 'Searching recipes...' : `Showing ${(recipes || []).length} ${(recipes || []).length === 1 ? 'recipe' : 'recipes'}`}
                </p>
              </div>

              {error && (
                <div className="bg-destructive/10 text-destructive p-4 rounded-xl text-center mb-8">
                  {error}
                </div>
              )}

              {/* Recipe Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                  [1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="h-96 bg-muted animate-pulse rounded-2xl" />
                  ))
                ) : (
                  filteredRecipes.map((recipe) => (
                    <Card
                      key={recipe.id}
                      className="rounded-2xl overflow-hidden hover:shadow-xl transition-all group">
                      <div className="relative h-48">
                        <img
                          src={recipe.imageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                          alt={recipe.title || "Recipe"}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        <Badge className="absolute top-3 left-3 rounded-full">
                          {recipe.categoryName || "General"}
                        </Badge>
                        <Button
                          size="icon"
                          variant="secondary"
                          onClick={(e) => handleSaveRecipe(e, recipe)}
                          className="absolute top-3 right-3 rounded-full h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Heart className="h-4 w-4" />
                        </Button>
                        <div className="absolute bottom-3 right-3">
                          <Badge className="rounded-full bg-background/90 text-foreground">
                            ${recipe.price || "0.00"}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title || "Untitled Recipe"}</h3>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {recipe.description || "No description available"}
                        </p>
                        <div className="flex items-center justify-between mb-3">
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
                          <Badge variant="outline" className="rounded-full">
                            {recipe.difficulty || "Easy"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">by {recipe.chefName || "Unknown Chef"}</p>
                      </CardContent>
                      <CardFooter className="p-4 pt-0">
                        <Link to={`/recipe/${recipe.id}`} className="w-full">
                          <Button className="w-full rounded-xl">
                            View Recipe
                          </Button>
                        </Link>
                      </CardFooter>
                    </Card>
                  ))
                )}
              </div>

              {/* Empty State */}
              {(filteredRecipes || []).length === 0 &&
              <div className="text-center py-12">
                  <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">No recipes found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your search or filter criteria
                  </p>
                  <Button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="rounded-xl">
                  
                    Clear Filters
                  </Button>
                </div>
              }
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Start Cooking?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join RecipeNest today and get access to thousands of premium recipes from expert chefs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/login">
                  <Button size="lg" className="rounded-xl w-full sm:w-auto">
                    Sign Up Free
                  </Button>
                </Link>
                <Link to="/chefs">
                  <Button size="lg" variant="outline" className="rounded-xl w-full sm:w-auto">
                    Browse Chefs
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>);

}
export default ExploreRecipes;
