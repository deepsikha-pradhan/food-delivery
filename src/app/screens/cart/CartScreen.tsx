import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Plus, Minus, Trash2, ChevronRight } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export default function CartScreen() {
  const navigate = useNavigate();
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();

  const deliveryFee = 2.99;
  const taxAmount = totalPrice * 0.1;
  const finalTotal = totalPrice + deliveryFee + taxAmount;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFF8F0] flex flex-col items-center justify-center px-6">
        <div className="text-center">
          <div className="w-32 h-32 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-6xl">🛒</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Add items from restaurants to get started</p>
          <button
            onClick={() => navigate('/app')}
            className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-3 rounded-xl font-semibold"
          >
            Explore Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-32">
      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b border-gray-100 sticky top-0 z-10">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="w-6 h-6 text-gray-900" />
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-gray-900">Your Cart</h1>
          <p className="text-sm text-gray-600">{totalItems} items</p>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Items */}
        <div className="space-y-4 mb-6">
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              className="bg-white rounded-2xl shadow-md p-4"
            >
              <div className="flex gap-4">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">{item.restaurantName}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center"
                      >
                        <Minus className="w-4 h-4 text-orange-600" />
                      </button>
                      <span className="font-semibold w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4 text-orange-600" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center ml-2"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </div>
                  {item.instructions && (
                    <p className="text-xs text-gray-500 mt-2 italic">{item.instructions}</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add More */}
        <button
          onClick={() => navigate('/app')}
          className="w-full bg-white rounded-2xl shadow-md p-4 mb-6 flex items-center justify-center gap-2 text-orange-600 font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add More Items
        </button>

        {/* Bill Summary */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="font-bold text-gray-900 mb-4">Bill Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax (10%)</span>
              <span>${taxAmount.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-200 pt-3">
              <div className="flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      <div className="fixed bottom-20 left-0 right-0 p-6 bg-white border-t border-gray-100">
        <button
          onClick={() => navigate('/app/checkout')}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl py-4 font-semibold flex items-center justify-center gap-2 shadow-lg"
        >
          Proceed to Checkout
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
