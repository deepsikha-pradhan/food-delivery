import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { MapPin, Search, ChevronRight, Sparkles, TrendingUp, Tag, Clock } from 'lucide-react';
import { useLocation } from '../../contexts/LocationContext';
import { restaurants, cuisines } from '../../data/mockData';
import { RestaurantCard } from '../../components/RestaurantCard';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export default function HomeScreen() {
  const navigate = useNavigate();
  const { currentLocation } = useLocation();

  const trendingRestaurants = restaurants.filter((r) => r.rating >= 4.7).slice(0, 5);
  const sponsoredRestaurants = restaurants.filter((r) => r.sponsored);

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-b-3xl px-6 pt-12 pb-6 shadow-lg">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <p className="text-orange-100 text-sm mb-1">Deliver to</p>
            <button
              onClick={() => navigate('/app/location')}
              className="flex items-center gap-2 text-white"
            >
              <MapPin className="w-5 h-5" />
              <span className="font-semibold">{currentLocation?.label || 'Set Location'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <p className="text-orange-100 text-xs mt-1 line-clamp-1">
              {currentLocation?.address}
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <button
          onClick={() => navigate('/app/search')}
          className="w-full bg-white rounded-2xl px-4 py-3 flex items-center gap-3 shadow-lg"
        >
          <Search className="w-5 h-5 text-gray-400" />
          <span className="text-gray-400 flex-1 text-left">Search restaurants or dishes...</span>
        </button>
      </div>

      <div className="px-6 pb-6">
        {/* Promotional Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="my-6"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-xl h-40">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1758327125953-59490689355f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwYmFubmVyJTIwcHJvbW90aW9uYWx8ZW58MXx8fHwxNzczMTQwNTk4fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Promo"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center px-6">
              <div>
                <p className="text-yellow-300 font-bold text-sm mb-1">🎉 Limited Time Offer</p>
                <h3 className="text-white text-2xl font-bold mb-2">50% OFF</h3>
                <p className="text-white/90 text-sm mb-3">On your first 3 orders</p>
                <button className="bg-white text-orange-600 px-4 py-2 rounded-full text-sm font-bold">
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          <button onClick={() => navigate('/app/trending')} className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-orange-600" />
            </div>
            <span className="text-xs font-medium text-gray-700">Trending</span>
          </button>
          <button onClick={() => navigate('/app/deals')} className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl flex items-center justify-center">
              <Tag className="w-7 h-7 text-amber-600" />
            </div>
            <span className="text-xs font-medium text-gray-700">Deals</span>
          </button>
          <button onClick={() => navigate('/app/flash-deals')} className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-200 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-red-600" />
            </div>
            <span className="text-xs font-medium text-gray-700">Flash</span>
          </button>
          <button onClick={() => navigate('/app/nearby')} className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center">
              <Clock className="w-7 h-7 text-green-600" />
            </div>
            <span className="text-xs font-medium text-gray-700">Nearby</span>
          </button>
        </div>

        {/* Cuisines */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Popular Cuisines</h2>
            <button
              onClick={() => navigate('/app/cuisines')}
              className="text-orange-600 text-sm font-semibold flex items-center gap-1"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex overflow-x-auto gap-3 pb-2 -mx-6 px-6 scrollbar-hide">
            {cuisines.map((cuisine) => (
              <button
                key={cuisine.id}
                onClick={() => navigate('/app/filters/cuisine')}
                className="flex-shrink-0 bg-white rounded-2xl px-4 py-3 shadow-md flex items-center gap-3 min-w-[140px]"
              >
                <span className="text-2xl">{cuisine.icon}</span>
                <div className="text-left">
                  <p className="font-semibold text-gray-900 text-sm">{cuisine.name}</p>
                  <p className="text-xs text-gray-500">{cuisine.count} places</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Sponsored Restaurants */}
        {sponsoredRestaurants.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <h2 className="text-xl font-bold text-gray-900">Sponsored</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {sponsoredRestaurants.slice(0, 2).map((restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  onClick={() => navigate(`/app/restaurant/${restaurant.id}`)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Trending Restaurants */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Trending Now 🔥</h2>
            <button
              onClick={() => navigate('/app/trending')}
              className="text-orange-600 text-sm font-semibold flex items-center gap-1"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {trendingRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                onClick={() => navigate(`/app/restaurant/${restaurant.id}`)}
                layout="list"
              />
            ))}
          </div>
        </div>

        {/* All Restaurants */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">All Restaurants</h2>
            <button
              onClick={() => navigate('/app/restaurants')}
              className="text-orange-600 text-sm font-semibold flex items-center gap-1"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {restaurants.slice(0, 6).map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                onClick={() => navigate(`/app/restaurant/${restaurant.id}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
