import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { LocationProvider } from './contexts/LocationContext';
import { OrderProvider } from './contexts/OrderContext';

export default function App() {
  return (
    <AuthProvider>
      <LocationProvider>
        <CartProvider>
          <OrderProvider>
            <RouterProvider router={router} />
          </OrderProvider>
        </CartProvider>
      </LocationProvider>
    </AuthProvider>
  );
}
