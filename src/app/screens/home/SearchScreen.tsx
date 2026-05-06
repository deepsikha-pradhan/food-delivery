import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Search, Clock, TrendingUp } from 'lucide-react';
import { restaurants, dishes, cuisines } from '../../data/mockData';
import { RestaurantCard } from '../../components/RestaurantCard';

export default function SearchScreen() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [recentSearches] = useState(['Pizza', 'Sushi', 'Burger']);

  const searchResults = query
    ? restaurants.filter((r) => r.name.toLowerCase().includes(query.toLowerCase()) || r.cuisine.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 border-b sticky top-0 z-10">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search restaurants or dishes..." className="w-full pl-12 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500" autoFocus />
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {!query ? (
          <div>
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Recent Searches
            </h3>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((search) => (
                <button key={search} onClick={() => setQuery(search)} className="px-4 py-2 bg-white rounded-full shadow-md text-sm font-medium text-gray-700">
                  {search}
                </button>
              ))}
            </div>
            <h3 className="font-bold text-gray-900 mt-6 mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Popular Cuisines
            </h3>
            <div className="flex flex-wrap gap-2">
              {cuisines.slice(0, 6).map((cuisine) => (
                <button key={cuisine.id} onClick={() => setQuery(cuisine.name)} className="px-4 py-2 bg-white rounded-full shadow-md text-sm font-medium text-gray-700">
                  {cuisine.icon} {cuisine.name}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <h3 className="font-bold text-gray-900 mb-4">{searchResults.length} Results</h3>
            <div className="grid grid-cols-2 gap-4">
              {searchResults.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} onClick={() => navigate(`/app/restaurant/${restaurant.id}`)} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
