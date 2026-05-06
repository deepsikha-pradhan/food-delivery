import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Calendar, Users, Clock } from 'lucide-react';
import { restaurants } from '../../data/mockData';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export default function ReservationScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = restaurants.find(r => r.id === id);

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-32">
      <div className="relative h-48">
        <ImageWithFallback src={restaurant?.image || ''} alt={restaurant?.name || ''} className="w-full h-full object-cover" />
        <button onClick={() => navigate(-1)} className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center">
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="px-6 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{restaurant?.name}</h1>
        <p className="text-gray-600 mb-6">{restaurant?.cuisine}</p>

        <div className="space-y-4">
          <button onClick={() => navigate('/app/dineout/datetime')} className="w-full bg-white rounded-2xl shadow-md p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-orange-600" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-bold text-gray-900">Select Date & Time</h3>
              <p className="text-sm text-gray-600">Choose your preferred slot</p>
            </div>
          </button>

          <button onClick={() => navigate('/app/dineout/guests')} className="w-full bg-white rounded-2xl shadow-md p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-bold text-gray-900">Number of Guests</h3>
              <p className="text-sm text-gray-600">How many people?</p>
            </div>
          </button>
        </div>
      </div>

      <div className="fixed bottom-20 left-0 right-0 p-6 bg-white border-t">
        <button onClick={() => navigate('/app/dineout/availability')} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl py-4 font-semibold">
          Check Availability
        </button>
      </div>
    </div>
  );
}
