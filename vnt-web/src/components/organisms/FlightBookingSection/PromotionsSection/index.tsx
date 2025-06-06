'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const PromotionsSection = () => {
  const promotions = [
    { id: 1, image: '/images/promotions/promo-1.png', link: '/promotions/1' },
    { id: 2, image: '/images/promotions/promo-2.png', link: '/promotions/2' },
    { id: 3, image: '/images/promotions/promo-3.png', link: '/promotions/3' },
    { id: 4, image: '/images/promotions/promo-4.png', link: '/promotions/4' },
    { id: 5, image: '/images/promotions/promo-5.png', link: '/promotions/5' },
    { id: 6, image: '/images/promotions/promo-6.png', link: '/promotions/6' },
  ];

  const [itemsToShow, setItemsToShow] = useState(3);
  const [currentPage, setCurrentPage] = useState(0);
  const [isInstant, setIsInstant] = useState(false);
  const animatingRef = useRef(false);

  // Tính số trang thực
  const totalPages = Math.ceil(promotions.length / itemsToShow);

  // Tạo các trang, trang cuối nếu thiếu item thì lặp lại từ đầu cho đủ
  const pages = [];
  for (let i = 0; i < promotions.length; i += itemsToShow) {
    let page = promotions.slice(i, i + itemsToShow);
    if (page.length < itemsToShow) {
      page = page.concat(promotions.slice(0, itemsToShow - page.length));
    }
    pages.push(page);
  }
  // Clone trang đầu (luôn đủ số lượng item) ở cuối
  const pagesWithClone = [...pages, pages[0]];

  // Đảm bảo reset state khi thay đổi số lượng item hiển thị
  useEffect(() => {
    setCurrentPage(0);
    setIsInstant(false);
    animatingRef.current = false;
  }, [itemsToShow]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsToShow(1);
      } else if (window.innerWidth < 1024) {
        setItemsToShow(2);
      } else {
        setItemsToShow(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto chuyển trang, seamless
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPage((prev) => prev + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, [totalPages]);

  // Khi đến trang clone, set flag để nhảy về đầu sau khi animation xong
  useEffect(() => {
    if (currentPage === totalPages) {
      animatingRef.current = true;
    }
  }, [currentPage, totalPages]);

  // Khi animation xong, nếu đang ở trang clone thì nhảy về đầu không animate
  const handleAnimationComplete = () => {
    if (animatingRef.current && currentPage === totalPages) {
      setIsInstant(true);
      setCurrentPage(0);
      animatingRef.current = false;
    } else if (isInstant && currentPage === 0) {
      setTimeout(() => setIsInstant(false), 20);
    }
  };

  // Slide hiệu ứng ngang: mỗi trang chiếm 100%
  const calcX = () => {
    return -(currentPage * 100);
  };

  return (
    <div className="w-full max-w-[1260px] pb-[49px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto relative mt-5">
      <h2
        className="text-black text-[16px] sm:text-[20px] md:text-[23px] font-semibold mb-5"
        style={{ fontWeight: 600 }}
      >
        Ưu đãi đặc biệt đặc quyền của Vietnam Tickets
      </h2>
      <div className="relative overflow-hidden">
        <motion.div
          className="flex"
          animate={{ x: `${calcX()}%` }}
          transition={
            isInstant
              ? { duration: 0, ease: 'linear' }
              : { type: 'tween', duration: 0.5, ease: 'easeInOut' }
          }
          style={{ willChange: 'transform' }}
          onAnimationComplete={handleAnimationComplete}
        >
          {pagesWithClone.map((page, pageIdx) => (
            <div
              key={pageIdx}
              className="flex w-full"
              style={{ minWidth: '100%' }}
            >
              {page.map((promo, idx) => (
                <div
                  key={promo.id + '-' + idx}
                  className="w-full sm:w-1/2 lg:w-1/3 flex-shrink-0 px-[7.5px] box-border"
                  style={{
                    maxWidth:
                      itemsToShow === 1
                        ? '100%'
                        : itemsToShow === 2
                          ? '50%'
                          : '33.3333%',
                  }}
                >
                  <Link href={promo.link} className="block">
                    <div className="relative overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow">
                      <Image
                        src={promo.image}
                        alt={`Promotion ${promo.id}`}
                        width={410}
                        height={195}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default PromotionsSection;
