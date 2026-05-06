import { useNavigate } from 'react-router';
import { ArrowLeft, Check } from 'lucide-react';

export default function TableAvailabilityScreen() {
  const navigate = useNavigate();

  const slots = [
    { time: '12:00 PM', available: true },
    { time: '12:30 PM', available: true },
    { time: '01:00 PM', available: false },
    { time: '01:30 PM', available: true },
    { time: '02:00 PM', available: true },
    { time: '07:00 PM', available: true },
    { time: '07:30 PM', available: false },
    { time: '08:00 PM', available: true },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Available Slots</h1>
      </div>

      <div className="px-6 py-6">
        <h3 className="font-bold text-gray-900 mb-4">March 12, 2026 · 4 Guests</h3>
        <div className="grid grid-cols-2 gap-3">
          {slots.map((slot) => (
            <button key={slot.time} onClick={() => slot.available && navigate('/app/dineout/seating')} disabled={!slot.available} className={`p-4 rounded-xl font-semibold transition-all ${slot.available ? 'bg-white text-gray-900 shadow-md hover:shadow-lg' : 'bg-gray-100 text-gray-400'}`}>
              {slot.time}
              {!slot.available && <div className="text-xs mt-1">Fully Booked</div>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
