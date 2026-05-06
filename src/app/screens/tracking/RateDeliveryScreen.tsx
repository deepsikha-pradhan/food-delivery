import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Star } from 'lucide-react';

export default function RateDeliveryScreen() {
  const [rating, setRating] = useState(0);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate('/app')}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Rate Delivery</h1>
      </div>
      <div className="px-6 py-8">
        <div className="bg-white rounded-3xl shadow-md p-6 text-center">
          <h2 className="text-2xl font-bold mb-2">How was your delivery?</h2>
          <p className="text-gray-600 mb-6">Rate your delivery experience</p>
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={star} onClick={() => setRating(star)}>
                <Star className={`w-12 h-12 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
              </button>
            ))}
          </div>
          <button onClick={() => navigate('/app/order/feedback')} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl py-3 font-semibold">
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
