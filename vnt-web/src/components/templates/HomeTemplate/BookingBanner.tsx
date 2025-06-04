'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Banner images
const bannerImages = [
  '/images/thumbnails/dat-ve-1.png',
  '/images/thumbnails/dat-ve-2.png',
  '/images/thumbnails/dat-ve-3.png',
  '/images/thumbnails/dat-ve-4.png',
];

const BookingBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouched, setIsTouched] = useState(false);

  // Next/previous slide functions
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % bannerImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + bannerImages.length) % bannerImages.length
    );
  };

  // Auto-rotate banners every 5 seconds
  useEffect(() => {
    if (!isHovered && !isTouched) {
      const interval = setInterval(() => {
        nextSlide();
      }, 5000);

      return () => clearInterval(interval);
    }

    // Reset touch state after 3 seconds
    if (isTouched) {
      const touchTimeout = setTimeout(() => {
        setIsTouched(false);
      }, 3000);

      return () => clearTimeout(touchTimeout);
    }
  }, [currentIndex, isHovered, isTouched]);

  // Handle touch events for mobile
  const handleTouchStart = () => {
    setIsTouched(true);
  };

  return (
    <section className="w-full pb-[40px] sm:pb-[60px] md:pb-[80px] lg:pb-[95px] bg-white">
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto">
        {/* Banner Carousel */}{' '}
        <div
          className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] rounded-[8px] sm:rounded-[12px] md:rounded-[15px] overflow-hidden shadow-md"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
        >
          {' '}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="w-full h-full relative"
            >
              <Image
                src={bannerImages[currentIndex]}
                alt={`Banner ${currentIndex + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 1260px"
                className="object-cover"
                priority
              />
            </motion.div>
          </AnimatePresence>
          {/* Navigation Arrows - Hidden on mobile, visible on hover for larger screens */}
          <div
            className={`absolute inset-y-0 left-0 hidden sm:flex items-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          >
            <button
              onClick={prevSlide}
              className="ml-[8px] sm:ml-[10px] md:ml-[15px] w-[35px] h-[35px] sm:w-[40px] sm:h-[40px] md:w-[45px] md:h-[45px] rounded-full bg-white/75 backdrop-blur-[5px] flex items-center justify-center hover:bg-white"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} className="sm:hidden" />
              <ChevronLeft size={22} className="hidden sm:block md:hidden" />
              <ChevronLeft size={24} className="hidden md:block" />
            </button>
          </div>
          <div
            className={`absolute inset-y-0 right-0 hidden sm:flex items-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          >
            <button
              onClick={nextSlide}
              className="mr-[8px] sm:mr-[10px] md:mr-[15px] w-[35px] h-[35px] sm:w-[40px] sm:h-[40px] md:w-[45px] md:h-[45px] rounded-full bg-white/75 backdrop-blur-[5px] flex items-center justify-center hover:bg-white"
              aria-label="Next slide"
            >
              <ChevronRight size={20} className="sm:hidden" />
              <ChevronRight size={22} className="hidden sm:block md:hidden" />
              <ChevronRight size={24} className="hidden md:block" />
            </button>
          </div>
          {/* Dot Indicators - Larger on mobile for easier touch */}
          <div className="absolute bottom-[10px] sm:bottom-[12px] md:bottom-[15px] left-0 right-0 flex justify-center gap-[6px] sm:gap-[8px] md:gap-[10px]">
            {bannerImages.map((_, index) => (
              <button
                key={index}
                className={`w-[8px] h-[8px] sm:w-[9px] sm:h-[9px] md:w-[10px] md:h-[10px] rounded-full transition-all duration-300 ${
                  currentIndex === index ? 'bg-white scale-125' : 'bg-white/50'
                }`}
                onClick={() => {
                  setCurrentIndex(index);
                  setIsTouched(true);
                }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingBanner;
