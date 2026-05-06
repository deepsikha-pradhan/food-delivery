import { useNavigate, useParams } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { restaurants, dishes } from '../../data/mockData';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export default function MenuScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = restaurants.find(r => r.id === id);
  const menu = dishes.filter(d => d.restaurantId === id);

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">{restaurant?.name} Menu</h1>
      </div>
      <div className="px-6 py-6 space-y-3">
        {menu.map((dish) => (
          <div key={dish.id} className="bg-white rounded-2xl shadow-md p-4 flex gap-4">
            <ImageWithFallback src={dish.image} alt={dish.name} className="w-24 h-24 rounded-xl object-cover" />
            <div className="flex-1">
              <h3 className="font-bold text-gray-900">{dish.name}</h3>
              <p className="text-sm text-gray-600 line-clamp-2">{dish.description}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-lg font-bold">${dish.price}</span>
                <button className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold">Add</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
