'use client';
import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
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
  };  // Auto-rotation feature removed to prevent potential lag

  // Reset card index when changing category
  useEffect(() => {
    setCurrentCardIndex(0);
  }, [activeCategory]);

  // Get visible cards for current category
  const visibleCards = flightCards[activeCategory] || [];  return (
    <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto my-[95px]">
      <div className="flex items-center mb-[20px]">
        <h2 className="text-[24px] font-bold mr-3">CHUYẾN BAY PHỔ BIẾN</h2>
        <span
          style={{
            fontFamily: 'Roboto',
            fontWeight: 400,
            fontSize: '16px',
            lineHeight: '100%',
            letterSpacing: '0%',
            color: '#696969'
          }}
        >
          Khám phá các chuyến bay phổ biến với ưu đãi tốt nhất cho chuyến đi của bạn
        </span>
      </div>
      
      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-[10px] mb-[25px]">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`
              w-[103px] h-[33px] rounded-[15px] text-[14px] font-medium
              transition-colors duration-300 flex items-center justify-center
              ${activeCategory === category.id 
                ? 'bg-[#1D4DE1] text-white' 
                : 'bg-white text-[#1D4DE1] border border-[#1D4DE1]'}
            `}
          >
            {category.name}
          </button>
        ))}
      </div>
        {/* Card Carousel */}      <div 
        className="relative w-full overflow-visible pb-[20px]"
      >
        <div className="flex flex-nowrap gap-[20px] ">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${currentCardIndex}`}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="flex gap-[20px]"
            >{/* Display current card */}
              {visibleCards.length > 0 && (
                <FlightCard
                  thumbnail={visibleCards[currentCardIndex].thumbnail}
                  departure={visibleCards[currentCardIndex].departure}
                  destination={visibleCards[currentCardIndex].destination}
                  date={visibleCards[currentCardIndex].date}
                  price={visibleCards[currentCardIndex].price}
                />
              )}              {/* Display next 2 cards if available on larger screens */}
              {visibleCards.length > 1 && (
                <div className="hidden md:block">
                  <FlightCard
                    thumbnail={visibleCards[(currentCardIndex + 1) % visibleCards.length].thumbnail}
                    departure={visibleCards[(currentCardIndex + 1) % visibleCards.length].departure}
                    destination={visibleCards[(currentCardIndex + 1) % visibleCards.length].destination}
                    date={visibleCards[(currentCardIndex + 1) % visibleCards.length].date}
                    price={visibleCards[(currentCardIndex + 1) % visibleCards.length].price}
                  />
                </div>
              )}              {/* Display next 3rd card on even larger screens */}
              {visibleCards.length > 2 && (
                <div className="hidden lg:block">
                  <FlightCard
                    thumbnail={visibleCards[(currentCardIndex + 2) % visibleCards.length].thumbnail}
                    departure={visibleCards[(currentCardIndex + 2) % visibleCards.length].departure}
                    destination={visibleCards[(currentCardIndex + 2) % visibleCards.length].destination}
                    date={visibleCards[(currentCardIndex + 2) % visibleCards.length].date}
                    price={visibleCards[(currentCardIndex + 2) % visibleCards.length].price}
                  />
                </div>
              )}              {/* Display next 4th card on extra large screens */}
              {visibleCards.length > 3 && (
                <div className="hidden xl:block">
                  <FlightCard
                    thumbnail={visibleCards[(currentCardIndex + 3) % visibleCards.length].thumbnail}
                    departure={visibleCards[(currentCardIndex + 3) % visibleCards.length].departure}
                    destination={visibleCards[(currentCardIndex + 3) % visibleCards.length].destination}
                    date={visibleCards[(currentCardIndex + 3) % visibleCards.length].date}
                    price={visibleCards[(currentCardIndex + 3) % visibleCards.length].price}
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>        {/* Navigation Arrows */}        
        <div className="absolute inset-y-0 left-[-50px] flex items-center">
          <button
            onClick={prevCard}
            className="w-[35px] h-[35px] flex items-center justify-center"
            aria-label="Previous card"
          >
            <Image 
              src="/images/common/arrow-nav.svg"
              alt="Previous"
              width={28}
              height={28}
              style={{ 
                transform: 'rotate(180deg)',
                filter: currentCardIndex > 0 ? 'brightness(0)' : 'invert(67%) sepia(0%) saturate(0%) hue-rotate(153deg) brightness(89%) contrast(92%)'
              }}
            />
          </button>
        </div>
          <div className="absolute inset-y-0 right-[-50px] flex items-center">
          <button
            onClick={nextCard}
            className="w-[35px] h-[35px] flex items-center justify-center"
            aria-label="Next card"
          >
            <Image 
              src="/images/common/arrow-nav.svg"
              alt="Next"
              width={28}
              height={28}              
              style={{ 
                filter: (currentCardIndex < visibleCards.length - 1 || visibleCards.length > 1) ? 'brightness(0)' : 'invert(67%) sepia(0%) saturate(0%) hue-rotate(153deg) brightness(89%) contrast(92%)'
              }}
            />
          </button>
        </div>
        
        {/* Dot Navigation for Mobile */}
        <div className="flex justify-center mt-[15px] md:hidden">
          {visibleCards.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentCardIndex(index)}
              className={`w-[10px] h-[10px] mx-[5px] rounded-full transition-all 
              ${currentCardIndex === index ? 'bg-[#1D4DE1]' : 'bg-gray-300'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
      
      {/* View More Button */}
      <div className="flex justify-center mt-[30px]">
        <button className="text-[#1D4DE1] font-medium hover:underline">
          Xem thêm chuyến bay
        </button>
      </div>
    </div>
  );
};

export default FlightCatalogSection;
