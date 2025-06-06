'use client';
import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import FlightCard, { FlightCardProps } from '../../FlightCard';

interface FlightCarouselProps {
  flights: FlightCardProps[];
}

const FlightCarousel: React.FC<FlightCarouselProps> = ({ flights }) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleItems, setVisibleItems] = useState(4);
  const [isDesktop, setIsDesktop] = useState(true);

  // Fixed constants to ensure consistent rendering
  const GAP_SIZE = 14; // Fixed gap between cards in pixels
  const CARD_WIDTH = 260; // Fixed card width matching FlightCard's min-width    // Effect to handle responsive behavior
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleItems(1);
        setIsDesktop(false);
      } else if (window.innerWidth < 1024) {
        setVisibleItems(2);
        setIsDesktop(false);
      } else {
        setVisibleItems(4);
        setIsDesktop(true);
      }
    };

    // Set initial value
    handleResize();

    // Add resize listener
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const scroll = (direction: 'left' | 'right') => {
    // Move by the number of visible items at a time
    if (direction === 'left' && currentIndex > 0) {
      // Move back by visibleItems items (show previous page)
      const newIndex = Math.max(currentIndex - visibleItems, 0);
      setCurrentIndex(newIndex);
    } else if (
      direction === 'right' &&
      currentIndex + visibleItems < flights.length
    ) {
      // Move forward by visibleItems items (show next page)
      const newIndex = Math.min(
        currentIndex + visibleItems,
        flights.length - visibleItems
      );
      setCurrentIndex(newIndex);
    }
  };

  return (
    <div className="relative w-full">
      {' '}
      {/* Left Arrow - hidden on mobile and tablet (lg:block) */}
      <button
        className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-r-md h-[55px] w-[42px] hidden lg:flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${
          currentIndex <= 0 ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        onClick={() => scroll('left')}
        disabled={currentIndex <= 0}
        aria-label="Previous flights"
      >
        <ChevronLeft size={30} color="black" />
      </button>{' '}
      {/* Carousel Container with padding for arrow spacing on desktop */}
      <div className="px-0 lg:px-[56px]">
        <motion.div
          ref={carouselRef}
          className="overflow-x-auto lg:overflow-x-hidden scrollbar-hide py-4 w-full"
          initial={false}
        >
          {' '}
          <motion.div
            className="flex"
            style={{ gap: `${GAP_SIZE}px` }}
            animate={{
              x: isDesktop ? -currentIndex * (CARD_WIDTH + GAP_SIZE) : 0,
            }}
            transition={{ type: 'tween', duration: 0.3 }}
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
      </div>{' '}
      {/* Right Arrow - hidden on mobile and tablet (lg:block) */}
      <button
        className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-l-md h-[55px] w-[42px] hidden lg:flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${
          currentIndex + visibleItems >= flights.length
            ? 'opacity-50 cursor-not-allowed'
            : ''
        }`}
        onClick={() => scroll('right')}
        disabled={currentIndex + visibleItems >= flights.length}
        aria-label="Next flights"
      >
        <ChevronRight size={30} color="black" />
      </button>
    </div>
  );
};

export default FlightCarousel;
