import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Tag, CreditCard, ChevronRight } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useLocation } from '../../contexts/LocationContext';

export default function CheckoutScreen() {
  const navigate = useNavigate();
  const { totalPrice } = useCart();
  const { currentLocation } = useLocation();

  const deliveryFee = 2.99;
  const tax = totalPrice * 0.1;
  const total = totalPrice + deliveryFee + tax;

  const handlePlaceOrder = () => {
    navigate('/app/checkout/payment');
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-32">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b border-gray-100">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="w-6 h-6 text-gray-900" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Checkout</h1>
      </div>

      <div className="px-6 py-6 space-y-4">
        {/* Delivery Address */}
        <div className="bg-white rounded-2xl shadow-md p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Delivery Address</h3>
                <p className="text-sm text-gray-600">{currentLocation?.label}</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/app/address/select')}
              className="text-orange-600 text-sm font-semibold"
            >
              Change
            </button>
          </div>
          <p className="text-sm text-gray-600 ml-13">{currentLocation?.address}</p>
        </div>

        {/* Apply Coupon */}
        <button
          onClick={() => navigate('/app/checkout/coupon')}
          className="w-full bg-white rounded-2xl shadow-md p-5 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
              <Tag className="w-5 h-5 text-amber-600" />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-gray-900">Apply Coupon</h3>
              <p className="text-sm text-gray-600">Get discounts & offers</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        {/* Payment Method */}
        <button
          onClick={() => navigate('/app/checkout/payment')}
          className="w-full bg-white rounded-2xl shadow-md p-5 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-gray-900">Payment Method</h3>
              <p className="text-sm text-gray-600">Select payment option</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        {/* Bill Summary */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="font-bold text-gray-900 mb-4">Bill Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Item Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-200 pt-3">
              <div className="flex justify-between text-lg font-bold text-gray-900">
                <span>Grand Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Place Order Button */}
      <div className="fixed bottom-20 left-0 right-0 p-6 bg-white border-t border-gray-100">
        <button
          onClick={handlePlaceOrder}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl py-4 font-semibold shadow-lg"
        >
          Place Order · ${total.toFixed(2)}
        </button>
      </div>
    </div>
  );
}
