import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, MapPin, Clock, Phone, DollarSign } from 'lucide-react';
import { restaurants } from '../../data/mockData';

export default function RestaurantInfoScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = restaurants.find(r => r.id === id);

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Restaurant Info</h1>
      </div>
      <div className="px-6 py-6 space-y-4">
        <div className="bg-white rounded-2xl shadow-md p-5 flex gap-4">
          <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
            <MapPin className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-1">Location</h3>
            <p className="text-sm text-gray-600">{restaurant?.distance} away</p>
            <p className="text-xs text-gray-500 mt-1">123 Restaurant St, Food District</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5 flex gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
            <Clock className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-1">Operating Hours</h3>
            <p className="text-sm text-gray-600">Mon - Sun: 10:00 AM - 11:00 PM</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5 flex gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <Phone className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-1">Contact</h3>
            <p className="text-sm text-gray-600">+1 (555) 123-4567</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5 flex gap-4">
          <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
            <DollarSign className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-1">Price Range</h3>
            <p className="text-sm text-gray-600">{restaurant?.priceRange}</p>
            <p className="text-xs text-gray-500 mt-1">Minimum order: ${restaurant?.minOrder}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
