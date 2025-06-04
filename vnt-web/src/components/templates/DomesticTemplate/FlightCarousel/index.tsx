'use client';
import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import FlightCard, { FlightCardProps } from '../FlightCard';
import { motion } from 'framer-motion';

interface FlightCarouselProps {
  flights: FlightCardProps[];
}

const FlightCarousel: React.FC<FlightCarouselProps> = ({ flights }) => {  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
    // Fixed constants to ensure consistent rendering
  const GAP_SIZE = 14; // Fixed gap between cards in pixels
  const VISIBLE_ITEMS = 4; // Always show 4 items on desktop
  const CARD_WIDTH = 260; // Fixed card width matching FlightCard's min-width

  const scroll = (direction: 'left' | 'right') => {
    // Always move exactly VISIBLE_ITEMS items (one page) at a time
    if (direction === 'left' && currentIndex > 0) {
      // Move back by VISIBLE_ITEMS items (show previous page)
      const newIndex = Math.max(currentIndex - VISIBLE_ITEMS, 0);
      setCurrentIndex(newIndex);
    } else if (
      direction === 'right' &&
      currentIndex + VISIBLE_ITEMS < flights.length
    ) {
      // Move forward by VISIBLE_ITEMS items (show next page)
      const newIndex = Math.min(
        currentIndex + VISIBLE_ITEMS,
        flights.length - VISIBLE_ITEMS
      );
      setCurrentIndex(newIndex);
    }
  };

  return (
    <div className="relative w-full">
      {/* Left Arrow */}
      <button
        className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-r-md h-[55px] w-[42px] flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${currentIndex <= 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
        onClick={() => scroll('left')}
        disabled={currentIndex <= 0}
        aria-label="Previous flights"
      >
        <ChevronLeft size={30} color="black" />
      </button>

      {/* Carousel Container with padding for arrow spacing */}
      <div className="px-[56px]">
        <motion.div 
          ref={carouselRef}
          className="overflow-x-hidden py-4 w-full"
          initial={false}
        >          <motion.div 
            className="flex"
            style={{ gap: `${GAP_SIZE}px` }}
            animate={{ x: -currentIndex * (CARD_WIDTH + GAP_SIZE) }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            {flights.map((flight, index) => (
              <motion.div 
                key={index} 
                style={{ width: `${CARD_WIDTH}px` }}
                className="flex-shrink-0"
              >
                <FlightCard {...flight} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Right Arrow */}
      <button
        className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-l-md h-[55px] w-[42px] flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${currentIndex + VISIBLE_ITEMS >= flights.length ? 'opacity-50 cursor-not-allowed' : ''}`}
        onClick={() => scroll('right')}
        disabled={currentIndex + VISIBLE_ITEMS >= flights.length}
        aria-label="Next flights"
      >
        <ChevronRight size={30} color="black" />
      </button>
    </div>
  );
};

export default FlightCarousel;