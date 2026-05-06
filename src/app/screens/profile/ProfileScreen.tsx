import { useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { ChevronRight, User, ShoppingBag, UtensilsCrossed, Heart, Star, CreditCard, Settings, HelpCircle, LogOut } from 'lucide-react';

export default function ProfileScreen() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const menuItems = [
    { icon: ShoppingBag, label: 'Order History', path: '/app/profile/orders' },
    { icon: UtensilsCrossed, label: 'Reservations', path: '/app/profile/reservations' },
    { icon: Heart, label: 'Saved Restaurants', path: '/app/profile/saved' },
    { icon: Star, label: 'Favorite Dishes', path: '/app/profile/favorites' },
    { icon: Star, label: 'My Reviews', path: '/app/profile/reviews' },
    { icon: CreditCard, label: 'Payment Methods', path: '/app/profile/payments' },
    { icon: Settings, label: 'Settings', path: '/app/profile/settings' },
    { icon: HelpCircle, label: 'Help & Support', path: '/app/profile/help' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 px-6 pt-12 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-orange-600" />
          </div>
          <div className="flex-1 text-white">
            <h2 className="text-2xl font-bold">{user?.name}</h2>
            <p className="text-orange-100">{user?.email}</p>
          </div>
        </div>
        <button onClick={() => navigate('/app/profile/edit')} className="bg-white/20 backdrop-blur text-white px-6 py-2 rounded-xl font-semibold">
          Edit Profile
        </button>
      </div>

      <div className="px-6 py-6 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.path} onClick={() => navigate(item.path)} className="w-full bg-white rounded-2xl shadow-md p-4 flex items-center gap-4 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <Icon className="w-5 h-5 text-orange-600" />
              </div>
              <span className="flex-1 text-left font-semibold text-gray-900">{item.label}</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          );
        })}
        
        <button onClick={logout} className="w-full bg-red-50 rounded-2xl p-4 flex items-center gap-4 mt-6">
          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
            <LogOut className="w-5 h-5 text-red-600" />
          </div>
          <span className="flex-1 text-left font-semibold text-red-600">Logout</span>
        </button>
      </div>
    </div>
  );
}
