import React from 'react';
import { X, ShoppingCart } from 'lucide-react';
import CartItem from './CartItem';

const Cart = ({ showCart, setShowCart }) => {
  const cartItems = [
    {
      image: '/products/product4.png',
      name: 'Smart Water Bottle',
      price: 39.99,
      quantity: 1,
    },
    {
      image: '/products/product1.png',
      name: 'Whey Protein',
      price: 54.99,
      quantity: 1,
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = 5.99;
  const grandTotal = subtotal + delivery;

  const closeCart = () => {
    setShowCart(false);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`${
          showCart ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        } fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300`}
        onClick={closeCart}
      />

      {/* Cart Sidebar */}
      <div
        className={`${
          showCart ? 'translate-x-0' : 'translate-x-full'
        } fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-50 shadow-2xl transition-transform duration-300 ease-out flex flex-col`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-red-50 to-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Shopping Cart</h2>
          </div>
          <button
            onClick={closeCart}
            className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors group"
            aria-label="Close cart"
          >
            <X className="w-5 h-5 text-gray-500 group-hover:text-gray-900 transition-colors" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <ShoppingCart className="w-12 h-12 text-gray-400" />
              </div>
              <p className="text-gray-500 text-lg font-medium">Your cart is empty</p>
              <p className="text-gray-400 text-sm mt-2">Add items to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <CartItem key={index} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-100 px-6 py-5 bg-gray-50">
            {/* Price Breakdown */}
            <div className="space-y-2 mb-5">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Delivery</span>
                <span className="font-medium text-gray-900">${delivery.toFixed(2)}</span>
              </div>
              <div className="h-px bg-gray-200 my-3" />
              <div className="flex justify-between items-center">
                <span className="text-base font-semibold text-gray-900">Total</span>
                <span className="text-xl font-bold text-red-600">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3.5 rounded-xl transition-colors duration-200 shadow-lg shadow-red-600/30 hover:shadow-xl hover:shadow-red-600/40">
                Proceed to Checkout
              </button>
              <button
                onClick={closeCart}
                className="w-full bg-white hover:bg-gray-50 text-gray-700 font-medium py-3.5 rounded-xl border border-gray-200 transition-colors duration-200"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
