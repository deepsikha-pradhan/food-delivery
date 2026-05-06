import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { ChevronRight, Clock, Shield, Star } from 'lucide-react';

export default function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 flex flex-col">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col items-center justify-center px-6 pt-12"
      >
        <div className="w-full max-w-md">
          {/* Logo/Brand */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-2">
              FoodieHub
            </h1>
            <p className="text-gray-600">Delicious food, delivered to you</p>
          </motion.div>

          {/* Food Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="relative mb-8"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1643757343278-5d50309dfa44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZ291cm1ldCUyMGZvb2QlMjBwbGF0dGVyfGVufDF8fHx8MTc3MzE0MDM5MHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Gourmet food"
                className="w-full h-72 object-cover"
              />
            </div>
            {/* Floating badges */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute top-4 left-4 bg-white rounded-full px-4 py-2 shadow-lg flex items-center gap-2"
            >
              <Clock className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-semibold">30 min delivery</span>
            </motion.div>
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute top-4 right-4 bg-white rounded-full px-4 py-2 shadow-lg flex items-center gap-2"
            >
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-semibold">4.8 Rating</span>
            </motion.div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="grid grid-cols-3 gap-4 mb-8"
          >
            <div className="text-center">
              <div className="bg-white rounded-2xl p-4 shadow-md mb-2">
                <Shield className="w-8 h-8 text-orange-500 mx-auto" />
              </div>
              <p className="text-xs text-gray-600">Safe & Secure</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-2xl p-4 shadow-md mb-2">
                <Clock className="w-8 h-8 text-orange-500 mx-auto" />
              </div>
              <p className="text-xs text-gray-600">Fast Delivery</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-2xl p-4 shadow-md mb-2">
                <Star className="w-8 h-8 text-orange-500 mx-auto" />
              </div>
              <p className="text-xs text-gray-600">Top Rated</p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="px-6 pb-8"
      >
        <button
          onClick={() => navigate('/intro')}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl py-4 font-semibold shadow-lg flex items-center justify-center gap-2 hover:shadow-xl transition-shadow"
        >
          Get Started
          <ChevronRight className="w-5 h-5" />
        </button>
        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{' '}
          <button
            onClick={() => navigate('/login')}
            className="text-orange-600 font-semibold"
          >
            Sign In
          </button>
        </p>
      </motion.div>
    </div>
  );
}
