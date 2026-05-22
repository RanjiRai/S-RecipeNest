import { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Home, LayoutDashboard,
  Book,
  Plus,
  FolderOpen,
  User,
  Settings,
  LogOut,
  Upload,
  Save,
  MapPin,
  Mail,
  Phone,
  Globe,
  Camera } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { chefService } from '../../services/chefService';
import { userService } from '../../services/userService';
import ProfileImageUpload from '../../components/forms/ProfileImageUpload';

function ChefProfilePage() {
  const { addNotification, user, updateUser } = useApp();
  const [chef, setChef] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
    email: '',
    bio: '',
    location: '',
    profileImage: ''
  });

  useEffect(() => {
    const fetchChef = async () => {
      if (user?.chefProfileId) {
        try {
          const data = await chefService.getById(user.chefProfileId);
          setChef(data);
          setFormData({
            name: data.name || user.fullName || '',
            specialty: data.specialty || '',
            email: data.email || user.email || '',
            bio: data.bio || '',
            location: data.location || 'Global',
            profileImage: data.profileImage || user.profileImage || ''
          });
        } catch (error) {
          console.error('Error fetching chef profile:', error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    fetchChef();
  }, [user]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleImageChange = (base64) => {
    setFormData(prev => ({ ...prev, profileImage: base64 }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      // 1. Update Chef Profile
      await chefService.update(user.chefProfileId, {
        specialty: formData.specialty,
        bio: formData.bio,
        location: formData.location,
        profileImage: formData.profileImage,
        socialLinks: chef?.socialLinks || []
      });

      // 2. Update User Profile (Base user info like name/email)
      const updatedUser = await userService.updateProfile({
        fullName: formData.name,
        email: formData.email,
        profileImage: formData.profileImage
      });

      updateUser(updatedUser);
      addNotification('Profile updated successfully!', 'success');
    } catch (error) {
      console.error('Error updating profile:', error);
      addNotification('Error updating profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  const sidebarItems = [
    { icon: Home, label: 'Home', href: '/', active: false },
    { icon: LayoutDashboard, label: 'Dashboard', href: '/chef/dashboard', active: false },
    { icon: Book, label: 'My Recipes', href: '/chef/recipes', active: false },
    { icon: Plus, label: 'Add Recipe', href: '/chef/add-recipe', active: false },
    { icon: FolderOpen, label: 'Categories', href: '/chef/categories', active: false },
    { icon: User, label: 'Profile', href: '/chef/profile', active: true },
    { icon: Settings, label: 'Settings', href: '/chef/settings', active: false },
    { icon: LogOut, label: 'Logout', href: '/', active: false }
  ];

  const mobileNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/chef/dashboard' },
    { icon: Book, label: 'Recipes', href: '/chef/recipes' },
    { icon: Plus, label: 'Add', href: '/chef/add-recipe' },
    { icon: User, label: 'Profile', href: '/chef/profile' }
  ];

  const breadcrumbs = [
    { label: 'Dashboard', href: '/chef/dashboard' },
    { label: 'Profile' }
  ];

  if (loading) {
    return <div className="p-8">Loading profile...</div>;
  }

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}>
      
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold mb-2">Chef Profile</h1>
          <p className="text-muted-foreground">
            Manage your public profile and showcase your culinary expertise.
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
              alt={formData.name}
            />
          </CardContent>
        </Card>

        {/* Basic Information */}
        <Card className="rounded-2xl shadow-sm border-none overflow-hidden">
          <CardHeader className="bg-white/50 border-b">
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="rounded-xl" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="specialty">Specialty *</Label>
                <Input
                  id="specialty"
                  value={formData.specialty}
                  onChange={handleChange}
                  placeholder="e.g., French Cuisine, Pastry, etc."
                  className="rounded-xl" />
              </div>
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

            <div className="space-y-2">
              <Label htmlFor="bio">Professional Bio *</Label>
              <Textarea
                id="bio"
                placeholder="Tell food lovers about your culinary journey, expertise, and passion..."
                className="rounded-xl min-h-32"
                value={formData.bio}
                onChange={handleChange} />
              <p className="text-xs text-muted-foreground">
                This will be displayed on your public profile
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Profile Statistics */}
        <Card className="rounded-2xl shadow-sm border-none overflow-hidden">
          <CardHeader className="bg-white/50 border-b">
            <CardTitle>Profile Statistics</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-xl bg-gray-50/80 border border-gray-100">
                <p className="text-3xl font-bold text-[#E07B54]">{chef?.recipeCount || 0}</p>
                <p className="text-sm text-muted-foreground mt-1">Total Recipes</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-gray-50/80 border border-gray-100">
                <p className="text-3xl font-bold text-secondary">{chef?.followers || 0}</p>
                <p className="text-sm text-muted-foreground mt-1">Followers</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-gray-50/80 border border-gray-100">
                <p className="text-3xl font-bold text-[#E07B54]">{chef?.rating || '5.0'}</p>
                <p className="text-sm text-muted-foreground mt-1">Avg Rating</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-gray-50/80 border border-gray-100">
                <p className="text-3xl font-bold text-secondary">0</p>
                <p className="text-sm text-muted-foreground mt-1">Sales</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="outline" className="rounded-xl px-8 py-6 h-auto">
            Preview Profile
          </Button>
          <Button 
            onClick={handleSave} 
            className="rounded-xl bg-[#E07B54] hover:bg-[#d06b44] px-8 py-6 h-auto"
            disabled={saving}
          >
            {saving ? 'Saving...' : (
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

export default ChefProfilePage;

