import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { cuisines } from '../../data/mockData';

export default function CuisineFilterScreen() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string[]>([]);

  const toggleCuisine = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold flex-1">Select Cuisines</h1>
        <button onClick={() => setSelected([])} className="text-orange-600 font-semibold text-sm">Clear</button>
      </div>
      <div className="px-6 py-6 grid grid-cols-2 gap-3">
        {cuisines.map((cuisine) => (
          <button key={cuisine.id} onClick={() => toggleCuisine(cuisine.id)} className={`p-4 rounded-2xl shadow-md flex flex-col items-center gap-2 transition-all ${selected.includes(cuisine.id) ? 'bg-orange-500 text-white' : 'bg-white text-gray-900'}`}>
            <span className="text-3xl">{cuisine.icon}</span>
            <span className="font-semibold">{cuisine.name}</span>
            <span className="text-xs opacity-75">{cuisine.count} places</span>
          </button>
        ))}
      </div>
      <div className="fixed bottom-20 left-0 right-0 p-6 bg-white border-t">
        <button onClick={() => navigate(-1)} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl py-3 font-semibold">
          Apply ({selected.length})
        </button>
      </div>
    </div>
  );
}
