import { useNavigate } from 'react-router';
import { ArrowLeft, ChefHat } from 'lucide-react';
import { dishes } from '../../data/mockData';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export default function ChefRecommendedScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <ChefHat className="w-6 h-6 text-amber-600" />
        <h1 className="text-xl font-bold">Chef Recommended</h1>
      </div>
      <div className="px-6 py-6 grid grid-cols-2 gap-4">
        {dishes.map((dish) => (
          <div key={dish.id} className="bg-white rounded-2xl shadow-md overflow-hidden">
            <ImageWithFallback src={dish.image} alt={dish.name} className="w-full h-32 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-gray-900 mb-1">{dish.name}</h3>
              <p className="text-sm text-gray-600 line-clamp-2 mb-2">{dish.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-gray-900">${dish.price}</span>
                <button className="bg-orange-500 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
