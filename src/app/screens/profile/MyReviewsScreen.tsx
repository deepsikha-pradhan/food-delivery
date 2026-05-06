import { useNavigate } from 'react-router';
import { ArrowLeft, Star } from 'lucide-react';

export default function MyReviewsScreen() {
  const navigate = useNavigate();

  const reviews = [
    { id: '1', restaurant: 'Bella Italia', rating: 5, comment: 'Amazing food and service!', date: '2026-03-08' },
    { id: '2', restaurant: 'Sushi Paradise', rating: 4, comment: 'Fresh and delicious sushi', date: '2026-03-05' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">My Reviews</h1>
      </div>
      <div className="px-6 py-6 space-y-3">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white rounded-2xl shadow-md p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-gray-900">{review.restaurant}</h3>
              <div className="flex items-center gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-2">{review.comment}</p>
            <p className="text-xs text-gray-400">{review.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
