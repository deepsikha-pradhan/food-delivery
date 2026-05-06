import { useNavigate } from 'react-router';
import { ArrowLeft, Package, Bike, Home } from 'lucide-react';

export default function DeliveryProgressScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Delivery Progress</h1>
      </div>
      <div className="px-6 py-8">
        <div className="space-y-6">
          {[
            { icon: Package, title: 'Order Placed', time: '10:30 AM', completed: true },
            { icon: Bike, title: 'Out for Delivery', time: '10:45 AM', completed: true },
            { icon: Home, title: 'Arriving Soon', time: 'Est. 11:00 AM', completed: false },
          ].map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step.completed ? 'bg-green-500' : 'bg-orange-100'}`}>
                    <Icon className={`w-6 h-6 ${step.completed ? 'text-white' : 'text-orange-600'}`} />
                  </div>
                  {index < 2 && <div className="w-0.5 h-12 bg-gray-200 mt-2" />}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">{step.title}</h3>
                  <p className="text-sm text-gray-500">{step.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
