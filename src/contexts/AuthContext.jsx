import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const storedUser = localStorage.getItem('cryptoTracker_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock authentication - in real app, this would call an API
    const mockUser = {
      id: '1',
      name: 'Demo User',
      email: email,
      isPremium: false
    };
    setUser(mockUser);
    localStorage.setItem('cryptoTracker_user', JSON.stringify(mockUser));
    return Promise.resolve(mockUser);
  };

  const register = (name, email, password) => {
    // Mock registration
    const mockUser = {
      id: Math.random().toString(),
      name,
      email,
      isPremium: false
    };
    setUser(mockUser);
    localStorage.setItem('cryptoTracker_user', JSON.stringify(mockUser));
    return Promise.resolve(mockUser);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cryptoTracker_user');
  };

  const upgradeToPremium = () => {
    if (user) {
      const updatedUser = { ...user, isPremium: true };
      setUser(updatedUser);
      localStorage.setItem('cryptoTracker_user', JSON.stringify(updatedUser));
    }
  };

  const value = {
    user,
    isLoading,
    login,
    register,
    logout,
    upgradeToPremium
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};