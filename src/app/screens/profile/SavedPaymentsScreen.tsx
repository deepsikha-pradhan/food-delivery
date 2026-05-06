import { useNavigate } from 'react-router';
import { ArrowLeft, CreditCard, Plus } from 'lucide-react';

export default function SavedPaymentsScreen() {
  const navigate = useNavigate();

  const cards = [
    { id: '1', type: 'Visa', last4: '4242', expiry: '12/26' },
    { id: '2', type: 'Mastercard', last4: '5555', expiry: '08/27' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Payment Methods</h1>
      </div>
      <div className="px-6 py-6 space-y-3">
        {cards.map((card) => (
          <div key={card.id} className="bg-white rounded-2xl shadow-md p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900">{card.type}</h3>
              <p className="text-sm text-gray-600">•••• {card.last4}</p>
              <p className="text-xs text-gray-500">Expires {card.expiry}</p>
            </div>
          </div>
        ))}
        <button className="w-full bg-white rounded-2xl shadow-md p-5 flex items-center justify-center gap-2 text-orange-600 font-semibold">
          <Plus className="w-5 h-5" />
          Add New Card
        </button>
      </div>
    </div>
  );
}
