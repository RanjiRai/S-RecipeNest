import { useState } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { mockRecipes, categories } from '../data/mockData';
import { 
  LayoutDashboard, 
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
  Eye
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

export function ChefDashboard() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/chef/dashboard', active: true },
    { icon: ChefHat, label: 'My Recipes', href: '/chef/recipes', active: false },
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
    { label: 'Dashboard', href: '/chef/dashboard' }
  ];

  // Mock chef recipes
  const chefRecipes = mockRecipes.map(r => ({ ...r, status: Math.random() > 0.5 ? 'published' : 'draft' as const }));
  const publishedCount = chefRecipes.filter(r => r.status === 'published').length;
  const draftCount = chefRecipes.filter(r => r.status === 'draft').length;

  return (
    <DashboardLayout 
      sidebarItems={sidebarItems} 
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}
    >
      <div className="space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Chef Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your recipes and grow your culinary brand.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Recipes</p>
                  <p className="text-3xl font-bold mt-1">{chefRecipes.length}</p>
                  <p className="text-xs text-muted-foreground mt-1">+2 this week</p>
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
                  <p className="text-3xl font-bold mt-1">{publishedCount}</p>
                  <p className="text-xs text-success mt-1">Live on platform</p>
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
                  <p className="text-sm text-muted-foreground">Drafts</p>
                  <p className="text-3xl font-bold mt-1">{draftCount}</p>
                  <p className="text-xs text-muted-foreground mt-1">Need attention</p>
                </div>
                <div className="rounded-xl bg-accent/30 p-3">
                  <FileText className="h-8 w-8 text-primary" />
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
              <Button className="rounded-xl h-auto py-6 flex-col gap-2" variant="outline">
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
              <CardTitle>My Recipes</CardTitle>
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
                    {chefRecipes.slice(0, 6).map((recipe) => (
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
                            <Button size="sm" variant="ghost" className="rounded-lg">
                              <Trash2 className="h-3 w-3 text-destructive" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {chefRecipes.slice(0, 6).map((recipe) => (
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
                          <Button size="sm" variant="ghost" className="rounded-lg">
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="published">
                <p className="text-center text-muted-foreground py-8">
                  Showing published recipes only
                </p>
              </TabsContent>

              <TabsContent value="draft">
                <p className="text-center text-muted-foreground py-8">
                  Showing draft recipes only
                </p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
