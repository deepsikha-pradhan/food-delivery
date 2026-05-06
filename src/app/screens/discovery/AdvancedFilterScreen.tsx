import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function AdvancedFilterScreen() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    priceRange: 'all',
    rating: 0,
    deliveryTime: 60,
  });

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold flex-1">Filters</h1>
        <button onClick={() => setFilters({ priceRange: 'all', rating: 0, deliveryTime: 60 })} className="text-orange-600 font-semibold text-sm">Reset</button>
      </div>
      <div className="px-6 py-6 space-y-6">
        <div>
          <h3 className="font-bold text-gray-900 mb-3">Price Range</h3>
          <div className="grid grid-cols-4 gap-3">
            {['$', '$$', '$$$', '$$$$'].map((price) => (
              <button key={price} onClick={() => setFilters({ ...filters, priceRange: price })} className={`py-3 rounded-xl font-bold transition-all ${filters.priceRange === price ? 'bg-orange-500 text-white' : 'bg-white text-gray-900'} shadow-md`}>
                {price}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 mb-3">Minimum Rating</h3>
          <div className="flex gap-2">
            {[3, 3.5, 4, 4.5].map((rating) => (
              <button key={rating} onClick={() => setFilters({ ...filters, rating })} className={`flex-1 py-3 rounded-xl font-semibold transition-all ${filters.rating === rating ? 'bg-orange-500 text-white' : 'bg-white text-gray-900'} shadow-md`}>
                {rating}+
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 mb-3">Delivery Time: {filters.deliveryTime} min</h3>
          <input type="range" min="15" max="60" step="5" value={filters.deliveryTime} onChange={(e) => setFilters({ ...filters, deliveryTime: parseInt(e.target.value) })} className="w-full" />
        </div>
      </div>
      <div className="fixed bottom-20 left-0 right-0 p-6 bg-white border-t">
        <button onClick={() => navigate(-1)} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl py-3 font-semibold">
          Apply Filters
        </button>
      </div>
    </div>
  );
}
