import { useNavigate } from 'react-router';
import { ArrowLeft, CreditCard, Smartphone, Wallet, ChevronRight } from 'lucide-react';

export default function PaymentMethodScreen() {
  const navigate = useNavigate();

  const paymentMethods = [
    { id: 'upi', name: 'UPI', icon: Smartphone, path: '/app/checkout/payment/upi' },
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, path: '/app/checkout/payment/card' },
    { id: 'wallet', name: 'Wallet', icon: Wallet, path: '/app/checkout/payment/wallet' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b border-gray-100">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="w-6 h-6 text-gray-900" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Payment Method</h1>
      </div>

      <div className="px-6 py-6 space-y-3">
        {paymentMethods.map((method) => {
          const Icon = method.icon;
          return (
            <button
              key={method.id}
              onClick={() => navigate(method.path)}
              className="w-full bg-white rounded-2xl shadow-md p-5 flex items-center justify-between hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Icon className="w-6 h-6 text-orange-600" />
                </div>
                <span className="font-semibold text-gray-900">{method.name}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
