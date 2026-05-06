import { useNavigate } from 'react-router';
import { ArrowLeft, TrendingUp } from 'lucide-react';
import { restaurants } from '../../data/mockData';
import { RestaurantCard } from '../../components/RestaurantCard';

export default function TrendingNowScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-gradient-to-br from-orange-500 to-red-500 px-6 py-8 rounded-b-3xl mb-6">
        <div className="flex items-center gap-3 mb-2">
          <TrendingUp className="w-8 h-8 text-white" />
          <h1 className="text-3xl font-bold text-white">Trending Now 🔥</h1>
        </div>
        <p className="text-white/90">What everyone's ordering today</p>
      </div>
      <div className="px-6 grid grid-cols-2 gap-4">
        {restaurants.slice(0, 8).map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} onClick={() => navigate(`/app/restaurant/${restaurant.id}`)} />
        ))}
      </div>
    </div>
  );
}
