'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Banner images
const bannerImages = [
  '/images/thumbnails/dat-ve-1.png',
  '/images/thumbnails/dat-ve-2.png',
  '/images/thumbnails/dat-ve-3.png',
  '/images/thumbnails/dat-ve-4.png',
];

// Thêm clone ảnh đầu cuối để loop vô tận
const banners = [...bannerImages, bannerImages[0]];

const BookingBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouched, setIsTouched] = useState(false);
  const [isInstant, setIsInstant] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Next/previous slide functions (loop vô tận)
  const nextSlide = () => {
    setCurrentIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (currentIndex === 0) {
      setIsInstant(true);
      setCurrentIndex(bannerImages.length);
      setTimeout(() => {
        setIsInstant(false);
        setCurrentIndex(bannerImages.length - 1);
      }, 20);
    } else {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  // Auto-rotate banners every 5 seconds (hoặc sau khi chạm, hover thì dừng)
  useEffect(() => {
    if (isHovered || isTouched) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      return;
    }
    timeoutRef.current = setTimeout(() => {
      nextSlide();
    }, 5000);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentIndex, isHovered, isTouched]);

  // Reset touch state sau 3s
  useEffect(() => {
    if (isTouched) {
      const touchTimeout = setTimeout(() => {
        setIsTouched(false);
      }, 3000);
      return () => clearTimeout(touchTimeout);
    }
  }, [isTouched]);

  // Khi animation tới clone đầu thì nhảy tức thì về đầu
  const handleTransitionEnd = () => {
    if (currentIndex === bannerImages.length) {
      setIsInstant(true);
      setCurrentIndex(0);
    }
  };

  // Sau khi nhảy tức thì thì bỏ hiệu ứng instant
  useEffect(() => {
    if (isInstant && currentIndex === 0) {
      const t = setTimeout(() => setIsInstant(false), 20);
      return () => clearTimeout(t);
    }
  }, [isInstant, currentIndex]);

  // Handle touch events for mobile
  const handleTouchStart = () => {
    setIsTouched(true);
  };

  return (
    <section className="w-full pb-[40px] sm:pb-[60px] md:pb-[80px] lg:pb-[95px] bg-white">
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto">
        {/* Banner Carousel */}
        <div
          className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] rounded-[8px] sm:rounded-[12px] md:rounded-[15px] overflow-hidden shadow-md"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
        >
          {/* Slide ngang từng ảnh, loop vô tận */}
          <motion.div
            className="flex h-full w-full"
            animate={{ x: `-${currentIndex * 100}%` }}
            transition={
              isInstant
                ? { duration: 0, ease: 'linear' }
                : { type: 'tween', duration: 0.5, ease: 'easeInOut' }
            }
            style={{ willChange: 'transform' }}
            onTransitionEnd={handleTransitionEnd}
          >
            {banners.map((img, idx) => (
              <div key={idx} className="relative min-w-full h-full">
                <Image
                  src={img}
                  alt={`Banner ${(idx % bannerImages.length) + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 1260px"
                  className="object-cover"
                  priority={idx === 0}
                />
              </div>
            ))}
          </motion.div>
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
          {/* Dot Indicators */}
          <div className="absolute bottom-[10px] sm:bottom-[12px] md:bottom-[15px] left-0 right-0 flex justify-center gap-[6px] sm:gap-[8px] md:gap-[10px]">
            {bannerImages.map((_, index) => (
              <button
                key={index}
                className={`w-[8px] h-[8px] sm:w-[9px] sm:h-[9px] md:w-[10px] md:h-[10px] rounded-full transition-all duration-300 ${
                  currentIndex % bannerImages.length === index
                    ? 'bg-white scale-125'
                    : 'bg-white/50'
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
