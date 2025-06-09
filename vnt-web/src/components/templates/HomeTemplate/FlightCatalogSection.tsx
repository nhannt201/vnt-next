'use client';
import { useState, useEffect, useMemo, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import FlightCard from './FlightCard';

// Import Swiper types
import type { SwiperRef } from 'swiper/react';

// Define interfaces for our component data
interface FlightCardProps {
  thumbnail: string;
  departure: string;
  destination: string;
  date: string;
  price: string;
}

interface Category {
  id: string;
  name: string;
}

const FlightCatalogSection = () => {
  // State management
  const [activeCategory, setActiveCategory] = useState('vietnam');
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [mobileScrollIndex, setMobileScrollIndex] = useState(0); // Swiper refs for smooth navigation
  const desktopSwiperRef = useRef<SwiperRef | null>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);

  // Categories for filter buttons
  const categories: Category[] = [
    { id: 'vietnam', name: 'Việt Nam' },
    { id: 'thailand', name: 'Thái Lan' },
    { id: 'singapore', name: 'Singapore' },
    { id: 'korea', name: 'Hàn Quốc' },
    { id: 'japan', name: 'Nhật Bản' },
  ];

  // Flight card data wrapped in useMemo to prevent recreating on every render
  const flightCards = useMemo(() => {
    const data: Record<string, FlightCardProps[]> = {
      vietnam: [
        {
          thumbnail: '/images/thumbnails/chuyen-bay-1.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Hà Nội',
          date: 'CN, 14 Th6',
          price: '1.788.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-2.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Đà Nẵng',
          date: 'T2, 15 Th6',
          price: '1.988.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-3.png',
          departure: 'Hà Nội',
          destination: 'TP Hồ Chí Minh',
          date: 'T3, 16 Th6',
          price: '2.188.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-4.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Nha Trang',
          date: 'T4, 17 Th6',
          price: '1.588.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-1.png',
          departure: 'Đà Nẵng',
          destination: 'TP Hồ Chí Minh',
          date: 'T5, 18 Th6',
          price: '1.888.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-2.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Phú Quốc',
          date: 'T6, 19 Th6',
          price: '2.288.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-3.png',
          departure: 'Hà Nội',
          destination: 'Đà Lạt',
          date: 'T7, 20 Th6',
          price: '1.688.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-4.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Quy Nhon',
          date: 'CN, 21 Th6',
          price: '1.488.000đ',
        },
      ],
      thailand: [
        {
          thumbnail: '/images/thumbnails/chuyen-bay-1.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Bangkok',
          date: 'CN, 14 Th6',
          price: '1.899.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-2.png',
          departure: 'Hà Nội',
          destination: 'Bangkok',
          date: 'T2, 15 Th6',
          price: '2.099.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-3.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Phuket',
          date: 'T3, 16 Th6',
          price: '2.299.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-4.png',
          departure: 'Hà Nội',
          destination: 'Chiang Mai',
          date: 'T4, 17 Th6',
          price: '1.999.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-1.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Krabi',
          date: 'T5, 18 Th6',
          price: '2.199.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-2.png',
          departure: 'Đà Nẵng',
          destination: 'Bangkok',
          date: 'T6, 19 Th6',
          price: '1.799.000đ',
        },
      ],
      singapore: [
        {
          thumbnail: '/images/thumbnails/chuyen-bay-3.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Singapore',
          date: 'CN, 14 Th6',
          price: '2.188.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-4.png',
          departure: 'Hà Nội',
          destination: 'Singapore',
          date: 'T2, 15 Th6',
          price: '2.388.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-1.png',
          departure: 'Đà Nẵng',
          destination: 'Singapore',
          date: 'T3, 16 Th6',
          price: '2.088.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-2.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Singapore',
          date: 'T4, 17 Th6',
          price: '2.288.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-3.png',
          departure: 'Hà Nội',
          destination: 'Singapore',
          date: 'T5, 18 Th6',
          price: '2.488.000đ',
        },
      ],
      korea: [
        {
          thumbnail: '/images/thumbnails/chuyen-bay-4.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Seoul',
          date: 'CN, 14 Th6',
          price: '3.288.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-1.png',
          departure: 'Hà Nội',
          destination: 'Seoul',
          date: 'T2, 15 Th6',
          price: '3.488.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-2.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Busan',
          date: 'T3, 16 Th6',
          price: '3.188.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-3.png',
          departure: 'Đà Nẵng',
          destination: 'Seoul',
          date: 'T4, 17 Th6',
          price: '3.388.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-4.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Jeju',
          date: 'T5, 18 Th6',
          price: '2.988.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-1.png',
          departure: 'Hà Nội',
          destination: 'Busan',
          date: 'T6, 19 Th6',
          price: '3.088.000đ',
        },
      ],
      japan: [
        {
          thumbnail: '/images/thumbnails/chuyen-bay-1.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Tokyo',
          date: 'CN, 14 Th6',
          price: '4.188.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-2.png',
          departure: 'Hà Nội',
          destination: 'Tokyo',
          date: 'T2, 15 Th6',
          price: '4.388.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-3.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Osaka',
          date: 'T3, 16 Th6',
          price: '4.088.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-4.png',
          departure: 'Đà Nẵng',
          destination: 'Tokyo',
          date: 'T4, 17 Th6',
          price: '4.288.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-1.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Kyoto',
          date: 'T5, 18 Th6',
          price: '3.988.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-2.png',
          departure: 'Hà Nội',
          destination: 'Osaka',
          date: 'T6, 19 Th6',
          price: '4.188.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-3.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Nagoya',
          date: 'T7, 20 Th6',
          price: '3.888.000đ',
        },
      ],
    };
    return data;
  }, []);

  // Get visible cards for current category
  const visibleCards = flightCards[activeCategory] || [];

  // Navigation handlers for desktop Swiper
  const handlePrev = () => {
    if (desktopSwiperRef.current?.swiper) {
      desktopSwiperRef.current.swiper.slidePrev();
    }
  };

  const handleNext = () => {
    if (desktopSwiperRef.current?.swiper) {
      desktopSwiperRef.current.swiper.slideNext();
    }
  };

  const nextCard = handleNext;
  const prevCard = handlePrev;

  // Touch handlers for mobile swiping
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd || !mobileScrollRef.current) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    const cardWidth = window.innerWidth >= 640 ? 320 : 280;
    const gap = 15;
    const container = mobileScrollRef.current;

    if (isLeftSwipe && mobileScrollIndex < visibleCards.length - 1) {
      const newIndex = mobileScrollIndex + 1;
      setMobileScrollIndex(newIndex);
      container.scrollLeft = newIndex * (cardWidth + gap);
    } else if (isRightSwipe && mobileScrollIndex > 0) {
      const newIndex = mobileScrollIndex - 1;
      setMobileScrollIndex(newIndex);
      container.scrollLeft = newIndex * (cardWidth + gap);
    }
  };
  // Handle scroll for mobile dots indicator
  const handleMobileScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const cardWidth = window.innerWidth >= 640 ? 320 : 280; // Responsive card width
    const gap = 15; // Gap between cards
    const scrollLeft = container.scrollLeft;
    const newIndex = Math.round(scrollLeft / (cardWidth + gap));
    setMobileScrollIndex(
      Math.min(Math.max(newIndex, 0), visibleCards.length - 1)
    );
  }; // Auto-rotation feature removed to prevent potential lag
  // Reset scroll position when changing category
  useEffect(() => {
    setMobileScrollIndex(0);

    // Reset scroll position for mobile container and Swiper for desktop
    if (mobileScrollRef.current) {
      mobileScrollRef.current.scrollLeft = 0;
    }
    if (desktopSwiperRef.current?.swiper) {
      desktopSwiperRef.current.swiper.slideTo(0, 0); // Slide to first card immediately
    }
  }, [activeCategory]);

  return (
    <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto my-[60px] sm:my-[80px] lg:my-[95px]">
      <div className="flex flex-col sm:flex-row sm:items-center mb-[20px] sm:mb-[25px]">
        <h2 className="text-[20px] sm:text-[22px] lg:text-[24px] font-bold mb-2 sm:mb-0 sm:mr-3">
          CHUYẾN BAY PHỔ BIẾN
        </h2>
        <span
          className="text-[14px] sm:text-[15px] lg:text-[16px] text-[#696969] leading-[1.4]"
          style={{
            fontFamily: 'Roboto',
            fontWeight: 400,
          }}
        >
          Khám phá các chuyến bay phổ biến với ưu đãi tốt nhất cho chuyến đi của
          bạn
        </span>
      </div>
      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-[8px] sm:gap-[10px] mb-[20px] sm:mb-[25px] justify-start">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`
              min-w-[90px] sm:w-[103px] h-[33px] px-3 rounded-[15px] text-[13px] sm:text-[14px] font-medium
              transition-colors duration-300 flex items-center justify-center cursor-pointer
              ${
                activeCategory === category.id
                  ? 'bg-[#1D4DE1] text-white'
                  : 'bg-white text-[#1D4DE1] border border-[#1D4DE1]'
              }
            `}
          >
            {category.name}
          </button>
        ))}
      </div>{' '}
      {/* Card Carousel */}
      <div className="relative w-full overflow-visible pb-[40px]">
        {' '}
        {/* Mobile/Tablet: Show only swipeable cards */}
        <div className="block lg:hidden">
          {' '}
          <div
            ref={mobileScrollRef}
            className="mobile-scroll-container flex overflow-x-auto scrollbar-hide gap-[15px] pb-2"
            style={{ scrollSnapType: 'x mandatory' }}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onScroll={handleMobileScroll}
          >
            {visibleCards.map((card, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[280px] sm:w-[320px] pb-2"
                style={{ scrollSnapAlign: 'start' }}
              >
                <FlightCard
                  thumbnail={card.thumbnail}
                  departure={card.departure}
                  destination={card.destination}
                  date={card.date}
                  price={card.price}
                />
              </div>
            ))}
          </div>
        </div>
        {/* Desktop: Swiper carousel with navigation */}
        <div className="hidden lg:block">
          <div className="relative w-full mx-auto px-0">
            {/* Navigation Arrows - Left */}
            <div className="absolute inset-y-0 left-[-50px] flex items-center">
              <button
                onClick={prevCard}
                className="w-[35px] h-[35px] flex items-center justify-center cursor-pointer"
                aria-label="Previous card"
              >
                <Image
                  src="/images/common/arrow-nav.svg"
                  alt="Previous"
                  width={28}
                  height={28}
                  style={{
                    transform: 'rotate(180deg)',
                    filter: 'brightness(0)',
                  }}
                />
              </button>
            </div>

            {/* Swiper Container */}
            <Swiper
              ref={desktopSwiperRef}
              modules={[Navigation]}
              spaceBetween={20}
              slidesPerView={4}
              breakpoints={{
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 20,
                },
                1200: {
                  slidesPerView: 4,
                  spaceBetween: 20,
                },
              }}
              className="w-full"
            >
              {visibleCards.map((card, index) => (
                <SwiperSlide key={index} className="pb-2">
                  <FlightCard
                    thumbnail={card.thumbnail}
                    departure={card.departure}
                    destination={card.destination}
                    date={card.date}
                    price={card.price}
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Navigation Arrows - Right */}
            <div className="absolute inset-y-0 right-[-50px] flex items-center">
              <button
                onClick={nextCard}
                className="w-[35px] h-[35px] flex items-center justify-center cursor-pointer"
                aria-label="Next card"
              >
                <Image
                  src="/images/common/arrow-nav.svg"
                  alt="Next"
                  width={28}
                  height={28}
                  style={{
                    filter: 'brightness(0)',
                  }}
                />
              </button>
            </div>
          </div>
        </div>{' '}
        {/* Dot Navigation - Mobile/Tablet only (original design) */}
        <div className="flex justify-center mt-[15px] lg:hidden">
          {visibleCards.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setMobileScrollIndex(index);
                // Scroll to specific card using ref
                if (mobileScrollRef.current) {
                  const cardWidth = window.innerWidth >= 640 ? 320 : 280; // sm:w-[320px] vs w-[280px]
                  const gap = 15;
                  mobileScrollRef.current.scrollLeft =
                    index * (cardWidth + gap);
                }
              }}
              className={`w-[8px] h-[8px] sm:w-[10px] sm:h-[10px] mx-[4px] sm:mx-[5px] rounded-full transition-all 
              ${mobileScrollIndex === index ? 'bg-[#1D4DE1]' : 'bg-gray-300'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
      {/* View More Button */}
      <div className="flex justify-center mt-[25px] sm:mt-[30px]">
        <Link
          href="/danh-sach-bai-viet"
          className="text-[#1D4DE1] text-[14px] sm:text-[16px] font-medium hover:underline px-4 py-2 cursor-pointer"
        >
          Xem thêm chuyến bay
        </Link>
      </div>
    </div>
  );
};

export default FlightCatalogSection;
