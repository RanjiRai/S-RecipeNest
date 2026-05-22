import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Home, LayoutDashboard,
  Users,
  ChefHat,
  FileText,
  LogOut,
  TrendingUp,
  UserCheck,
  Search,
  MoreVertical,
  Eye,
  Ban,
  Trash2,
  CheckCircle,
  XCircle,
  FolderOpen,
  Settings } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger } from
'../components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow } from
'../components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { userService } from '../services/userService';
import { chefService } from '../services/chefService';
import { recipeService } from '../services/recipeService';

const AdminDashboard = () => {
  const [usersList, setUsersList] = useState([]);
  const [chefsList, setChefsList] = useState([]);
  const [recipesList, setRecipesList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [users, chefs, recipes] = await Promise.all([
        userService.getAll(),
        chefService.getAllChefsAdmin(),
        recipeService.getAll()
      ]);
      setUsersList(users);
      setChefsList(chefs);
      setRecipesList(recipes);
      console.log("All chefs in AdminDashboard:", chefs);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApproveChef = async (chefId) => {
    try {
      await chefService.approveChef(chefId);
      await fetchData();
    } catch (error) {
      console.error("Error approving chef:", error);
    }
  };

  const handleRejectChef = async (chefId) => {
    try {
      await chefService.rejectChef(chefId);
      await fetchData();
    } catch (error) {
      console.error("Error rejecting chef:", error);
    }
  };

  const sidebarItems = [
    { icon: Home, label: 'Home', href: '/', active: false },
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin/dashboard', active: true },
    { icon: Users, label: 'Manage Users', href: '/admin/users', active: false },
    { icon: ChefHat, label: 'Manage Chefs', href: '/admin/chefs', active: false },
    { icon: FileText, label: 'Manage Recipes', href: '/admin/recipes', active: false },
    { icon: FolderOpen, label: 'Categories', href: '/admin/categories', active: false },
    { icon: Settings, label: 'Settings', href: '/admin/settings', active: false },
    { icon: LogOut, label: 'Logout', href: '/login', active: false }
  ];

  const mobileNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin/dashboard' },
    { icon: Users, label: 'Users', href: '/admin/users' },
    { icon: ChefHat, label: 'Chefs', href: '/admin/chefs' }
  ];

  const breadcrumbs = [
    { label: 'Admin', href: '/admin/dashboard' },
    { label: 'Dashboard' }
  ];

  // Mock growth data for visualization
  const growthData = [
    { month: 'Jan', users: 1200, chefs: 45, recipes: 180 },
    { month: 'Feb', users: 1800, chefs: 68, recipes: 280 },
    { month: 'Mar', users: 2400, chefs: 92, recipes: 420 },
    { month: 'Apr', users: 3200, chefs: 125, recipes: 580 },
    { month: 'May', users: 4100, chefs: 168, recipes: 760 },
    { month: 'Jun', users: usersList.length || 5200, chefs: chefsList.length || 215, recipes: recipesList.length || 980 }
  ];

  const recentRegistrations = Array.isArray(usersList) ? usersList.slice(0, 5) : [];
  
  const safeChefs = Array.isArray(chefsList) ? chefsList : [];
  const pendingChefs = safeChefs.filter((chef) => {
    const status = (
      chef.approvalStatus ||
      chef.status ||
      chef.ApprovalStatus ||
      chef.Status ||
      ""
    ).toLowerCase();

    return status === "pending";
  });

  console.log("Pending chefs:", pendingChefs);

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}>
      
      <div className="space-y-6 min-w-0">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Manage and monitor your entire platform.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-w-0">
          <Card className="rounded-2xl min-w-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="text-3xl font-bold mt-1">{loading ? '...' : usersList.length}</p>
                </div>
                <div className="rounded-xl bg-primary/10 p-3">
                  <Users className="h-8 w-8 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl min-w-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Chefs</p>
                  <p className="text-3xl font-bold mt-1">{loading ? '...' : chefsList.length}</p>
                </div>
                <div className="rounded-xl bg-secondary/10 p-3">
                  <ChefHat className="h-8 w-8 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl min-w-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Recipes</p>
                  <p className="text-3xl font-bold mt-1">{loading ? '...' : recipesList.length}</p>
                </div>
                <div className="rounded-xl bg-accent/30 p-3">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl min-w-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Sessions</p>
                  <p className="text-3xl font-bold mt-1">{loading ? '...' : Math.floor(usersList.length * 0.7)}</p>
                </div>
                <div className="rounded-xl bg-primary/10 p-3">
                  <UserCheck className="h-8 w-8 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Growth Chart */}
        <Card className="rounded-2xl min-w-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Platform Growth
            </CardTitle>
          </CardHeader>
          <CardContent className="min-w-0">
            <div className="w-full h-64 min-w-0">
              {!loading && (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={growthData}>
                    <defs>
                      <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D4744F" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#D4744F" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorChefs" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7C8B5E" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#7C8B5E" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="month" className="text-sm" />
                    <YAxis className="text-sm" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '0.75rem'
                      }} />
                    
                    <Area
                      type="monotone"
                      dataKey="users"
                      stroke="#D4744F"
                      fillOpacity={1}
                      fill="url(#colorUsers)"
                      strokeWidth={2} />
                    
                    <Area
                      type="monotone"
                      dataKey="chefs"
                      stroke="#7C8B5E"
                      fillOpacity={1}
                      fill="url(#colorChefs)"
                      strokeWidth={2} />
                    
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Registrations */}
          <Card className="rounded-2xl min-w-0">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Recent Registrations</CardTitle>
                <Button type="button" variant="ghost" size="sm" className="rounded-xl">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {loading ? (
                  [1, 2, 3].map((i) => (
                    <div key={`skeleton-reg-${i}`} className="h-12 bg-muted animate-pulse rounded-xl" />
                  ))
                ) : (
                  recentRegistrations.length > 0 ? (
                    recentRegistrations.map((user) => {
                      const name = user.name || user.fullName || "Unknown User";
                      const email = user.email || "No email";
                      return (
                        <div key={`user-reg-${user.id || Math.random()}`} className="flex items-center justify-between p-3 rounded-xl hover:bg-muted transition-colors">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={user.profileImage || user.imageUrl} alt={name} />
                              <AvatarFallback>{(name || "U").charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold">{name}</p>
                              <p className="text-sm text-muted-foreground">{email}</p>
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button type="button" variant="ghost" size="icon" className="rounded-lg">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="rounded-xl">
                              <DropdownMenuItem className="rounded-lg">
                                <Eye className="mr-2 h-4 w-4" />
                                View Profile
                              </DropdownMenuItem>
                              <DropdownMenuItem className="rounded-lg">
                                <Ban className="mr-2 h-4 w-4" />
                                Suspend
                              </DropdownMenuItem>
                              <DropdownMenuItem className="rounded-lg text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-center text-muted-foreground py-4">No recent registrations</p>
                  )
                )}
              </div>
            </CardContent>
          </Card>

          {/* Pending Chef Approvals */}
          <Card className="rounded-2xl min-w-0">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Pending Chef Approvals</CardTitle>
                <Badge className="rounded-full">{loading ? '...' : pendingChefs.length}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {loading ? (
                  [1, 2].map((i) => (
                    <div key={`skeleton-chef-${i}`} className="h-24 bg-muted animate-pulse rounded-xl" />
                  ))
                ) : (
                  pendingChefs.length > 0 ? (
                    pendingChefs.map((chef) => {
                      const name = chef.name || chef.fullName || "Unknown Chef";
                      return (
                        <div key={`chef-pending-${chef.id || Math.random()}`} className="p-4 rounded-xl border border-border">
                          <div className="flex items-start gap-3 mb-3">
                            <Avatar>
                              <AvatarImage src={chef.profileImage || chef.imageUrl} alt={name} />
                              <AvatarFallback>{(name || "U").charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <p className="font-semibold">{name}</p>
                              <p className="text-sm text-muted-foreground">{chef.specialty || 'General'}</p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {(chef.approvalStatus || chef.status || chef.ApprovalStatus || chef.Status || "").toLowerCase() === "pending" && (
                              <>
                                <Button 
                                  type="button" 
                                  size="sm" 
                                  className="flex-1 rounded-lg"
                                  onClick={() => handleApproveChef(chef.id)}
                                >
                                  <CheckCircle className="mr-2 h-4 w-4" />
                                  Approve
                                </Button>
                                <Button 
                                  type="button" 
                                  size="sm" 
                                  variant="outline" 
                                  className="flex-1 rounded-lg"
                                  onClick={() => handleRejectChef(chef.id)}
                                >
                                  <XCircle className="mr-2 h-4 w-4" />
                                  Reject
                                </Button>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-center text-muted-foreground py-4">No pending approvals</p>
                  )
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Manage Users Table */}
        <Card className="rounded-2xl min-w-0">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <CardTitle>User Management</CardTitle>
              <div className="flex gap-3">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search users..."
                    className="pl-9 rounded-xl" />
                </div>
                <Button variant="outline" className="rounded-xl">
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-xl border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    [1, 2, 3].map((i) => (
                      <TableRow key={`skeleton-row-${i}`}>
                        <TableCell colSpan={5} className="h-12 bg-muted/20 animate-pulse" />
                      </TableRow>
                    ))
                  ) : (
                    usersList.length > 0 ? (
                      usersList.map((user) => {
                        const name = user.name || user.fullName || "Unknown User";
                        const role = user.role || "User";
                        return (
                          <TableRow key={`user-row-${user.id || Math.random()}`}>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                  <AvatarImage src={user.profileImage || user.imageUrl} alt={name} />
                                  <AvatarFallback>{(name || "U").charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span className="font-medium">{name}</span>
                              </div>
                            </TableCell>
                            <TableCell>{user.email || "No email"}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="rounded-full capitalize">
                                {role}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant="default"
                                className="rounded-full">
                                Active
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="rounded-lg">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="rounded-xl">
                                  <DropdownMenuItem className="rounded-lg">
                                    <Eye className="mr-2 h-4 w-4" />
                                    View Profile
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="rounded-lg">
                                    <Ban className="mr-2 h-4 w-4" />
                                    Suspend
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="rounded-lg text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                          No users found
                        </TableCell>
                      </TableRow>
                    )
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>);

}
export default AdminDashboard;
