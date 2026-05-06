import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Bike, Phone, Star } from 'lucide-react';

export default function DeliveryPartnerAssignedScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFF8F0] px-6 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl shadow-lg p-6 text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Bike className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Delivery Partner Assigned</h2>
        <p className="text-gray-600 mb-6">Your food will be delivered soon</p>
        <div className="bg-gray-50 rounded-2xl p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-orange-200 rounded-full flex items-center justify-center">
              <span className="text-2xl">👨‍🚀</span>
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-bold text-gray-900">John Doe</h3>
              <div className="flex items-center gap-1 text-sm">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>4.9 · 500+ deliveries</span>
              </div>
            </div>
            <button className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <Phone className="w-5 h-5 text-orange-600" />
            </button>
          </div>
        </div>
        <button onClick={() => navigate('/app/order/tracking')} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl py-3 font-semibold">
          Track Delivery
        </button>
      </motion.div>
    </div>
  );
}
