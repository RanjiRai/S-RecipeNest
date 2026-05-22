import { useState } from 'react';
import { Link } from 'react-router';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardFooter } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { mockRecipes } from '../../data/mockData';
import { 
  LayoutDashboard, 
  Search, 
  Bookmark, 
  ShoppingBag, 
  User, 
  Settings, 
  LogOut,
  Star,
  Clock,
  Trash2,
  Heart
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function SavedRecipes() {
  const { addNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/user/dashboard', active: false },
    { icon: Search, label: 'Explore Recipes', href: '/user/explore', active: false },
    { icon: Bookmark, label: 'My Saved Recipes', href: '/user/saved', active: true },
    { icon: ShoppingBag, label: 'My Purchases', href: '/user/purchases', active: false },
    { icon: User, label: 'Profile', href: '/user/profile', active: false },
    { icon: Settings, label: 'Settings', href: '/user/settings', active: false },
    { icon: LogOut, label: 'Logout', href: '/', active: false }
  ];

  const mobileNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/user/dashboard' },
    { icon: Search, label: 'Explore', href: '/user/explore' },
    { icon: Bookmark, label: 'Saved', href: '/user/saved' },
    { icon: User, label: 'Profile', href: '/user/profile' }
  ];

  const breadcrumbs = [
    { label: 'Dashboard', href: '/user/dashboard' },
    { label: 'My Saved Recipes' }
  ];

  // Mock saved recipes
  const savedRecipes = mockRecipes.slice(0, 6);

  const handleRemove = (recipeTitle: string) => {
    addNotification(`"${recipeTitle}" removed from saved recipes`, 'info');
  };

  const filteredRecipes = savedRecipes.filter(recipe =>
    recipe.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout 
      sidebarItems={sidebarItems} 
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}
    >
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
                  <p className="text-3xl font-bold mt-1">{savedRecipes.length}</p>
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
                  <p className="text-sm text-muted-foreground">This Week</p>
                  <p className="text-3xl font-bold mt-1">3</p>
                </div>
                <div className="rounded-xl bg-secondary/10 p-3">
                  <Heart className="h-6 w-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Categories</p>
                  <p className="text-3xl font-bold mt-1">5</p>
                </div>
                <div className="rounded-xl bg-accent/30 p-3">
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
                className="pl-9 rounded-xl"
              />
            </div>
          </CardContent>
        </Card>

        {/* Saved Recipes Grid */}
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => (
              <Card key={recipe.id} className="rounded-2xl overflow-hidden hover:shadow-lg transition-all group">
                <div className="relative h-48">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-3 left-3 rounded-full">
                    {recipe.category}
                  </Badge>
                  <Button
                    size="icon"
                    variant="destructive"
                    className="absolute top-3 right-3 rounded-full h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleRemove(recipe.title)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {recipe.description}
                  </p>
                  <div className="flex items-center gap-3 text-sm mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-primary text-primary" />
                      <span className="font-medium">{recipe.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{recipe.cookTime}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">by {recipe.chef}</p>
                    <p className="font-bold text-primary">${recipe.price}</p>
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
            ))}
          </div>
        ) : (
          <Card className="rounded-2xl">
            <CardContent className="p-12 text-center">
              <Bookmark className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">No saved recipes yet</h3>
              <p className="text-muted-foreground mb-6">
                Start exploring and save recipes you'd like to try later!
              </p>
              <Button className="rounded-xl" onClick={() => window.location.href = '/user/explore'}>
                Explore Recipes
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}