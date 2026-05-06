import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function NotificationSettingsScreen() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    orderUpdates: true,
    promotions: true,
    newRestaurants: false,
    weeklyDigest: true,
  });

  const Toggle = ({ enabled, onChange }: { enabled: boolean; onChange: () => void }) => (
    <button onClick={onChange} className={`w-12 h-7 rounded-full transition-colors ${enabled ? 'bg-orange-500' : 'bg-gray-300'}`}>
      <div className={`w-5 h-5 bg-white rounded-full transform transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  );

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Notification Settings</h1>
      </div>
      <div className="px-6 py-6 space-y-4">
        {Object.entries(settings).map(([key, value]) => (
          <div key={key} className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 capitalize">{key.replace(/([A-Z])/g, ' $1')}</h3>
              <p className="text-sm text-gray-500">Get notified about {key}</p>
            </div>
            <Toggle enabled={value} onChange={() => setSettings({ ...settings, [key]: !value })} />
          </div>
        ))}
      </div>
    </div>
  );
}
