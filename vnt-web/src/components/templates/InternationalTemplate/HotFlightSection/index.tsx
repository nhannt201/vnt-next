'use client';
import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import DestinationBanner from './DestinationBanner';
import FlightGrid from './FlightGrid';
import { bannerContents } from './bannerData';

const AUTO_SCROLL_INTERVAL = 6000;

const HotFlightSection = () => {
  // Carousel state
  const [currentPage, setCurrentPage] = useState(0);
  const [isInstant, setIsInstant] = useState(false);
  const animatingRef = useRef(false);

  // Prepare slides: each slide is 1 banner (can group if needed)
  const slides = bannerContents.map((banner) => [banner]);
  const slidesWithClone = [...slides, slides[0]];
  const totalSlides = slides.length;

  // Auto scroll
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPage((prev) => prev + 1);
    }, AUTO_SCROLL_INTERVAL);
    return () => clearInterval(timer);
  }, [totalSlides]);

  // Khi đến slide clone, set flag để nhảy về đầu sau khi animation xong
  useEffect(() => {
    if (currentPage === totalSlides) {
      animatingRef.current = true;
    }
  }, [currentPage, totalSlides]);

  // Khi animation xong, nếu đang ở slide clone thì nhảy về đầu không animate
  const handleAnimationComplete = () => {
    if (animatingRef.current && currentPage === totalSlides) {
      setIsInstant(true);
      setCurrentPage(0);
      animatingRef.current = false;
    } else if (isInstant && currentPage === 0) {
      setTimeout(() => setIsInstant(false), 20);
    }
  };

  // Tính x cho slide
  const calcX = () => {
    return -(currentPage * 100);
  };

  return (
    <div className="w-full bg-white py-6 sm:py-8">
      <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8">
        <h2 className="text-left font-semibold text-[16px] sm:text-[20px] md:text-[23px] mb-4 sm:mb-5 text-[#CC0228]">
          Vé máy bay HOT nhất tháng 4 này
        </h2>
        {/* Responsive: auto scroll với hiệu ứng slide ngang trên mọi thiết bị */}
        <div className="w-full overflow-hidden">
          <motion.div
            className="flex w-full"
            animate={{ x: `${calcX()}%` }}
            transition={
              isInstant
                ? { duration: 0, ease: 'linear' }
                : { type: 'tween', duration: 0.5, ease: 'easeInOut' }
            }
            style={{ willChange: 'transform' }}
            onAnimationComplete={handleAnimationComplete}
          >
            {slidesWithClone.map((slide, slideIdx) => (
              <div
                key={slideIdx}
                className="flex w-full min-w-full gap-5 sm:gap-[18px] flex-col lg:flex-row"
              >
                {slide.map((banner, idx) => (
                  <div
                    key={banner.title + idx}
                    className="flex w-full flex-col lg:flex-row"
                  >
                    {/* Left column - Hot destination banner */}
                    <div className="w-full lg:w-[45%]">
                      <DestinationBanner
                        imageUrl={banner.leftImage}
                        isAnimating={false}
                      />
                    </div>
                    {/* Right column - Hot flights */}
                    <div className="w-full lg:w-[55%] flex">
                      <FlightGrid
                        title={banner.title}
                        flights={banner.flights}
                        backgroundImage={banner.rightBackground}
                        isAnimating={false}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HotFlightSection;
