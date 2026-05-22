import { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Home, LayoutDashboard,
  Users,
  ChefHat,
  FileText,
  LogOut,
  Search,
  CheckCircle,
  XCircle,
  Eye,
  Trash2,
  Edit,
  FolderOpen,
  Star,
  Clock } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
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

function ManageRecipes() {
  const { addNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [recipesList, setRecipesList] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const fetchRecipes = async () => {
    try {
      const data = await recipeService.getAllAdmin();
      setRecipesList(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching recipes:', error);
      setRecipesList([]);
    }
  };

  const safeRecipesList = Array.isArray(recipesList) ? recipesList : [];
  const filteredRecipes = safeRecipesList.filter(recipe => 
    (recipe.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
    (recipe.chefName || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
    (recipe.categoryName || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredRecipes.length / itemsPerPage) || 1;
  const paginatedRecipes = filteredRecipes.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const approvedRecipes = filteredRecipes; // For backward compatibility with the rest of the JSX

  useEffect(() => {
    const fetchData = async () => {
      try {
        await fetchRecipes();
        const cats = await categoryService.getAll();
        setCategoriesList(cats);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const sidebarItems = [
    { icon: Home, label: 'Home', href: '/', active: false },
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

  const handleApprove = async (recipe) => {
    try {
      await recipeService.approveRecipe(recipe.id);
      addNotification(`Recipe "${recipe.title}" has been approved`, 'success');
      fetchRecipes();
    } catch (error) {
      addNotification('Failed to approve recipe', 'error');
    }
  };
  
  const handleReject = async (recipe) => {
    try {
      await recipeService.rejectRecipe(recipe.id);
      addNotification(`Recipe "${recipe.title}" has been rejected`, 'info');
      fetchRecipes();
    } catch (error) {
      addNotification('Failed to reject recipe', 'error');
    }
  };

  const handleDelete = async (recipeId, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      try {
        await recipeService.delete(recipeId);
        addNotification(`Recipe "${title}" has been deleted`, 'success');
        fetchRecipes();
      } catch (error) {
        console.error('Error deleting recipe:', error);
        addNotification('Error deleting recipe', 'error');
      }
    }
  };

  const pendingRecipes = safeRecipesList.filter(r => r.status === "Pending");
  const publishedRecipes = safeRecipesList.filter(r => r.status === "Published");

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}>
      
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
                  <p className="text-3xl font-bold mt-1">{loading ? '...' : safeRecipesList.length}</p>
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
                  <p className="text-3xl font-bold mt-1">{loading ? '...' : safeRecipesList.length}</p>
                </div>
                <div className="rounded-xl bg-green-100 dark:bg-green-900/20 p-3">
                  <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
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
              <Badge className="rounded-full">{loading ? '...' : pendingRecipes.length} pending</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {loading ? (
                [1, 2].map((i) => (
                  <div key={i} className="h-40 bg-muted animate-pulse rounded-xl" />
                ))
              ) : (
                pendingRecipes.map((recipe) =>
                  <Card key={recipe.id} className="rounded-xl">
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <Avatar className="h-20 w-20 rounded-xl">
                          <AvatarImage src={recipe.imageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"} alt={recipe.title} />
                          <AvatarFallback>{(recipe.title || "R").charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-semibold mb-1">{recipe.title || "Untitled Recipe"}</h3>
                              <p className="text-sm text-muted-foreground mb-2">
                                by {recipe.chefName || "Unknown Chef"}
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
                            <Badge className="rounded-full">{recipe.categoryName || "General"}</Badge>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{recipe.cookTime || "N/A"}</span>
                            </div>
                            <span className="font-semibold">${recipe.price || "0.00"}</span>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              className="rounded-lg"
                              onClick={() => handleApprove(recipe)}>
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="rounded-lg"
                              onClick={() => handleReject(recipe)}>
                              <XCircle className="mr-2 h-4 w-4" />
                              Reject
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              )}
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
                    className="pl-9 rounded-xl" />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="rounded-xl w-40">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categoriesList.map((cat) =>
                      <SelectItem key={cat.id} value={cat.name.toLowerCase()}>{cat.name}</SelectItem>
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="rounded-xl mb-6">
                <TabsTrigger value="all" className="rounded-lg">
                  All ({safeRecipesList.length})
                </TabsTrigger>
                <TabsTrigger value="published" className="rounded-lg">
                  Published
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all">
                <div className="space-y-3">
                  {loading ? (
                    [1, 2, 3].map((i) => (
                      <div key={i} className="h-20 bg-muted animate-pulse rounded-xl" />
                    ))
                  ) : (
                    paginatedRecipes.map((recipe) =>
                      <div
                        key={recipe.id}
                        className="flex items-center gap-4 p-3 rounded-xl border border-border hover:bg-muted transition-colors">
                        <img
                          src={recipe.imageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                          alt={recipe.title}
                          className="w-20 h-20 rounded-xl object-cover" />
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{recipe.title || "Untitled Recipe"}</h4>
                          <p className="text-sm text-muted-foreground">
                            by {recipe.chefName || "Unknown Chef"} • {recipe.categoryName || "Uncategorized"}
                          </p>
                        </div>
                        <div className="hidden md:flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-primary text-primary" />
                            <span>{recipe.rating || '5.0'}</span>
                          </div>
                          <span className="font-semibold">${recipe.price || "0.00"}</span>
                        </div>
                        <Badge className="rounded-full" variant={recipe.status === "Published" ? "default" : "secondary"}>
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
                            onClick={() => handleDelete(recipe.id, recipe.title)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    )
                  )}
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between mt-6">
                  <p className="text-sm text-muted-foreground">
                    Showing {paginatedRecipes.length} of {approvedRecipes.length} recipes
                  </p>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="rounded-lg" 
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}>
                      Previous
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="rounded-lg"
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}>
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
    </DashboardLayout>);

}
export default ManageRecipes;
