import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Plus, Trash2 } from 'lucide-react';
import { useLocation } from '../../contexts/LocationContext';

export default function SavedAddressesScreen() {
  const navigate = useNavigate();
  const { savedLocations, removeSavedLocation } = useLocation();

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Saved Addresses</h1>
      </div>
      <div className="px-6 py-6 space-y-3">
        <button onClick={() => navigate('/app/address/add')} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl p-4 flex items-center justify-center gap-2 font-semibold shadow-lg">
          <Plus className="w-5 h-5" />
          Add New Address
        </button>
        {savedLocations.map((loc) => (
          <div key={loc.id} className="bg-white rounded-2xl shadow-md p-5 flex gap-4">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-orange-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">{loc.label}</h3>
              <p className="text-sm text-gray-600">{loc.address}</p>
            </div>
            <button onClick={() => removeSavedLocation(loc.id)} className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0">
              <Trash2 className="w-5 h-5 text-red-600" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
