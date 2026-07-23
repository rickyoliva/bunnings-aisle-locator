import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ onSearchResults }) {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const debounceRef = useRef(null);

  const performSearch = async (searchQuery) => {
    if (!searchQuery.trim()) {
      onSearchResults(null); // null indicates no search
      return;
    }

    setIsSearching(true);
    try {
      const response = await fetch(`http://localhost:3001/api/search?q=${searchQuery}`);
      const data = await response.json();
      onSearchResults(data);
    } catch (error) {
      console.error('Error searching products:', error);
      onSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      performSearch(value);
    }, 300);
  };

  const handleClear = () => {
    setQuery('');
    onSearchResults(null);
  };

  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div className="relative flex items-center">
        <Search className="absolute left-4 text-gray-400 dark:text-gray-500" size={24} />
        <input
          type="text"
          placeholder="Search for a product (e.g. Ladder, Drill)..."
          className="w-full rounded-2xl border-2 border-transparent bg-white py-4 pl-14 pr-12 text-lg text-gray-900 shadow-sm transition-all focus:border-bunnings-green focus:outline-none focus:ring-0 dark:bg-gray-800 dark:text-white dark:focus:border-green-500"
          value={query}
          onChange={handleInputChange}
        />
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-4 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700 dark:hover:text-gray-300"
          >
            <X size={20} />
          </button>
        )}
      </div>
      {isSearching && (
        <div className="absolute left-0 right-0 top-full mt-2 flex justify-center">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-bunnings-green border-t-transparent dark:border-green-400"></div>
        </div>
      )}
    </div>
  );
}
