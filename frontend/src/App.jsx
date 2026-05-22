import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import ChefsList from './pages/public/ChefsList';
import ChefProfile from './pages/public/ChefProfile';
import RecipeDetail from './pages/public/RecipeDetail';
import ExploreRecipes from './pages/public/ExploreRecipes';
import UserDashboard from './pages/UserDashboard';
import ExplorePage from './pages/user/ExplorePage';
import SavedRecipes from './pages/user/SavedRecipes';

import ProfilePage from './pages/user/ProfilePage';
import SettingsPage from './pages/user/SettingsPage';
import ChefDashboard from './pages/ChefDashboard';
import MyRecipes from './pages/chef/MyRecipes';
import AddRecipe from './pages/chef/AddRecipe';
import ChefCategories from './pages/chef/ChefCategories';
import ChefProfilePage from './pages/chef/ChefProfilePage';
import ChefSettings from './pages/chef/ChefSettings';
import AdminDashboard from './pages/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageChefs from './pages/admin/ManageChefs';
import ManageRecipes from './pages/admin/ManageRecipes';
import AdminCategories from './pages/admin/AdminCategories';
import AdminSettings from './pages/admin/AdminSettings';
import { Toaster as SonnerToaster } from './components/ui/sonner';

function ProtectedRoute({ children, allowedRole }) {
  const { user } = useApp();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Case-insensitive role check
  if (allowedRole && user.role?.toLowerCase() !== allowedRole.toLowerCase()) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

import SignUpPage from './pages/SignUpPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import PublicCategories from './pages/public/PublicCategories';

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/chefs" element={<ChefsList />} />
      <Route path="/chef/:id" element={<ChefProfile />} />
      <Route path="/recipe/:id" element={<RecipeDetail />} />
      <Route path="/explore" element={<ExploreRecipes />} />
      <Route path="/categories" element={<PublicCategories />} />
      <Route path="/about" element={<HomePage />} />

      <Route path="/contact" element={<HomePage />} />

      {/* User Routes */}
      <Route
        path="/user/dashboard"
        element={
        <ProtectedRoute allowedRole="User">
            <UserDashboard />
          </ProtectedRoute>
        } />
      
      <Route
        path="/user/explore"
        element={
        <ProtectedRoute allowedRole="User">
            <ExplorePage />
          </ProtectedRoute>
        } />
      
      <Route
        path="/user/saved"
        element={
        <ProtectedRoute allowedRole="User">
            <SavedRecipes />
          </ProtectedRoute>
        } />
      
      <Route
        path="/user/profile"
        element={
        <ProtectedRoute allowedRole="User">
            <ProfilePage />
          </ProtectedRoute>
        } />
      
      <Route
        path="/user/settings"
        element={
        <ProtectedRoute allowedRole="User">
            <SettingsPage />
          </ProtectedRoute>
        } />
      
      <Route
        path="/user/*"
        element={
        <ProtectedRoute allowedRole="User">
            <UserDashboard />
          </ProtectedRoute>
        } />
      

      {/* Chef Routes */}
      <Route
        path="/chef/dashboard"
        element={
        <ProtectedRoute allowedRole="Chef">
            <ChefDashboard />
          </ProtectedRoute>
        } />
      
      <Route
        path="/chef/recipes"
        element={
        <ProtectedRoute allowedRole="Chef">
            <MyRecipes />
          </ProtectedRoute>
        } />
      
      <Route
        path="/chef/add-recipe"
        element={
        <ProtectedRoute allowedRole="Chef">
            <AddRecipe />
          </ProtectedRoute>
        } />
      
      <Route
        path="/chef/categories"
        element={
        <ProtectedRoute allowedRole="Chef">
            <ChefCategories />
          </ProtectedRoute>
        } />
      
      <Route
        path="/chef/profile"
        element={
        <ProtectedRoute allowedRole="Chef">
            <ChefProfilePage />
          </ProtectedRoute>
        } />
      
      <Route
        path="/chef/settings"
        element={
        <ProtectedRoute allowedRole="Chef">
            <ChefSettings />
          </ProtectedRoute>
        } />
      
      <Route
        path="/chef/*"
        element={
        <ProtectedRoute allowedRole="Chef">
            <ChefDashboard />
          </ProtectedRoute>
        } />
      

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
        <ProtectedRoute allowedRole="Admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />
      
      <Route
        path="/admin/users"
        element={
        <ProtectedRoute allowedRole="Admin">
            <ManageUsers />
          </ProtectedRoute>
        } />
      
      <Route
        path="/admin/chefs"
        element={
        <ProtectedRoute allowedRole="Admin">
            <ManageChefs />
          </ProtectedRoute>
        } />
      
      <Route
        path="/admin/recipes"
        element={
        <ProtectedRoute allowedRole="Admin">
            <ManageRecipes />
          </ProtectedRoute>
        } />
      
      <Route
        path="/admin/categories"
        element={
        <ProtectedRoute allowedRole="Admin">
            <AdminCategories />
          </ProtectedRoute>
        } />
      
      <Route
        path="/admin/settings"
        element={
        <ProtectedRoute allowedRole="Admin">
            <AdminSettings />
          </ProtectedRoute>
        } />
      
      <Route
        path="/admin/*"
        element={
        <ProtectedRoute allowedRole="Admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />
      

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>);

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
              borderRadius: '0.75rem'
            }
          }} />
        
      </AppProvider>
    </BrowserRouter>);

}