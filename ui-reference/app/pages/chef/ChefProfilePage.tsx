import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { 
  LayoutDashboard, 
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
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function ChefProfilePage() {
  const { addNotification } = useApp();

  const sidebarItems = [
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

  const handleSave = () => {
    addNotification('Profile updated successfully!', 'success');
  };

  return (
    <DashboardLayout 
      sidebarItems={sidebarItems} 
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}
    >
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold mb-2">Chef Profile</h1>
          <p className="text-muted-foreground">
            Manage your public profile and showcase your culinary expertise.
          </p>
        </div>

        {/* Profile Picture */}
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Profile Picture</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6">
              <Avatar className="h-24 w-24">
                <AvatarImage src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400" alt="Chef" />
                <AvatarFallback>GR</AvatarFallback>
              </Avatar>
              <div>
                <Button className="rounded-xl mb-2">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload New Photo
                </Button>
                <p className="text-sm text-muted-foreground">
                  JPG, PNG or GIF. Max size 2MB. Recommended: 400x400px
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Basic Information */}
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  defaultValue="Gordon"
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  defaultValue="Ramsay"
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="specialty">Specialty *</Label>
              <Input
                id="specialty"
                defaultValue="Italian Cuisine"
                placeholder="e.g., French Cuisine, Pastry, etc."
                className="rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  defaultValue="gordon@recipenest.com"
                  className="pl-9 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className="pl-9 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="location"
                  defaultValue="New York, USA"
                  placeholder="City, Country"
                  className="pl-9 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Professional Bio *</Label>
              <Textarea
                id="bio"
                placeholder="Tell food lovers about your culinary journey, expertise, and passion..."
                className="rounded-xl min-h-32"
                defaultValue="Passionate chef with over 10 years of experience in creating authentic Italian dishes. I believe in using fresh, locally-sourced ingredients to bring out the best flavors in every recipe."
              />
              <p className="text-xs text-muted-foreground">
                This will be displayed on your public profile
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Social Media Links */}
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Social Media & Website</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="website">Website</Label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="website"
                  type="url"
                  placeholder="https://yourwebsite.com"
                  className="pl-9 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="instagram">Instagram</Label>
              <div className="relative">
                <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="instagram"
                  placeholder="@yourusername"
                  className="pl-9 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="facebook">Facebook</Label>
              <div className="relative">
                <Facebook className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="facebook"
                  placeholder="facebook.com/yourpage"
                  className="pl-9 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="twitter">Twitter</Label>
              <div className="relative">
                <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="twitter"
                  placeholder="@yourusername"
                  className="pl-9 rounded-xl"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Specialties & Achievements */}
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Specialties & Achievements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="specialties">Your Specialties</Label>
              <Input
                id="specialties"
                placeholder="e.g., Authentic Flavors, Farm-to-Table, Seasonal Ingredients"
                className="rounded-xl"
              />
              <p className="text-xs text-muted-foreground">
                Separate with commas
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="achievements">Achievements & Awards</Label>
              <Textarea
                id="achievements"
                placeholder="List your culinary achievements, awards, publications, etc."
                className="rounded-xl min-h-24"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="experience">Years of Experience</Label>
              <Input
                id="experience"
                type="number"
                placeholder="10"
                className="rounded-xl"
              />
            </div>
          </CardContent>
        </Card>

        {/* Profile Statistics */}
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Profile Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-xl bg-muted">
                <p className="text-3xl font-bold text-primary">42</p>
                <p className="text-sm text-muted-foreground mt-1">Total Recipes</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-muted">
                <p className="text-3xl font-bold text-secondary">2,845</p>
                <p className="text-sm text-muted-foreground mt-1">Followers</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-muted">
                <p className="text-3xl font-bold text-primary">4.8</p>
                <p className="text-sm text-muted-foreground mt-1">Avg Rating</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-muted">
                <p className="text-3xl font-bold text-secondary">1,234</p>
                <p className="text-sm text-muted-foreground mt-1">Sales</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end gap-3">
          <Button variant="outline" className="rounded-xl">
            Preview Profile
          </Button>
          <Button onClick={handleSave} className="rounded-xl">
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
