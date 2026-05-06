import { useNavigate } from 'react-router';
import { ArrowLeft, Package } from 'lucide-react';
import { useOrder } from '../../contexts/OrderContext';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export default function OrderHistoryScreen() {
  const navigate = useNavigate();
  const { orders } = useOrder();

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Order History</h1>
      </div>
      <div className="px-6 py-6 space-y-3">
        {orders.length === 0 ? (
          <div className="text-center py-16">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No orders yet</p>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl shadow-md p-4">
              <div className="flex gap-4">
                <ImageWithFallback src={order.restaurantImage} alt={order.restaurantName} className="w-20 h-20 rounded-xl object-cover" />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">{order.restaurantName}</h3>
                  <p className="text-sm text-gray-600">{order.items.length} items · ${order.total.toFixed(2)}</p>
                  <p className="text-xs text-gray-500 mt-1">{order.orderDate.toLocaleDateString()}</p>
                  <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${order.status === 'delivered' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
