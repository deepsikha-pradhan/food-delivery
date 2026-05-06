import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function SeatingLayoutScreen() {
  const navigate = useNavigate();
  const [selectedTable, setSelectedTable] = useState('');

  const tables = [
    { id: 'T1', seats: 4, available: true, position: 'Window' },
    { id: 'T2', seats: 4, available: true, position: 'Center' },
    { id: 'T3', seats: 2, available: false, position: 'Corner' },
    { id: 'T4', seats: 6, available: true, position: 'Patio' },
    { id: 'T5', seats: 4, available: true, position: 'Booth' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Select Table</h1>
      </div>

      <div className="px-6 py-6">
        <h3 className="font-bold text-gray-900 mb-4">Choose Your Preferred Seating</h3>
        <div className="space-y-3">
          {tables.map((table) => (
            <button key={table.id} onClick={() => table.available && setSelectedTable(table.id)} disabled={!table.available} className={`w-full p-5 rounded-2xl transition-all ${!table.available ? 'bg-gray-100 text-gray-400' : selectedTable === table.id ? 'bg-orange-500 text-white shadow-lg' : 'bg-white text-gray-900 shadow-md'}`}>
              <div className="flex items-center justify-between">
                <div className="text-left">
                  <h4 className="font-bold">{table.id} - {table.position}</h4>
                  <p className={`text-sm ${selectedTable === table.id ? 'text-white/80' : 'text-gray-600'}`}>
                    Seats {table.seats} · {table.available ? 'Available' : 'Occupied'}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="fixed bottom-20 left-0 right-0 p-6 bg-white border-t">
        <button onClick={() => navigate('/app/dineout/confirm')} disabled={!selectedTable} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl py-4 font-semibold disabled:opacity-50">
          Continue
        </button>
      </div>
    </div>
  );
}
