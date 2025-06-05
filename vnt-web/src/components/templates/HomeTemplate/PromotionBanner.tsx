'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PromotionBanner = () => {
  const [currentMiniIndex, setCurrentMiniIndex] = useState(0);
  const [isMiniBannerHovered, setIsMiniBannerHovered] = useState(false);

  const miniBanners = [
    '/images/banner/mini-1.png',
    '/images/banner/mini-2.png',
    '/images/banner/mini-3.png',
    '/images/banner/mini-4.png',
  ];

  const nextSlide = () => {
    setCurrentMiniIndex((prev) => (prev + 1) % miniBanners.length);
  };

  const prevSlide = () => {
    setCurrentMiniIndex(
      (prev) => (prev - 1 + miniBanners.length) % miniBanners.length
    );
  };

  useEffect(() => {
    // Auto-rotate mini banners every 5 seconds
    const interval = setInterval(() => {
      setCurrentMiniIndex((prev) => (prev + 1) % miniBanners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [miniBanners.length]);
  return (
    <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto mt-[35px] mb-[45px]">
      <div className="flex flex-col lg:flex-row w-full gap-4 lg:gap-[15px]">
        {/* Main Banner */}
        <div className="w-full lg:flex-[840] h-auto aspect-[840/203] md:h-[203px] rounded-[15px] overflow-hidden shadow-sm group relative">
          <Image
            src="/images/banner/mega-sale.png"
            alt="Mega Sale"
            fill
            sizes="(max-width: 1024px) 100vw, 840px"
            className="transition-transform duration-700 group-hover:scale-110 object-cover"
            priority
          />
        </div>
        
        {/* Mini Banner Carousel */}
        <div
          className="w-full lg:flex-[405] h-auto aspect-[405/203] md:h-[203px] rounded-[15px] overflow-hidden relative shadow-sm"
          onMouseEnter={() => setIsMiniBannerHovered(true)}
          onMouseLeave={() => setIsMiniBannerHovered(false)}
        >
          {/* Static background image for smoother transitions */}
          <div className="absolute w-full h-full" style={{ zIndex: 0 }}>
            <Image
              src={miniBanners[currentMiniIndex]}
              alt="Background mini banner"
              fill
              sizes="(max-width: 1024px) 100vw, 405px"
              className="object-cover"
              priority
            />
          </div>
          
          {/* Sliding images */}
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={currentMiniIndex}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ 
                duration: 0.7, 
                ease: [0.25, 0.1, 0.25, 1] // Using cubic-bezier for smoother motion
              }}
              className="absolute w-full h-full"
              style={{ zIndex: 1 }}
            >
              <Image
                src={miniBanners[currentMiniIndex]}
                alt={`Mini Banner ${currentMiniIndex + 1}`}
                fill
                sizes="(max-width: 1024px) 100vw, 405px"
                className="object-cover"
                priority
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div
            className={`absolute inset-y-0 left-0 flex items-center transition-opacity duration-300 ${isMiniBannerHovered ? 'opacity-100' : 'opacity-0'}`}
            style={{ zIndex: 2 }}
          >
            <button
              onClick={prevSlide}
              className="w-[35px] h-[44px] rounded-r-[10px] bg-white/75 backdrop-blur-[20px] flex items-center justify-center cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>
          </div>

          <div
            className={`absolute inset-y-0 right-0 flex items-center transition-opacity duration-300 ${isMiniBannerHovered ? 'opacity-100' : 'opacity-0'}`}
            style={{ zIndex: 2 }}
          >
            <button
              onClick={nextSlide}
              className="w-[35px] h-[44px] rounded-l-[10px] bg-white/75 backdrop-blur-[20px] flex items-center justify-center cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Dot Navigation */}
          <div className="absolute bottom-2 left-0 right-0 flex justify-center" style={{ zIndex: 2 }}>
            <div className="w-[83px] h-[19px] bg-white/30 backdrop-blur-[20px] rounded-[5px] flex items-center justify-center gap-2 px-2">
              {miniBanners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentMiniIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all transform cursor-pointer ${
                    currentMiniIndex === index
                      ? 'bg-white scale-110'
                      : 'bg-white/50 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromotionBanner;
