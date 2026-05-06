import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function OrderFeedbackScreen() {
  const [feedback, setFeedback] = useState('');
  const navigate = useNavigate();

  const handleSubmit = () => {
    navigate('/app');
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate('/app')}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Feedback</h1>
      </div>
      <div className="px-6 py-8">
        <div className="bg-white rounded-3xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-2">Share your experience</h2>
          <p className="text-gray-600 mb-6">Help us improve our service</p>
          <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Write your feedback here..." className="w-full h-32 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 mb-6" />
          <button onClick={handleSubmit} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl py-3 font-semibold">
            Submit Feedback
          </button>
        </div>
      </div>
    </div>
  );
}
