import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Plus } from 'lucide-react';
import { useLocation } from '../../contexts/LocationContext';

export default function LocationSelectorScreen() {
  const navigate = useNavigate();
  const { savedLocations, setCurrentLocation } = useLocation();

  const handleSelect = (location: any) => {
    setCurrentLocation(location);
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Select Location</h1>
      </div>
      <div className="px-6 py-6 space-y-3">
        <button onClick={() => navigate('/app/address/add')} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl p-4 flex items-center justify-center gap-2 font-semibold">
          <Plus className="w-5 h-5" />
          Add New Address
        </button>
        {savedLocations.map((loc) => (
          <button key={loc.id} onClick={() => handleSelect(loc)} className="w-full bg-white rounded-2xl shadow-md p-4 flex gap-4 text-left">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-orange-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900">{loc.label}</h3>
              <p className="text-sm text-gray-600">{loc.address}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
