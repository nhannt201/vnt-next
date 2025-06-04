'use client';
import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import FlightCard, { FlightCardProps } from '../FlightCard';
import { motion } from 'framer-motion';

interface FlightCarouselProps {
  flights: FlightCardProps[];
}

const FlightCarousel: React.FC<FlightCarouselProps> = ({ flights }) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  // Use a fixed width for consistent display
  const [itemWidth, setItemWidth] = useState(270); 
  // Always show 4 items on desktop
  const [visibleItemsCount, setVisibleItemsCount] = useState(4);
  const [isHydrated, setIsHydrated] = useState(false);
  const GAP_SIZE = 15; // Gap between cards in pixels

  // Mark component as hydrated after initial render
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Update card width based on container width
  useEffect(() => {
    // Skip dimension calculation if not hydrated yet
    if (!isHydrated) return;

    // Define the update function
    const updateDimensions = () => {
      if (carouselRef.current) {
        const containerWidth = carouselRef.current.clientWidth;
        
        // Always show 4 items (fixed)
        const itemsToShow = 4;
        
        // Calculate width for 4 items with proper gaps
        const totalGapSpace = GAP_SIZE * (itemsToShow - 1);
        const calculatedItemWidth = Math.floor(
          (containerWidth - totalGapSpace) / itemsToShow
        );
        
        setItemWidth(calculatedItemWidth);
      }
    };

    // Use requestAnimationFrame to ensure DOM is fully rendered
    const rafId = requestAnimationFrame(() => {
      // Initial calculation
      updateDimensions();
    });

    // Add resize listener
    window.addEventListener('resize', updateDimensions);

    // Cleanup
    return () => {
      window.removeEventListener('resize', updateDimensions);
      cancelAnimationFrame(rafId);
    };
  }, [isHydrated]);

  const scroll = (direction: 'left' | 'right') => {
    // Always move exactly 4 items (one page) at a time
    if (direction === 'left' && currentIndex > 0) {
      // Move back by 4 items (show previous page)
      const newIndex = Math.max(currentIndex - 4, 0);
      setCurrentIndex(newIndex);
    } else if (
      direction === 'right' &&
      currentIndex + 4 < flights.length
    ) {
      // Move forward by 4 items (show next page)
      const newIndex = Math.min(
        currentIndex + 4,
        flights.length - 4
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
        >
          <motion.div 
            className="flex justify-between"
            style={{ gap: `${GAP_SIZE}px` }}
            animate={{ x: -currentIndex * (itemWidth + GAP_SIZE) }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            {flights.map((flight, index) => (
              <motion.div 
                key={index} 
                style={{ width: `${itemWidth}px` }} 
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
        className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-l-md h-[55px] w-[42px] flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${currentIndex + 4 >= flights.length ? 'opacity-50 cursor-not-allowed' : ''}`}
        onClick={() => scroll('right')}
        disabled={currentIndex + 4 >= flights.length}
        aria-label="Next flights"
      >
        <ChevronRight size={30} color="black" />
      </button>
    </div>
  );
};

export default FlightCarousel;
