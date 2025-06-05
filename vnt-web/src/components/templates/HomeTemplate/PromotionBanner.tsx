'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const miniBanners = [
  '/images/banner/mini-1.png',
  '/images/banner/mini-2.png',
  '/images/banner/mini-3.png',
  '/images/banner/mini-4.png',
];

const BANNER_WIDTH = 405; // px
const BANNER_GAP = 16; // px

const PromotionBanner = () => {
  // logic như carousel vô tận
  const [currentMiniIndex, setCurrentMiniIndex] = useState(0); // index thực tế (0 ~ miniBanners.length - 1)
  const [isMiniBannerHovered, setIsMiniBannerHovered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const animatingRef = useRef(false);

  // mảng ảnh + clone ảnh đầu ở cuối để tạo hiệu ứng seamless
  const banners = [...miniBanners, miniBanners[0]];

  // Auto cuộn từng ảnh, dừng 5s mỗi lần
  useEffect(() => {
    if (isMiniBannerHovered || isTransitioning) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      return;
    }
    timeoutRef.current = setTimeout(() => {
      nextSlide();
    }, 3000);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line
  }, [currentMiniIndex, isMiniBannerHovered, isTransitioning]);

  // Khi scroll tới clone ảnh đầu, nhảy tức thì về ảnh đầu (chuyển động liền mạch)
  const handleTransitionEnd = () => {
    if (currentMiniIndex === miniBanners.length) {
      setIsTransitioning(false);
      // tắt transition, nhảy ngay về index 0 (ảnh thật)
      animatingRef.current = true;
      setCurrentMiniIndex(0);
    } else {
      setIsTransitioning(false);
    }
  };

  // Khi index = 0 mà trước đó vừa từ clone cuối quay về, tắt hiệu ứng chuyển động, lần này chỉ set vị trí không animate
  useEffect(() => {
    if (animatingRef.current && currentMiniIndex === 0) {
      animatingRef.current = false;
    }
  }, [currentMiniIndex]);

  // Bấm sang phải/trái hoặc dot
  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentMiniIndex((prev) => prev + 1); // nếu tới cuối sẽ là clone ảnh đầu
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    if (currentMiniIndex === 0) {
      // Nhảy về clone cuối (ẩn) và animate về ảnh cuối thật
      animatingRef.current = true;
      setCurrentMiniIndex(miniBanners.length);
      setTimeout(() => {
        setIsTransitioning(true);
        setCurrentMiniIndex(miniBanners.length - 1);
      }, 20); // setTimeout nhỏ để đảm bảo dom update xong
    } else {
      setCurrentMiniIndex((prev) => prev - 1);
    }
  };

  const goToSlide = (idx: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentMiniIndex(idx);
  };

  // Tính toán offset cho trượt ngang
  const calcX = () => {
    // Nếu vừa nhảy về ảnh đầu thì không transition
    if (animatingRef.current && currentMiniIndex === 0) {
      return 0;
    }
    return -(currentMiniIndex * (BANNER_WIDTH + BANNER_GAP));
  };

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
          {/* Slide ngang từng ảnh, có padding, seamless loop */}
          <div className="w-full h-full overflow-hidden">
            <motion.div
              className="flex h-full"
              animate={{ x: calcX() }}
              transition={
                animatingRef.current && currentMiniIndex === 0
                  ? { duration: 0, ease: 'linear' }
                  : { type: 'tween', duration: 0.5, ease: 'easeInOut' }
              }
              style={{ willChange: 'transform' }}
              onAnimationComplete={handleTransitionEnd}
            >
              {banners.map((src, idx) => (
                <div
                  key={idx}
                  className="min-w-[405px] h-[203px] flex-shrink-0 relative"
                  style={{
                    marginRight: idx !== banners.length - 1 ? BANNER_GAP : 0,
                  }}
                >
                  <Image
                    src={src}
                    alt={`Mini Banner ${((idx % miniBanners.length) + 1)}`}
                    fill
                    className="object-cover pointer-events-none rounded-[10px]"
                    draggable={false}
                    priority={idx === 0}
                  />
                </div>
              ))}
            </motion.div>
          </div>
          {/* Navigation Arrows */}
          <div
            className={`absolute inset-y-0 left-0 flex items-center transition-opacity duration-300 ${
              isMiniBannerHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <button
              onClick={prevSlide}
              className="w-[35px] h-[44px] rounded-r-[10px] bg-white/75 backdrop-blur-[20px] flex items-center justify-center cursor-pointer hover:bg-white/90 active:scale-95 transition"
              aria-label="Trượt về trước"
              tabIndex={isMiniBannerHovered ? 0 : -1}
            >
              <ChevronLeft size={20} />
            </button>
          </div>
          <div
            className={`absolute inset-y-0 right-0 flex items-center transition-opacity duration-300 ${
              isMiniBannerHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <button
              onClick={nextSlide}
              className="w-[35px] h-[44px] rounded-l-[10px] bg-white/75 backdrop-blur-[20px] flex items-center justify-center cursor-pointer hover:bg-white/90 active:scale-95 transition"
              aria-label="Trượt tới sau"
              tabIndex={isMiniBannerHovered ? 0 : -1}
            >
              <ChevronRight size={20} />
            </button>
          </div>
          {/* Dot Navigation */}
          <div className="absolute bottom-2 left-0 right-0 flex justify-center">
            <div className="w-[83px] h-[19px] bg-white/30 backdrop-blur-[20px] rounded-[5px] flex items-center justify-center gap-2 px-2">
              {miniBanners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all transform cursor-pointer outline-none ${
                    currentMiniIndex % miniBanners.length === index
                      ? 'bg-white scale-110 shadow'
                      : 'bg-white/50 hover:bg-white/70'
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