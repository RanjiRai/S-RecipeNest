import { useState, useEffect } from 'react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import {
  Search,
  Star,
  MapPin,
  ChefHat,
  Users,
  Filter,
  ArrowRight
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '../../components/ui/select';
import { useNavigate } from 'react-router';
import { chefService } from '../../services/chefService';

function ChefsList() {
  const navigate = useNavigate();
  const [chefs, setChefs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  useEffect(() => {
    const fetchChefs = async () => {
      try {
        const data = await chefService.getAll();
        setChefs(data);
      } catch (error) {
        console.error('Error fetching chefs:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchChefs();
  }, []);

  const filteredChefs = chefs
    .filter((chef) =>
      chef.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chef.specialty.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'popular') return b.recipeCount - a.recipeCount;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-secondary/5 to-background py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4 rounded-full">
                <ChefHat className="h-3 w-3 mr-1" />
                Discover Talented Chefs
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Meet Our Culinary Experts
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Connect with passionate chefs from around the world and explore their unique recipes and cooking styles.
              </p>
            </div>
          </div>
        </section>

        {/* Search & Filter Section */}
        <section className="py-8 border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search chefs by name or specialty..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 rounded-xl" />
                  
                </div>
                <div className="flex gap-2">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="rounded-xl w-48">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="popular">Most Popular</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="name">Name (A-Z)</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" className="rounded-xl">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {filteredChefs.length} chefs found
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Chefs Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                  [1, 2, 3].map((i) => (
                    <div key={i} className="h-96 bg-muted animate-pulse rounded-2xl" />
                  ))
                ) : (
                  filteredChefs.map((chef) => (
                    <Card
                      key={chef.id}
                      className="rounded-2xl overflow-hidden hover:shadow-xl transition-all group cursor-pointer"
                      onClick={() => navigate(`/chef/${chef.id}`)}>
                      <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Avatar className="h-32 w-32 border-4 border-background">
                            <AvatarImage src={chef.profileImage} alt={chef.name} />
                            <AvatarFallback>{chef.name[0]}</AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                      <CardContent className="p-6 text-center">
                        <h3 className="text-xl font-bold mb-1">{chef.name}</h3>
                        <p className="text-sm text-primary font-medium mb-3">
                          {chef.specialty}
                        </p>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                          {chef.bio || "Passionate chef with years of experience creating delicious and innovative dishes. Specializing in authentic flavors and modern techniques."}
                        </p>
                        
                        <div className="flex items-center justify-center gap-4 mb-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-primary text-primary" />
                            <span className="font-medium">{chef.rating}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <ChefHat className="h-4 w-4 text-muted-foreground" />
                            <span>{chef.recipeCount} Recipes</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span>{chef.followers}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-4">
                          <MapPin className="h-3 w-3" />
                          <span>{chef.location || "Global"}</span>
                        </div>

                        <Button className="w-full rounded-xl group-hover:bg-primary/90">
                          View Profile
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>

              {filteredChefs.length === 0 &&
              <div className="text-center py-12">
                  <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">No chefs found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search or filters
                  </p>
                </div>
              }
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>);

}
export default ChefsList;
