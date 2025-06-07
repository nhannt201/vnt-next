'use client';
import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import FlightCard from './FlightCard';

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
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [mobileScrollIndex, setMobileScrollIndex] = useState(0);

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
          destination: 'Trung Quốc',
          date: 'CN, 14 Th6',
          price: '1.788.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-2.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Trung Quốc',
          date: 'CN, 14 Th6',
          price: '1.788.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-3.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Trung Quốc',
          date: 'CN, 14 Th6',
          price: '1.788.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-4.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Trung Quốc',
          date: 'CN, 14 Th6',
          price: '1.788.000đ',
        },
      ],
      thailand: [
        {
          thumbnail: '/images/thumbnails/chuyen-bay-2.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Thái Lan',
          date: 'CN, 14 Th6',
          price: '1.899.000đ',
        },
        {
          thumbnail: '/images/thumbnails/chuyen-bay-3.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Thái Lan',
          date: 'CN, 14 Th6',
          price: '1.899.000đ',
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
      ],
      korea: [
        {
          thumbnail: '/images/thumbnails/chuyen-bay-4.png',
          departure: 'TP Hồ Chí Minh',
          destination: 'Seoul',
          date: 'CN, 14 Th6',
          price: '3.288.000đ',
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
      ],
    };
    return data;
  }, []);
  // Helper functions for navigation
  const nextCard = () => {
    const cards = flightCards[activeCategory];
    setCurrentCardIndex((prev) => (prev + 1) % cards.length);
  };

  const prevCard = () => {
    const cards = flightCards[activeCategory];
    setCurrentCardIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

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
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && mobileScrollIndex < visibleCards.length - 1) {
      setMobileScrollIndex((prev) => prev + 1);
    } else if (isRightSwipe && mobileScrollIndex > 0) {
      setMobileScrollIndex((prev) => prev - 1);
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
  // Reset card index when changing category
  useEffect(() => {
    setCurrentCardIndex(0);
    setMobileScrollIndex(0);
  }, [activeCategory]);

  // Get visible cards for current category
  const visibleCards = flightCards[activeCategory] || [];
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
      <div className="relative w-full overflow-visible pb-[20px]">
        {' '}
        {/* Mobile/Tablet: Show only swipeable cards */}
        <div className="block lg:hidden">
          {' '}
          <div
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
                className="flex-shrink-0 w-[280px] sm:w-[320px]"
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
        {/* Desktop: Original carousel with navigation */}
        <div className="hidden lg:block">
          <div className="flex flex-nowrap gap-[20px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory}-${currentCardIndex}`}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="flex gap-[20px]"
              >
                {/* Display current card */}
                {visibleCards.length > 0 && (
                  <FlightCard
                    thumbnail={visibleCards[currentCardIndex].thumbnail}
                    departure={visibleCards[currentCardIndex].departure}
                    destination={visibleCards[currentCardIndex].destination}
                    date={visibleCards[currentCardIndex].date}
                    price={visibleCards[currentCardIndex].price}
                  />
                )}
                {/* Display next 2 cards if available on larger screens */}
                {visibleCards.length > 1 && (
                  <FlightCard
                    thumbnail={
                      visibleCards[(currentCardIndex + 1) % visibleCards.length]
                        .thumbnail
                    }
                    departure={
                      visibleCards[(currentCardIndex + 1) % visibleCards.length]
                        .departure
                    }
                    destination={
                      visibleCards[(currentCardIndex + 1) % visibleCards.length]
                        .destination
                    }
                    date={
                      visibleCards[(currentCardIndex + 1) % visibleCards.length]
                        .date
                    }
                    price={
                      visibleCards[(currentCardIndex + 1) % visibleCards.length]
                        .price
                    }
                  />
                )}
                {/* Display next 3rd card on even larger screens */}
                {visibleCards.length > 2 && (
                  <FlightCard
                    thumbnail={
                      visibleCards[(currentCardIndex + 2) % visibleCards.length]
                        .thumbnail
                    }
                    departure={
                      visibleCards[(currentCardIndex + 2) % visibleCards.length]
                        .departure
                    }
                    destination={
                      visibleCards[(currentCardIndex + 2) % visibleCards.length]
                        .destination
                    }
                    date={
                      visibleCards[(currentCardIndex + 2) % visibleCards.length]
                        .date
                    }
                    price={
                      visibleCards[(currentCardIndex + 2) % visibleCards.length]
                        .price
                    }
                  />
                )}
                {/* Display next 4th card on extra large screens */}
                {visibleCards.length > 3 && (
                  <div className="hidden xl:block">
                    <FlightCard
                      thumbnail={
                        visibleCards[
                          (currentCardIndex + 3) % visibleCards.length
                        ].thumbnail
                      }
                      departure={
                        visibleCards[
                          (currentCardIndex + 3) % visibleCards.length
                        ].departure
                      }
                      destination={
                        visibleCards[
                          (currentCardIndex + 3) % visibleCards.length
                        ].destination
                      }
                      date={
                        visibleCards[
                          (currentCardIndex + 3) % visibleCards.length
                        ].date
                      }
                      price={
                        visibleCards[
                          (currentCardIndex + 3) % visibleCards.length
                        ].price
                      }
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          {/* Navigation Arrows - Desktop only */}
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
                  filter:
                    currentCardIndex > 0
                      ? 'brightness(0)'
                      : 'invert(67%) sepia(0%) saturate(0%) hue-rotate(153deg) brightness(89%) contrast(92%)',
                }}
              />
            </button>
          </div>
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
                  filter:
                    currentCardIndex < visibleCards.length - 1 ||
                    visibleCards.length > 1
                      ? 'brightness(0)'
                      : 'invert(67%) sepia(0%) saturate(0%) hue-rotate(153deg) brightness(89%) contrast(92%)',
                }}
              />
            </button>
          </div>{' '}
        </div>{' '}
        {/* Dot Navigation - Mobile/Tablet only (original design) */}
        <div className="flex justify-center mt-[15px] lg:hidden">
          {visibleCards.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setMobileScrollIndex(index);
                // Scroll to specific card
                const container = document.querySelector(
                  '.mobile-scroll-container'
                ) as HTMLElement;
                if (container) {
                  const cardWidth = window.innerWidth >= 640 ? 320 : 280; // sm:w-[320px] vs w-[280px]
                  const gap = 15;
                  container.scrollLeft = index * (cardWidth + gap);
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
