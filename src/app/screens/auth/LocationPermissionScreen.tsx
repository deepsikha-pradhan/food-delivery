import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';

export default function LocationPermissionScreen() {
  const navigate = useNavigate();

  const handleAllow = () => {
    navigate('/notification-permission');
  };

  const handleSkip = () => {
    navigate('/app');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-24 h-24 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <MapPin className="w-12 h-12 text-white" />
          </motion.div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Enable Location</h2>
          <p className="text-gray-600 mb-8">
            We need your location to show nearby restaurants and provide accurate delivery times
          </p>

          <div className="space-y-3">
            <button
              onClick={handleAllow}
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl py-3 font-semibold flex items-center justify-center gap-2"
            >
              <Navigation className="w-5 h-5" />
              Allow Location Access
            </button>
            <button
              onClick={handleSkip}
              className="w-full text-gray-600 py-3 font-medium"
            >
              Skip for Now
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
