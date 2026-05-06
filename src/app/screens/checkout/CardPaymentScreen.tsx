import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, CreditCard } from 'lucide-react';
import { useOrder } from '../../contexts/OrderContext';
import { useCart } from '../../contexts/CartContext';

export default function CardPaymentScreen() {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const navigate = useNavigate();
  const { addOrder } = useOrder();
  const { items, totalPrice, clearCart } = useCart();

  const handlePay = () => {
    const order = {
      id: Date.now().toString(),
      restaurantName: items[0]?.restaurantName || '',
      restaurantImage: items[0]?.image || '',
      items: items.map(item => ({ name: item.name, quantity: item.quantity, price: item.price })),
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
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Card Payment</h1>
      </div>
      <div className="px-6 py-8">
        <div className="bg-white rounded-3xl shadow-md p-6">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CreditCard className="w-8 h-8 text-blue-600" />
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Card Number</label>
              <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="1234 5678 9012 3456" className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Expiry</label>
                <input type="text" value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">CVV</label>
                <input type="text" value={cvv} onChange={(e) => setCvv(e.target.value)} placeholder="123" className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>
            </div>
            <button onClick={handlePay} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl py-3 font-semibold">
              Pay ${(totalPrice + 2.99 + (totalPrice * 0.1)).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
