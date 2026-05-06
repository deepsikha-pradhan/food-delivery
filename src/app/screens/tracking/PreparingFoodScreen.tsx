import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ChefHat } from 'lucide-react';

export default function PreparingFoodScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/app/order/partner-assigned');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center px-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
        <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-32 h-32 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <ChefHat className="w-16 h-16 text-amber-600" />
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Preparing Your Food</h2>
        <p className="text-gray-600">The restaurant is preparing your order</p>
      </motion.div>
    </div>
  );
}
