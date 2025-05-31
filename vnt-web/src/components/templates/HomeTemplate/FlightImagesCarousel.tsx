'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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

const FlightImagesCarousel = ({ title, images, seeMoreText = "Xem thêm bài viết" }: FlightImagesCarouselProps) => {    // State to keep track of current position in the carousel
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Calculate how many images to show based on screen size
  const [imagesPerView, setImagesPerView] = useState(4);
  const totalImages = images.length;
    
  // Handle responsive layout
  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== 'undefined') {
        if (window.innerWidth < 640) {
          setImagesPerView(1);
        } else if (window.innerWidth < 768) {
          setImagesPerView(2);
        } else if (window.innerWidth < 1024) {
          setImagesPerView(3);
        } else {
          setImagesPerView(4);
        }
      }
    };
    
    handleResize(); // Set initial value
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };  }, []);
  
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
    });  };
  
  return (
    <section className="w-full pb-[95px] bg-white">
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto">
        <h2 className="text-[26px] font-bold text-center mb-[27px]">
          {title}
        </h2>        {/* Image Carousel */}
        <div className="relative w-full mx-auto px-0">
          {/* Navigation Arrows - Left */}
          {currentIndex > 0 && (
            <div className="absolute inset-y-0 left-0 flex items-center z-10" 
                style={{ transform: 'translateX(-18px)' }}>
              <button
                onClick={prevSlide}
                className="w-[37px] h-[37px] rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100"
                aria-label="Previous slide"
              >
                <ChevronLeft size={24} />
              </button>
            </div>
          )}          {/* Images */}
          <div className="overflow-hidden w-full">
            <motion.div
              animate={{ x: -currentIndex * (100 / imagesPerView) + "%" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex w-full"
              style={{ gap: '20px' }}>
              {images.map((image, index) => (
                <div                    
                  key={`image-${index}`} 
                  className={`flex-shrink-0 ${imagesPerView === 1 ? 'w-full' : imagesPerView === 2 ? 'w-[calc(50%-10px)]' : imagesPerView === 3 ? 'w-[calc(33.33%-13.33px)]' : 'w-[calc(25%-15px)]'} h-[180px] relative group`}
                  style={{ flexBasis: `calc(${100/imagesPerView}% - ${(imagesPerView-1)*20/imagesPerView}px)` }}
                >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={300}
                      height={180}
                      className="w-full h-full object-cover rounded-[10px]"
                    />
                    {/* Hover overlay with frame-ovan and content */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {/* Frame overlay */}
                      <div className="absolute inset-0">
                        <Image
                          src="/images/common/frame-ovan.svg"
                          alt="Frame Overlay"
                          fill
                          className="object-cover rounded-[10px]"
                        />
                      </div>
                      
                      {/* Content container - positioned at bottom */}
                      <div className="absolute bottom-0 left-0 right-0 px-[20px] pb-[20px] flex flex-col gap-[10px]">
                        {/* Title text with ellipsis for max 2 lines */}
                        <h3 className="text-[18px] font-semibold text-black line-clamp-2">
                          {image.title}
                        </h3>
                        
                        {/* Button */}
                        <button className={`${imagesPerView === 1 ? 'w-full' : imagesPerView === 2 ? 'w-[calc(100%-40px)]' : imagesPerView === 3 ? 'w-[calc(100%-40px)]' : 'w-[220px]'} h-[35px] rounded-[50px] bg-white flex items-center justify-center`}>
                          <span className="text-[16px] font-medium text-black">Xem thông tin chi tiết</span>
                        </button>
                      </div>
                    </div>
                  </div>                ))}
              </motion.div>
          </div>{/* Navigation Arrows - Right */}
          {currentIndex < (totalImages - imagesPerView) && (
            <div className="absolute inset-y-0 right-0 flex items-center z-10" 
                style={{ transform: 'translateX(18px)' }}>
              <button
                onClick={nextSlide}              
                className="w-[37px] h-[37px] rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100"
                aria-label="Next slide"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          )}
        </div>
          {/* See More Link */}
        <div className="flex justify-center mt-[35px]">
          <a href="#" className="text-[#1D4DE1] font-medium text-[16px] hover:underline">
            {seeMoreText}
          </a>
        </div>
      </div>
    </section>
  );
};

export default FlightImagesCarousel;
