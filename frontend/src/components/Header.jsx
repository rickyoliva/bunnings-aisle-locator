import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Moon, Sun, Monitor, ChevronDown } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Header() {
  const { theme, setTheme, primaryStore, setPrimaryStore } = useAppContext();
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showStoreMenu, setShowStoreMenu] = useState(false);
  const [stores, setStores] = useState([]);
  const themeRef = useRef(null);
  const storeRef = useRef(null);

  // Fetch some stores for the dropdown quickly
  useEffect(() => {
    if (showStoreMenu && stores.length === 0) {
      fetch(`http://localhost:3001/api/stores`)
        .then(res => res.json())
        .then(data => setStores(data))
        .catch(err => console.error(err));
    }
  }, [showStoreMenu, stores.length]);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (themeRef.current && !themeRef.current.contains(event.target)) {
        setShowThemeMenu(false);
      }
      if (storeRef.current && !storeRef.current.contains(event.target)) {
        setShowStoreMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Monitor;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-bunnings-green font-bold text-white">
            B
          </div>
          <span className="hidden text-xl font-bold tracking-tight text-gray-900 dark:text-white sm:block">
            Aisle Locator
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-6">
          {/* Store Selector */}
          <div className="relative" ref={storeRef}>
            <button
              onClick={() => setShowStoreMenu(!showStoreMenu)}
              className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 sm:px-4 sm:py-2"
            >
              <MapPin size={16} className="text-bunnings-green dark:text-green-400" />
              <span className="max-w-[100px] truncate sm:max-w-[200px]">
                {primaryStore ? primaryStore.name : 'Select Store'}
              </span>
              <ChevronDown size={14} className="text-gray-500" />
            </button>

            {showStoreMenu && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl border border-gray-200 bg-white py-2 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:border-gray-700 dark:bg-gray-800">
                <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Change Store
                </div>
                <button
                  onClick={() => { setPrimaryStore(null); setShowStoreMenu(false); }}
                  className="w-full px-4 py-2 text-left text-sm text-bunnings-green hover:bg-gray-100 dark:text-green-400 dark:hover:bg-gray-700"
                >
                  Search for a new store
                </button>
                <div className="my-1 border-t border-gray-100 dark:border-gray-700"></div>
                {stores.slice(0, 5).map(store => (
                  <button
                    key={store.id}
                    onClick={() => { setPrimaryStore(store); setShowStoreMenu(false); }}
                    className="flex w-full items-center justify-between px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
                  >
                    <span>{store.name}</span>
                    {primaryStore?.id === store.id && (
                      <span className="flex h-2 w-2 rounded-full bg-bunnings-green"></span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <div className="relative" ref={themeRef}>
            <button
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
              aria-label="Toggle theme"
            >
              <ThemeIcon size={18} />
            </button>

            {showThemeMenu && (
              <div className="absolute right-0 mt-2 w-36 rounded-xl border border-gray-200 bg-white py-2 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:border-gray-700 dark:bg-gray-800">
                {[
                  { id: 'light', name: 'Light', icon: Sun },
                  { id: 'dark', name: 'Dark', icon: Moon },
                  { id: 'system', name: 'System', icon: Monitor },
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      onClick={() => { setTheme(t.id); setShowThemeMenu(false); }}
                      className={`flex w-full items-center gap-3 px-4 py-2 text-sm ${
                        theme === t.id
                          ? 'bg-bunnings-light text-bunnings-green dark:bg-gray-700 dark:text-green-400'
                          : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      <Icon size={16} />
                      {t.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
