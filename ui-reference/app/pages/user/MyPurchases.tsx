import { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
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
  Download,
  Eye,
  Calendar
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';

export function MyPurchases() {
  const [searchQuery, setSearchQuery] = useState('');

  const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/user/dashboard', active: false },
    { icon: Search, label: 'Explore Recipes', href: '/user/explore', active: false },
    { icon: Bookmark, label: 'My Saved Recipes', href: '/user/saved', active: false },
    { icon: ShoppingBag, label: 'My Purchases', href: '/user/purchases', active: true },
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
    { label: 'My Purchases' }
  ];

  // Mock purchased recipes
  const purchasedRecipes = mockRecipes.slice(0, 8).map((recipe, index) => ({
    ...recipe,
    purchaseDate: new Date(Date.now() - index * 86400000).toLocaleDateString(),
    orderId: `ORD-${1000 + index}`
  }));

  const totalSpent = purchasedRecipes.reduce((sum, recipe) => sum + recipe.price, 0);

  const filteredRecipes = purchasedRecipes.filter(recipe =>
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
          <h1 className="text-3xl font-bold mb-2">My Purchases</h1>
          <p className="text-muted-foreground">
            Access all your purchased recipes anytime.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Purchases</p>
                  <p className="text-3xl font-bold mt-1">{purchasedRecipes.length}</p>
                </div>
                <div className="rounded-xl bg-primary/10 p-3">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Spent</p>
                  <p className="text-3xl font-bold mt-1">${totalSpent.toFixed(2)}</p>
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
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-3xl font-bold mt-1">4</p>
                </div>
                <div className="rounded-xl bg-accent/30 p-3">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Tabs */}
        <Card className="rounded-2xl">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <CardTitle>Purchase History</CardTitle>
              <div className="relative md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search purchases..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 rounded-xl"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="rounded-xl mb-6">
                <TabsTrigger value="all" className="rounded-lg">
                  All Purchases ({purchasedRecipes.length})
                </TabsTrigger>
                <TabsTrigger value="recent" className="rounded-lg">
                  Recent
                </TabsTrigger>
                <TabsTrigger value="favorites" className="rounded-lg">
                  Favorites
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all">
                <div className="space-y-3">
                  {filteredRecipes.map((recipe) => (
                    <div
                      key={recipe.id}
                      className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-muted transition-colors"
                    >
                      <img
                        src={recipe.image}
                        alt={recipe.title}
                        className="w-24 h-24 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold mb-1">{recipe.title}</h4>
                            <p className="text-sm text-muted-foreground">by {recipe.chef}</p>
                          </div>
                          <Badge className="rounded-full">{recipe.category}</Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm mb-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-primary text-primary" />
                            <span>{recipe.rating}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{recipe.cookTime}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span className="text-muted-foreground">{recipe.purchaseDate}</span>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">Order ID: {recipe.orderId}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <p className="font-bold text-primary">${recipe.price}</p>
                        <div className="flex gap-2">
                          <Button size="sm" className="rounded-lg">
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                          <Button size="sm" variant="outline" className="rounded-lg">
                            <Download className="h-3 w-3 mr-1" />
                            PDF
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {filteredRecipes.length === 0 && (
                  <div className="text-center py-8">
                    <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-xl font-semibold mb-2">No purchases found</h3>
                    <p className="text-muted-foreground">
                      Try adjusting your search criteria
                    </p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="recent">
                <div className="space-y-3">
                  {filteredRecipes.slice(0, 3).map((recipe) => (
                    <div
                      key={recipe.id}
                      className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-muted transition-colors"
                    >
                      <img
                        src={recipe.image}
                        alt={recipe.title}
                        className="w-24 h-24 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold mb-1">{recipe.title}</h4>
                            <p className="text-sm text-muted-foreground">by {recipe.chef}</p>
                          </div>
                          <Badge className="rounded-full">{recipe.category}</Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm mb-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-primary text-primary" />
                            <span>{recipe.rating}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span className="text-muted-foreground">{recipe.purchaseDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <p className="font-bold text-primary">${recipe.price}</p>
                        <Button size="sm" className="rounded-lg">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="favorites">
                <div className="text-center py-8">
                  <Star className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
                  <p className="text-muted-foreground">
                    Mark recipes as favorites to see them here
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
