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

  // Fixed constants to ensure consistent rendering
  const GAP_SIZE = 14; // Fixed gap between cards in pixels
  const CARD_WIDTH = 260; // Fixed card width matching FlightCard's min-width

  // Effect to handle responsive behavior
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 480) {
        setVisibleItems(1); // Mobile small
      } else if (window.innerWidth < 640) {
        setVisibleItems(1); // Mobile
      } else if (window.innerWidth < 768) {
        setVisibleItems(1); // Tablet small - giảm từ 2 xuống 1
      } else if (window.innerWidth < 1024) {
        setVisibleItems(2); // Tablet
      } else if (window.innerWidth < 1280) {
        setVisibleItems(3); // Desktop small - thêm breakpoint mới
      } else {
        setVisibleItems(4); // Desktop large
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
      {/* Left Arrow - responsive visibility */}
      <button
        className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-r-md h-[55px] w-[42px] hidden xl:flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${
          isBeginning ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        onClick={() => scroll('left')}
        disabled={isBeginning}
        aria-label="Previous flights"
      >
        <ChevronLeft size={30} color="black" />
      </button>

      {/* Carousel Container with responsive padding */}
      <div className="px-0 xl:px-[56px]">
        <div className="py-4 pb-8 w-full overflow-hidden">
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={handleSlideChange}
            spaceBetween={GAP_SIZE}
            slidesPerView={1}
            slidesPerGroup={1}
            breakpoints={{
              480: {
                slidesPerView: 1,
                slidesPerGroup: 1,
                spaceBetween: 12, // Giảm gap trên mobile nhỏ
              },
              640: {
                slidesPerView: 1,
                slidesPerGroup: 1,
                spaceBetween: GAP_SIZE,
              },
              768: {
                slidesPerView: 1,
                slidesPerGroup: 1,
                spaceBetween: GAP_SIZE,
              },
              1024: {
                slidesPerView: 2,
                slidesPerGroup: 2,
                spaceBetween: GAP_SIZE,
              },
              1280: {
                slidesPerView: 3,
                slidesPerGroup: 3,
                spaceBetween: GAP_SIZE,
              },
              1536: {
                slidesPerView: 4,
                slidesPerGroup: 4,
                spaceBetween: GAP_SIZE,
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
                  width: `${CARD_WIDTH}px`,
                  maxWidth: `${CARD_WIDTH}px`,
                  minWidth: `${CARD_WIDTH}px`, // Thêm minWidth để đảm bảo card không bị co lại
                }}
              >
                <div
                  className="w-full"
                  style={{
                    width: `${CARD_WIDTH}px`,
                    flex: '0 0 auto',
                    minWidth: `${CARD_WIDTH}px`, // Đảm bảo FlightCard không bị co lại
                  }}
                >
                  <FlightCard {...flight} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Right Arrow - responsive visibility */}
      <button
        className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-l-md h-[55px] w-[42px] hidden xl:flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${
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
