import { useNavigate, useParams } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { dishes, restaurants } from '../../data/mockData';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export default function RestaurantGalleryScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = restaurants.find(r => r.id === id);
  const restaurantDishes = dishes.filter(d => d.restaurantId === id);

  const images = [restaurant?.image, ...restaurantDishes.map(d => d.image)];

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Gallery</h1>
      </div>
      <div className="p-4 grid grid-cols-2 gap-2">
        {images.map((image, index) => (
          <div key={index} className="aspect-square rounded-2xl overflow-hidden">
            <ImageWithFallback src={image || ''} alt={`Gallery ${index}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
