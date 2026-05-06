import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Smartphone } from 'lucide-react';
import { useOrder } from '../../contexts/OrderContext';
import { useCart } from '../../contexts/CartContext';

export default function UPIPaymentScreen() {
  const [upiId, setUpiId] = useState('');
  const navigate = useNavigate();
  const { addOrder } = useOrder();
  const { items, totalPrice, clearCart } = useCart();

  const handlePay = () => {
    const order = {
      id: Date.now().toString(),
      restaurantName: items[0]?.restaurantName || '',
      restaurantImage: items[0]?.image || '',
      items: items.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      total: totalPrice + 2.99 + (totalPrice * 0.1),
      status: 'placed' as const,
      deliveryAddress: '123 Main St',
      orderDate: new Date(),
      type: 'delivery' as const,
    };
    addOrder(order);
    clearCart();
    navigate('/app/order/confirmation');
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b border-gray-100">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="w-6 h-6 text-gray-900" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">UPI Payment</h1>
      </div>

      <div className="px-6 py-8">
        <div className="bg-white rounded-3xl shadow-md p-6 max-w-md mx-auto">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Smartphone className="w-8 h-8 text-purple-600" />
          </div>
          
          <h2 className="text-xl font-bold text-gray-900 text-center mb-2">Pay with UPI</h2>
          <p className="text-gray-600 text-center mb-6">Enter your UPI ID to complete payment</p>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">UPI ID</label>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="yourname@upi"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <button
            onClick={handlePay}
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl py-3 font-semibold shadow-lg"
          >
            Pay ${(totalPrice + 2.99 + (totalPrice * 0.1)).toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}
