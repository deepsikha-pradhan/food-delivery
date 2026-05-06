import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { CheckCircle, Calendar } from 'lucide-react';

export default function ReservationSuccessScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center px-6">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }} className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-16 h-16 text-green-600" />
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Reservation Confirmed!</h2>
        <p className="text-gray-600 mb-2">Your table has been reserved</p>
        <p className="text-sm text-gray-500 mb-8">Confirmation has been sent to your email</p>
        
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <Calendar className="w-6 h-6 text-orange-600" />
            <div className="text-left">
              <p className="text-sm text-gray-500">Reservation Details</p>
              <p className="font-bold text-gray-900">March 12, 2026 at 07:00 PM</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">Table T1 · 4 Guests</p>
        </div>

        <div className="space-y-3">
          <button onClick={() => navigate('/app/profile/reservations')} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl py-3 font-semibold">
            View Reservations
          </button>
          <button onClick={() => navigate('/app')} className="w-full bg-white text-gray-900 rounded-xl py-3 font-semibold border border-gray-200">
            Back to Home
          </button>
        </div>
      </motion.div>
    </div>
  );
}
