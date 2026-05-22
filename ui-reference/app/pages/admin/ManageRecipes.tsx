import { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { mockRecipes, categories } from '../../data/mockData';
import { 
  LayoutDashboard, 
  Users, 
  ChefHat, 
  FileText, 
  Flag, 
  Settings, 
  LogOut,
  Search,
  CheckCircle,
  XCircle,
  Eye,
  Trash2,
  Edit,
  FolderOpen,
  Filter,
  Star,
  Clock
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

export function ManageRecipes() {
  const { addNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin/dashboard', active: false },
    { icon: Users, label: 'Manage Users', href: '/admin/users', active: false },
    { icon: ChefHat, label: 'Manage Chefs', href: '/admin/chefs', active: false },
    { icon: FileText, label: 'Manage Recipes', href: '/admin/recipes', active: true },
    { icon: FolderOpen, label: 'Categories', href: '/admin/categories', active: false },
    { icon: LogOut, label: 'Logout', href: '/', active: false }
  ];

  const mobileNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin/dashboard' },
    { icon: Users, label: 'Users', href: '/admin/users' },
    { icon: ChefHat, label: 'Chefs', href: '/admin/chefs' }
  ];

  const breadcrumbs = [
    { label: 'Admin', href: '/admin/dashboard' },
    { label: 'Manage Recipes' }
  ];

  const handleApprove = (recipe: any) => {
    addNotification(`Recipe "${recipe.title}" has been approved`, 'success');
  };

  const handleReject = (recipe: any) => {
    addNotification(`Recipe "${recipe.title}" has been rejected`, 'info');
  };

  const handleDelete = (recipe: any) => {
    addNotification(`Recipe "${recipe.title}" has been deleted`, 'success');
  };

  // Mock pending recipes
  const pendingRecipes = mockRecipes.slice(0, 3).map(r => ({ ...r, reviewStatus: 'pending' }));
  const approvedRecipes = mockRecipes.map(r => ({ ...r, reviewStatus: 'approved' }));

  return (
    <DashboardLayout 
      sidebarItems={sidebarItems} 
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Manage Recipes</h1>
          <p className="text-muted-foreground">
            Review, approve, and manage all recipes on the platform.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Recipes</p>
                  <p className="text-3xl font-bold mt-1">980</p>
                </div>
                <div className="rounded-xl bg-primary/10 p-3">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Published</p>
                  <p className="text-3xl font-bold mt-1">924</p>
                </div>
                <div className="rounded-xl bg-green-100 dark:bg-green-900/20 p-3">
                  <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Review</p>
                  <p className="text-3xl font-bold mt-1">56</p>
                </div>
                <div className="rounded-xl bg-orange-100 dark:bg-orange-900/20 p-3">
                  <FileText className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-3xl font-bold mt-1">+68</p>
                </div>
                <div className="rounded-xl bg-secondary/10 p-3">
                  <FileText className="h-6 w-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Recipe Reviews */}
        <Card className="rounded-2xl">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Pending Reviews</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Review and approve new recipe submissions
                </p>
              </div>
              <Badge className="rounded-full">{pendingRecipes.length} pending</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingRecipes.map((recipe) => (
                <Card key={recipe.id} className="rounded-xl">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <img
                        src={recipe.image}
                        alt={recipe.title}
                        className="w-32 h-32 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold mb-1">{recipe.title}</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              by {recipe.chef}
                            </p>
                          </div>
                          <Badge variant="secondary" className="rounded-full">
                            Pending
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {recipe.description}
                        </p>
                        <div className="flex items-center gap-4 text-sm mb-4">
                          <Badge className="rounded-full">{recipe.category}</Badge>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{recipe.cookTime}</span>
                          </div>
                          <span className="font-semibold">${recipe.price}</span>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            className="rounded-lg"
                            onClick={() => handleApprove(recipe)}
                          >
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="rounded-lg"
                            onClick={() => handleReject(recipe)}
                          >
                            <XCircle className="mr-2 h-4 w-4" />
                            Reject
                          </Button>
                          <Button size="sm" variant="ghost" className="rounded-lg">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* All Recipes */}
        <Card className="rounded-2xl">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <CardTitle>All Recipes</CardTitle>
              <div className="flex gap-3">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search recipes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 rounded-xl"
                  />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="rounded-xl w-40">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat.toLowerCase()}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="rounded-xl mb-6">
                <TabsTrigger value="all" className="rounded-lg">
                  All ({approvedRecipes.length})
                </TabsTrigger>
                <TabsTrigger value="published" className="rounded-lg">
                  Published
                </TabsTrigger>
                <TabsTrigger value="flagged" className="rounded-lg">
                  Flagged (3)
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all">
                <div className="space-y-3">
                  {approvedRecipes.map((recipe) => (
                    <div
                      key={recipe.id}
                      className="flex items-center gap-4 p-3 rounded-xl border border-border hover:bg-muted transition-colors"
                    >
                      <img
                        src={recipe.image}
                        alt={recipe.title}
                        className="w-20 h-20 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{recipe.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          by {recipe.chef} • {recipe.category}
                        </p>
                      </div>
                      <div className="hidden md:flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-primary text-primary" />
                          <span>{recipe.rating}</span>
                          <span className="text-muted-foreground">({recipe.reviews})</span>
                        </div>
                        <span className="font-semibold">${recipe.price}</span>
                      </div>
                      <Badge className="rounded-full">Published</Badge>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="rounded-lg">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="rounded-lg">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="rounded-lg"
                          onClick={() => handleDelete(recipe)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between mt-6">
                  <p className="text-sm text-muted-foreground">
                    Showing 1 to {approvedRecipes.length} of 980 recipes
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="rounded-lg" disabled>
                      Previous
                    </Button>
                    <Button variant="outline" size="sm" className="rounded-lg">
                      Next
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="published">
                <p className="text-center text-muted-foreground py-8">
                  Showing only published recipes
                </p>
              </TabsContent>

              <TabsContent value="flagged">
                <p className="text-center text-muted-foreground py-8">
                  Showing flagged recipes that need review
                </p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}