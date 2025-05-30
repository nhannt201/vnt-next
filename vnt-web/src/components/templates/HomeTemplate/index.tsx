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

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % bannerImages.length);
    }, 5000); // Chuyển ảnh sau 5 giây

    return () => clearInterval(interval);
  }, []);  return (
    <div className="relative w-full h-[650px] overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div
          key={currentIndex}
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute w-full h-full"
        >          <Image
            src={bannerImages[currentIndex]}
            alt={`Banner image ${currentIndex + 1}`}
            fill
            sizes="100vw"
            style={{ objectFit: 'cover' }}
            priority
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const HomeTemplate = () => {
  return (
    <div className="w-full">
      <Banner />
      {/* Nội dung khác của trang Home */}
    </div>
  );
};

export default HomeTemplate;