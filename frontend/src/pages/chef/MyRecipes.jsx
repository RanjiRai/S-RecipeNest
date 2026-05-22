import { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Home, LayoutDashboard,
  ChefHat,
  Plus,
  FolderOpen,
  User,
  Settings,
  LogOut,
  Search,
  Grid3x3,
  List,
  Edit,
  Trash2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue } from
'../../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { useApp } from '../../context/AppContext';
import { recipeService } from '../../services/recipeService';
import { categoryService } from '../../services/categoryService';

function MyRecipes() {
  const { addNotification, user } = useApp();
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [chefRecipes, setChefRecipes] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchChefRecipes = async () => {
    try {
      const recipes = await recipeService.getMyRecipes();
      setChefRecipes(Array.isArray(recipes) ? recipes : []);
    } catch (error) {
      console.error('Error fetching recipes:', error);
      setChefRecipes([]);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        await fetchChefRecipes();
        const cats = await categoryService.getAll();
        setCategoriesList(Array.isArray(cats) ? cats : []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchData();
  }, [user]);

  const sidebarItems = [
    { icon: Home, label: 'Home', href: '/', active: false },
    { icon: LayoutDashboard, label: 'Dashboard', href: '/chef/dashboard', active: false },
    { icon: ChefHat, label: 'My Recipes', href: '/chef/recipes', active: true },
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
    { label: 'Dashboard', href: '/chef/dashboard' },
    { label: 'My Recipes' }
  ];

  const safeChefRecipes = Array.isArray(chefRecipes) ? chefRecipes : [];
  const publishedCount = safeChefRecipes.filter(r => (r.status || r.Status || "").toLowerCase() === 'published' || (r.status || r.Status || "").toLowerCase() === 'approved').length;
  const pendingCount = safeChefRecipes.filter(r => (r.status || r.Status || "").toLowerCase() === 'pending').length;
  const draftCount = safeChefRecipes.filter(r => (r.status || r.Status || "").toLowerCase() === 'draft').length;

  const handleDelete = async (recipeId) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      try {
        await recipeService.delete(recipeId);
        addNotification('Recipe deleted successfully', 'success');
        fetchChefRecipes();
      } catch (error) {
        console.error('Error deleting recipe:', error);
        addNotification('Error deleting recipe', 'error');
      }
    }
  };

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}>
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Recipes</h1>
          <p className="text-muted-foreground">
            Manage all your published and draft recipes.
          </p>
        </div>

        <Card className="rounded-2xl">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <CardTitle>Recipe Management</CardTitle>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search recipes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 rounded-xl" />
                  
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="rounded-xl w-full sm:w-40">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categoriesList.map((cat) =>
                      <SelectItem key={cat.id} value={cat.name.toLowerCase()}>{cat.name}</SelectItem>
                    )}
                  </SelectContent>
                </Select>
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
                  All ({safeChefRecipes.length})
                </TabsTrigger>
                <TabsTrigger value="published" className="rounded-lg">
                  Published ({publishedCount})
                </TabsTrigger>
                <TabsTrigger value="pending" className="rounded-lg">
                  Pending ({pendingCount})
                </TabsTrigger>
                <TabsTrigger value="draft" className="rounded-lg">
                  Drafts ({draftCount})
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
                      {safeChefRecipes.map((recipe) => (
                        <Card key={recipe.id} className="rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                          <div className="relative h-40">
                            <img
                              src={recipe.imageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                              alt={recipe.title}
                              className="w-full h-full object-cover" />
                            <Badge className="absolute top-2 right-2 rounded-full" variant={(recipe.status || recipe.Status || "").toLowerCase() === 'published' ? 'default' : 'secondary'}>
                              {recipe.status || recipe.Status || 'Pending'}
                            </Badge>
                          </div>
                          <CardContent className="p-4">
                            <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title}</h3>
                            <p className="text-sm text-muted-foreground mb-3">
                              {recipe.categoryName} • {recipe.cookTime}
                            </p>
                            <div className="flex gap-2">
                              <Button type="button" size="sm" variant="outline" className="flex-1 rounded-lg">
                                <Edit className="h-3 w-3 mr-1" />
                                Edit
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                className="rounded-lg"
                                onClick={() => handleDelete(recipe.id)}>
                                <Trash2 className="h-3 w-3 text-destructive" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div> :
                    <div className="space-y-3">
                      {safeChefRecipes.map((recipe) => (
                        <div
                          key={recipe.id}
                          className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-muted transition-colors">
                          <img
                            src={recipe.imageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                            alt={recipe.title}
                            className="w-16 h-16 rounded-lg object-cover" />
                          <div className="flex-1">
                            <h4 className="font-semibold">{recipe.title}</h4>
                            <p className="text-sm text-muted-foreground">
                              {recipe.categoryName} • {recipe.cookTime}
                            </p>
                          </div>
                          <Badge className="rounded-full" variant={(recipe.status || recipe.Status || "").toLowerCase() === 'published' ? 'default' : 'secondary'}>
                            {recipe.status || recipe.Status || 'Pending'}
                          </Badge>
                          <div className="flex gap-2">
                            <Button type="button" size="sm" variant="outline" className="rounded-lg">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              className="rounded-lg"
                              onClick={() => handleDelete(recipe.id)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                )}
              </TabsContent>

              <TabsContent value="published">
                {viewMode === 'grid' ?
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {safeChefRecipes.filter((r) => (r.status || r.Status || "").toLowerCase() === 'published' || (r.status || r.Status || "").toLowerCase() === 'approved').map((recipe) =>
                  <Card key={recipe.id} className="rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                        <div className="relative h-40">
                          <img
                        src={recipe.imageUrl || recipe.ImageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                        alt={recipe.title || recipe.Title}
                        className="w-full h-full object-cover" />
                      
                          <Badge className="absolute top-2 right-2 rounded-full">
                            {recipe.status || recipe.Status}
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
                            <Button
                          size="sm"
                          variant="ghost"
                          className="rounded-lg"
                          onClick={() => handleDelete(recipe.id)}>
                          
                              <Trash2 className="h-3 w-3 text-destructive" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                  )}
                  </div> :

                <div className="space-y-3">
                    {safeChefRecipes.filter((r) => (r.status || r.Status || "").toLowerCase() === 'published' || (r.status || r.Status || "").toLowerCase() === 'approved').map((recipe) =>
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
                        <Badge className="rounded-full">{recipe.status || recipe.Status}</Badge>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="rounded-lg">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                        size="sm"
                        variant="ghost"
                        className="rounded-lg"
                        onClick={() => handleDelete(recipe.id)}>
                        
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                  )}
                  </div>
                }
              </TabsContent>

              <TabsContent value="pending">
                {viewMode === 'grid' ?
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {safeChefRecipes.filter((r) => (r.status || r.Status || "").toLowerCase() === 'pending').map((recipe) =>
                  <Card key={recipe.id} className="rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                        <div className="relative h-40">
                          <img
                        src={recipe.imageUrl || recipe.ImageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                        alt={recipe.title || recipe.Title}
                        className="w-full h-full object-cover" />
                      
                          <Badge className="absolute top-2 right-2 rounded-full" variant="secondary">
                            {recipe.status || recipe.Status}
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
                            <Button
                          size="sm"
                          variant="ghost"
                          className="rounded-lg"
                          onClick={() => handleDelete(recipe.id)}>
                          
                              <Trash2 className="h-3 w-3 text-destructive" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                  )}
                  </div> :

                <div className="space-y-3">
                    {safeChefRecipes.filter((r) => (r.status || r.Status || "").toLowerCase() === 'pending').map((recipe) =>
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
                        <Badge className="rounded-full" variant="secondary">{recipe.status || recipe.Status}</Badge>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="rounded-lg">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                        size="sm"
                        variant="ghost"
                        className="rounded-lg"
                        onClick={() => handleDelete(recipe.id)}>
                        
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                  )}
                  </div>
                }
              </TabsContent>

              <TabsContent value="draft">
                {viewMode === 'grid' ?
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {safeChefRecipes.filter((r) => (r.status || r.Status || "").toLowerCase() === 'draft').map((recipe) =>
                  <Card key={recipe.id} className="rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                        <div className="relative h-40">
                          <img
                        src={recipe.imageUrl || recipe.ImageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                        alt={recipe.title || recipe.Title}
                        className="w-full h-full object-cover" />
                      
                          <Badge className="absolute top-2 right-2 rounded-full" variant="secondary">
                            {recipe.status || recipe.Status}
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
                            <Button
                          size="sm"
                          variant="ghost"
                          className="rounded-lg"
                          onClick={() => handleDelete(recipe.id)}>
                          
                              <Trash2 className="h-3 w-3 text-destructive" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                  )}
                  </div> :

                <div className="space-y-3">
                    {safeChefRecipes.filter((r) => (r.status || r.Status || "").toLowerCase() === 'draft').map((recipe) =>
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
                        <Badge className="rounded-full" variant="secondary">{recipe.status || recipe.Status}</Badge>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="rounded-lg">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                        size="sm"
                        variant="ghost"
                        className="rounded-lg"
                        onClick={() => handleDelete(recipe.id)}>
                        
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                  )}
                  </div>
                }
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>);

}
export default MyRecipes;
