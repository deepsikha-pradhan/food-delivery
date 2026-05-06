import { useNavigate } from 'react-router';
import { Search, SlidersHorizontal } from 'lucide-react';
import { restaurants } from '../../data/mockData';
import { RestaurantCard } from '../../components/RestaurantCard';

export default function DineOutDiscoveryScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 px-6 pt-12 pb-6 rounded-b-3xl">
        <h1 className="text-3xl font-bold text-white mb-2">Dine Out</h1>
        <p className="text-orange-100 mb-6">Reserve tables at top restaurants</p>
        <div className="flex gap-3">
          <button onClick={() => navigate('/app/search')} className="flex-1 bg-white rounded-2xl px-4 py-3 flex items-center gap-3">
            <Search className="w-5 h-5 text-gray-400" />
            <span className="text-gray-400">Search restaurants...</span>
          </button>
          <button onClick={() => navigate('/app/filters/advanced')} className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center">
            <SlidersHorizontal className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="px-6 py-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Popular for Dine-In</h2>
        <div className="grid grid-cols-2 gap-4">
          {restaurants.slice(0, 6).map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} onClick={() => navigate(`/app/dineout/restaurant/${restaurant.id}`)} />
          ))}
        </div>
      </div>
    </div>
  );
}
