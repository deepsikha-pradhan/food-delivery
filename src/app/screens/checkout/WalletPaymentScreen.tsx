import { useNavigate } from 'react-router';
import { ArrowLeft, Wallet, ChevronRight } from 'lucide-react';
import { useOrder } from '../../contexts/OrderContext';
import { useCart } from '../../contexts/CartContext';

export default function WalletPaymentScreen() {
  const navigate = useNavigate();
  const { addOrder } = useOrder();
  const { items, totalPrice, clearCart } = useCart();

  const wallets = ['PayPal', 'Apple Pay', 'Google Pay', 'Amazon Pay'];

  const handlePay = (wallet: string) => {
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
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Wallet Payment</h1>
      </div>
      <div className="px-6 py-6 space-y-3">
        {wallets.map((wallet) => (
          <button key={wallet} onClick={() => handlePay(wallet)} className="w-full bg-white rounded-2xl shadow-md p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Wallet className="w-6 h-6 text-orange-600" />
              <span className="font-semibold">{wallet}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        ))}
      </div>
    </div>
  );
}
