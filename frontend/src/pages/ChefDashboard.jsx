import { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Home, LayoutDashboard,
  ChefHat,
  Plus,
  FolderOpen,
  User,
  Settings,
  LogOut,
  FileText,
  CheckCircle,
  Search,
  Grid3x3,
  List,
  Edit,
  Trash2,
  TrendingUp,
  Eye } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue } from
'../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useApp } from '../context/AppContext';
import { recipeService } from '../services/recipeService';
import { categoryService } from '../services/categoryService';

function ChefDashboard() {
  const { user } = useApp();
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await recipeService.getMyRecipes();
        const recipeArray = Array.isArray(data)
          ? data
          : Array.isArray(data?.data)
          ? data.data
          : Array.isArray(data?.$values)
          ? data.$values
          : [];

        setRecipes(recipeArray);
        console.log("Chef dashboard recipes:", recipeArray);
        
        const cats = await categoryService.getAll();
        setCategoriesList(cats);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        if (error.message?.includes('Chef profile not found')) {
          setRecipes([]); // Ensure state is cleared
        }
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      console.log("Logged in user:", user);
      fetchData();
    }
  }, [user]);

  const sidebarItems = [
    { icon: Home, label: 'Home', href: '/', active: false },
    { icon: LayoutDashboard, label: 'Dashboard', href: '/chef/dashboard', active: true },
    { icon: ChefHat, label: 'My Recipes', href: '/chef/recipes', active: false },
    { icon: Plus, label: 'Add Recipe', href: '/chef/add-recipe', active: false },
    { icon: FolderOpen, label: 'Categories', href: '/categories', active: false },
    { icon: User, label: 'Profile', href: '/chef/profile', active: false },
    { icon: Settings, label: 'Settings', href: '/chef/settings', active: false },
    { icon: LogOut, label: 'Logout', href: '/', active: false }
  ];

  const mobileNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/chef/dashboard' },
    { icon: ChefHat, label: 'Recipes', href: '/chef/recipes' },
    { icon: Plus, label: 'Add', href: '/chef/add-recipe' },
    { icon: User, label: 'Profile', href: '/chef/profile' }
  ];

  const breadcrumbs = [
    { label: 'Dashboard', href: '/chef/dashboard' }
  ];

  const totalRecipes = recipes.length;

  const publishedRecipes = recipes.filter((recipe) => {
    const status = (recipe.status || recipe.Status || "").toLowerCase();
    return status === "published" || status === "approved";
  }).length;

  const pendingRecipes = recipes.filter((recipe) => {
    const status = (recipe.status || recipe.Status || "").toLowerCase();
    return status === "pending";
  }).length;

  const draftRecipes = recipes.filter((recipe) => {
    const status = (recipe.status || recipe.Status || "").toLowerCase();
    return status === "draft";
  }).length;

  const getStatusBadgeVariant = (status) => {
    switch (status?.toLowerCase()) {
      case 'published':
      case 'approved':
        return 'default';
      case 'pending':
        return 'secondary';
      case 'draft':
        return 'outline';
      case 'rejected':
        return 'destructive';
      default:
        return 'default';
    }
  };

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}>
      
      <div className="space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Chef Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your recipes and grow your culinary brand.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Recipes</p>
                  <p className="text-3xl font-bold mt-1">{totalRecipes}</p>
                </div>
                <div className="rounded-xl bg-primary/10 p-3">
                  <ChefHat className="h-8 w-8 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Published</p>
                  <p className="text-3xl font-bold mt-1">{publishedRecipes}</p>
                </div>
                <div className="rounded-xl bg-secondary/10 p-3">
                  <CheckCircle className="h-8 w-8 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-3xl font-bold mt-1">{pendingRecipes}</p>
                </div>
                <div className="rounded-xl bg-accent/30 p-3">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Drafts</p>
                  <p className="text-3xl font-bold mt-1">{draftRecipes}</p>
                </div>
                <div className="rounded-xl bg-primary/10 p-3">
                  <Settings className="h-8 w-8 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button 
                className="rounded-xl h-auto py-6 flex-col gap-2" 
                variant="outline"
                onClick={() => window.location.href = '/chef/add-recipe'}
              >
                <Plus className="h-6 w-6" />
                <div className="text-center">
                  <p className="font-semibold">Add New Recipe</p>
                  <p className="text-xs text-muted-foreground">Create and publish</p>
                </div>
              </Button>
              <Button className="rounded-xl h-auto py-6 flex-col gap-2" variant="outline">
                <Eye className="h-6 w-6" />
                <div className="text-center">
                  <p className="font-semibold">View Analytics</p>
                  <p className="text-xs text-muted-foreground">Track performance</p>
                </div>
              </Button>
              <Button className="rounded-xl h-auto py-6 flex-col gap-2" variant="outline">
                <TrendingUp className="h-6 w-6" />
                <div className="text-center">
                  <p className="font-semibold">Growth Tips</p>
                  <p className="text-xs text-muted-foreground">Improve reach</p>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recipe Management */}
        <Card className="rounded-2xl">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <CardTitle>My Recent Recipes</CardTitle>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search recipes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 rounded-xl" />
                  
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => setViewMode('grid')}
                    className="rounded-xl">
                    <Grid3x3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => setViewMode('list')}
                    className="rounded-xl">
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="rounded-xl mb-6">
                <TabsTrigger value="all" className="rounded-lg">
                  All ({totalRecipes})
                </TabsTrigger>
                <TabsTrigger value="published" className="rounded-lg">
                  Published ({publishedRecipes})
                </TabsTrigger>
                <TabsTrigger value="pending" className="rounded-lg">
                  Pending ({pendingRecipes})
                </TabsTrigger>
                <TabsTrigger value="draft" className="rounded-lg">
                  Drafts ({draftRecipes})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all">
                {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-64 bg-muted animate-pulse rounded-xl" />
                    ))}
                  </div>
                ) : (
                  viewMode === 'grid' ?
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {recipes.slice(0, 6).map((recipe) =>
                        <Card key={recipe.id} className="rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                          <div className="relative h-40">
                            <img
                              src={recipe.imageUrl || recipe.ImageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                              alt={recipe.title || recipe.Title}
                              className="w-full h-full object-cover" />
                            <Badge
                              className="absolute top-2 right-2 rounded-full"
                              variant={getStatusBadgeVariant(recipe.status || recipe.Status)}>
                              {recipe.status || recipe.Status || 'Pending'}
                            </Badge>
                          </div>
                          <CardContent className="p-4">
                            <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title || recipe.Title}</h3>
                            <p className="text-sm text-muted-foreground mb-3">
                              {recipe.categoryName || recipe.CategoryName} • {recipe.cookTime || recipe.CookTime}
                            </p>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="flex-1 rounded-lg">
                                <Edit className="h-3 w-3 mr-1" />
                                Edit
                              </Button>
                              <Button size="sm" variant="ghost" className="rounded-lg">
                                <Trash2 className="h-3 w-3 text-destructive" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </div> :
                    <div className="space-y-3">
                      {recipes.slice(0, 6).map((recipe) =>
                        <div
                          key={recipe.id}
                          className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-muted transition-colors">
                          <img
                            src={recipe.imageUrl || recipe.ImageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                            alt={recipe.title || recipe.Title}
                            className="w-16 h-16 rounded-lg object-cover" />
                          <div className="flex-1">
                            <h4 className="font-semibold">{recipe.title || recipe.Title}</h4>
                            <p className="text-sm text-muted-foreground">
                              {recipe.categoryName || recipe.CategoryName} • {recipe.cookTime || recipe.CookTime}
                            </p>
                          </div>
                          <Badge
                            className="rounded-full"
                            variant={getStatusBadgeVariant(recipe.status || recipe.Status)}>
                            {recipe.status || recipe.Status || 'Pending'}
                          </Badge>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="rounded-lg">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="rounded-lg">
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                )}
              </TabsContent>

              <TabsContent value="published">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {recipes
                    .filter(r => (r.status || r.Status || "").toLowerCase() === 'published' || (r.status || r.Status || "").toLowerCase() === 'approved')
                    .map(recipe => (
                      <Card key={recipe.id} className="rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                        <div className="relative h-40">
                          <img
                            src={recipe.imageUrl || recipe.ImageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                            alt={recipe.title || recipe.Title}
                            className="w-full h-full object-cover" />
                          <Badge className="absolute top-2 right-2 rounded-full">Published</Badge>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title || recipe.Title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            {recipe.categoryName || recipe.CategoryName} • {recipe.cookTime || recipe.CookTime}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="pending">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {recipes
                    .filter(r => (r.status || r.Status || "").toLowerCase() === 'pending')
                    .map(recipe => (
                      <Card key={recipe.id} className="rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                        <div className="relative h-40">
                          <img
                            src={recipe.imageUrl || recipe.ImageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                            alt={recipe.title || recipe.Title}
                            className="w-full h-full object-cover" />
                          <Badge className="absolute top-2 right-2 rounded-full" variant="secondary">Pending</Badge>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title || recipe.Title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            {recipe.categoryName || recipe.CategoryName} • {recipe.cookTime || recipe.CookTime}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="draft">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {recipes
                    .filter(r => (r.status || r.Status || "").toLowerCase() === 'draft')
                    .map(recipe => (
                      <Card key={recipe.id} className="rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                        <div className="relative h-40">
                          <img
                            src={recipe.imageUrl || recipe.ImageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                            alt={recipe.title || recipe.Title}
                            className="w-full h-full object-cover" />
                          <Badge className="absolute top-2 right-2 rounded-full" variant="outline">Draft</Badge>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title || recipe.Title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            {recipe.categoryName || recipe.CategoryName} • {recipe.cookTime || recipe.CookTime}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>);

}
export default ChefDashboard;
