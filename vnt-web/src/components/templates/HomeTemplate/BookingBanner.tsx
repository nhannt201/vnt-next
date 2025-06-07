'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Swiper as SwiperType } from 'swiper';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

// Banner images
const bannerImages = [
  '/images/thumbnails/dat-ve-1.png',
  '/images/thumbnails/dat-ve-2.png',
  '/images/thumbnails/dat-ve-3.png',
  '/images/thumbnails/dat-ve-4.png',
];

const BookingBanner = () => {
  const [isLargeScreen, setIsLargeScreen] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const swiperRef = useRef<SwiperType | null>(null);

  // Check if screen size is large enough for auto-slide
  useEffect(() => {
    const checkSize = () => {
      const isLarge = window.innerWidth >= 640; // sm breakpoint
      setIsLargeScreen(isLarge);

      // Control autoplay based on screen size and hover state
      if (swiperRef.current) {
        if (isLarge && !isHovered) {
          swiperRef.current.autoplay.start();
        } else {
          swiperRef.current.autoplay.stop();
        }
      }
    };

    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, [isHovered]);

  // Handle mouse events
  const handleMouseEnter = () => {
    setIsHovered(true);
    if (swiperRef.current) {
      swiperRef.current.autoplay.stop();
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (swiperRef.current && isLargeScreen) {
      swiperRef.current.autoplay.start();
    }
  };

  // Handle touch events for mobile
  const handleTouchStart = () => {
    if (swiperRef.current) {
      swiperRef.current.autoplay.stop();
      // Restart autoplay after 3 seconds
      setTimeout(() => {
        if (swiperRef.current && isLargeScreen) {
          swiperRef.current.autoplay.start();
        }
      }, 3000);
    }
  };

  return (
    <section className="w-full pb-[40px] sm:pb-[60px] md:pb-[80px] lg:pb-[95px] bg-white">
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto">
        {/* Banner Carousel */}
        <div
          className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] rounded-[8px] sm:rounded-[12px] md:rounded-[15px] overflow-hidden shadow-md z-0"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
        >
          {/* Swiper Carousel */}
          <Swiper
            modules={[Autoplay, Navigation]}
            slidesPerView={1}
            spaceBetween={0}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              prevEl: '.booking-banner-prev',
              nextEl: '.booking-banner-next',
            }}
            loop={true}
            speed={600}
            className="w-full h-full"
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              // Start autoplay only if large screen
              if (isLargeScreen && !isHovered) {
                swiper.autoplay.start();
              } else {
                swiper.autoplay.stop();
              }
            }}
          >
            {bannerImages.map((img, idx) => (
              <SwiperSlide key={idx} className="relative w-full h-full">
                <Image
                  src={img}
                  alt={`Banner ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 1260px"
                  style={{
                    objectFit: 'cover',
                  }}
                  priority={idx === 0}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Arrows - Hidden on mobile, visible on hover for larger screens */}
          <div
            className={`absolute inset-y-0 left-0 hidden sm:flex items-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          >
            <button
              className="booking-banner-prev ml-[8px] sm:ml-[10px] md:ml-[15px] w-[35px] h-[35px] sm:w-[40px] sm:h-[40px] md:w-[45px] md:h-[45px] rounded-full bg-white/75 backdrop-blur-[5px] flex items-center justify-center hover:bg-white"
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
              className="booking-banner-next mr-[8px] sm:mr-[10px] md:mr-[15px] w-[35px] h-[35px] sm:w-[40px] sm:h-[40px] md:w-[45px] md:h-[45px] rounded-full bg-white/75 backdrop-blur-[5px] flex items-center justify-center hover:bg-white"
              aria-label="Next slide"
            >
              <ChevronRight size={20} className="sm:hidden" />
              <ChevronRight size={22} className="hidden sm:block md:hidden" />
              <ChevronRight size={24} className="hidden md:block" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingBanner;
