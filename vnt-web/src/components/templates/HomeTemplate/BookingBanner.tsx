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

  // Next/previous slide functions
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % bannerImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + bannerImages.length) % bannerImages.length);
  };

  // Auto-rotate banners every 5 seconds
  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        nextSlide();
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [currentIndex, isHovered]);

  return (
    <section className="w-full pb-[95px] bg-white">
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto">
        {/* Banner Carousel */}
        <div 
          className="relative w-full h-[350px] rounded-[15px] overflow-hidden shadow-md"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full h-full"
            >
              <Image 
                src={bannerImages[currentIndex]}
                alt={`Banner ${currentIndex + 1}`}
                fill
                sizes="1260px"
                className="w-full h-full object-cover"
                priority
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className={`absolute inset-y-0 left-0 flex items-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <button 
              onClick={prevSlide}
              className="ml-[15px] w-[45px] h-[45px] rounded-full bg-white/75 backdrop-blur-[5px] flex items-center justify-center hover:bg-white"
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} />
            </button>
          </div>
          
          <div className={`absolute inset-y-0 right-0 flex items-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <button 
              onClick={nextSlide}
              className="mr-[15px] w-[45px] h-[45px] rounded-full bg-white/75 backdrop-blur-[5px] flex items-center justify-center hover:bg-white"
              aria-label="Next slide"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dot Indicators */}
          <div className="absolute bottom-[15px] left-0 right-0 flex justify-center gap-[10px]">
            {bannerImages.map((_, index) => (
              <button
                key={index}
                className={`w-[10px] h-[10px] rounded-full transition-all duration-300 ${
                  currentIndex === index ? 'bg-white scale-125' : 'bg-white/50'
                }`}
                onClick={() => setCurrentIndex(index)}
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
