import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Home, LayoutDashboard,
  ChefHat,
  Plus,
  FolderOpen,
  User,
  Settings,
  LogOut,
  Upload,
  Save,
  Eye } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue } from
'../../components/ui/select';
import { useApp } from '../../context/AppContext';
import { categoryService } from '../../services/categoryService';
import { recipeService } from '../../services/recipeService';

function AddRecipe() {
  const navigate = useNavigate();
  const { addNotification, user } = useApp();
  const [currentStep, setCurrentStep] = useState(1);
  const [categoriesList, setCategoriesList] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    categoryId: '',
    difficulty: 'Easy',
    cookTime: '',
    servings: 4,
    price: '',
    imageUrl: '',
    ingredientsText: '',
    instructionsText: ''
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryService.getAll();
        setCategoriesList(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (isDraft, e) => {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      // Parse ingredients and instructions
      const ingredients = formData.ingredientsText.split('\n')
        .filter(line => line.trim())
        .map(line => {
          const parts = line.split(':');
          return {
            name: parts[0]?.trim() || line.trim(),
            quantity: parts[1]?.trim() || 'to taste'
          };
        });

      const cookingSteps = formData.instructionsText.split('\n')
        .filter(line => line.trim())
        .map((line, index) => ({
          stepNumber: index + 1,
          instruction: line.trim()
        }));

      const recipeData = {
        title: formData.title,
        description: formData.description,
        imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600',
        cookTime: formData.cookTime,
        servings: parseInt(formData.servings),
        difficulty: formData.difficulty,
        price: parseFloat(formData.price),
        categoryId: parseInt(formData.categoryId),
        status: isDraft ? 'Draft' : 'Pending',
        ingredients,
        cookingSteps
      };

      await recipeService.create(recipeData);

      addNotification(
        isDraft ? 'Recipe saved as draft!' : 'Recipe submitted for approval!',
        'success'
      );
      navigate('/chef/recipes');
    } catch (error) {
      console.error('Error creating recipe:', error);
      addNotification('Error publishing recipe. Please check your inputs.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const sidebarItems = [
    { icon: Home, label: 'Home', href: '/', active: false },
    { icon: LayoutDashboard, label: 'Dashboard', href: '/chef/dashboard', active: false },
    { icon: ChefHat, label: 'My Recipes', href: '/chef/recipes', active: false },
    { icon: Plus, label: 'Add Recipe', href: '/chef/add-recipe', active: true },
    { icon: FolderOpen, label: 'Categories', href: '/categories', active: false },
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

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      breadcrumbs={breadcrumbs}
      mobileNavItems={mobileNavItems}>
      
        <form onSubmit={(e) => e.preventDefault()}>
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
              {[1, 2, 3].map((step) =>
              <div key={step} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step <= currentStep ?
                    'bg-primary text-primary-foreground' :
                    'bg-muted text-muted-foreground'}`
                    }>
                    
                      {step}
                    </div>
                    <p className="text-sm mt-2">
                      {step === 1 ? 'Basic Info' : step === 2 ? 'Recipe Details' : 'Review'}
                    </p>
                  </div>
                  {step < 3 &&
                <div
                  className={`h-1 flex-1 mx-2 ${
                  step < currentStep ? 'bg-primary' : 'bg-muted'}`
                  } />

                }
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Step 1: Basic Information */}
        {currentStep === 1 &&
        <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Recipe Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g., Homemade Margherita Pizza"
                  className="rounded-xl" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Short Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Brief description of your recipe..."
                  className="rounded-xl min-h-24" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select 
                    value={formData.categoryId.toString()} 
                    onValueChange={(val) => handleSelectChange('categoryId', val)}
                  >
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categoriesList.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id.toString()}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="difficulty">Difficulty *</Label>
                  <Select 
                    value={formData.difficulty} 
                    onValueChange={(val) => handleSelectChange('difficulty', val)}
                  >
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Select difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Easy">Easy</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cookTime">Cooking Time *</Label>
                  <Input
                    id="cookTime"
                    value={formData.cookTime}
                    onChange={handleChange}
                    placeholder="e.g., 45 min"
                    className="rounded-xl" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="servings">Servings *</Label>
                  <Input
                    id="servings"
                    type="number"
                    value={formData.servings}
                    onChange={handleChange}
                    className="rounded-xl" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price">Price (USD) *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="9.99"
                    className="rounded-xl" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="imageUrl">Recipe Image URL *</Label>
                <Input
                  id="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  placeholder="https://images.unsplash.com/..."
                  className="rounded-xl" />
                <p className="text-xs text-muted-foreground mt-1">Provide a direct link to an image.</p>
              </div>

              <div className="flex justify-end">
                <Button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="rounded-xl"
                  disabled={!formData.title || !formData.categoryId || !formData.cookTime || !formData.price}
                >
                  Continue to Recipe Details
                </Button>
              </div>
            </CardContent>
          </Card>
        }

        {/* Step 2: Recipe Details */}
        {currentStep === 2 &&
        <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Recipe Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="ingredientsText">Ingredients *</Label>
                <Textarea
                  id="ingredientsText"
                  value={formData.ingredientsText}
                  onChange={handleChange}
                  placeholder="List all ingredients (one per line, e.g. Flour: 500g)"
                  className="rounded-xl min-h-40" />
                <p className="text-xs text-muted-foreground">Format: Ingredient Name: Quantity (one per line)</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="instructionsText">Cooking Instructions *</Label>
                <Textarea
                  id="instructionsText"
                  value={formData.instructionsText}
                  onChange={handleChange}
                  placeholder="Step-by-step cooking instructions (one step per line)..."
                  className="rounded-xl min-h-60" />
                <p className="text-xs text-muted-foreground">One step per line. They will be numbered automatically.</p>
              </div>

              <div className="flex justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCurrentStep(1)}
                  className="rounded-xl">
                  Back
                </Button>
                <Button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="rounded-xl"
                  disabled={!formData.ingredientsText || !formData.instructionsText}
                >
                  Continue to Review
                </Button>
              </div>
            </CardContent>
          </Card>
        }

        {/* Step 3: Review & Publish */}
        {currentStep === 3 &&
        <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Review & Publish</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-xl bg-muted p-6 space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Recipe Title</p>
                  <p className="font-semibold">{formData.title}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-semibold">
                    {categoriesList.find(c => c.id.toString() === formData.categoryId)?.name || 'Not selected'}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Difficulty</p>
                    <p className="font-semibold">{formData.difficulty}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Cook Time</p>
                    <p className="font-semibold">{formData.cookTime}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Price</p>
                  <p className="font-semibold">${formData.price}</p>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-xl p-4">
                <p className="text-sm text-blue-900 dark:text-blue-200">
                  Your recipe will be submitted for approval by the admin team.
                </p>
              </div>

              <div className="flex justify-between gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCurrentStep(2)}
                  className="rounded-xl"
                  disabled={loading}
                >
                  Back
                </Button>
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={(e) => handleSubmit(true, e)}
                    className="rounded-xl"
                    disabled={loading}
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {loading ? 'Saving...' : 'Save as Draft'}
                  </Button>
                  <Button
                    type="button"
                    onClick={(e) => handleSubmit(false, e)}
                    className="rounded-xl"
                    disabled={loading}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    {loading ? 'Submitting...' : 'Submit for Approval'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        }
          </div>
        </form>
      </DashboardLayout>);

}
export default AddRecipe;
