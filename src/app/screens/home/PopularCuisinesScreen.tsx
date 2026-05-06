import { useNavigate } from 'react-router';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { cuisines } from '../../data/mockData';

export default function PopularCuisinesScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Popular Cuisines</h1>
      </div>
      <div className="px-6 py-6 space-y-3">
        {cuisines.map((cuisine) => (
          <button key={cuisine.id} onClick={() => navigate('/app/filters/cuisine')} className="w-full bg-white rounded-2xl shadow-md p-5 flex items-center gap-4 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl" style={{ backgroundColor: `${cuisine.color}20` }}>
              {cuisine.icon}
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-bold text-gray-900">{cuisine.name}</h3>
              <p className="text-sm text-gray-600">{cuisine.count} restaurants</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        ))}
      </div>
    </div>
  );
}
