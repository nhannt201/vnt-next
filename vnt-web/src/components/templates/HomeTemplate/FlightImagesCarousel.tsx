'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

// Import Swiper types
import type { SwiperRef } from 'swiper/react';
import type { Swiper as SwiperClass } from 'swiper';

export interface FlightImageProps {
  src: string;
  alt: string;
  title: string;
}

interface FlightImagesCarouselProps {
  title: string;
  images: FlightImageProps[];
  seeMoreText?: string;
}

const FlightImagesCarousel = ({
  title,
  images,
  seeMoreText = 'Xem thêm bài viết',
}: FlightImagesCarouselProps) => {
  // Swiper navigation refs
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<SwiperRef | null>(null);

  // Calculate how many images to show based on screen size
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  // Navigation state
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [currentSlidesPerView, setCurrentSlidesPerView] = useState(2);

  // Handle responsive layout
  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== 'undefined') {
        // Mobile view (< 640px)
        if (window.innerWidth < 640) {
          setIsMobile(true);
          setIsTablet(false);
          setCurrentSlidesPerView(1);
        }
        // Tablet view (640px - 767px)
        else if (window.innerWidth < 768) {
          setIsMobile(false);
          setIsTablet(true);
          setCurrentSlidesPerView(2);
        }
        // Small desktop (768px - 1023px)
        else if (window.innerWidth < 1024) {
          setIsMobile(false);
          setIsTablet(true);
          setCurrentSlidesPerView(3);
        }
        // Desktop view (≥ 1024px)
        else {
          setIsMobile(false);
          setIsTablet(false);
          setCurrentSlidesPerView(4);
        }
      }
    };

    handleResize(); // Set initial value
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Navigation handlers
  const handlePrev = () => {
    if (swiperRef.current?.swiper) {
      swiperRef.current.swiper.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperRef.current?.swiper) {
      swiperRef.current.swiper.slideNext();
    }
  };

  // Update navigation state
  const handleSlideChange = (swiper: SwiperClass) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  // Function to render the carousel based on screen size
  const renderCarousel = () => {
    // For mobile view, show 2x2 grid (2 columns, 2 rows) with maximum 4 items
    if (isMobile) {
      // Calculate how many items to show per row (for mobile: 2 columns)
      const itemsPerRow = 2;
      // Limit to maximum 4 items on mobile
      const visibleImages = images.slice(0, 4);

      // Split images into rows
      const rows = [];
      for (let i = 0; i < visibleImages.length; i += itemsPerRow) {
        rows.push(visibleImages.slice(i, i + itemsPerRow));
      }

      return (
        <div className="flex flex-col gap-4">
          {rows.map((row, rowIndex) => (
            <div key={`row-${rowIndex}`} className="flex gap-4">
              {row.map((image, colIndex) =>
                renderCard(image, rowIndex * itemsPerRow + colIndex)
              )}
            </div>
          ))}
        </div>
      );
    }

    // For tablet and desktop - use Swiper
    return (
      <div className="relative w-full mx-auto px-0">
        {/* Custom Navigation Arrows - Left */}
        <button
          ref={prevRef}
          onClick={handlePrev}
          disabled={isBeginning}
          className={`absolute inset-y-0 left-0 z-10 hidden md:flex items-center transition-opacity duration-200 ${
            isBeginning
              ? 'opacity-50 cursor-not-allowed'
              : 'opacity-100 hover:opacity-80'
          }`}
          style={{ transform: 'translateX(-18px)' }}
          aria-label="Previous slide"
        >
          <div
            className={`w-[37px] h-[37px] rounded-full bg-white shadow-md flex items-center justify-center cursor-pointer transition-colors duration-200 ${
              isBeginning ? 'bg-gray-100' : 'hover:bg-gray-100'
            }`}
          >
            <ChevronLeft
              size={24}
              className={isBeginning ? 'text-gray-400' : 'text-gray-700'}
            />
          </div>
        </button>

        {/* Swiper Container */}
        <Swiper
          ref={swiperRef}
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={currentSlidesPerView}
          onSlideChange={handleSlideChange}
          onSwiper={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
          }}
          className="w-full"
        >
          {images.map((image, index) => (
            <SwiperSlide key={`image-${index}`}>
              {renderCard(image, index)}
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Arrows - Right */}
        <button
          ref={nextRef}
          onClick={handleNext}
          disabled={isEnd}
          className={`absolute inset-y-0 right-0 z-10 hidden md:flex items-center transition-opacity duration-200 ${
            isEnd
              ? 'opacity-50 cursor-not-allowed'
              : 'opacity-100 hover:opacity-80'
          }`}
          style={{ transform: 'translateX(18px)' }}
          aria-label="Next slide"
        >
          <div
            className={`w-[37px] h-[37px] rounded-full bg-white shadow-md flex items-center justify-center cursor-pointer transition-colors duration-200 ${
              isEnd ? 'bg-gray-100' : 'hover:bg-gray-100'
            }`}
          >
            <ChevronRight
              size={24}
              className={isEnd ? 'text-gray-400' : 'text-gray-700'}
            />
          </div>
        </button>
      </div>
    );
  };

  // Function to render individual cards
  const renderCard = (image: FlightImageProps, index: number) => {
    return (
      <div
        key={`image-${index}`}
        className={`flex-shrink-0 ${
          isMobile ? 'w-[calc(50%-8px)]' : isTablet ? 'w-full' : 'w-full'
        } h-[180px] relative group`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={300}
          height={180}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          className="rounded-[10px]"
          unoptimized
        />
        {/* Content overlay - Always visible on mobile/tablet, hover on desktop */}
        <div
          className={`absolute inset-0 ${isMobile || isTablet ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity duration-300`}
        >
          {/* Frame overlay */}
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="/images/common/frame-ovan.svg"
              alt="Frame Overlay"
              width={300}
              height={180}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              className="rounded-[10px]"
              unoptimized
            />
          </div>
          {/* Content container - positioned at bottom */}
          <div className="absolute bottom-0 left-0 right-0 px-[20px] pb-[20px] flex flex-col gap-[10px]">
            {/* Title text with ellipsis for max 2 lines */}
            <h3
              className={`${isMobile ? 'text-[14px]' : 'text-[18px]'} font-semibold text-black line-clamp-2`}
            >
              {image.title}
            </h3>

            {/* Button */}
            <button
              className={`${isMobile ? 'w-full' : isTablet ? 'w-[calc(100%-40px)]' : 'w-[220px]'} h-[35px] rounded-[50px] bg-white flex items-center justify-center cursor-pointer`}
            >
              <span
                className={`${isMobile ? 'text-[12px]' : 'text-[16px]'} font-medium text-black`}
              >
                Xem thông tin chi tiết
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="w-full pb-[45px] xss:pb-[95px] bg-white">
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto">
        <h2
          className={`${isMobile ? 'text-[16px]' : 'text-[26px]'} font-bold text-center mb-[27px]`}
        >
          {title}
        </h2>

        {/* Render carousel based on screen size */}
        {renderCarousel()}

        {/* See More Link */}
        <div className="flex justify-center mt-[35px]">
          <Link
            href="/danh-sach-bai-viet"
            className="text-[#1D4DE1] font-medium text-[16px] hover:underline"
          >
            {seeMoreText}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FlightImagesCarousel;
