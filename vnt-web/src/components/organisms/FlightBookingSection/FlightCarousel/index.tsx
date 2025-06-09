'use client';
import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import FlightCard, { FlightCardProps } from '../../FlightCard';

interface FlightCarouselProps {
  flights: FlightCardProps[];
}

const FlightCarousel: React.FC<FlightCarouselProps> = ({ flights }) => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [visibleItems, setVisibleItems] = useState(4);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  // Effect to handle responsive behavior
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleItems(1);
      } else if (window.innerWidth < 1024) {
        setVisibleItems(2);
      } else {
        setVisibleItems(4);
      }
    };

    // Set initial value
    handleResize();

    // Add resize listener
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!swiperRef.current) return;

    if (direction === 'left') {
      // Move back by visibleItems slides
      for (let i = 0; i < visibleItems && !swiperRef.current.isBeginning; i++) {
        swiperRef.current.slidePrev();
      }
    } else {
      // Move forward by visibleItems slides
      for (let i = 0; i < visibleItems && !swiperRef.current.isEnd; i++) {
        swiperRef.current.slideNext();
      }
    }
  };

  const handleSlideChange = (swiper: SwiperType) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <div className="relative w-full">
      {/* Left Arrow - hidden on mobile and tablet (lg:block) */}
      <button
        className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-r-md h-[55px] w-[42px] hidden lg:flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${
          isBeginning ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        onClick={() => scroll('left')}
        disabled={isBeginning}
        aria-label="Previous flights"
      >
        <ChevronLeft size={30} color="black" />
      </button>

      {/* Carousel Container with padding for arrow spacing on desktop */}
      <div className="px-0 lg:px-[56px]">
        <div className="py-4 pb-8 w-full overflow-hidden">
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={handleSlideChange}
            spaceBetween={14}
            slidesPerView={1}
            slidesPerGroup={1}
            width={260}
            breakpoints={{
              640: {
                slidesPerView: 2,
                slidesPerGroup: 2,
                width: 548, // (260 * 2) + (14 * 1)
              },
              1024: {
                slidesPerView: 4,
                slidesPerGroup: 4,
                width: 1082, // (260 * 4) + (14 * 3)
              },
            }}
            className="!overflow-hidden w-full"
            style={{
              overflow: 'hidden',
              width: '100%',
            }}
          >
            {flights.map((flight, index) => (
              <SwiperSlide
                key={index}
                className="flex-shrink-0"
                style={{
                  width: '260px',
                  maxWidth: '260px',
                }}
              >
                <FlightCard {...flight} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Right Arrow - hidden on mobile and tablet (lg:block) */}
      <button
        className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-l-md h-[55px] w-[42px] hidden lg:flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${
          isEnd ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        onClick={() => scroll('right')}
        disabled={isEnd}
        aria-label="Next flights"
      >
        <ChevronRight size={30} color="black" />
      </button>
    </div>
  );
};

export default FlightCarousel;
