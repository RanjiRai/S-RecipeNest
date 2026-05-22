import { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { mockChefs } from '../../data/mockData';
import { 
  LayoutDashboard, 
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
  Plus
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
import { useApp } from '../../context/AppContext';

export function ManageChefs() {
  const { addNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);

  const sidebarItems = [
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

  const handleApprove = (chef: any) => {
    addNotification(`Chef ${chef.name} has been approved`, 'success');
  };

  const handleReject = (chef: any) => {
    addNotification(`Chef ${chef.name} application has been rejected`, 'info');
  };

  const handleSuspend = (chef: any) => {
    addNotification(`Chef ${chef.name} has been suspended`, 'success');
  };

  const handleAddChef = () => {
    addNotification('New chef has been added successfully', 'success');
    setShowAddDialog(false);
  };

  // Mock pending chefs
  const pendingChefs = mockChefs.map(c => ({ ...c, status: 'pending' }));
  const approvedChefs = mockChefs.map(c => ({ ...c, status: 'approved' }));

  return (
    <DashboardLayout 
      sidebarItems={sidebarItems} 
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}
    >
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
            onClick={() => setShowAddDialog(true)}
          >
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
                  <p className="text-3xl font-bold mt-1">215</p>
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
                  <p className="text-3xl font-bold mt-1">198</p>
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
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-3xl font-bold mt-1">17</p>
                </div>
                <div className="rounded-xl bg-orange-100 dark:bg-orange-900/20 p-3">
                  <ChefHat className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-3xl font-bold mt-1">+12</p>
                </div>
                <div className="rounded-xl bg-secondary/10 p-3">
                  <ChefHat className="h-6 w-6 text-secondary" />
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
              <Badge className="rounded-full">{pendingChefs.length} pending</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingChefs.map((chef) => (
                <Card key={chef.id} className="rounded-xl">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={chef.avatar} alt={chef.name} />
                        <AvatarFallback>{chef.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{chef.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{chef.specialty}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <FileText className="h-3 w-3" />
                            <span>{chef.recipes} recipes</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-primary text-primary" />
                            <span>{chef.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        className="flex-1 rounded-lg"
                        onClick={() => handleApprove(chef)}
                      >
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Approve
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1 rounded-lg"
                        onClick={() => handleReject(chef)}
                      >
                        <XCircle className="mr-2 h-4 w-4" />
                        Reject
                      </Button>
                      <Button size="sm" variant="ghost" className="rounded-lg">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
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
                    className="pl-9 rounded-xl"
                  />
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
              {approvedChefs.map((chef) => (
                <div
                  key={chef.id}
                  className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-muted transition-colors"
                >
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={chef.avatar} alt={chef.name} />
                    <AvatarFallback>{chef.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-semibold">{chef.name}</h4>
                    <p className="text-sm text-muted-foreground">{chef.specialty}</p>
                  </div>
                  <div className="hidden md:flex items-center gap-6 text-sm">
                    <div className="text-center">
                      <p className="font-semibold">{chef.recipes}</p>
                      <p className="text-xs text-muted-foreground">Recipes</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold">{chef.followers}</p>
                      <p className="text-xs text-muted-foreground">Followers</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="font-semibold">{chef.rating}</span>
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
                      onClick={() => handleSuspend(chef)}
                    >
                      <Ban className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6">
              <p className="text-sm text-muted-foreground">
                Showing 1 to {approvedChefs.length} of 198 chefs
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
                className="rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="chefEmail">Email Address *</Label>
              <Input
                id="chefEmail"
                type="email"
                placeholder="gordon@example.com"
                className="rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="chefPassword">Password *</Label>
              <Input
                id="chefPassword"
                type="password"
                placeholder="••••••••"
                className="rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialty">Specialty *</Label>
              <Input
                id="specialty"
                placeholder="e.g., Italian Cuisine"
                className="rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">Bio (Optional)</Label>
              <Textarea
                id="bio"
                placeholder="Brief description about the chef..."
                className="rounded-xl min-h-20"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowAddDialog(false)}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddChef}
              className="rounded-xl"
            >
              Create Chef
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}