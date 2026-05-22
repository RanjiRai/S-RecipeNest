import { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { mockRecipes, categories } from '../../data/mockData';
import { 
  LayoutDashboard, 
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
  Trash2
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { useApp } from '../../context/AppContext';

export function MyRecipes() {
  const { addNotification } = useApp();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/chef/dashboard', active: false },
    { icon: ChefHat, label: 'My Recipes', href: '/chef/recipes', active: true },
    { icon: Plus, label: 'Add Recipe', href: '/chef/add-recipe', active: false },
    { icon: FolderOpen, label: 'Categories', href: '/chef/categories', active: false },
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

  const chefRecipes = mockRecipes.map(r => ({ ...r, status: Math.random() > 0.5 ? 'published' : 'draft' as const }));
  const publishedCount = chefRecipes.filter(r => r.status === 'published').length;
  const draftCount = chefRecipes.filter(r => r.status === 'draft').length;

  const handleDelete = (recipeId: string) => {
    addNotification('Recipe deleted successfully', 'success');
  };

  return (
    <DashboardLayout 
      sidebarItems={sidebarItems} 
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}
    >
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
                    className="pl-9 rounded-xl"
                  />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="rounded-xl w-full sm:w-40">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat.toLowerCase()}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => setViewMode('grid')}
                    className="rounded-xl"
                  >
                    <Grid3x3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => setViewMode('list')}
                    className="rounded-xl"
                  >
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
                  All ({chefRecipes.length})
                </TabsTrigger>
                <TabsTrigger value="published" className="rounded-lg">
                  Published ({publishedCount})
                </TabsTrigger>
                <TabsTrigger value="draft" className="rounded-lg">
                  Drafts ({draftCount})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all">
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {chefRecipes.map((recipe) => (
                      <Card key={recipe.id} className="rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                        <div className="relative h-40">
                          <img
                            src={recipe.image}
                            alt={recipe.title}
                            className="w-full h-full object-cover"
                          />
                          <Badge 
                            className="absolute top-2 right-2 rounded-full"
                            variant={recipe.status === 'published' ? 'default' : 'secondary'}
                          >
                            {recipe.status}
                          </Badge>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            {recipe.category} • {recipe.cookTime}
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
                              onClick={() => handleDelete(recipe.id)}
                            >
                              <Trash2 className="h-3 w-3 text-destructive" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {chefRecipes.map((recipe) => (
                      <div
                        key={recipe.id}
                        className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-muted transition-colors"
                      >
                        <img
                          src={recipe.image}
                          alt={recipe.title}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold">{recipe.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {recipe.category} • {recipe.cookTime}
                          </p>
                        </div>
                        <Badge 
                          className="rounded-full"
                          variant={recipe.status === 'published' ? 'default' : 'secondary'}
                        >
                          {recipe.status}
                        </Badge>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="rounded-lg">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="rounded-lg"
                            onClick={() => handleDelete(recipe.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="published">
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {chefRecipes.filter(r => r.status === 'published').map((recipe) => (
                      <Card key={recipe.id} className="rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                        <div className="relative h-40">
                          <img
                            src={recipe.image}
                            alt={recipe.title}
                            className="w-full h-full object-cover"
                          />
                          <Badge className="absolute top-2 right-2 rounded-full">
                            {recipe.status}
                          </Badge>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            {recipe.category} • {recipe.cookTime}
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
                              onClick={() => handleDelete(recipe.id)}
                            >
                              <Trash2 className="h-3 w-3 text-destructive" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {chefRecipes.filter(r => r.status === 'published').map((recipe) => (
                      <div
                        key={recipe.id}
                        className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-muted transition-colors"
                      >
                        <img
                          src={recipe.image}
                          alt={recipe.title}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold">{recipe.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {recipe.category} • {recipe.cookTime}
                          </p>
                        </div>
                        <Badge className="rounded-full">{recipe.status}</Badge>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="rounded-lg">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="rounded-lg"
                            onClick={() => handleDelete(recipe.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="draft">
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {chefRecipes.filter(r => r.status === 'draft').map((recipe) => (
                      <Card key={recipe.id} className="rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                        <div className="relative h-40">
                          <img
                            src={recipe.image}
                            alt={recipe.title}
                            className="w-full h-full object-cover"
                          />
                          <Badge className="absolute top-2 right-2 rounded-full" variant="secondary">
                            {recipe.status}
                          </Badge>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold mb-2 line-clamp-1">{recipe.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            {recipe.category} • {recipe.cookTime}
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
                              onClick={() => handleDelete(recipe.id)}
                            >
                              <Trash2 className="h-3 w-3 text-destructive" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {chefRecipes.filter(r => r.status === 'draft').map((recipe) => (
                      <div
                        key={recipe.id}
                        className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-muted transition-colors"
                      >
                        <img
                          src={recipe.image}
                          alt={recipe.title}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold">{recipe.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {recipe.category} • {recipe.cookTime}
                          </p>
                        </div>
                        <Badge className="rounded-full" variant="secondary">{recipe.status}</Badge>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="rounded-lg">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="rounded-lg"
                            onClick={() => handleDelete(recipe.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
