'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const PromotionsSection = () => {
  const promotions = [
    { id: 1, image: '/images/promotions/promo-1.png', link: '/promotions/1' },
    { id: 2, image: '/images/promotions/promo-2.png', link: '/promotions/2' },
    { id: 3, image: '/images/promotions/promo-3.png', link: '/promotions/3' },
    { id: 4, image: '/images/promotions/promo-4.png', link: '/promotions/4' },
    { id: 5, image: '/images/promotions/promo-5.png', link: '/promotions/5' },
    { id: 6, image: '/images/promotions/promo-6.png', link: '/promotions/6' },
  ];

  const itemsPerPage = 3;
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(promotions.length / itemsPerPage);
  
  // Handle responsive display
  const [itemsToShow, setItemsToShow] = useState(3);
  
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
    
    // Set initial value
    handleResize();
    
    // Add resize listener
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  useEffect(() => {
    // Auto scroll through pages every 5 seconds
    const interval = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % totalPages);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [totalPages]);
  
  const getPageItems = () => {
    const startIndex = currentPage * itemsToShow;
    // Create a circular array by duplicating promotions if needed
    const wrappedPromotions = [...promotions, ...promotions];
    return wrappedPromotions.slice(startIndex, startIndex + itemsToShow);
  };  return (
    <div className="w-full max-w-[1260px] pb-[49px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto relative mt-5">
      <h2 className="text-black text-[16px] sm:text-[20px] md:text-[23px] font-semibold mb-5" style={{ fontWeight: 600 }}>
        Ưu đãi đặc biệt đặc quyền của Vietnam Tickets
      </h2>
      
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentPage}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[15px]"
          >
            {getPageItems().map((promo, index) => (
              <Link href={promo.link} key={`${promo.id}-${index}`} className="block">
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
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PromotionsSection;
