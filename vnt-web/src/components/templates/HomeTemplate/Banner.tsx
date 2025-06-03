'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const bannerImages = [
  '/images/banner/banner1.png',
  '/images/banner/banner2.png',
  '/images/banner/banner3.png',
];

const Banner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  // Check if screen width is > 768px on mount and when window resizes
  useEffect(() => {
    const checkSize = () => {
      setIsLargeScreen(window.innerWidth >= 768);
    };
    
    // Check size initially
    checkSize();
    
    // Add resize listener
    window.addEventListener('resize', checkSize);
    
    // Clean up
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  // Only run the rotation timer when banner should be visible
  useEffect(() => {
    if (!isLargeScreen) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % bannerImages.length);
    }, 5000); // Chuyển ảnh sau 5 giây

    return () => clearInterval(interval);
  }, [isLargeScreen]);
  
  return (
    <div className="hidden xss:block relative w-full h-[40vh] min-h-[300px] sm:h-[50vh] sm:min-h-[400px] md:h-[60vh] md:min-h-[500px] lg:h-[70vh] lg:min-h-[600px] xl:h-[650px] overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div
          key={currentIndex}
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute w-full h-full"
        >
          <Image
            src={bannerImages[currentIndex]}
            alt={`Banner image ${currentIndex + 1}`}
            fill
            sizes="100vw"            
            style={{ objectFit: 'cover', objectPosition: 'center top' }}
            priority
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Banner;
