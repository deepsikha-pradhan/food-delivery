import { useParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Star, Clock, MapPin, Heart, Share2, Info, ImageIcon } from 'lucide-react';
import { restaurants, dishes } from '../../data/mockData';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { useCart } from '../../contexts/CartContext';
import { useState } from 'react';

export default function RestaurantDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [liked, setLiked] = useState(false);

  const restaurant = restaurants.find((r) => r.id === id);
  const restaurantDishes = dishes.filter((d) => d.restaurantId === id);

  if (!restaurant) return <div>Restaurant not found</div>;

  const categories = Array.from(new Set(restaurantDishes.map((d) => d.category)));

  const handleAddToCart = (dish: any) => {
    addToCart({
      id: dish.id,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      name: dish.name,
      price: dish.price,
      quantity: 1,
      image: dish.image,
    });
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      {/* Header Image */}
      <div className="relative h-64">
        <ImageWithFallback
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-6">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-gray-900" />
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => setLiked(!liked)}
              className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center"
            >
              <Heart className={`w-5 h-5 ${liked ? 'fill-red-500 text-red-500' : 'text-gray-900'}`} />
            </button>
            <button className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center">
              <Share2 className="w-5 h-5 text-gray-900" />
            </button>
          </div>
        </div>

        {/* Restaurant Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-2xl font-bold">{restaurant.name}</h1>
            {restaurant.sponsored && (
              <span className="bg-amber-400 text-amber-900 text-xs font-bold px-2 py-1 rounded">
                Sponsored
              </span>
            )}
          </div>
          <p className="text-white/90 mb-2">{restaurant.cuisine}</p>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{restaurant.rating}</span>
              <span className="text-white/80">({restaurant.reviews} reviews)</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{restaurant.deliveryTime} min</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{restaurant.distance}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 py-4 bg-white border-b border-gray-100">
        <div className="flex gap-3">
          <button
            onClick={() => navigate(`/app/restaurant/${id}/info`)}
            className="flex-1 py-2 rounded-xl bg-orange-50 text-orange-600 font-semibold text-sm flex items-center justify-center gap-2"
          >
            <Info className="w-4 h-4" />
            Info
          </button>
          <button
            onClick={() => navigate(`/app/restaurant/${id}/reviews`)}
            className="flex-1 py-2 rounded-xl bg-orange-50 text-orange-600 font-semibold text-sm flex items-center justify-center gap-2"
          >
            <Star className="w-4 h-4" />
            Reviews
          </button>
          <button
            onClick={() => navigate(`/app/restaurant/${id}/gallery`)}
            className="flex-1 py-2 rounded-xl bg-orange-50 text-orange-600 font-semibold text-sm flex items-center justify-center gap-2"
          >
            <ImageIcon className="w-4 h-4" />
            Gallery
          </button>
        </div>
      </div>

      {/* Menu */}
      <div className="px-6 py-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Menu</h2>
        
        {categories.map((category) => (
          <div key={category} className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">{category}</h3>
            <div className="space-y-3">
              {restaurantDishes
                .filter((d) => d.category === category)
                .map((dish) => (
                  <motion.div
                    key={dish.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate(`/app/restaurant/${id}/dish/${dish.id}`)}
                    className="bg-white rounded-2xl shadow-md p-4 flex gap-4 cursor-pointer"
                  >
                    <ImageWithFallback
                      src={dish.image}
                      alt={dish.name}
                      className="w-24 h-24 rounded-xl object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-bold text-gray-900">{dish.name}</h4>
                        {dish.isVeg && (
                          <span className="text-green-600 text-xs border border-green-600 px-2 py-0.5 rounded">
                            VEG
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2 line-clamp-2">{dish.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-gray-900">${dish.price}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(dish);
                          }}
                          className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"
                        >
                          Add +
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
