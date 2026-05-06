import { useNavigate } from 'react-router';
import { ArrowLeft, Zap } from 'lucide-react';
import { restaurants } from '../../data/mockData';
import { RestaurantCard } from '../../components/RestaurantCard';

export default function FlashDealsScreen() {
  const navigate = useNavigate();
  const deals = restaurants.filter(r => r.discount);

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-gradient-to-br from-red-500 to-orange-500 px-6 py-8 rounded-b-3xl mb-6">
        <div className="flex items-center gap-3 mb-2">
          <Zap className="w-8 h-8 text-white fill-white" />
          <h1 className="text-3xl font-bold text-white">Flash Deals</h1>
        </div>
        <p className="text-white/90">Limited time offers - Order now!</p>
      </div>
      <div className="px-6 grid grid-cols-2 gap-4">
        {deals.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} onClick={() => navigate(`/app/restaurant/${restaurant.id}`)} />
        ))}
      </div>
    </div>
  );
}
