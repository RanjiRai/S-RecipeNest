import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardFooter } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Home, LayoutDashboard,
  Search as SearchIcon,
  Bookmark,
  ShoppingBag,
  User,
  Settings,
  LogOut,
  Star,
  Clock,
  Heart,
  Filter } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue } from
'../../components/ui/select';
import { useApp } from '../../context/AppContext';
import { recipeService } from '../../services/recipeService';
import { categoryService } from '../../services/categoryService';
import { bookmarkService } from '../../services/bookmarkService';

function ExplorePage() {
  const { addNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [recipes, setRecipes] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [recipesData, catsData] = await Promise.all([
          recipeService.getAll(),
          categoryService.getAll()
        ]);
        setRecipes(Array.isArray(recipesData) ? recipesData : []);
        setCategoriesList(Array.isArray(catsData) ? catsData : []);
      } catch (error) {
        console.error('Error fetching explore data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const sidebarItems = [
  { icon: Home, label: 'Home', href: '/', active: false },
  { icon: LayoutDashboard, label: 'Dashboard', href: '/user/dashboard', active: false },
  { icon: SearchIcon, label: 'Explore Recipes', href: '/user/explore', active: true },
  { icon: Bookmark, label: 'My Saved Recipes', href: '/user/saved', active: false },

  { icon: User, label: 'Profile', href: '/user/profile', active: false },
  { icon: Settings, label: 'Settings', href: '/user/settings', active: false },
  { icon: LogOut, label: 'Logout', href: '/', active: false }];


  const mobileNavItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/user/dashboard' },
  { icon: SearchIcon, label: 'Explore', href: '/user/explore' },
  { icon: Bookmark, label: 'Saved', href: '/user/saved' },
  { icon: User, label: 'Profile', href: '/user/profile' }];


  const breadcrumbs = [
  { label: 'Dashboard', href: '/user/dashboard' },
  { label: 'Explore Recipes' }];


  const handleSaveRecipe = async (recipeId, recipeTitle) => {
    try {
      await bookmarkService.addBookmark(recipeId);
      addNotification(`"${recipeTitle}" saved to your collection`, 'success');
    } catch (error) {
      console.error('Error saving recipe:', error);
      addNotification('Failed to save recipe', 'error');
    }
  };

  const safeRecipes = Array.isArray(recipes) ? recipes : [];
  const filteredRecipes = safeRecipes.filter((recipe) => {
    const titleMatch = (recipe.title || "").toLowerCase().includes(searchQuery.toLowerCase());
    const chefMatch = (recipe.chefName || "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSearch = titleMatch || chefMatch;
    const matchesCategory = selectedCategory === 'all' || recipe.categoryName === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}>
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Explore Recipes</h1>
          <p className="text-muted-foreground">
            Discover amazing recipes from talented chefs around the world.
          </p>
        </div>

        {/* Search and Filter */}
        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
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
              <Button variant="outline" className="rounded-xl">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            className="rounded-full whitespace-nowrap">
            
            All Recipes
          </Button>
          {categoriesList.map((cat) =>
            <Button
              key={cat.id}
              variant={selectedCategory === cat.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(cat.name)}
              className="rounded-full whitespace-nowrap">
              {cat.name}
            </Button>
          )}
        </div>

        {/* Results */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-muted-foreground">
              {loading ? 'Searching recipes...' : `Showing ${filteredRecipes.length} recipes`}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              [1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-80 bg-muted animate-pulse rounded-2xl" />
              ))
            ) : (
              filteredRecipes.map((recipe) => (
                <Card key={recipe.id} className="rounded-2xl overflow-hidden hover:shadow-lg transition-all group">
                  <div className="relative h-48">
                    <img
                      src={recipe.imageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                      alt={recipe.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    <Badge className="absolute top-3 left-3 rounded-full">
                      {recipe.categoryName || 'General'}
                    </Badge>
                    <Button
                      size="icon"
                      variant="secondary"
                      className="absolute top-3 right-3 rounded-full h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => handleSaveRecipe(recipe.id, recipe.title)}>
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title || 'Untitled Recipe'}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {recipe.description || 'No description available'}
                    </p>
                    <div className="flex items-center gap-3 text-sm mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        <span className="font-medium">{recipe.rating || '5.0'}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{recipe.cookTime || '30 mins'}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">by {recipe.chefName || 'Unknown Chef'}</p>
                      <p className="font-bold text-primary">${recipe.price || '0.00'}</p>
                    </div>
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

          {!loading && filteredRecipes.length === 0 && (
            <div className="text-center py-12">
              <SearchIcon className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">No recipes found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>);

}
export default ExplorePage;
