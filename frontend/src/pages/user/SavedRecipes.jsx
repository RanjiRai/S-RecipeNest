import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardFooter } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Home, LayoutDashboard,
  Search,
  Bookmark,
  User,
  Settings,
  LogOut,
  Star,
  Clock,
  Trash2,
  Heart } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { bookmarkService } from '../../services/bookmarkService';

function SavedRecipes() {
  const { addNotification, user } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookmarks = async () => {
    try {
      setLoading(true);
      const data = await bookmarkService.getMyBookmarks();
      console.log("Bookmarks from API:", data);
      setSavedRecipes(Array.isArray(data) ? data : []);
      setError("");
    } catch (error) {
      console.error('Error fetching bookmarks:', error);
      setError("Failed to load saved recipes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchBookmarks();
  }, [user]);

  const sidebarItems = [
    { icon: Home, label: 'Home', href: '/', active: false },
    { icon: LayoutDashboard, label: 'Dashboard', href: '/user/dashboard', active: false },
    { icon: Search, label: 'Explore Recipes', href: '/explore', active: false },
    { icon: Bookmark, label: 'My Saved Recipes', href: '/user/saved', active: true },
    { icon: User, label: 'Profile', href: '/user/profile', active: false },
    { icon: Settings, label: 'Settings', href: '/user/settings', active: false },
    { icon: LogOut, label: 'Logout', href: '/', active: false }
  ];

  const mobileNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/user/dashboard' },
    { icon: Search, label: 'Explore', href: '/explore' },
    { icon: Bookmark, label: 'Saved', href: '/user/saved' },
    { icon: User, label: 'Profile', href: '/user/profile' }
  ];

  const breadcrumbs = [
    { label: 'Dashboard', href: '/user/dashboard' },
    { label: 'My Saved Recipes' }
  ];

  const handleRemove = async (bookmarkId, recipeTitle) => {
    try {
      await bookmarkService.removeBookmark(bookmarkId);
      addNotification(`"${recipeTitle}" removed from saved recipes`, 'info');
      fetchBookmarks();
    } catch (error) {
      console.error('Error removing bookmark:', error);
      addNotification('Error removing bookmark', 'error');
    }
  };

  const safeSavedRecipes = Array.isArray(savedRecipes) ? savedRecipes : [];
  const filteredRecipes = safeSavedRecipes.filter((bookmark) => {
    const title = bookmark.title || bookmark.recipeTitle || bookmark.recipe?.title || "";
    return title.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}>
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Saved Recipes</h1>
          <p className="text-muted-foreground">
            Recipes you've bookmarked for later.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Saved</p>
                  <p className="text-3xl font-bold mt-1">
                    {loading ? '...' : safeSavedRecipes.length}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {safeSavedRecipes.length} {safeSavedRecipes.length === 1 ? 'Recipe' : 'Recipes'}
                  </p>
                </div>
                <div className="rounded-xl bg-primary/10 p-3">
                  <Bookmark className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search saved recipes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 rounded-xl" />
            </div>
          </CardContent>
        </Card>

        {error && (
          <div className="bg-destructive/10 text-destructive p-4 rounded-xl text-center">
            {error}
          </div>
        )}

        {/* Saved Recipes Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 bg-muted animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((bookmark) => {
              const title = bookmark.title || bookmark.recipeTitle || bookmark.recipe?.title || "Untitled Recipe";
              const imageUrl = bookmark.imageUrl || bookmark.recipeImageUrl || bookmark.recipe?.imageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600";
              const category = bookmark.categoryName || bookmark.recipeCategoryName || bookmark.recipe?.category?.name || 'General';
              
              return (
                <Card key={bookmark.id} className="rounded-2xl overflow-hidden hover:shadow-xl transition-all group">
                  <div className="relative h-48">
                    <img
                      src={imageUrl}
                      alt={title}
                      className="w-full h-full object-cover" />
                    <Badge className="absolute top-3 left-3 rounded-full">
                      {category}
                    </Badge>
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute top-3 right-3 rounded-full h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => handleRemove(bookmark.id, title)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2 line-clamp-1">{title}</h3>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        <span>{bookmark.rating || "5.0"}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{bookmark.cookTime || "N/A"}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Link to={`/recipe/${bookmark.recipeId}`} className="w-full">
                      <Button className="w-full rounded-xl">
                        View Recipe
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        ) : (

        <Card className="rounded-2xl">
            <CardContent className="p-12 text-center">
              <Bookmark className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">No saved recipes yet</h3>
              <p className="text-muted-foreground mb-6">
                Start exploring and save recipes you'd like to try later!
              </p>
              <Link to="/user/explore">
                <Button className="rounded-xl">
                  Explore Recipes
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>);

}
export default SavedRecipes;
