import { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Home, LayoutDashboard,
  Users,
  ChefHat,
  FileText,
  LogOut,
  Search,
  CheckCircle,
  XCircle,
  Eye,
  Ban,
  FolderOpen,
  Filter,
  Star,
  Plus } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle } from
'../../components/ui/dialog';
import { useApp } from '../../context/AppContext';
import { chefService } from '../../services/chefService';

function ManageChefs() {
  const { addNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [chefsList, setChefsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddDialog, setShowAddDialog] = useState(false);

  const fetchChefs = async () => {
    try {
      const data = await chefService.getAllChefsAdmin();
      setChefsList(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching chefs:', error);
      setChefsList([]);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        await fetchChefs();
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
    { icon: ChefHat, label: 'Manage Chefs', href: '/admin/chefs', active: true },
    { icon: FileText, label: 'Manage Recipes', href: '/admin/recipes', active: false },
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
    { label: 'Manage Chefs' }
  ];

  const handleApprove = async (chef) => {
    try {
      await chefService.approveChef(chef.id);
      addNotification(`Chef ${chef.name || chef.fullName} has been approved`, 'success');
      fetchChefs();
    } catch (error) {
      addNotification('Failed to approve chef', 'error');
    }
  };
  
  const handleReject = async (chef) => {
    try {
      await chefService.rejectChef(chef.id);
      addNotification(`Chef ${chef.name || chef.fullName} application has been rejected`, 'info');
      fetchChefs();
    } catch (error) {
      addNotification('Failed to reject chef', 'error');
    }
  };
  
  const handleSuspend = async (chef) => {
    if (window.confirm(`Are you sure you want to delete/suspend chef ${chef.name || chef.fullName}?`)) {
      try {
        await chefService.delete(chef.id);
        addNotification(`Chef ${chef.name || chef.fullName} has been deleted`, 'success');
        fetchChefs();
      } catch (error) {
        addNotification('Failed to delete chef', 'error');
      }
    }
  };

  const handleAddChef = () => {
    addNotification('New chef has been added successfully', 'success');
    setShowAddDialog(false);
  };

  const safeChefsList = Array.isArray(chefsList) ? chefsList : [];
  
  const getChefStatus = (chef) => (chef.approvalStatus || chef.status || "Pending");

  const pendingChefs = safeChefsList.filter(c => 
    getChefStatus(c).toLowerCase() === "pending"
  );
  
  const approvedChefs = safeChefsList.filter(c => 
    getChefStatus(c).toLowerCase() === "approved"
  );

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}>
      
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-2">Manage Chefs</h1>
            <p className="text-muted-foreground">
              Approve, manage, and monitor all chef accounts.
            </p>
          </div>
          <Button
            className="rounded-xl"
            onClick={() => setShowAddDialog(true)}>
            
            <Plus className="h-4 w-4 mr-2" />
            Add New Chef
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Chefs</p>
                  <p className="text-3xl font-bold mt-1">{loading ? '...' : safeChefsList.length}</p>
                </div>
                <div className="rounded-xl bg-primary/10 p-3">
                  <ChefHat className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Approved</p>
                  <p className="text-3xl font-bold mt-1">{loading ? '...' : approvedChefs.length}</p>
                </div>
                <div className="rounded-xl bg-green-100 dark:bg-green-900/20 p-3">
                  <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Chef Approvals */}
        <Card className="rounded-2xl">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Pending Approvals</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Review and approve new chef applications
                </p>
              </div>
              <Badge className="rounded-full">{loading ? '...' : pendingChefs.length} pending</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {loading ? (
                [1, 2].map((i) => (
                  <div key={i} className="h-40 bg-muted animate-pulse rounded-xl" />
                ))
              ) : (
                pendingChefs.map((chef) =>
                  <Card key={chef.id} className="rounded-xl">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={chef.profileImage || chef.imageUrl} alt={chef.name || "Chef"} />
                          <AvatarFallback>{(chef.name || chef.fullName || "U").charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{chef.name || chef.fullName || "Unknown Chef"}</h3>
                          <p className="text-sm text-muted-foreground mb-2">{chef.specialty || 'General'}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <FileText className="h-3 w-3" />
                              <span>{chef.recipeCount || 0} recipes</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-primary text-primary" />
                              <span>{chef.rating || '5.0'}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="flex-1 rounded-lg"
                          onClick={() => handleApprove(chef)}>
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 rounded-lg"
                          onClick={() => handleReject(chef)}>
                          <XCircle className="mr-2 h-4 w-4" />
                          Reject
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              )}
            </div>
          </CardContent>
        </Card>

        {/* Approved Chefs */}
        <Card className="rounded-2xl">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <CardTitle>Approved Chefs</CardTitle>
              <div className="flex gap-3">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search chefs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 rounded-xl" />
                </div>
                <Button variant="outline" className="rounded-xl">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {loading ? (
                [1, 2, 3].map((i) => (
                  <div key={i} className="h-20 bg-muted animate-pulse rounded-xl" />
                ))
              ) : (
                approvedChefs.map((chef) =>
                  <div
                    key={chef.id}
                    className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-muted transition-colors">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={chef.profileImage || chef.imageUrl} alt={chef.name || "Chef"} />
                      <AvatarFallback>{(chef.name || "C").charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold">{chef.name || chef.fullName || "Unknown Chef"}</h4>
                      <p className="text-sm text-muted-foreground">{chef.specialty || 'General'}</p>
                    </div>
                    <div className="hidden md:flex items-center gap-6 text-sm">
                      <div className="text-center">
                        <p className="font-semibold">{chef.recipeCount || 0}</p>
                        <p className="text-xs text-muted-foreground">Recipes</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-primary text-primary" />
                        <span className="font-semibold">{chef.rating || '5.0'}</span>
                      </div>
                    </div>
                    <Badge className="rounded-full">Active</Badge>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="rounded-lg">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="rounded-lg"
                        onClick={() => handleSuspend(chef)}>
                        <Ban className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )
              )}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6">
              <p className="text-sm text-muted-foreground">
                Showing {approvedChefs.length} of {safeChefsList.length} chefs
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
          </CardContent>
        </Card>
      </div>

      {/* Add Chef Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="rounded-2xl max-w-lg">
          <DialogHeader>
            <DialogTitle>Add New Chef</DialogTitle>
            <DialogDescription>
              Create a new chef account and give them access to the platform.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="chefName">Full Name *</Label>
              <Input
                id="chefName"
                placeholder="Gordon Ramsay"
                className="rounded-xl" />
              
            </div>
            <div className="space-y-2">
              <Label htmlFor="chefEmail">Email Address *</Label>
              <Input
                id="chefEmail"
                type="email"
                placeholder="gordon@example.com"
                className="rounded-xl" />
              
            </div>
            <div className="space-y-2">
              <Label htmlFor="chefPassword">Password *</Label>
              <Input
                id="chefPassword"
                type="password"
                placeholder="••••••••"
                className="rounded-xl" />
              
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialty">Specialty *</Label>
              <Input
                id="specialty"
                placeholder="e.g., Italian Cuisine"
                className="rounded-xl" />
              
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">Bio (Optional)</Label>
              <Textarea
                id="bio"
                placeholder="Brief description about the chef..."
                className="rounded-xl min-h-20" />
              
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
              onClick={handleAddChef}
              className="rounded-xl">
              
              Create Chef
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>);

}
export default ManageChefs;
