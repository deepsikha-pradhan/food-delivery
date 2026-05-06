import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Star } from 'lucide-react';
import { restaurants } from '../../data/mockData';

export default function ReviewsScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = restaurants.find(r => r.id === id);

  const reviews = [
    { id: '1', user: 'John Doe', rating: 5, comment: 'Amazing food and service!', date: '2026-03-08' },
    { id: '2', user: 'Jane Smith', rating: 4, comment: 'Good food, quick delivery', date: '2026-03-07' },
    { id: '3', user: 'Mike Johnson', rating: 5, comment: 'Best restaurant in town!', date: '2026-03-06' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Reviews</h1>
      </div>
      <div className="px-6 py-6">
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-900 mb-2">{restaurant?.rating}</div>
            <div className="flex items-center justify-center gap-1 mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < Math.floor(restaurant?.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
              ))}
            </div>
            <p className="text-gray-600">{restaurant?.reviews} reviews</p>
          </div>
        </div>

        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-2xl shadow-md p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-200 rounded-full flex items-center justify-center">
                    <span className="text-lg">{review.user[0]}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{review.user}</h3>
                    <p className="text-xs text-gray-500">{review.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-gray-700">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
