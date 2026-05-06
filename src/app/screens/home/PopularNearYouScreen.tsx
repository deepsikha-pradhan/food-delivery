import { useNavigate } from 'react-router';
import { ArrowLeft, Heart } from 'lucide-react';
import { restaurants } from '../../data/mockData';
import { RestaurantCard } from '../../components/RestaurantCard';

export default function PopularNearYouScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <Heart className="w-6 h-6 text-red-500 fill-red-500" />
        <h1 className="text-xl font-bold">Popular Near You</h1>
      </div>
      <div className="px-6 py-6 space-y-3">
        {restaurants.slice(0, 6).map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} onClick={() => navigate(`/app/restaurant/${restaurant.id}`)} layout="list" />
        ))}
      </div>
    </div>
  );
}
