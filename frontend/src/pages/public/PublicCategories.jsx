import { useState, useEffect } from 'react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Card, CardContent, CardFooter } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Search, FolderOpen, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { categoryService } from '../../services/categoryService';
import { recipeService } from '../../services/recipeService';

function PublicCategories() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const toArrayHelper = (data) => {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.$values)) return data.$values;
    return [];
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [categoriesData, recipesData] = await Promise.all([
          categoryService.getAll(),
          recipeService.getRecipes()
        ]);
        
        const categoryArray = toArrayHelper(categoriesData);
        const recipeArray = toArrayHelper(recipesData);
        
        console.log("Categories from API:", categoryArray);
        console.log("Recipes from API:", recipeArray);

        setCategories(categoryArray);
        setRecipes(recipeArray);
      } catch (error) {
        console.error('Error fetching data:', error);
        setCategories([]);
        setRecipes([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const categoriesWithCounts = categories.map((category) => {
    const countFromBackend =
      category.recipeCount ??
      category.RecipeCount ??
      category.totalRecipes ??
      category.count ??
      null;

    const calculatedCount = recipes.filter((recipe) => {
      const recipeCategoryId =
        recipe.categoryId ??
        recipe.CategoryId ??
        recipe.category?.id ??
        recipe.Category?.Id;

      const recipeCategoryName =
        recipe.categoryName ??
        recipe.CategoryName ??
        recipe.category?.name ??
        recipe.Category?.Name ??
        "";

      const categoryId = category.id ?? category.Id;
      const categoryName = category.name ?? category.Name ?? "";

      const status = (recipe.status ?? recipe.Status ?? "").toLowerCase();

      // Visibility check based on status
      const isVisible =
        status === "published" ||
        status === "approved" ||
        status === "active" ||
        status === "";

      return (
        isVisible &&
        (
          Number(recipeCategoryId) === Number(categoryId) ||
          (recipeCategoryName && categoryName && recipeCategoryName.toLowerCase() === categoryName.toLowerCase())
        )
      );
    }).length;

    return {
      ...category,
      recipeCount: calculatedCount > 0 ? calculatedCount : (countFromBackend ?? 0),
    };
  });

  console.log("Categories with counts:", categoriesWithCounts);

  const filteredCategories = categoriesWithCounts.filter((cat) =>
    (cat.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
    (cat.description && cat.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-secondary/5 to-background py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4 rounded-full">
                <FolderOpen className="h-3 w-3 mr-1" />
                Recipe Categories
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Explore Recipe Categories
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Discover recipes by cuisine, meal type and cooking style. Find exactly what you're looking for.
              </p>
            </div>
          </div>
        </section>

        {/* Search Section */}
        <section className="py-8 border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 rounded-xl h-12"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-12 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {loading ? (
                  [1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-80 bg-muted animate-pulse rounded-2xl" />
                  ))
                ) : (
                  filteredCategories.map((category) => (
                    <Card key={category.id} className="rounded-2xl overflow-hidden hover:shadow-xl transition-all group flex flex-col h-full">
                      <div className="relative h-48">
                        <img
                          src={category.imageUrl || "https://images.unsplash.com/photo-1495195129352-aec325a55b65?w=600"}
                          alt={category.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-background/90 text-foreground rounded-full border-none">
                            {(() => {
                              const count = category.recipeCount ?? 
                                            category.RecipeCount ?? 
                                            category.totalRecipes ?? 
                                            category.count ?? 
                                            0;
                              return `${count} ${count === 1 ? 'Recipe' : 'Recipes'}`;
                            })()}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-5 flex-1">
                        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                          {category.name}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {category.description || `Explore our selection of ${category.name} recipes.`}
                        </p>
                      </CardContent>
                      <CardFooter className="p-5 pt-0">
                        <Button 
                          className="w-full rounded-xl"
                          onClick={() => navigate(`/explore?category=${category.name}`)}
                        >
                          View Recipes
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </CardFooter>
                    </Card>
                  ))
                )}
              </div>

              {filteredCategories.length === 0 && (
                <div className="text-center py-20">
                  <FolderOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">No categories found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search criteria
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default PublicCategories;
