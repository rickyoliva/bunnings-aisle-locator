import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, XCircle, MapPin, Navigation } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function ProductModal({ product, onClose }) {
  const { primaryStore } = useAppContext();
  const [inventory, setInventory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const res = await fetch(`http://localhost:3001/api/inventory/${product.sku}?storeId=${primaryStore.id}`);
        const data = await res.json();
        setInventory(data.inventory);
      } catch (err) {
        console.error('Error fetching inventory', err);
      } finally {
        setLoading(false);
      }
    };

    if (product && primaryStore) {
      fetchInventory();
    }
  }, [product, primaryStore]);

  if (!product) return null;

  // Find primary store stock status
  const primaryStock = inventory?.find(i => i.store.id === primaryStore.id);
  const otherStores = inventory?.filter(i => i.store.id !== primaryStore.id) || [];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 pb-0 backdrop-blur-sm sm:items-center sm:pb-4">
      <div className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl dark:bg-gray-800 sm:h-auto sm:max-h-[90vh] sm:rounded-2xl">

        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 p-4 dark:border-gray-700 sm:p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
            Product Details
          </h2>
          <button
            onClick={onClose}
            className="rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="flex flex-col gap-8 md:flex-row">

            {/* Left: Product Info & Primary Store */}
            <div className="flex-1 space-y-6">
              <div className="flex gap-4 sm:flex-col sm:gap-6">
                <div className="w-24 shrink-0 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-700 sm:w-full">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-24 w-full object-cover sm:h-64 sm:object-contain"
                  />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-500 dark:text-gray-400">SKU: {product.sku}</div>
                  <h3 className="mt-1 text-lg font-bold leading-tight text-gray-900 dark:text-white sm:text-2xl">{product.name}</h3>
                  <div className="mt-2 text-xl font-black text-gray-900 dark:text-white sm:text-3xl">${product.price.toFixed(2)}</div>
                </div>
              </div>

              {loading ? (
                <div className="flex animate-pulse flex-col gap-4">
                  <div className="h-24 rounded-xl bg-gray-200 dark:bg-gray-700"></div>
                </div>
              ) : primaryStock ? (
                <div className={`rounded-2xl p-5 border-2 ${primaryStock.inStock ? 'border-bunnings-green/30 bg-bunnings-green/5 dark:border-green-500/30 dark:bg-green-500/10' : 'border-red-200 bg-red-50 dark:border-red-900/50 dark:bg-red-900/20'}`}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-semibold text-gray-900 dark:text-white">{primaryStore.name}</span>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-gray-700 shadow-sm dark:bg-gray-700 dark:text-gray-200">
                      Primary Store
                    </span>
                  </div>

                  {primaryStock.inStock ? (
                    <div>
                      <div className="mb-3 flex items-center gap-2 text-bunnings-green dark:text-green-400">
                        <CheckCircle2 size={20} />
                        <span className="font-bold">In Stock</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl bg-white p-3 shadow-sm dark:bg-gray-800">
                          <div className="text-xs text-gray-500 dark:text-gray-400">Aisle</div>
                          <div className="text-xl font-bold text-gray-900 dark:text-white">{primaryStock.aisle.replace('Aisle ', '')}</div>
                        </div>
                        <div className="rounded-xl bg-white p-3 shadow-sm dark:bg-gray-800">
                          <div className="text-xs text-gray-500 dark:text-gray-400">Bay</div>
                          <div className="text-xl font-bold text-gray-900 dark:text-white">{primaryStock.bay.replace('Bay ', '')}</div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-bunnings-red dark:text-red-400">
                      <XCircle size={20} />
                      <span className="font-bold">Out of Stock</span>
                    </div>
                  )}
                </div>
              ) : null}
            </div>

            {/* Right: Other Stores */}
            <div className="flex-1">
              <h4 className="mb-4 text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <MapPin size={20} className="text-bunnings-green dark:text-green-400" />
                Stock Status at Nearest Stores
              </h4>

              {loading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-16 animate-pulse rounded-xl bg-gray-100 dark:bg-gray-700"></div>
                  ))}
                </div>
              ) : (
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
                  <div className="divide-y divide-gray-100 dark:divide-gray-700">
                    {otherStores.slice(0, 4).map((stock) => (
                      <div key={stock.store.id} className="flex items-center justify-between p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-750">
                        <div className="flex flex-col">
                          <span className="font-semibold text-gray-900 dark:text-gray-100">{stock.store.name}</span>
                          <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                            <Navigation size={12} /> {stock.store.distance} km away
                          </span>
                        </div>

                        <div className="flex items-center gap-4">
                          {stock.inStock ? (
                            <>
                              <div className="flex flex-col items-end">
                                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Location</span>
                                <span className="font-bold text-gray-900 dark:text-white">{stock.aisle}</span>
                              </div>
                              <span className="flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-xs font-bold text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                <CheckCircle2 size={12} /> In Stock
                              </span>
                            </>
                          ) : (
                            <span className="flex items-center gap-1 rounded-full bg-red-100 px-2 py-1 text-xs font-bold text-red-700 dark:bg-red-900/30 dark:text-red-400">
                              <XCircle size={12} /> Out of Stock
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
