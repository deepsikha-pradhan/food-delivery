import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Check } from 'lucide-react';

export default function SortingScreen() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState('relevance');

  const options = [
    { id: 'relevance', label: 'Relevance' },
    { id: 'rating', label: 'Highest Rating' },
    { id: 'delivery', label: 'Fastest Delivery' },
    { id: 'price-low', label: 'Price: Low to High' },
    { id: 'price-high', label: 'Price: High to Low' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Sort By</h1>
      </div>
      <div className="px-6 py-6 space-y-2">
        {options.map((option) => (
          <button key={option.id} onClick={() => setSelected(option.id)} className="w-full bg-white rounded-2xl shadow-md p-4 flex items-center justify-between">
            <span className="font-semibold text-gray-900">{option.label}</span>
            {selected === option.id && <Check className="w-5 h-5 text-orange-600" />}
          </button>
        ))}
      </div>
    </div>
  );
}
