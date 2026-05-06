import { useNavigate } from 'react-router';
import { ArrowLeft, SlidersHorizontal, List } from 'lucide-react';
import { restaurants } from '../../data/mockData';
import { RestaurantCard } from '../../components/RestaurantCard';

export default function RestaurantGridScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b sticky top-0 z-10">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold flex-1">All Restaurants</h1>
        <button onClick={() => navigate('/app/filters/advanced')}><SlidersHorizontal className="w-6 h-6" /></button>
        <button onClick={() => navigate('/app/restaurants')}><List className="w-6 h-6" /></button>
      </div>
      <div className="px-6 py-6 grid grid-cols-2 gap-4">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} onClick={() => navigate(`/app/restaurant/${restaurant.id}`)} />
        ))}
      </div>
    </div>
  );
}
