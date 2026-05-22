import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { mockUsers } from '../data/mockData';




























const AppContext = createContext(undefined);

export const AppProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("recipenest_all_users");
    if (savedUsers) return JSON.parse(savedUsers);
    
    // Default mock users with a default password
    return mockUsers.map(u => ({ 
      ...u, 
      password: 'password123',
      role: u.email === 'admin@recipenest.com' ? 'Admin' : u.email === 'chef@recipenest.com' ? 'Chef' : 'User' 
    }));
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("recipenest_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    localStorage.setItem("recipenest_all_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const login = async (email, password, role) => {
    try {
      const response = await authService.login({ email, password });
      
      if (response && response.token) {
        const loginUser = response.user;
        
        // Validate role matches
        if (role && loginUser.role.toLowerCase() !== role.toLowerCase()) {
          throw new Error("Invalid credentials. Please try again.");
        }

        setUser(loginUser);
        localStorage.setItem("recipenest_token", response.token);
        localStorage.setItem("recipenest_user", JSON.stringify(loginUser));
        addNotification('Successfully logged in!', 'success');
        return true;
      }
    } catch (error) {
      throw error;
    }
  };

  const register = async (name, email, password, role) => {
    try {
      await authService.register({ fullName: name, email, password, role: role || 'User' });
      addNotification('Registration successful! Please login.', 'success');
      return true;
    } catch (error) {
      addNotification(error.message || 'Registration failed', 'error');
      return false;
    }
  };

  const resetPassword = async (email, newPassword) => {
    // Note: Backend doesn't have a reset password endpoint yet.
    // For now, we'll just mock it or throw an error.
    addNotification('Password reset is not implemented on the backend yet.', 'error');
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("recipenest_token");
    localStorage.removeItem("recipenest_user");
    addNotification('Successfully logged out!', 'info');
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem("recipenest_user", JSON.stringify(updatedUser));
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const addNotification = (message, type) => {
    const id = Date.now().toString();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeNotification(id);
    }, 5000);
  };

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <AppContext.Provider value={{
      user,
      users,
      login,
      register,
      resetPassword,
      logout,
      updateUser,
      darkMode,
      toggleDarkMode,
      notifications,
      addNotification,
      removeNotification
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};