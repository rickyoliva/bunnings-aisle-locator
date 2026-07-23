import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('system'); // 'light', 'dark', 'system'
  const [primaryStore, setPrimaryStore] = useState(null);
  const [isThemeInit, setIsThemeInit] = useState(false);

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'system';
    setTheme(savedTheme);
    setIsThemeInit(true);
  }, []);

  useEffect(() => {
    if (!isThemeInit) return;
    localStorage.setItem('theme', theme);
    const root = window.document.documentElement;

    root.classList.remove('light', 'dark');

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme, isThemeInit]);

  // Listen for system theme changes if set to 'system'
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (theme === 'system') {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(mediaQuery.matches ? 'dark' : 'light');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  // Persist primary store
  useEffect(() => {
    const savedStore = localStorage.getItem('primaryStore');
    if (savedStore) {
      try {
        setPrimaryStore(JSON.parse(savedStore));
      } catch (e) {
        console.error('Failed to parse primary store from local storage', e);
      }
    }
  }, []);

  const updatePrimaryStore = (store) => {
    setPrimaryStore(store);
    if (store) {
      localStorage.setItem('primaryStore', JSON.stringify(store));
    } else {
      localStorage.removeItem('primaryStore');
    }
  };

  return (
    <AppContext.Provider value={{
      theme,
      setTheme,
      primaryStore,
      setPrimaryStore: updatePrimaryStore
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
