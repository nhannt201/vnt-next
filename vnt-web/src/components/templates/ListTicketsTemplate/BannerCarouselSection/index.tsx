'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';

const bannerImages = [
  '/images/banner/vt-1.png',
  '/images/banner/vt-2.png',
  '/images/banner/vt-3.png',
  '/images/banner/vt-4.png',
];

const BannerCarouselSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplayPaused, setAutoplayPaused] = useState(false);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? bannerImages.length - 1 : prevIndex - 1
    );
    setAutoplayPaused(true);
    setTimeout(() => setAutoplayPaused(false), 5000); // Resume autoplay after 5 seconds
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === bannerImages.length - 1 ? 0 : prevIndex + 1
    );
    setAutoplayPaused(true);
    setTimeout(() => setAutoplayPaused(false), 5000); // Resume autoplay after 5 seconds
  }, []);

  // Setup autoplay
  useEffect(() => {
    if (autoplayPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === bannerImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [autoplayPaused]);

  // Calculate prev and next indices
  const prevIndex =
    currentIndex === 0 ? bannerImages.length - 1 : currentIndex - 1;
  const nextIndex =
    currentIndex === bannerImages.length - 1 ? 0 : currentIndex + 1;
  return (
    <div className="w-full relative overflow-hidden pb-4 pt-4">
      <div className="w-full relative flex items-center justify-center">
        <div className="flex items-center justify-center h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] w-full">
          {/* Previous Banner (Dimmed) - Hidden on mobile, visible on tablet and desktop */}
          <div className="relative hidden sm:block h-full flex-grow overflow-hidden">
            <Image
              src={bannerImages[prevIndex]}
              alt="Previous Banner"
              width={400}
              height={350}
              className="object-cover h-full w-full filter grayscale"
              priority={false}
              unoptimized
            />
          </div>

          {/* Current Banner */}
          <div className="relative flex-shrink-0 mx-0 sm:mx-[10px] md:mx-[15px] lg:mx-[21px] h-full w-full sm:w-[90%] md:w-[80%] lg:w-[1046px]">
            {/* Background image to prevent white flash - hidden on very small screens */}
            <div className="absolute inset-0 z-0 hidden sm:block">
              <Image
                src={bannerImages[prevIndex]}
                alt="Background Banner"
                width={1046}
                height={350}
                className="object-cover h-full w-full opacity-30"
                priority={false}
              />
            </div>

            <AnimatePresence mode="sync">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.3 }}
                transition={{ duration: 0.4 }}
                className="h-full w-full absolute inset-0 z-10"
              >
                <Image
                  src={bannerImages[currentIndex]}
                  alt="Current Banner"
                  width={1046}
                  height={350}
                  className="object-cover h-full w-full"
                  priority
                />
              </motion.div>
            </AnimatePresence>
            {/* Navigation Buttons positioned half off the edges of the center banner */}
            <button
              onClick={handlePrev}
              className={cn(
                'absolute left-2 sm:left-0 top-1/2 -translate-y-1/2 z-20 sm:-ml-5',
                'flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full',
                'bg-white bg-opacity-70 hover:bg-opacity-100 transition-all',
                'shadow-lg'
              )}
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
            </button>

            <button
              onClick={handleNext}
              className={cn(
                'absolute right-2 sm:right-0 top-1/2 -translate-y-1/2 z-20 sm:-mr-5',
                'flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full',
                'bg-white bg-opacity-70 hover:bg-opacity-100 transition-all',
                'shadow-lg'
              )}
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Next Banner (Dimmed) - Hidden on mobile, visible on tablet and desktop */}
          <div className="relative hidden sm:block h-full flex-grow overflow-hidden">
            <Image
              src={bannerImages[nextIndex]}
              alt="Next Banner"
              width={400}
              height={350}
              className="object-cover h-full w-full filter grayscale"
              priority={false}
              unoptimized
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerCarouselSection;
