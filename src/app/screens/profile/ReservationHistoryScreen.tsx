import { useNavigate } from 'react-router';
import { ArrowLeft, Calendar } from 'lucide-react';
import { useOrder } from '../../contexts/OrderContext';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export default function ReservationHistoryScreen() {
  const navigate = useNavigate();
  const { reservations } = useOrder();

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Reservations</h1>
      </div>
      <div className="px-6 py-6 space-y-3">
        {reservations.length === 0 ? (
          <div className="text-center py-16">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No reservations yet</p>
          </div>
        ) : (
          reservations.map((res) => (
            <div key={res.id} className="bg-white rounded-2xl shadow-md p-4">
              <div className="flex gap-4">
                <ImageWithFallback src={res.restaurantImage} alt={res.restaurantName} className="w-20 h-20 rounded-xl object-cover" />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">{res.restaurantName}</h3>
                  <p className="text-sm text-gray-600">{res.guests} guests · {res.time}</p>
                  <p className="text-xs text-gray-500 mt-1">{res.date.toLocaleDateString()}</p>
                  <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${res.status === 'confirmed' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                    {res.status}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
