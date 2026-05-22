import { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Home, LayoutDashboard,
  Search,
  Bookmark,
  ShoppingBag,
  User as UserIcon,
  Settings,
  LogOut,
  Upload,
  Save,
  MapPin,
  Mail,
  Phone } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { userService } from '../../services/userService';
import ProfileImageUpload from '../../components/forms/ProfileImageUpload';

function ProfilePage() {
  const { addNotification, user, updateUser } = useApp();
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
      addNotification('Profile updated successfully!', 'success');
    } catch (error) {
      console.error('Error updating profile:', error);
      addNotification(error.response?.data?.message || 'Error updating profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  const sidebarItems = [
    { icon: Home, label: 'Home', href: '/', active: false },
    { icon: LayoutDashboard, label: 'Dashboard', href: '/user/dashboard', active: false },
    { icon: Search, label: 'Explore Recipes', href: '/user/explore', active: false },
    { icon: Bookmark, label: 'My Saved Recipes', href: '/user/saved', active: false },
    { icon: UserIcon, label: 'Profile', href: '/user/profile', active: true },
    { icon: Settings, label: 'Settings', href: '/user/settings', active: false },
    { icon: LogOut, label: 'Logout', href: '/', active: false }
  ];

  const mobileNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/user/dashboard' },
    { icon: Search, label: 'Explore', href: '/user/explore' },
    { icon: Bookmark, label: 'Saved', href: '/user/saved' },
    { icon: UserIcon, label: 'Profile', href: '/user/profile' }
  ];

  const breadcrumbs = [
    { label: 'Dashboard', href: '/user/dashboard' },
    { label: 'Profile' }
  ];

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}>
      
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Profile</h1>
          <p className="text-muted-foreground">
            Manage your personal information and preferences.
          </p>
        </div>

        {/* Profile Picture */}
        <Card className="rounded-2xl shadow-sm border-none overflow-hidden">
          <CardHeader className="bg-white/50 border-b">
            <CardTitle>Profile Picture</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <ProfileImageUpload 
              value={formData.profileImage} 
              onChange={handleImageChange}
              alt={formData.fullName}
            />
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="rounded-2xl shadow-sm border-none overflow-hidden">
          <CardHeader className="bg-white/50 border-b">
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="rounded-xl" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="pl-9 rounded-xl" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Statistics (Static for now) */}
        <Card className="rounded-2xl shadow-sm border-none overflow-hidden">
          <CardHeader className="bg-white/50 border-b">
            <CardTitle>Account Statistics</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="text-center p-4 rounded-xl bg-gray-50/80 border border-gray-100">
                <p className="text-3xl font-bold text-[#E07B54]">0</p>
                <p className="text-sm text-muted-foreground mt-1">Recipes Saved</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-gray-50/80 border border-gray-100">
                <p className="text-3xl font-bold text-[#E07B54]">0</p>
                <p className="text-sm text-muted-foreground mt-1">Reviews Written</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-gray-50/80 border border-gray-100">
                <p className="text-3xl font-bold text-[#E07B54]">1</p>
                <p className="text-sm text-muted-foreground mt-1">Months Active</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="outline" className="rounded-xl px-8 py-6 h-auto">
            Cancel
          </Button>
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
      </div>
    </DashboardLayout>
  );
}

export default ProfilePage;

