import { Outlet, useNavigate, useLocation } from 'react-router';
import { Home, Search, ShoppingBag, User, UtensilsCrossed } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCart();

  const navItems = [
    { icon: Home, label: 'Home', path: '/app' },
    { icon: Search, label: 'Search', path: '/app/search' },
    { icon: UtensilsCrossed, label: 'Dine Out', path: '/app/dineout' },
    { icon: ShoppingBag, label: 'Cart', path: '/app/cart', badge: totalItems },
    { icon: User, label: 'Profile', path: '/app/profile' },
  ];

  const isActive = (path: string) => {
    if (path === '/app') {
      return location.pathname === '/app';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <Outlet />
      
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-orange-100 safe-area-bottom z-50">
        <div className="max-w-lg mx-auto flex items-center justify-around px-2 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center gap-1 px-3 py-2 relative"
              >
                <div className="relative">
                  <Icon
                    className={`w-6 h-6 ${
                      active ? 'text-orange-500' : 'text-gray-400'
                    }`}
                  />
                  {item.badge && item.badge > 0 && (
                    <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span
                  className={`text-xs font-medium ${
                    active ? 'text-orange-500' : 'text-gray-500'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
