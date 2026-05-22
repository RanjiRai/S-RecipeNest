export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  chef: string;
  chefId: string;
  price: number;
  rating: number;
  reviews: number;
  cookTime: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  status?: 'draft' | 'published';
  isPurchased?: boolean;
}

export interface Chef {
  id: string;
  name: string;
  avatar: string;
  image: string;
  specialty: string;
  recipes: number;
  followers: number;
  rating: number;
  location: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  joinDate: string;
  status: 'active' | 'suspended';
}

export const categories = [
  'Italian',
  'Asian',
  'Mexican',
  'Desserts',
  'Vegan',
  'Breakfast',
  'Seafood',
  'BBQ'
];

export const mockRecipes: Recipe[] = [
  {
    id: '1',
    title: 'Homemade Margherita Pizza',
    description: 'Classic Italian pizza with fresh mozzarella and basil',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600',
    category: 'Italian',
    chef: 'Chef Mario',
    chefId: '1',
    price: 12.99,
    rating: 4.8,
    reviews: 234,
    cookTime: '45 min',
    difficulty: 'Medium',
    status: 'published'
  },
  {
    id: '2',
    title: 'Pad Thai',
    description: 'Authentic Thai stir-fried noodles with peanuts',
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600',
    category: 'Asian',
    chef: 'Chef Lin',
    chefId: '2',
    price: 9.99,
    rating: 4.9,
    reviews: 189,
    cookTime: '30 min',
    difficulty: 'Easy',
    status: 'published'
  },
  {
    id: '3',
    title: 'Beef Tacos',
    description: 'Spicy beef tacos with fresh salsa and guacamole',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600',
    category: 'Mexican',
    chef: 'Chef Carlos',
    chefId: '3',
    price: 8.99,
    rating: 4.7,
    reviews: 156,
    cookTime: '25 min',
    difficulty: 'Easy',
    status: 'published'
  },
  {
    id: '4',
    title: 'Chocolate Lava Cake',
    description: 'Decadent chocolate cake with molten center',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600',
    category: 'Desserts',
    chef: 'Chef Sophie',
    chefId: '4',
    price: 14.99,
    rating: 5.0,
    reviews: 298,
    cookTime: '35 min',
    difficulty: 'Hard',
    status: 'published'
  },
  {
    id: '5',
    title: 'Vegan Buddha Bowl',
    description: 'Nutritious bowl with quinoa, roasted veggies, and tahini',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600',
    category: 'Vegan',
    chef: 'Chef Emma',
    chefId: '5',
    price: 11.99,
    rating: 4.6,
    reviews: 124,
    cookTime: '40 min',
    difficulty: 'Medium',
    status: 'published'
  },
  {
    id: '6',
    title: 'Fluffy Pancakes',
    description: 'Light and fluffy buttermilk pancakes',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600',
    category: 'Breakfast',
    chef: 'Chef Mario',
    chefId: '1',
    price: 6.99,
    rating: 4.5,
    reviews: 201,
    cookTime: '20 min',
    difficulty: 'Easy',
    status: 'published'
  },
  {
    id: '7',
    title: 'Grilled Salmon',
    description: 'Perfectly grilled salmon with lemon butter sauce',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600',
    category: 'Seafood',
    chef: 'Chef Lin',
    chefId: '2',
    price: 16.99,
    rating: 4.9,
    reviews: 167,
    cookTime: '25 min',
    difficulty: 'Medium',
    status: 'published'
  },
  {
    id: '8',
    title: 'BBQ Ribs',
    description: 'Fall-off-the-bone ribs with smoky BBQ sauce',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600',
    category: 'BBQ',
    chef: 'Chef Carlos',
    chefId: '3',
    price: 18.99,
    rating: 4.8,
    reviews: 213,
    cookTime: '2 hours',
    difficulty: 'Hard',
    status: 'published'
  }
];

export const mockChefs: Chef[] = [
  {
    id: '1',
    name: 'Chef Mario',
    avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=200',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400',
    specialty: 'Italian Cuisine',
    recipes: 24,
    followers: 1234,
    rating: 4.8,
    location: 'Rome, Italy'
  },
  {
    id: '2',
    name: 'Chef Lin',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    specialty: 'Asian Fusion',
    recipes: 32,
    followers: 2145,
    rating: 4.9,
    location: 'Tokyo, Japan'
  },
  {
    id: '3',
    name: 'Chef Carlos',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    specialty: 'Mexican & BBQ',
    recipes: 18,
    followers: 987,
    rating: 4.7,
    location: 'Mexico City, Mexico'
  },
  {
    id: '4',
    name: 'Chef Sophie',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    specialty: 'Pastry & Desserts',
    recipes: 45,
    followers: 3421,
    rating: 5.0,
    location: 'Paris, France'
  },
  {
    id: '5',
    name: 'Chef Emma',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
    specialty: 'Vegan & Plant-Based',
    recipes: 28,
    followers: 1876,
    rating: 4.8,
    location: 'Los Angeles, USA'
  }
];

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
    joinDate: '2024-01-15',
    status: 'active'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200',
    joinDate: '2024-02-20',
    status: 'active'
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    joinDate: '2024-03-10',
    status: 'active'
  }
];

export const testimonials = [
  {
    id: '1',
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    rating: 5,
    text: 'RecipeNest has transformed my cooking! The recipes are easy to follow and absolutely delicious.',
    role: 'Home Cook'
  },
  {
    id: '2',
    name: 'Michael Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    rating: 5,
    text: 'As a chef, I love sharing my recipes here. The platform makes it easy to monetize my expertise.',
    role: 'Professional Chef'
  },
  {
    id: '3',
    name: 'Emily Davis',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    rating: 5,
    text: 'Best recipe marketplace out there! Great variety and excellent quality content.',
    role: 'Food Enthusiast'
  }
];

export const pricingPlans = [
  {
    id: '1',
    name: 'Free',
    price: 0,
    period: 'month',
    features: [
      'Browse all recipes',
      'Save up to 10 recipes',
      'Basic search',
      'Community access'
    ],
    popular: false
  },
  {
    id: '2',
    name: 'Chef',
    price: 29,
    period: 'month',
    features: [
      'Upload unlimited recipes',
      'Monetize your content',
      'Analytics dashboard',
      'Priority support',
      'Custom profile'
    ],
    popular: true
  },
  {
    id: '3',
    name: 'Premium User',
    price: 19,
    period: 'month',
    features: [
      'Access all premium recipes',
      'Unlimited saves',
      'Advanced search & filters',
      'Ad-free experience',
      'Monthly recipe box'
    ],
    popular: false
  }
];