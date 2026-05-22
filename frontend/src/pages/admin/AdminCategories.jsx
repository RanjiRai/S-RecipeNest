import { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';

import { Home, LayoutDashboard,
  Users,
  ChefHat,
  FileText,
  LogOut,
  FolderOpen,
  Search,
  Edit,
  Trash2,
  Tag,
  Settings,
  Plus } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle } from
'../../components/ui/dialog';
import { useApp } from '../../context/AppContext';
import { categoryService } from '../../services/categoryService';

function AdminCategories() {
  const { addNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoriesList, setCategoriesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryName, setCategoryName] = useState('');

  const fetchCategories = async () => {
    try {
      const data = await categoryService.getAll();
      setCategoriesList(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategoriesList([]);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        await fetchCategories();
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
    { icon: FileText, label: 'Manage Recipes', href: '/admin/recipes', active: false },
    { icon: FolderOpen, label: 'Categories', href: '/admin/categories', active: true },
    { icon: Settings, label: 'Settings', href: '/admin/settings', active: false },
    { icon: LogOut, label: 'Logout', href: '/', active: false }
  ];

  const mobileNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin/dashboard' },
    { icon: Users, label: 'Users', href: '/admin/users' },
    { icon: ChefHat, label: 'Chefs', href: '/admin/chefs' }
  ];

  const breadcrumbs = [
    { label: 'Admin', href: '/admin/dashboard' },
    { label: 'Categories' }
  ];

  const safeCategoriesList = Array.isArray(categoriesList) ? categoriesList : [];
  const filteredCategories = safeCategoriesList.filter((cat) =>
    (cat.name || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddCategory = async () => {
    try {
      await categoryService.create({ name: categoryName });
      addNotification('Category added successfully!', 'success');
      setShowAddDialog(false);
      setCategoryName('');
      fetchCategories();
    } catch (error) {
      addNotification('Error adding category', 'error');
    }
  };

  const handleEditCategory = async () => {
    try {
      await categoryService.update(selectedCategory.id, { name: categoryName });
      addNotification('Category updated successfully!', 'success');
      setShowEditDialog(false);
      fetchCategories();
    } catch (error) {
      addNotification('Error updating category', 'error');
    }
  };

  const handleDeleteCategory = async () => {
    try {
      await categoryService.delete(selectedCategory.id);
      addNotification('Category deleted successfully!', 'success');
      setShowDeleteDialog(false);
      fetchCategories();
    } catch (error) {
      addNotification('Error deleting category', 'error');
    }
  };

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}>
      
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-2">Category Management</h1>
            <p className="text-muted-foreground">
              Manage global recipe categories for the entire platform.
            </p>
          </div>
          <Button
            className="rounded-xl"
            onClick={() => setShowAddDialog(true)}>
            
            <Plus className="h-4 w-4 mr-2" />
            Add Category
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Categories</p>
                  <p className="text-3xl font-bold mt-1">{loading ? '...' : safeCategoriesList.length}</p>
                </div>
                <div className="rounded-xl bg-primary/10 p-3">
                  <FolderOpen className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Categories</p>
                  <p className="text-3xl font-bold mt-1">{loading ? '...' : safeCategoriesList.length}</p>
                </div>
                <div className="rounded-xl bg-secondary/10 p-3">
                  <Tag className="h-6 w-6 text-secondary" />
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
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 rounded-xl" />
            </div>
          </CardContent>
        </Card>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {loading ? (
            [1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-muted animate-pulse rounded-xl" />
            ))
          ) : (
            filteredCategories.map((category) => (
              <Card key={category.id} className="rounded-2xl hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-primary/10 p-3">
                        <FolderOpen className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{category.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          ID: {category.id}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 rounded-lg"
                      onClick={() => {
                        setSelectedCategory(category);
                        setCategoryName(category.name);
                        setShowEditDialog(true);
                      }}>
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 rounded-lg text-destructive hover:text-destructive"
                      onClick={() => {
                        setSelectedCategory(category);
                        setShowDeleteDialog(true);
                      }}>
                      <Trash2 className="h-3 w-3 mr-1" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Add Category Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle>Add New Global Category</DialogTitle>
            <DialogDescription>
              Create a new category that will be available to all chefs.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="categoryName">Category Name *</Label>
              <Input
                id="categoryName"
                placeholder="e.g., Desserts, Appetizers"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                className="rounded-xl" />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowAddDialog(false)}
              className="rounded-xl">
              Cancel
            </Button>
            <Button
              onClick={handleAddCategory}
              className="rounded-xl">
              Add Category
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Category Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle>Edit Global Category</DialogTitle>
            <DialogDescription>
              Update the category information.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="editCategoryName">Category Name *</Label>
              <Input
                id="editCategoryName"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                className="rounded-xl" />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowEditDialog(false)}
              className="rounded-xl">
              Cancel
            </Button>
            <Button
              onClick={handleEditCategory}
              className="rounded-xl">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Category Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle>Delete Global Category</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{selectedCategory?.name}"? This will affect all recipes in this category across the platform.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
              className="rounded-xl">
              
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteCategory}
              className="rounded-xl">
              
              Delete Category
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}

export default AdminCategories;
