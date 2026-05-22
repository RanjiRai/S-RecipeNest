import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Home, LayoutDashboard,
  Search,
  Bookmark,
  User as UserIcon,
  Settings,
  LogOut,
  Star,
  Clock,
  TrendingUp,
  Heart,
  Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { bookmarkService } from '../services/bookmarkService';
import { recipeService } from '../services/recipeService';

function UserDashboard() {
  const { user } = useApp();
  const navigate = useNavigate();
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [recommendedRecipes, setRecommendedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");
      try {
        const [bookmarksData, recipesData] = await Promise.all([
          bookmarkService.getMyBookmarks(),
          recipeService.getAll('limit=3')
        ]);
        
        setSavedRecipes(Array.isArray(bookmarksData) ? bookmarksData : []);
        setRecommendedRecipes(Array.isArray(recipesData) ? recipesData : []);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setError("Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchData();
  }, [user]);

  const sidebarItems = [
    { icon: Home, label: 'Home', href: '/', active: false },
    { icon: LayoutDashboard, label: 'Dashboard', href: '/user/dashboard', active: true },
    { icon: Search, label: 'Explore Recipes', href: '/explore', active: false },
    { icon: Bookmark, label: 'My Saved Recipes', href: '/user/saved', active: false },
    { icon: UserIcon, label: 'Profile', href: '/user/profile', active: false },
    { icon: Settings, label: 'Settings', href: '/user/settings', active: false },
    { icon: LogOut, label: 'Logout', href: '/', active: false }
  ];

  const mobileNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/user/dashboard' },
    { icon: Search, label: 'Explore', href: '/explore' },
    { icon: Bookmark, label: 'Saved', href: '/user/saved' },
    { icon: UserIcon, label: 'Profile', href: '/user/profile' }
  ];

  const breadcrumbs = [
    { label: 'Dashboard', href: '/user/dashboard' }
  ];

  const safeSavedRecipes = Array.isArray(savedRecipes) ? savedRecipes : [];
  const recentlyViewed = safeSavedRecipes.slice(0, 2);

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}>
      
      <div className="space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome Back!</h1>
          <p className="text-muted-foreground">
            Discover new recipes and continue your culinary journey.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Saved Recipes</p>
                  <p className="text-2xl font-bold mt-1">{loading ? '...' : savedRecipes.length}</p>
                </div>
                <div className="rounded-xl bg-primary/10 p-3">
                  <Bookmark className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>


          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Reviews</p>
                  <p className="text-2xl font-bold mt-1">0</p>
                </div>
                <div className="rounded-xl bg-accent/30 p-3">
                  <Star className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recommended Recipes */}
        <Card className="rounded-2xl">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Recommended for You</CardTitle>
              <Button variant="ghost" size="sm" className="rounded-xl" onClick={() => navigate('/explore')}>
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {loading ? (
                [1, 2, 3].map((i) => (
                  <div key={i} className="h-64 bg-muted animate-pulse rounded-xl" />
                ))
              ) : (
                (recommendedRecipes || []).map((recipe) =>
                  <Card key={recipe.id} className="rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                    <div className="relative h-40">
                      <img
                        src={recipe.imageUrl || recipe.recipeImageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                        alt={recipe.title || recipe.recipeTitle || "Recipe"}
                        className="w-full h-full object-cover" />
                      <Badge className="absolute top-2 right-2 rounded-full">
                        {recipe.categoryName || recipe.recipeCategoryName || "General"}
                      </Badge>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-1 line-clamp-1">{recipe.title || recipe.recipeTitle || "Untitled Recipe"}</h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {recipe.description || "No description available"}
                      </p>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-primary text-primary" />
                          <span>{recipe.rating || '5.0'}</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{recipe.cookTime || "30 mins"}</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Button size="sm" className="w-full rounded-xl" onClick={() => navigate(`/recipe/${recipe.id || recipe.recipeId}`)}>
                        View Recipe - ${recipe.price || "0.00"}
                      </Button>
                    </CardFooter>
                  </Card>
                )
              )}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recently Saved */}
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bookmark className="h-5 w-5" />
                Recently Saved
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {loading ? (
                [1, 2].map((i) => (
                  <div key={i} className="h-20 bg-muted animate-pulse rounded-xl" />
                ))
              ) : (
                (recentlyViewed || []).map((bookmark) =>
                  <div key={bookmark.id} className="flex gap-4 p-3 rounded-xl hover:bg-muted transition-colors cursor-pointer" onClick={() => navigate(`/recipe/${bookmark.recipeId || bookmark.id}`)}>
                    <img
                      src={bookmark.recipeImageUrl || bookmark.imageUrl || bookmark.recipe?.imageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                      alt={bookmark.recipeTitle || bookmark.title || bookmark.recipe?.title}
                      className="w-20 h-20 rounded-xl object-cover" />
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">{bookmark.recipeTitle || bookmark.title || bookmark.recipe?.title || "Untitled Recipe"}</h4>
                      <p className="text-sm text-muted-foreground mb-2">Saved on {bookmark.bookmarkedAt ? new Date(bookmark.bookmarkedAt).toLocaleDateString() : 'recently'}</p>
                    </div>
                  </div>
                )
              )}
              {safeSavedRecipes.length === 0 && !loading && (
                <p className="text-center text-muted-foreground py-4">No saved recipes yet.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>);

}
export default UserDashboard;
