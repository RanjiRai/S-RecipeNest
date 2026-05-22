import { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Home, LayoutDashboard,
  Users,
  ChefHat,
  FileText,
  LogOut,
  FolderOpen,
  Settings,
  Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { userService } from '../../services/userService';
import ProfileImageUpload from '../../components/forms/ProfileImageUpload';

const AdminSettings = () => {
  const { user, addNotification, updateUser } = useApp();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    profileImage: user?.profileImage || ''
  });

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || '',
        email: user.email || '',
        profileImage: user.profileImage || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleImageChange = (base64) => {
    setFormData(prev => ({ ...prev, profileImage: base64 }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const response = await userService.updateProfile(formData);
      updateUser(response);
      addNotification('Admin profile updated successfully!', 'success');
    } catch (error) {
      console.error('Error updating admin profile:', error);
      addNotification(error.response?.data?.message || 'Error updating profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  const sidebarItems = [
    { icon: Home, label: 'Home', href: '/', active: false },
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin/dashboard', active: false },
    { icon: Users, label: 'Manage Users', href: '/admin/users', active: false },
    { icon: ChefHat, label: 'Manage Chefs', href: '/admin/chefs', active: false },
    { icon: FileText, label: 'Manage Recipes', href: '/admin/recipes', active: false },
    { icon: FolderOpen, label: 'Categories', href: '/admin/categories', active: false },
    { icon: Settings, label: 'Settings', href: '/admin/settings', active: true },
    { icon: LogOut, label: 'Logout', href: '/', active: false }
  ];

  const mobileNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin/dashboard' },
    { icon: Users, label: 'Users', href: '/admin/users' },
    { icon: ChefHat, label: 'Chefs', href: '/admin/chefs' }
  ];

  const breadcrumbs = [
    { label: 'Admin', href: '/admin/dashboard' },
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
          <h1 className="text-3xl font-bold mb-2">Admin Settings</h1>
          <p className="text-muted-foreground">
            Manage your admin account preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
          <Card className="rounded-2xl md:col-span-1 shadow-sm border-none overflow-hidden">
            <CardHeader className="bg-white/50 border-b">
              <CardTitle>Profile Photo</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 flex flex-col items-center">
              <ProfileImageUpload 
                value={formData.profileImage} 
                onChange={handleImageChange}
                alt={formData.fullName}
              />
            </CardContent>
          </Card>

          <Card className="rounded-2xl md:col-span-2 shadow-sm border-none overflow-hidden">
            <CardHeader className="bg-white/50 border-b">
              <CardTitle>Profile Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input 
                  id="fullName" 
                  value={formData.fullName} 
                  onChange={handleChange}
                  className="rounded-xl" 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={formData.email} 
                  onChange={handleChange}
                  className="rounded-xl" 
                />
              </div>
              <div className="flex justify-end pt-4">
                <Button 
                  onClick={handleSave} 
                  className="rounded-xl bg-[#E07B54] hover:bg-[#d06b44] px-8 py-6 h-auto"
                  disabled={loading}
                >
                  {loading ? 'Saving...' : (
                    <>
                      <Save className="h-5 w-5 mr-2" />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminSettings;

