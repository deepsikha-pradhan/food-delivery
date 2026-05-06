import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin } from 'lucide-react';

export default function RestaurantMapScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Map View</h1>
      </div>
      <div className="h-screen bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-16 h-16 text-orange-600 mx-auto mb-4" />
          <p className="text-gray-600">Map view showing nearby restaurants</p>
        </div>
      </div>
    </div>
  );
}
