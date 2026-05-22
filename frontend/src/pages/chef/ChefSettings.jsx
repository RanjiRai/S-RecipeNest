import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Home, LayoutDashboard,
  ChefHat,
  Plus,
  FolderOpen,
  User,
  Settings,
  LogOut } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const ChefSettings = () => {
  const { user } = useApp();
  const sidebarItems = [
  { icon: Home, label: 'Home', href: '/', active: false },
    { icon: LayoutDashboard, label: 'Dashboard', href: '/chef/dashboard', active: false },
    { icon: ChefHat, label: 'My Recipes', href: '/chef/recipes', active: false },
    { icon: Plus, label: 'Add Recipe', href: '/chef/add-recipe', active: false },
    { icon: FolderOpen, label: 'Categories', href: '/chef/categories', active: false },
    { icon: User, label: 'Profile', href: '/chef/profile', active: false },
    { icon: Settings, label: 'Settings', href: '/chef/settings', active: true },
    { icon: LogOut, label: 'Logout', href: '/', active: false }
  ];

  const mobileNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/chef/dashboard' },
    { icon: ChefHat, label: 'Recipes', href: '/chef/recipes' },
    { icon: Plus, label: 'Add', href: '/chef/add-recipe' },
    { icon: User, label: 'Profile', href: '/chef/profile' }
  ];

  const breadcrumbs = [
    { label: 'Chef', href: '/chef/dashboard' },
    { label: 'Settings' }
  ];

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Chef Settings</h1>
          <p className="text-muted-foreground">
            Manage your chef account preferences.
          </p>
        </div>

        <Card className="rounded-2xl max-w-2xl">
          <CardHeader>
            <CardTitle>Profile Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue={user?.name || "Chef Name"} className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" defaultValue={user?.email || "chef@safalrecipenest.com"} className="rounded-xl" />
            </div>
            <Button className="rounded-xl mt-4">Save Changes</Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ChefSettings;
