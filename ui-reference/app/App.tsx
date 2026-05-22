import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { AppProvider, useApp } from './context/AppContext';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { ChefsList } from './pages/public/ChefsList';
import { ChefProfile } from './pages/public/ChefProfile';
import { RecipeDetail } from './pages/public/RecipeDetail';
import { ExploreRecipes } from './pages/public/ExploreRecipes';
import { UserDashboard } from './pages/UserDashboard';
import { ExplorePage } from './pages/user/ExplorePage';
import { SavedRecipes } from './pages/user/SavedRecipes';
import { MyPurchases } from './pages/user/MyPurchases';
import { ProfilePage } from './pages/user/ProfilePage';
import { SettingsPage } from './pages/user/SettingsPage';
import { ChefDashboard } from './pages/ChefDashboard';
import { MyRecipes } from './pages/chef/MyRecipes';
import { AddRecipe } from './pages/chef/AddRecipe';
import { Categories } from './pages/chef/Categories';
import { ChefProfilePage } from './pages/chef/ChefProfilePage';
import { AdminDashboard } from './pages/AdminDashboard';
import { ManageUsers } from './pages/admin/ManageUsers';
import { ManageChefs } from './pages/admin/ManageChefs';
import { ManageRecipes } from './pages/admin/ManageRecipes';
import { Toaster as SonnerToaster } from './components/ui/sonner';

function ProtectedRoute({ children, allowedRole }: { children: React.ReactNode; allowedRole?: string }) {
  const { user } = useApp();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/chefs" element={<ChefsList />} />
      <Route path="/chef/:id" element={<ChefProfile />} />
      <Route path="/recipe/:id" element={<RecipeDetail />} />
      <Route path="/explore" element={<ExploreRecipes />} />
      <Route path="/categories" element={<ExploreRecipes />} />
      <Route path="/about" element={<HomePage />} />
      <Route path="/pricing" element={<HomePage />} />
      <Route path="/contact" element={<HomePage />} />

      {/* User Routes */}
      <Route
        path="/user/dashboard"
        element={
          <ProtectedRoute allowedRole="user">
            <UserDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/user/explore"
        element={
          <ProtectedRoute allowedRole="user">
            <ExplorePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/user/saved"
        element={
          <ProtectedRoute allowedRole="user">
            <SavedRecipes />
          </ProtectedRoute>
        }
      />
      <Route
        path="/user/purchases"
        element={
          <ProtectedRoute allowedRole="user">
            <MyPurchases />
          </ProtectedRoute>
        }
      />
      <Route
        path="/user/profile"
        element={
          <ProtectedRoute allowedRole="user">
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/user/settings"
        element={
          <ProtectedRoute allowedRole="user">
            <SettingsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/user/*"
        element={
          <ProtectedRoute allowedRole="user">
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      {/* Chef Routes */}
      <Route
        path="/chef/dashboard"
        element={
          <ProtectedRoute allowedRole="chef">
            <ChefDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chef/recipes"
        element={
          <ProtectedRoute allowedRole="chef">
            <MyRecipes />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chef/add-recipe"
        element={
          <ProtectedRoute allowedRole="chef">
            <AddRecipe />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chef/categories"
        element={
          <ProtectedRoute allowedRole="chef">
            <Categories />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chef/profile"
        element={
          <ProtectedRoute allowedRole="chef">
            <ChefProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chef/*"
        element={
          <ProtectedRoute allowedRole="chef">
            <ChefDashboard />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRole="admin">
            <ManageUsers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/chefs"
        element={
          <ProtectedRoute allowedRole="admin">
            <ManageChefs />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/recipes"
        element={
          <ProtectedRoute allowedRole="admin">
            <ManageRecipes />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
        <SonnerToaster 
          position="top-right" 
          richColors 
          closeButton
          toastOptions={{
            style: {
              borderRadius: '0.75rem',
            },
          }}
        />
      </AppProvider>
    </BrowserRouter>
  );
}