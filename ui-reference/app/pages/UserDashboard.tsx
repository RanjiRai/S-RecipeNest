import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { mockRecipes } from '../data/mockData';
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
  TrendingUp,
  Heart,
  Eye
} from 'lucide-react';

export function UserDashboard() {
  const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/user/dashboard', active: true },
    { icon: Search, label: 'Explore Recipes', href: '/user/explore', active: false },
    { icon: Bookmark, label: 'My Saved Recipes', href: '/user/saved', active: false },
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
    { label: 'Dashboard', href: '/user/dashboard' }
  ];

  const savedRecipes = mockRecipes.slice(0, 3);
  const recommendedRecipes = mockRecipes.slice(3, 6);
  const recentlyViewed = mockRecipes.slice(0, 2);

  return (
    <DashboardLayout 
      sidebarItems={sidebarItems} 
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}
    >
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
                  <p className="text-2xl font-bold mt-1">24</p>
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
                  <p className="text-sm text-muted-foreground">Purchased</p>
                  <p className="text-2xl font-bold mt-1">12</p>
                </div>
                <div className="rounded-xl bg-secondary/10 p-3">
                  <ShoppingBag className="h-6 w-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Favorites</p>
                  <p className="text-2xl font-bold mt-1">18</p>
                </div>
                <div className="rounded-xl bg-accent/30 p-3">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold mt-1">8</p>
                </div>
                <div className="rounded-xl bg-primary/10 p-3">
                  <TrendingUp className="h-6 w-6 text-primary" />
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
              <Button variant="ghost" size="sm" className="rounded-xl">
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recommendedRecipes.map((recipe) => (
                <Card key={recipe.id} className="rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative h-40">
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-2 right-2 rounded-full">
                      {recipe.category}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-1 line-clamp-1">{recipe.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {recipe.description}
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-primary text-primary" />
                        <span>{recipe.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{recipe.cookTime}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Button size="sm" className="w-full rounded-xl">
                      View Recipe - ${recipe.price}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recently Viewed */}
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Recently Viewed
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentlyViewed.map((recipe) => (
                <div key={recipe.id} className="flex gap-4 p-3 rounded-xl hover:bg-muted transition-colors">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">{recipe.title}</h4>
                    <p className="text-sm text-muted-foreground mb-2">by {recipe.chef}</p>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        <span>{recipe.rating}</span>
                      </div>
                      <span className="font-semibold text-primary">${recipe.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Purchase History Preview */}
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" />
                Recent Purchases
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {savedRecipes.map((recipe) => (
                <div key={recipe.id} className="flex gap-4 p-3 rounded-xl hover:bg-muted transition-colors">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">{recipe.title}</h4>
                    <p className="text-sm text-muted-foreground mb-2">by {recipe.chef}</p>
                    <div className="flex items-center gap-3 text-sm">
                      <Badge variant="secondary" className="rounded-full">
                        Purchased
                      </Badge>
                      <span className="text-muted-foreground">${recipe.price}</span>
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full rounded-xl">
                View All Purchases
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
