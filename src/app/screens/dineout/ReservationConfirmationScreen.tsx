import { useNavigate } from 'react-router';
import { ArrowLeft, Calendar, Users, Clock, MapPin } from 'lucide-react';
import { useOrder } from '../../contexts/OrderContext';

export default function ReservationConfirmationScreen() {
  const navigate = useNavigate();
  const { addReservation } = useOrder();

  const handleConfirm = () => {
    const reservation = {
      id: Date.now().toString(),
      restaurantName: 'Bella Italia',
      restaurantImage: 'https://images.unsplash.com/photo-1662197480393-2a82030b7b83',
      date: new Date('2026-03-12'),
      time: '07:00 PM',
      guests: 4,
      status: 'confirmed' as const,
      tableNumber: 'T1',
    };
    addReservation(reservation);
    navigate('/app/dineout/success');
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Confirm Reservation</h1>
      </div>

      <div className="px-6 py-6">
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Reservation Details</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-semibold text-gray-900">March 12, 2026</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Time</p>
                <p className="font-semibold text-gray-900">07:00 PM</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Guests</p>
                <p className="font-semibold text-gray-900">4 People</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Table</p>
                <p className="font-semibold text-gray-900">T1 - Window</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4">
          <p className="text-sm text-orange-800">
            <strong>Note:</strong> Please arrive 10 minutes before your reservation time. Cancellations must be made at least 2 hours in advance.
          </p>
        </div>
      </div>

      <div className="fixed bottom-20 left-0 right-0 p-6 bg-white border-t">
        <button onClick={handleConfirm} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl py-4 font-semibold">
          Confirm Reservation
        </button>
      </div>
    </div>
  );
}
