import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Plus, Minus, Star } from 'lucide-react';
import { dishes } from '../../data/mockData';
import { useCart } from '../../contexts/CartContext';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export default function DishDetailScreen() {
  const { dishId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedCustomizations, setSelectedCustomizations] = useState<string[]>([]);

  const dish = dishes.find(d => d.id === dishId);
  if (!dish) return null;

  const handleAddToCart = () => {
    addToCart({
      id: dish.id,
      restaurantId: dish.restaurantId,
      restaurantName: 'Restaurant Name',
      name: dish.name,
      price: dish.price,
      quantity,
      image: dish.image,
      customization: selectedCustomizations.join(', '),
    });
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-32">
      <div className="relative h-64">
        <ImageWithFallback src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
        <button onClick={() => navigate(-1)} className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center">
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>
      <div className="px-6 py-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{dish.name}</h1>
            <div className="flex items-center gap-2 text-sm">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{dish.rating}</span>
              {dish.isVeg && <span className="text-green-600 border border-green-600 px-2 py-0.5 rounded text-xs">VEG</span>}
            </div>
          </div>
          <span className="text-2xl font-bold text-gray-900">${dish.price}</span>
        </div>
        <p className="text-gray-600 mb-6">{dish.description}</p>
        
        {dish.customizations && dish.customizations.length > 0 && (
          <div className="mb-6">
            <h3 className="font-bold text-gray-900 mb-3">Customizations</h3>
            <div className="space-y-2">
              {dish.customizations.map((custom) => (
                <button key={custom} onClick={() => {
                  setSelectedCustomizations(prev => prev.includes(custom) ? prev.filter(c => c !== custom) : [...prev, custom]);
                }} className={`w-full p-3 rounded-xl border-2 transition-all ${selectedCustomizations.includes(custom) ? 'border-orange-500 bg-orange-50' : 'border-gray-200'}`}>
                  {custom}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-4 mb-6">
          <span className="font-semibold">Quantity:</span>
          <div className="flex items-center gap-3">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Minus className="w-5 h-5 text-orange-600" />
            </button>
            <span className="font-bold text-xl w-8 text-center">{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Plus className="w-5 h-5 text-orange-600" />
            </button>
          </div>
        </div>
      </div>

      <div className="fixed bottom-20 left-0 right-0 p-6 bg-white border-t">
        <button onClick={handleAddToCart} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl py-4 font-semibold flex items-center justify-center gap-2">
          Add to Cart · ${(dish.price * quantity).toFixed(2)}
        </button>
      </div>
    </div>
  );
}
