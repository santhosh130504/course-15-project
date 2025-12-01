import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';
//Global state management for user authentication across the app
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      const userData = await authService.login(username, password);
      setUser(userData);
      return userData;
    } catch (error) {
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const newUser = await authService.register(userData);
      setUser(newUser);
      return newUser;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const updateUserProfileImage = (profileImage) => {
    if (user) {
      const updatedUser = { ...user, profileImage };
      setUser(updatedUser);
      // Update in localStorage
      const token = localStorage.getItem('token');
      if (token) {
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
    }
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateUserProfileImage,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};