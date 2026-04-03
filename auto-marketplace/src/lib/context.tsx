'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Car, User } from './types';

interface AppContextType {
  favorites: number[];
  addFavorite: (carId: number) => void;
  removeFavorite: (carId: number) => void;
  isFavorite: (carId: number) => boolean;
  user: User | null;
  setUser: (user: User | null) => void;
  isLoggedIn: boolean;
  logout: () => void;
  recentlyViewed: number[];
  addToRecentlyViewed: (carId: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [recentlyViewed, setRecentlyViewed] = useState<number[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    const savedUser = localStorage.getItem('user');
    const savedViewed = localStorage.getItem('recentlyViewed');

    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedViewed) setRecentlyViewed(JSON.parse(savedViewed));
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Save user to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  // Save recently viewed to localStorage
  useEffect(() => {
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const addFavorite = (carId: number) => {
    setFavorites((prev) => (prev.includes(carId) ? prev : [...prev, carId]));
  };

  const removeFavorite = (carId: number) => {
    setFavorites((prev) => prev.filter((id) => id !== carId));
  };

  const isFavorite = (carId: number) => favorites.includes(carId);

  const logout = () => {
    setUser(null);
  };

  const addToRecentlyViewed = (carId: number) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((id) => id !== carId);
      return [carId, ...filtered].slice(0, 10);
    });
  };

  return (
    <AppContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        user,
        setUser,
        isLoggedIn: !!user,
        logout,
        recentlyViewed,
        addToRecentlyViewed,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
