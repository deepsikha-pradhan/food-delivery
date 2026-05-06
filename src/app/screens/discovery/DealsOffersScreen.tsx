import { useNavigate } from 'react-router';
import { ArrowLeft, Tag } from 'lucide-react';
import { restaurants } from '../../data/mockData';
import { RestaurantCard } from '../../components/RestaurantCard';

export default function DealsOffersScreen() {
  const navigate = useNavigate();
  const dealsRestaurants = restaurants.filter(r => r.discount);

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <Tag className="w-6 h-6 text-amber-600" />
        <h1 className="text-xl font-bold">Deals & Offers</h1>
      </div>
      <div className="px-6 py-6 grid grid-cols-2 gap-4">
        {dealsRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} onClick={() => navigate(`/app/restaurant/${restaurant.id}`)} />
        ))}
      </div>
    </div>
  );
}
