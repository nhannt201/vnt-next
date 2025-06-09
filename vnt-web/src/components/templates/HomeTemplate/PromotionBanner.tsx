'use client';
import { useState, useRef } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const miniBanners = [
  '/images/banner/mini-1.png',
  '/images/banner/mini-2.png',
  '/images/banner/mini-3.png',
  '/images/banner/mini-4.png',
];

const mainBanners = [
  '/images/banner/mega-sale.png',
  '/images/banner/cheap-international-tickets.png',
];

const PromotionBanner = () => {
  const [isMiniBannerHovered, setIsMiniBannerHovered] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);
  const mainSwiperRef = useRef<SwiperType | null>(null);

  const nextSlide = () => {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  };

  const prevSlide = () => {
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    }
  };

  const goToSlide = (index: number) => {
    if (swiperRef.current) {
      swiperRef.current.slideToLoop(index);
    }
  };

  return (
    <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto mt-[35px] mb-[45px] select-none">
      <div className="flex flex-col lg:flex-row w-full gap-4 lg:gap-[15px] items-stretch">
        {/* Main Banner */}
        <div className="w-full lg:flex-[840] h-[150px] sm:h-[180px] md:h-[203px] rounded-[15px] overflow-hidden shadow-sm relative">
          <Swiper
            modules={[Autoplay]}
            onSwiper={(swiper) => {
              mainSwiperRef.current = swiper;
            }}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={800}
            className="w-full h-full rounded-[15px]"
            allowTouchMove={true}
            grabCursor={true}
            touchRatio={1}
            simulateTouch={true}
            watchSlidesProgress={true}
            observer={true}
            observeParents={true}
            centeredSlides={false}
            spaceBetween={0}
            resistanceRatio={0.85}
          >
            {mainBanners.map((src, index) => (
              <SwiperSlide key={index} className="w-full h-full">
                <div className="w-full h-full relative">
                  <Image
                    src={src}
                    alt={
                      index === 0 ? 'Mega Sale' : 'Cheap International Tickets'
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 840px"
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Mini Banner Carousel */}
        <div
          className="w-full lg:flex-[405] h-[150px] sm:h-[180px] md:h-[203px] rounded-[15px] overflow-hidden relative shadow-sm"
          onMouseEnter={() => setIsMiniBannerHovered(true)}
          onMouseLeave={() => setIsMiniBannerHovered(false)}
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={500}
            className="w-full h-full rounded-[15px] select-none touch-pan-y will-change-transform [&_.swiper-slide]:transform-gpu [&_.swiper-slide]:backface-hidden [&_.swiper-wrapper]:transition-[transform] [&_.swiper-wrapper]:ease-out [&_img]:select-none [&_img]:pointer-events-none hover:cursor-grab active:cursor-grabbing touch-manipulation"
            allowTouchMove={true}
            grabCursor={true}
            touchRatio={1}
            touchAngle={45}
            longSwipes={true}
            longSwipesRatio={0.5}
            longSwipesMs={300}
            followFinger={true}
            threshold={10}
            touchMoveStopPropagation={false}
            simulateTouch={true}
            watchSlidesProgress={true}
            observer={true}
            observeParents={true}
            centeredSlides={false}
            spaceBetween={0}
            resistanceRatio={0.85}
          >
            {miniBanners.map((src, index) => (
              <SwiperSlide key={index} className="w-full h-full">
                <div className="w-full h-full relative">
                  <Image
                    src={src}
                    alt={`Mini Banner ${index + 1}`}
                    fill
                    className="object-cover pointer-events-none select-none"
                    draggable={false}
                    priority={index === 0}
                    sizes="405px"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Arrows */}
          <div
            className={`absolute inset-y-0 left-0 flex items-center transition-opacity duration-300 z-10 ${
              isMiniBannerHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <button
              onClick={prevSlide}
              className="w-[35px] h-[44px] rounded-r-[10px] bg-white/75 backdrop-blur-[20px] flex items-center justify-center cursor-pointer hover:bg-white/90 active:scale-95 transition-all duration-200 select-none touch-manipulation focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
              aria-label="Trượt về trước"
              tabIndex={isMiniBannerHovered ? 0 : -1}
            >
              <ChevronLeft size={20} />
            </button>
          </div>
          <div
            className={`absolute inset-y-0 right-0 flex items-center transition-opacity duration-300 z-10 ${
              isMiniBannerHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <button
              onClick={nextSlide}
              className="w-[35px] h-[44px] rounded-l-[10px] bg-white/75 backdrop-blur-[20px] flex items-center justify-center cursor-pointer hover:bg-white/90 active:scale-95 transition-all duration-200 select-none touch-manipulation focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
              aria-label="Trượt tới sau"
              tabIndex={isMiniBannerHovered ? 0 : -1}
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Dot Navigation */}
          <div className="absolute bottom-2 left-0 right-0 flex justify-center z-10">
            <div className="w-[83px] h-[19px] bg-white/30 backdrop-blur-[20px] rounded-[5px] flex items-center justify-center gap-2 px-2">
              {miniBanners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 transform cursor-pointer outline-none select-none touch-manipulation focus:ring-1 focus:ring-white focus:ring-offset-1 focus:ring-offset-transparent ${
                    currentSlide === index
                      ? 'bg-white scale-110 shadow-md'
                      : 'bg-white/50 hover:bg-white/70 hover:scale-105'
                  }`}
                  aria-label={`Tới banner số ${index + 1}`}
                  tabIndex={isMiniBannerHovered ? 0 : -1}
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
