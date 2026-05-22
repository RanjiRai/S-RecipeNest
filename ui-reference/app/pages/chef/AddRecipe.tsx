import { useState } from 'react';
import { useNavigate } from 'react-router';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { categories } from '../../data/mockData';
import { 
  LayoutDashboard, 
  ChefHat, 
  Plus, 
  FolderOpen, 
  User, 
  Settings, 
  LogOut,
  Upload,
  Save,
  Eye
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { useApp } from '../../context/AppContext';

export function AddRecipe() {
  const navigate = useNavigate();
  const { addNotification } = useApp();
  const [currentStep, setCurrentStep] = useState(1);

  const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/chef/dashboard', active: false },
    { icon: ChefHat, label: 'My Recipes', href: '/chef/recipes', active: false },
    { icon: Plus, label: 'Add Recipe', href: '/chef/add-recipe', active: true },
    { icon: FolderOpen, label: 'Categories', href: '/chef/categories', active: false },
    { icon: User, label: 'Profile', href: '/chef/profile', active: false },
    { icon: Settings, label: 'Settings', href: '/chef/settings', active: false },
    { icon: LogOut, label: 'Logout', href: '/', active: false }
  ];

  const mobileNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/chef/dashboard' },
    { icon: ChefHat, label: 'Recipes', href: '/chef/recipes' },
    { icon: Plus, label: 'Add', href: '/chef/add-recipe' },
    { icon: User, label: 'Profile', href: '/chef/profile' }
  ];

  const breadcrumbs = [
    { label: 'Dashboard', href: '/chef/dashboard' },
    { label: 'Add Recipe' }
  ];

  const handleSubmit = (isDraft: boolean) => {
    addNotification(
      isDraft ? 'Recipe saved as draft!' : 'Recipe published successfully!',
      'success'
    );
    navigate('/chef/recipes');
  };

  return (
    <DashboardLayout 
      sidebarItems={sidebarItems} 
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}
    >
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold mb-2">Add New Recipe</h1>
          <p className="text-muted-foreground">
            Share your culinary creation with the community.
          </p>
        </div>

        {/* Progress Steps */}
        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        step <= currentStep
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {step}
                    </div>
                    <p className="text-sm mt-2">
                      {step === 1 ? 'Basic Info' : step === 2 ? 'Recipe Details' : 'Review'}
                    </p>
                  </div>
                  {step < 3 && (
                    <div
                      className={`h-1 flex-1 mx-2 ${
                        step < currentStep ? 'bg-primary' : 'bg-muted'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Step 1: Basic Information */}
        {currentStep === 1 && (
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Recipe Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., Homemade Margherita Pizza"
                  className="rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Short Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of your recipe..."
                  className="rounded-xl min-h-24"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat.toLowerCase()}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="difficulty">Difficulty *</Label>
                  <Select>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Select difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="easy">Easy</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cookTime">Cooking Time *</Label>
                  <Input
                    id="cookTime"
                    placeholder="e.g., 45 min"
                    className="rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price">Price (USD) *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    placeholder="9.99"
                    className="rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Recipe Image *</Label>
                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer">
                  <Upload className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mb-1">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG up to 10MB
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  onClick={() => setCurrentStep(2)}
                  className="rounded-xl"
                >
                  Continue to Recipe Details
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Recipe Details */}
        {currentStep === 2 && (
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Recipe Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="ingredients">Ingredients *</Label>
                <Textarea
                  id="ingredients"
                  placeholder="List all ingredients (one per line)"
                  className="rounded-xl min-h-40"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="instructions">Cooking Instructions *</Label>
                <Textarea
                  id="instructions"
                  placeholder="Step-by-step cooking instructions..."
                  className="rounded-xl min-h-60"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tips">Chef's Tips (Optional)</Label>
                <Textarea
                  id="tips"
                  placeholder="Share your expert tips and tricks..."
                  className="rounded-xl min-h-24"
                />
              </div>

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(1)}
                  className="rounded-xl"
                >
                  Back
                </Button>
                <Button
                  onClick={() => setCurrentStep(3)}
                  className="rounded-xl"
                >
                  Continue to Review
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Review & Publish */}
        {currentStep === 3 && (
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Review & Publish</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-xl bg-muted p-6 space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Recipe Title</p>
                  <p className="font-semibold">Homemade Margherita Pizza</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-semibold">Italian</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Difficulty</p>
                    <p className="font-semibold">Medium</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Cook Time</p>
                    <p className="font-semibold">45 min</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Price</p>
                  <p className="font-semibold">$12.99</p>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-xl p-4">
                <p className="text-sm text-blue-900 dark:text-blue-200">
                  Your recipe will be reviewed by our team before it goes live. This typically takes 24-48 hours.
                </p>
              </div>

              <div className="flex justify-between gap-3">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(2)}
                  className="rounded-xl"
                >
                  Back
                </Button>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => handleSubmit(true)}
                    className="rounded-xl"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save as Draft
                  </Button>
                  <Button
                    onClick={() => handleSubmit(false)}
                    className="rounded-xl"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Publish Recipe
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
