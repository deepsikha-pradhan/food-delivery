import { useNavigate } from 'react-router';
import { ArrowLeft, Phone, MessageCircle, MapPin } from 'lucide-react';

export default function LiveTrackingScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate('/app')}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Track Order</h1>
      </div>
      <div className="h-96 bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-16 h-16 text-orange-600 mx-auto mb-4" />
          <p className="text-gray-600">Live map tracking</p>
        </div>
      </div>
      <div className="px-6 py-6 space-y-4">
        <div className="bg-white rounded-2xl shadow-md p-5">
          <h3 className="font-bold mb-3">Delivery Status</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center"><span className="text-white text-xs">✓</span></div>
              <div><p className="font-semibold">Order Confirmed</p><p className="text-xs text-gray-500">10:30 AM</p></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center"><span className="text-white text-xs">✓</span></div>
              <div><p className="font-semibold">Food Preparing</p><p className="text-xs text-gray-500">10:35 AM</p></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-500 rounded-full"></div>
              <div><p className="font-semibold">Out for Delivery</p><p className="text-xs text-gray-500">Estimated 11:00 AM</p></div>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="flex-1 bg-white rounded-xl py-3 font-semibold flex items-center justify-center gap-2 border border-gray-200"><Phone className="w-5 h-5" />Call</button>
          <button className="flex-1 bg-white rounded-xl py-3 font-semibold flex items-center justify-center gap-2 border border-gray-200"><MessageCircle className="w-5 h-5" />Message</button>
        </div>
      </div>
    </div>
  );
}
