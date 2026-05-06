import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Home, Briefcase, Star } from 'lucide-react';
import { useLocation } from '../../contexts/LocationContext';

export default function AddAddressScreen() {
  const navigate = useNavigate();
  const { addSavedLocation } = useLocation();
  const [formData, setFormData] = useState({
    label: 'Home',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });

  const handleSave = () => {
    const newLocation = {
      id: Date.now().toString(),
      label: formData.label,
      address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}`,
      lat: 40.7128,
      lng: -74.0060,
      type: formData.label.toLowerCase() as 'home' | 'work' | 'other',
    };
    addSavedLocation(newLocation);
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Add New Address</h1>
      </div>
      <div className="px-6 py-6">
        <div className="bg-white rounded-3xl shadow-md p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Address Type</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Home, label: 'Home' },
                { icon: Briefcase, label: 'Work' },
                { icon: Star, label: 'Other' },
              ].map((type) => {
                const Icon = type.icon;
                return (
                  <button key={type.label} onClick={() => setFormData({ ...formData, label: type.label })} className={`p-3 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${formData.label === type.label ? 'border-orange-500 bg-orange-50' : 'border-gray-200'}`}>
                    <Icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{type.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Street Address</label>
            <input type="text" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} placeholder="Enter street address" className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
              <input type="text" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} placeholder="City" className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
              <input type="text" value={formData.state} onChange={(e) => setFormData({ ...formData, state: e.target.value })} placeholder="State" className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
            <input type="text" value={formData.zipCode} onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })} placeholder="ZIP Code" className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>

          <button onClick={handleSave} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl py-3 font-semibold shadow-lg">
            Save Address
          </button>
        </div>
      </div>
    </div>
  );
}
