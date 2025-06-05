'use client';
import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

// Thêm clone ảnh đầu vào cuối để loop vô tận
const bannerImages = [
  '/images/banner/banner1.png',
  '/images/banner/banner2.png',
  '/images/banner/banner3.png',
];
const banners = [...bannerImages, bannerImages[0]];

const Banner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const [isInstant, setIsInstant] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Check nếu màn hình > 768px
  useEffect(() => {
    const checkSize = () => {
      setIsLargeScreen(window.innerWidth >= 768);
    };
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  // Chuyển slide tự động từng ảnh, loop vô tận
  useEffect(() => {
    if (!isLargeScreen) return;

    timeoutRef.current = setTimeout(() => {
      nextSlide();
    }, 5000);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line
  }, [isLargeScreen, currentIndex]);

  // Khi scroll tới clone ảnh đầu, nhảy tức thì về ảnh đầu (liền mạch)
  const handleTransitionEnd = () => {
    // Nếu vừa đi tới clone đầu thì nhảy về đầu và KHÔNG animate
    if (currentIndex === bannerImages.length) {
      setIsInstant(true);
      setCurrentIndex(0);
    }
  };

  // Khi vừa nhảy về ảnh đầu
  useEffect(() => {
    if (isInstant) {
      // Sau khi set xong thì bỏ instant đi để lần sau lại animate như bình thường
      const t = setTimeout(() => setIsInstant(false), 20);
      return () => clearTimeout(t);
    }
  }, [isInstant, currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => prev + 1);
  };

  return (
    <div className="hidden xss:block relative w-full h-[40vh] min-h-[300px] sm:h-[50vh] sm:min-h-[400px] md:h-[60vh] md:min-h-[500px] lg:h-[70vh] lg:min-h-[600px] xl:h-[650px] overflow-hidden">
      <motion.div
        className="flex h-full w-full"
        animate={{ x: `-${currentIndex * 100}%` }}
        transition={
          isInstant
            ? { duration: 0, ease: 'linear' }
            : { type: 'tween', duration: 0.5, ease: 'easeInOut' }
        }
        style={{ willChange: 'transform' }}
        onTransitionEnd={handleTransitionEnd}
      >
        {banners.map((img, idx) => (
          <div key={idx} className="relative min-w-full h-full">
            <Image
              src={img}
              alt={`Banner image ${((idx % bannerImages.length) + 1)}`}
              fill
              sizes="100vw"
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
              priority={idx === 0}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Banner;