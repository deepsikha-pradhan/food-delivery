import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { ChevronRight, MapPin, UtensilsCrossed, Truck } from 'lucide-react';

const slides = [
  {
    icon: MapPin,
    title: 'Discover Restaurants',
    description: 'Find the best restaurants near you with our smart discovery features',
    image: 'https://images.unsplash.com/photo-1754799565126-fe1ad148db85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHBpenphJTIwaW5ncmVkaWVudHN8ZW58MXx8fHwxNzczMTQwMzkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-orange-400 to-orange-600',
  },
  {
    icon: UtensilsCrossed,
    title: 'Order Your Favorite Food',
    description: 'Browse menus from thousands of restaurants and order with ease',
    image: 'https://images.unsplash.com/photo-1651843465180-5965076f7368?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBmcmllcyUyMG1lYWx8ZW58MXx8fHwxNzczMDI5NjA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    icon: Truck,
    title: 'Fast & Safe Delivery',
    description: 'Get your food delivered to your doorstep in 30 minutes or less',
    image: 'https://images.unsplash.com/photo-1593929976216-f746e488aa45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBjb3VyaWVyJTIwYmlrZXxlbnwxfHx8fDE3NzMxMTk4OTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-orange-500 to-red-500',
  },
];

export default function IntroScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate('/login');
    }
  };

  const skip = () => {
    navigate('/login');
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex flex-col">
      {/* Skip Button */}
      <div className="p-6 flex justify-end">
        <button
          onClick={skip}
          className="text-gray-600 font-medium hover:text-orange-600 transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="w-full max-w-md"
          >
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className={`w-20 h-20 rounded-full bg-gradient-to-r ${slide.gradient} flex items-center justify-center mx-auto mb-8 shadow-lg`}
            >
              <Icon className="w-10 h-10 text-white" />
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="rounded-3xl overflow-hidden shadow-2xl mb-8"
            >
              <ImageWithFallback
                src={slide.image}
                alt={slide.title}
                className="w-full h-64 object-cover"
              />
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {slide.title}
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {slide.description}
              </p>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="px-6 pb-8"
      >
        {/* Dots */}
        <div className="flex justify-center gap-2 mb-6">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? 'w-8 bg-orange-500'
                  : 'w-2 bg-orange-200'
              }`}
            />
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl py-4 font-semibold shadow-lg flex items-center justify-center gap-2 hover:shadow-xl transition-shadow"
        >
          {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
          <ChevronRight className="w-5 h-5" />
        </button>
      </motion.div>
    </div>
  );
}
