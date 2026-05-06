import { Outlet } from 'react-router';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-cream-50 to-coral-50">
      <Outlet />
    </div>
  );
}
