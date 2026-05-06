import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Tag } from 'lucide-react';
import { coupons } from '../../data/mockData';

export default function CouponScreen() {
  const navigate = useNavigate();
  const [applied, setApplied] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Apply Coupon</h1>
      </div>
      <div className="px-6 py-6 space-y-3">
        {coupons.map((coupon) => (
          <div key={coupon.id} className="bg-white rounded-2xl shadow-md p-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Tag className="w-6 h-6 text-amber-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">{coupon.code}</h3>
                <p className="text-sm text-gray-600 mb-3">
                  {coupon.type === 'percentage' ? `${coupon.discount}% OFF` : `$${coupon.discount} OFF`} on orders above ${coupon.minOrder}
                </p>
                <button onClick={() => setApplied(coupon.id)} className={`px-4 py-2 rounded-lg text-sm font-semibold ${applied === coupon.id ? 'bg-green-100 text-green-600' : 'bg-orange-500 text-white'}`}>
                  {applied === coupon.id ? 'Applied ✓' : 'Apply'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
