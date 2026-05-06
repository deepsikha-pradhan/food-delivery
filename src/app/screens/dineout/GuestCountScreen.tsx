import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Plus, Minus } from 'lucide-react';

export default function GuestCountScreen() {
  const navigate = useNavigate();
  const [guests, setGuests] = useState(2);

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Number of Guests</h1>
      </div>

      <div className="flex-1 flex items-center justify-center px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">How many guests?</h2>
          <div className="flex items-center justify-center gap-6 mb-8">
            <button onClick={() => setGuests(Math.max(1, guests - 1))} className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center shadow-md">
              <Minus className="w-8 h-8 text-orange-600" />
            </button>
            <span className="text-6xl font-bold text-gray-900 w-24 text-center">{guests}</span>
            <button onClick={() => setGuests(guests + 1)} className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center shadow-md">
              <Plus className="w-8 h-8 text-orange-600" />
            </button>
          </div>
          <button onClick={() => navigate(-1)} className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-3 rounded-xl font-semibold">
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
