import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';

const CartItem = ({ item }) => {
  return (
    <div className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-gray-200 transition-colors group">
      {/* Product Image */}
      <div className="w-20 h-20 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src =
              'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="80" height="80"%3E%3Crect fill="%23f3f4f6" width="80" height="80"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="12" fill="%239ca3af"%3ENo Image%3C/text%3E%3C/svg%3E';
          }}
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-gray-900 text-sm leading-tight pr-2 line-clamp-2">
            {item.name}
          </h3>
          <button
            className="text-gray-400 hover:text-red-600 transition-colors p-1 -mt-1 flex-shrink-0"
            aria-label="Remove item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex justify-between items-center mt-3">
          {/* Quantity Controls */}
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
            <button
              className="w-7 h-7 rounded-md hover:bg-white flex items-center justify-center transition-colors border border-transparent hover:border-gray-200"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5 text-gray-600" />
            </button>
            <span className="w-8 text-center text-sm font-medium text-gray-900">
              {item.quantity}
            </span>
            <button
              className="w-7 h-7 rounded-md hover:bg-white flex items-center justify-center transition-colors border border-transparent hover:border-gray-200"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5 text-gray-600" />
            </button>
          </div>

          {/* Price */}
          <span className="text-base font-bold text-red-600">
            ${(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
