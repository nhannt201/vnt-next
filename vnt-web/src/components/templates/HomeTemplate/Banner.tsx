'use client';
import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/autoplay';

const bannerImages = [
  '/images/banner/banner1.png',
  '/images/banner/banner2.png',
  '/images/banner/banner3.png',
];

const Banner = () => {
  const [isLargeScreen, setIsLargeScreen] = useState(true); // Bắt đầu với true để autoplay hoạt động ngay
  const swiperRef = useRef<SwiperType | null>(null);

  // Check if screen size is large enough for auto-slide
  useEffect(() => {
    const checkSize = () => {
      const isLarge = window.innerWidth >= 768;
      setIsLargeScreen(isLarge);

      // Control autoplay based on screen size
      if (swiperRef.current) {
        if (isLarge) {
          swiperRef.current.autoplay.start();
        } else {
          swiperRef.current.autoplay.stop();
        }
      }
    };

    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  return (
    <div className="hidden xss:block relative w-full h-[40vh] min-h-[300px] sm:h-[50vh] sm:min-h-[400px] md:h-[60vh] md:min-h-[500px] lg:h-[70vh] lg:min-h-[600px] xl:h-[650px] overflow-hidden bg-white z-0">
      {/* Swiper Banner */}
      <Swiper
        modules={[Autoplay]}
        slidesPerView={1}
        spaceBetween={0}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        loop={true}
        speed={800}
        className="w-full h-full"
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          // Start autoplay only if large screen
          if (isLargeScreen) {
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
              alt={`Banner image ${idx + 1}`}
              fill
              sizes="100vw"
              style={{
                objectFit: 'cover',
                objectPosition: 'center top',
              }}
              priority={idx === 0}
              quality={90}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;
