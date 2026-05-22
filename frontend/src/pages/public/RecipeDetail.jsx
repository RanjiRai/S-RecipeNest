import { useState, useEffect } from 'react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import {
  Star,
  Clock,
  Users,
  Heart,
  Share2,
  Bookmark,
  Camera,
  Link as LinkIcon,
  Check,
  ArrowLeft,
  ShoppingCart
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { useApp } from '../../context/AppContext';
import { useNavigate, useParams } from 'react-router';
import { recipeService } from '../../services/recipeService';
import { reviewService } from '../../services/reviewService';
import { bookmarkService } from '../../services/bookmarkService';

function RecipeDetail() {
  const { id } = useParams();
  const { addNotification, user } = useApp();
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [recipe, setRecipe] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipeData = async () => {
      try {
        setLoading(true);
        const recipeData = await recipeService.getById(id);
        setRecipe(recipeData);
        
        const reviewsData = await reviewService.getByRecipe(id);
        setReviews(Array.isArray(reviewsData) ? reviewsData : []);
      } catch (error) {
        console.error('Error fetching recipe:', error);
        addNotification('Error loading recipe details', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchRecipeData();
  }, [id, addNotification]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-xl">Loading recipe...</div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Recipe not found</div>
      </div>
    );
  }

  const nutritionInfo = [
    { label: 'Calories', value: '520 kcal' },
    { label: 'Protein', value: '18g' },
    { label: 'Carbs', value: '45g' },
    { label: 'Fat', value: '28g' },
    { label: 'Fiber', value: '3g' },
    { label: 'Sugar', value: '4g' }
  ];

  const handleSave = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    console.log("Saving recipe id:", id);

    try {
      await bookmarkService.addBookmark(id);
      setIsSaved(true);
      addNotification('Recipe saved to your bookmarks!', 'success');
    } catch (error) {
      console.error('Error saving recipe:', error);
      addNotification(error.message || 'Failed to save recipe.', 'error');
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    addNotification(isLiked ? 'Like removed' : 'Recipe liked!', 'success');
  };

  const handleShare = (platform) => {
    addNotification(`Shared on ${platform}!`, 'success');
    setShowShareMenu(false);
  };

  const toggleStep = (index) => {
    if (completedSteps.includes(index)) {
      setCompletedSteps(completedSteps.filter((i) => i !== index));
    } else {
      setCompletedSteps([...completedSteps, index]);
    }
  };

  const handlePurchase = () => {
    addNotification('Recipe added to cart!', 'success');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-20">
        {/* Back Button */}
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            className="rounded-xl"
            onClick={() => navigate(-1)}>
            
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        {/* Hero Section */}
        <section className="container mx-auto px-4 pb-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Image */}
              <div className="relative rounded-2xl overflow-hidden h-[400px] lg:h-[500px]">
                <img
                  src={recipe.imageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                  alt={recipe.title || "Recipe"}
                  className="w-full h-full object-cover" />
                <Badge className="absolute top-4 left-4 rounded-full">
                  {recipe.categoryName || "General"}
                </Badge>
              </div>

              {/* Info */}
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-4">{recipe.title}</h1>
                <p className="text-lg text-muted-foreground mb-6">
                  {recipe.description}
                </p>

                {/* Meta Info */}
                <div className="flex flex-wrap gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="rounded-xl bg-primary/10 p-2">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Cook Time</p>
                      <p className="font-semibold">{recipe.cookTime || "N/A"}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="rounded-xl bg-secondary/10 p-2">
                      <Users className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Servings</p>
                      <p className="font-semibold">{recipe.servings || 0} people</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="rounded-xl bg-accent/50 p-2">
                      <Star className="h-5 w-5 fill-primary text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Rating</p>
                      <p className="font-semibold">{recipe.rating || "5.0"} / 5.0</p>
                    </div>
                  </div>
                </div>

                {/* Chef Info */}
                <Card className="rounded-2xl mb-6">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback>{(recipe.chefName || "C")[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-semibold">{recipe.chefName || "Unknown Chef"}</p>
                        <p className="text-sm text-muted-foreground">Professional Chef</p>
                      </div>
                      <Button
                        variant="outline"
                        className="rounded-xl"
                        onClick={() => navigate(`/chef/${recipe.chefProfileId}`)}>
                        View Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Price & Actions */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">Price</p>
                    <p className="text-3xl font-bold text-primary">${recipe.price}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="flex-1 rounded-xl" onClick={handlePurchase}>
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Purchase Recipe
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-xl"
                    onClick={handleSave}>
                    <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-xl"
                    onClick={handleLike}>
                    <Heart className={`h-4 w-4 ${isLiked ? 'fill-current text-red-500' : ''}`} />
                  </Button>
                  <div className="relative">
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-xl"
                      onClick={() => setShowShareMenu(!showShareMenu)}>
                      <Share2 className="h-4 w-4" />
                    </Button>
                    {showShareMenu &&
                    <Card className="absolute right-0 top-full mt-2 rounded-xl shadow-lg z-10 min-w-48">
                        <CardContent className="p-2">
                          <Button
                            variant="ghost"
                            className="w-full justify-start rounded-lg"
                            onClick={() => handleShare('Copy Link')}>
                            <LinkIcon className="h-4 w-4 mr-2" />
                            Copy Link
                          </Button>
                        </CardContent>
                      </Card>
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recipe Details */}
        <section className="container mx-auto px-4 pb-12">
          <div className="max-w-6xl mx-auto">
            <Tabs defaultValue="instructions" className="w-full">
              <TabsList className="rounded-xl mb-8">
                <TabsTrigger value="instructions" className="rounded-lg">
                  Instructions
                </TabsTrigger>
                <TabsTrigger value="ingredients" className="rounded-lg">
                  Ingredients
                </TabsTrigger>
                <TabsTrigger value="nutrition" className="rounded-lg">
                  Nutrition
                </TabsTrigger>
                <TabsTrigger value="reviews" className="rounded-lg">
                  Reviews
                </TabsTrigger>
              </TabsList>

              {/* Instructions Tab */}
              <TabsContent value="instructions">
                <Card className="rounded-2xl">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-6">Cooking Instructions</h3>
                    <div className="space-y-4">
                      {recipe.cookingSteps && recipe.cookingSteps.length > 0 ? (
                        recipe.cookingSteps.sort((a, b) => a.stepNumber - b.stepNumber).map((step, index) => (
                          <div
                            key={step.id}
                            className={`flex gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                              completedSteps.includes(index) ? 'bg-primary/5 border-primary' : 'border-border hover:bg-muted'
                            }`}
                            onClick={() => toggleStep(index)}>
                            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                              completedSteps.includes(index) ? 'bg-primary text-primary-foreground' : 'bg-muted'
                            }`}>
                              {completedSteps.includes(index) ? <Check className="h-4 w-4" /> : index + 1}
                            </div>
                            <div className="flex-1">
                              <p className={completedSteps.includes(index) ? 'line-through text-muted-foreground' : ''}>
                                {step.instruction}
                              </p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-muted-foreground text-center py-4">No instructions available for this recipe.</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Ingredients Tab */}
              <TabsContent value="ingredients">
                <Card className="rounded-2xl">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-6">Ingredients</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {recipe.ingredients && recipe.ingredients.length > 0 ? (
                        recipe.ingredients.map((ingredient) => (
                          <div
                            key={ingredient.id}
                            className="flex items-center justify-between p-3 rounded-xl border border-border">
                            <span className="font-medium">{ingredient.name}</span>
                            <span className="text-muted-foreground">{ingredient.quantity}</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-muted-foreground text-center py-4 col-span-2">No ingredients listed.</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Nutrition Tab */}
              <TabsContent value="nutrition">
                <Card className="rounded-2xl">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-6">Nutrition Information</h3>
                    <p className="text-sm text-muted-foreground mb-6">Per serving (approximately)</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 rounded-xl bg-muted">
                        <p className="text-2xl font-bold text-primary mb-1">450 kcal</p>
                        <p className="text-sm text-muted-foreground">Calories</p>
                      </div>
                      <div className="text-center p-4 rounded-xl bg-muted">
                        <p className="text-2xl font-bold text-primary mb-1">15g</p>
                        <p className="text-sm text-muted-foreground">Protein</p>
                      </div>
                      <div className="text-center p-4 rounded-xl bg-muted">
                        <p className="text-2xl font-bold text-primary mb-1">35g</p>
                        <p className="text-sm text-muted-foreground">Carbs</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Reviews Tab */}
              <TabsContent value="reviews">
                <Card className="rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold">Reviews ({(reviews || []).length})</h3>
                      <Button className="rounded-xl">Write a Review</Button>
                    </div>
                    <div className="space-y-4">
                      {reviews.length > 0 ? (
                        reviews.map((review) => (
                          <div key={review.id} className="p-4 rounded-xl border border-border">
                            <div className="flex items-start gap-4">
                              <Avatar>
                                <AvatarFallback>{review.userName[0]}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-semibold">{review.userName}</h4>
                                  <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, j) => (
                                      <Star key={j} className={`h-3 w-3 ${j < review.rating ? 'fill-primary text-primary' : 'text-muted'}`} />
                                    ))}
                                  </div>
                                </div>
                                <p className="text-sm text-muted-foreground mb-2">
                                  {review.comment}
                                </p>
                                <p className="text-xs text-muted-foreground">{new Date(review.createdAt).toLocaleDateString()}</p>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-muted-foreground text-center py-8">No reviews yet. Be the first to review!</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>);

}
export default RecipeDetail;
