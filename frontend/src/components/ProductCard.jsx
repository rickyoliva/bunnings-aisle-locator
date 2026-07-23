import React from 'react';

export default function ProductCard({ product, onClick }) {
  return (
    <div
      onClick={() => onClick(product)}
      className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition-all hover:shadow-md hover:ring-bunnings-green dark:bg-gray-800 dark:ring-gray-700 dark:hover:ring-green-500"
    >
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-100 dark:bg-gray-700">
        <img
          src={product.image}
          alt={product.name}
          className="h-48 w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <div className="mb-1 text-xs font-medium text-gray-500 dark:text-gray-400">
          SKU: {product.sku}
        </div>
        <h3 className="mb-2 line-clamp-2 text-sm font-medium text-gray-900 dark:text-gray-100 h-10">
          {product.name}
        </h3>
        <div className="text-lg font-bold text-gray-900 dark:text-white">
          ${product.price.toFixed(2)}
        </div>
      </div>
    </div>
  );
}
