import { useNavigate } from 'react-router';
import { ArrowLeft, Bell, Moon, Globe, Shield, ChevronRight } from 'lucide-react';

export default function SettingsScreen() {
  const navigate = useNavigate();

  const settings = [
    { icon: Bell, label: 'Notifications', path: '/app/profile/notifications' },
    { icon: Moon, label: 'Dark Mode', path: '' },
    { icon: Globe, label: 'Language', path: '' },
    { icon: Shield, label: 'Privacy & Security', path: '' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Settings</h1>
      </div>
      <div className="px-6 py-6 space-y-2">
        {settings.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.label} onClick={() => item.path && navigate(item.path)} className="w-full bg-white rounded-2xl shadow-md p-4 flex items-center gap-4">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <Icon className="w-5 h-5 text-orange-600" />
              </div>
              <span className="flex-1 text-left font-semibold text-gray-900">{item.label}</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
