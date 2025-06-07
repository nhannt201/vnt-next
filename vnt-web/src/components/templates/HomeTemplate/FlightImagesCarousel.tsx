'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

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
  // State to keep track of current position in the carousel
  const [currentIndex, setCurrentIndex] = useState(0);

  // Calculate how many images to show based on screen size
  const [imagesPerView, setImagesPerView] = useState(4);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const totalImages = images.length;

  // Handle responsive layout
  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== 'undefined') {
        // Mobile view (< 640px)
        if (window.innerWidth < 640) {
          setImagesPerView(1);
          setIsMobile(true);
          setIsTablet(false);
        }
        // Tablet view (640px - 767px)
        else if (window.innerWidth < 768) {
          setImagesPerView(2);
          setIsMobile(false);
          setIsTablet(true);
        }
        // Small desktop (768px - 1023px)
        else if (window.innerWidth < 1024) {
          setImagesPerView(3);
          setIsMobile(false);
          setIsTablet(true);
        }
        // Desktop view (≥ 1024px)
        else {
          setImagesPerView(4);
          setIsMobile(false);
          setIsTablet(false);
        }
      }
    };

    handleResize(); // Set initial value
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Navigation functions
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => {
      // If at the beginning, loop to the last valid starting position
      if (prevIndex <= 0) {
        return Math.max(0, totalImages - imagesPerView);
      }

      // Otherwise, move to the previous image
      return prevIndex - 1;
    });
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => {
      // If we're at the last possible position, go back to 0
      if (prevIndex >= totalImages - imagesPerView) {
        return 0;
      }

      // Otherwise, move to the next image
      return prevIndex + 1;
    });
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

    // For tablet and desktop
    return (
      <div className="relative w-full mx-auto px-0">
        {/* Navigation Arrows - Left */}
        {!isMobile && currentIndex > 0 && (
          <div
            className="absolute inset-y-0 left-0 flex items-center z-10 hidden md:flex"
            style={{ transform: 'translateX(-18px)' }}
          >
            <button
              onClick={prevSlide}
              className="w-[37px] h-[37px] rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} />
            </button>
          </div>
        )}

        {/* Images */}
        <div className="overflow-hidden w-full">
          <motion.div
            animate={{ x: -currentIndex * (100 / imagesPerView) + '%' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex w-full"
            style={{ gap: '20px' }}
          >
            {images.map((image, index) => renderCard(image, index))}
          </motion.div>
        </div>

        {/* Navigation Arrows - Right */}
        {!isMobile && currentIndex < totalImages - imagesPerView && (
          <div
            className="absolute inset-y-0 right-0 flex items-center z-10 hidden md:flex"
            style={{ transform: 'translateX(18px)' }}
          >
            <button
              onClick={nextSlide}
              className="w-[37px] h-[37px] rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        )}
      </div>
    );
  };

  // Function to render individual cards
  const renderCard = (image: FlightImageProps, index: number) => {
    return (
      <div
        key={`image-${index}`}
        className={`flex-shrink-0 ${isMobile ? 'w-[calc(50%-8px)]' : isTablet ? (imagesPerView === 2 ? 'w-[calc(50%-10px)]' : 'w-[calc(33.33%-13.33px)]') : 'w-[calc(25%-15px)]'} h-[180px] relative group`}
        style={{
          flexBasis: isMobile
            ? 'calc(50% - 8px)'
            : `calc(${100 / imagesPerView}% - ${((imagesPerView - 1) * 20) / imagesPerView}px)`,
        }}
      >
        {' '}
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
          {' '}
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
