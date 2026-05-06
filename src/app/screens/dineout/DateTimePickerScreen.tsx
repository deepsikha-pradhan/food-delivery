import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function DateTimePickerScreen() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  const dates = ['Mar 11', 'Mar 12', 'Mar 13', 'Mar 14', 'Mar 15'];
  const times = ['11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM'];

  const handleContinue = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Select Date & Time</h1>
      </div>

      <div className="px-6 py-6">
        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-3">Select Date</h3>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {dates.map((date) => (
              <button key={date} onClick={() => setSelectedDate(date)} className={`flex-shrink-0 px-6 py-3 rounded-xl font-semibold transition-all ${selectedDate === date ? 'bg-orange-500 text-white shadow-lg' : 'bg-white text-gray-900 shadow-md'}`}>
                {date}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 mb-3">Select Time</h3>
          <div className="grid grid-cols-3 gap-3">
            {times.map((time) => (
              <button key={time} onClick={() => setSelectedTime(time)} className={`py-3 rounded-xl font-semibold transition-all ${selectedTime === time ? 'bg-orange-500 text-white shadow-lg' : 'bg-white text-gray-900 shadow-md'}`}>
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-20 left-0 right-0 p-6 bg-white border-t">
        <button onClick={handleContinue} disabled={!selectedDate || !selectedTime} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl py-4 font-semibold disabled:opacity-50">
          Continue
        </button>
      </div>
    </div>
  );
}
