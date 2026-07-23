import React from 'react';
import Header from './components/Header';
import StoreSelectorModal from './components/StoreSelectorModal';
import { useState } from 'react';
import { useAppContext } from './context/AppContext';
import SearchBar from './components/SearchBar';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';

function MainApp() {
  const { primaryStore } = useAppContext();
  const [searchResults, setSearchResults] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <StoreSelectorModal />

        {primaryStore && (
          <div className="py-10">
            <div className="mb-12 text-center">
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Find products in <span className="text-bunnings-green dark:text-green-400">{primaryStore.name}</span>
              </h1>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                Search for an item to find exactly which aisle and bay it's located in.
              </p>
            </div>

            <SearchBar onSearchResults={setSearchResults} />

            {/* Product Grid */}
            <div className="mt-12">
              {searchResults !== null && searchResults.length === 0 && (
                <div className="text-center text-gray-500 dark:text-gray-400">
                  No products found. Try a different search term.
                </div>
              )}

              {searchResults && searchResults.length > 0 && (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {searchResults.map((product) => (
                    <ProductCard
                      key={product.sku}
                      product={product}
                      onClick={handleProductClick}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}

export default MainApp;
