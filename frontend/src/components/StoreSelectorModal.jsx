import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function StoreSelectorModal() {
  const { primaryStore, setPrimaryStore } = useAppContext();
  const [postcode, setPostcode] = useState('');
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  // Only show when there is no primary store
  if (primaryStore) return null;

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!postcode.trim()) return;

    setLoading(true);
    setSearched(true);
    try {
      const response = await fetch(`http://localhost:3001/api/stores?q=${postcode}`);
      const data = await response.json();
      setStores(data);
    } catch (error) {
      console.error('Error fetching stores:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectStore = (store) => {
    setPrimaryStore(store);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-800">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-bunnings-light text-bunnings-green dark:bg-bunnings-green/20 dark:text-bunnings-green">
            <MapPin size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Find your store</h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Enter your postcode or location to find the nearest store and check stock.
          </p>
        </div>

        <form onSubmit={handleSearch} className="relative mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="e.g. 2600 or Fyshwick"
              className="w-full rounded-xl border border-gray-300 bg-gray-50 py-3 pl-12 pr-4 text-gray-900 focus:border-bunnings-green focus:outline-none focus:ring-2 focus:ring-bunnings-green/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
              value={postcode}
              onChange={(e) => setPostcode(e.target.value)}
              autoFocus
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>
          <button
            type="submit"
            className="mt-3 w-full rounded-xl bg-bunnings-green py-3 font-semibold text-white transition-colors hover:bg-bunnings-green/90 focus:outline-none focus:ring-2 focus:ring-bunnings-green focus:ring-offset-2 dark:focus:ring-offset-gray-800"
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {searched && (
          <div className="mt-4">
            <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-gray-200">
              {stores.length > 0 ? 'Select a store' : 'No stores found'}
            </h3>
            <div className="max-h-60 overflow-y-auto space-y-2 pr-2">
              {stores.map((store) => (
                <button
                  key={store.id}
                  onClick={() => handleSelectStore(store)}
                  className="flex w-full items-center justify-between rounded-lg border border-gray-200 p-4 text-left transition-colors hover:border-bunnings-green hover:bg-bunnings-light dark:border-gray-700 dark:hover:border-bunnings-green dark:hover:bg-gray-700"
                >
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">{store.name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{store.postcode}</div>
                  </div>
                  <div className="text-sm font-medium text-bunnings-green dark:text-green-400">
                    {store.distance} km
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
