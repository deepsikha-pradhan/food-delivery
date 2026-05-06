import { Star, Clock, MapPin, Tag } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviews: number;
  deliveryTime: string;
  distance: string;
  image: string;
  priceRange: string;
  tags: string[];
  sponsored?: boolean;
  discount?: string;
}

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick?: () => void;
  layout?: 'grid' | 'list';
}

export function RestaurantCard({ restaurant, onClick, layout = 'grid' }: RestaurantCardProps) {
  if (layout === 'list') {
    return (
      <motion.div
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className="bg-white rounded-2xl shadow-md overflow-hidden flex gap-4 cursor-pointer"
      >
        <div className="relative w-32 h-32 flex-shrink-0">
          <ImageWithFallback
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          {restaurant.discount && (
            <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
              {restaurant.discount}
            </div>
          )}
          {restaurant.sponsored && (
            <div className="absolute bottom-2 left-2 bg-amber-400 text-amber-900 text-xs font-bold px-2 py-1 rounded">
              Sponsored
            </div>
          )}
        </div>
        <div className="flex-1 py-3 pr-3">
          <h3 className="font-bold text-gray-900 mb-1">{restaurant.name}</h3>
          <p className="text-sm text-gray-600 mb-2">{restaurant.cuisine}</p>
          <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{restaurant.rating}</span>
              <span>({restaurant.reviews})</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{restaurant.deliveryTime} min</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span>{restaurant.distance}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-1">
            {restaurant.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="text-xs bg-orange-50 text-orange-600 px-2 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer"
    >
      <div className="relative h-44">
        <ImageWithFallback
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        {restaurant.discount && (
          <div className="absolute top-3 left-3 bg-orange-500 text-white text-sm font-bold px-3 py-1 rounded-lg shadow-lg">
            {restaurant.discount}
          </div>
        )}
        {restaurant.sponsored && (
          <div className="absolute bottom-3 left-3 bg-amber-400 text-amber-900 text-xs font-bold px-2 py-1 rounded shadow-lg">
            Sponsored
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-gray-900 flex-1">{restaurant.name}</h3>
          <span className="text-sm text-gray-600">{restaurant.priceRange}</span>
        </div>
        <p className="text-sm text-gray-600 mb-3">{restaurant.cuisine}</p>
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-gray-900">{restaurant.rating}</span>
            <span>({restaurant.reviews})</span>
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
        <div className="flex flex-wrap gap-1">
          {restaurant.tags.map((tag) => (
            <span key={tag} className="text-xs bg-orange-50 text-orange-600 px-2 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
