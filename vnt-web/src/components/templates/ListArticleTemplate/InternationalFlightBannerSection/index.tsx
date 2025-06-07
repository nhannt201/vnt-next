'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface BannerData {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
  views: string;
}

const InternationalFlightBannerSection: React.FC = () => {
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  // Mock banner data
  const banners: BannerData[] = [
    {
      id: '1',
      title: 'Lịch bay đi Đức hôm nay từ hãng hàng không',
      description:
        'Hãy nhanh tay tìm lịch bay đi Đức, giá vé, ưu đãi từ hàng hàng không hay thủ tục đi Đức mới nhất, ngay từ bay giờ, hành khách có thể liên hệ Vietnam Tickets.',
      imageUrl: '/images/thumbnails/bai-viet-1.png',
      date: '26/01/2024',
      views: '13728 lượt xem',
    },
    {
      id: '2',
      title: 'Lịch bay đi Pháp hôm nay từ hãng hàng không',
      description:
        'Hãy nhanh tay tìm lịch bay đi Pháp, giá vé, ưu đãi từ hàng hàng không hay thủ tục đi Pháp mới nhất, ngay từ bay giờ, hành khách có thể liên hệ Vietnam Tickets.',
      imageUrl: '/images/thumbnails/bai-viet-1.png',
      date: '25/01/2024',
      views: '12456 lượt xem',
    },
    {
      id: '3',
      title: 'Lịch bay đi Nhật Bản hôm nay từ hãng hàng không',
      description:
        'Hãy nhanh tay tìm lịch bay đi Nhật Bản, giá vé, ưu đãi từ hàng hàng không hay thủ tục đi Nhật Bản mới nhất, ngay từ bay giờ, hành khách có thể liên hệ Vietnam Tickets.',
      imageUrl: '/images/thumbnails/bai-viet-1.png',
      date: '24/01/2024',
      views: '15321 lượt xem',
    },
    {
      id: '4',
      title: 'Lịch bay đi Hàn Quốc hôm nay từ hãng hàng không',
      description:
        'Hãy nhanh tay tìm lịch bay đi Hàn Quốc, giá vé, ưu đãi từ hàng hàng không hay thủ tục đi Hàn Quốc mới nhất, ngay từ bay giờ, hành khách có thể liên hệ Vietnam Tickets.',
      imageUrl: '/images/thumbnails/bai-viet-1.png',
      date: '23/01/2024',
      views: '9876 lượt xem',
    },
    {
      id: '5',
      title: 'Lịch bay đi Thái Lan hôm nay từ hãng hàng không',
      description:
        'Hãy nhanh tay tìm lịch bay đi Thái Lan, giá vé, ưu đãi từ hàng hàng không hay thủ tục đi Thái Lan mới nhất, ngay từ bay giờ, hành khách có thể liên hệ Vietnam Tickets.',
      imageUrl: '/images/thumbnails/bai-viet-1.png',
      date: '22/01/2024',
      views: '11234 lượt xem',
    },
  ];
  const nextBanner = () => {
    setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBannerIndex(
      (prev) => (prev - 1 + banners.length) % banners.length
    );
  };

  // Minimum swipe distance (in px)
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null); // otherwise the swipe is fired even with usual touch events
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextBanner();
    } else if (isRightSwipe) {
      prevBanner();
    }
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
    }, 5000); // Change banner every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying, banners.length]);

  const handleMouseEnter = () => {
    setIsAutoPlaying(false);
  };

  const handleMouseLeave = () => {
    setIsAutoPlaying(true);
  };
  const currentBanner = banners[currentBannerIndex];
  return (
    <section className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto py-6 md:py-8 lg:py-10">
      {/* Section Title */}
      <h2 className="text-center text-black text-[16px] sm:text-[20px] md:text-[23px] font-bold mb-6 sm:mb-8 md:mb-10">
        Vé máy bay quốc tế nổi bật
      </h2>
      {/* Mobile: Multiple Cards with Horizontal Scroll */}
      <div className="block md:hidden">
        <style jsx>{`
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}</style>{' '}
        <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar scroll-smooth snap-x snap-mandatory pl-4 pr-4">
          {banners.map((banner, index) => (
            <div
              key={banner.id}
              className="flex-shrink-0 w-[280px] sm:w-[320px] bg-[#F5F5F5] rounded-[10px] overflow-hidden shadow-sm snap-start"
            >
              <div className="relative w-full h-[160px] sm:h-[180px]">
                <Image
                  src={banner.imageUrl}
                  alt={banner.title}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
              <div className="p-4 space-y-2">
                <h3
                  className="text-black overflow-hidden"
                  style={{
                    fontWeight: 600,
                    fontSize: '16px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    lineHeight: '1.4',
                    minHeight: 'calc(16px * 1.4 * 2)',
                  }}
                >
                  {banner.title}
                </h3>
                <p
                  className="text-black overflow-hidden"
                  style={{
                    fontWeight: 400,
                    fontSize: '13px',
                    lineHeight: '1.5',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    minHeight: 'calc(13px * 1.5 * 3)',
                  }}
                >
                  {banner.description}
                </p>
                <p
                  className="text-[#666666] text-xs"
                  style={{
                    fontWeight: 400,
                  }}
                >
                  {banner.date} | {banner.views}
                </p>
                <button
                  className="flex items-center text-black font-medium text-xs mt-2"
                  style={{
                    fontWeight: 600,
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="mr-1"
                  >
                    <path
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      fill="currentColor"
                    />
                  </svg>
                  XEM THÊM
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>{' '}
      {/* Desktop: Carousel Banner */}
      <div className="hidden md:block relative">
        <div
          className="relative rounded-[10px] overflow-hidden shadow-sm mx-auto"
          style={{
            width: '100%',
            maxWidth: '1260px',
            backgroundColor: '#F5F5F5',
          }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex flex-col md:flex-row min-h-[280px] sm:min-h-[320px] md:min-h-[350px] lg:h-[403px]">
            {/* Left Column - Text Content */}
            <div className="w-full md:w-1/2 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-4 sm:py-6 md:py-8 lg:py-12 flex flex-col justify-center order-2 md:order-1">
              {' '}
              <h3
                className="text-black mb-2 sm:mb-3 md:mb-4 overflow-hidden"
                style={{
                  fontWeight: 600,
                  fontSize: 'clamp(16px, 3.5vw, 20px)',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  lineHeight: '1.4',
                  minHeight: 'calc(clamp(16px, 3.5vw, 20px) * 1.4 * 2)',
                }}
              >
                {currentBanner.title}
              </h3>
              <p
                className="text-black mb-2 sm:mb-3 md:mb-4 overflow-hidden"
                style={{
                  fontWeight: 400,
                  fontSize: 'clamp(13px, 2.8vw, 16px)',
                  lineHeight: '1.6',
                  display: '-webkit-box',
                  WebkitLineClamp: 4,
                  WebkitBoxOrient: 'vertical',
                  minHeight: 'calc(clamp(13px, 2.8vw, 16px) * 1.6 * 4)',
                }}
              >
                {currentBanner.description}
              </p>
              {/* Date and Views */}
              <p
                className="text-black mb-3 sm:mb-4 md:mb-6"
                style={{
                  fontWeight: 400,
                  fontSize: 'clamp(11px, 2.2vw, 14px)',
                  color: '#666666',
                }}
              >
                {currentBanner.date} | {currentBanner.views}
              </p>{' '}
              {/* XEM THÊM Button */}
              <div className="flex items-center">
                <button
                  className="flex items-center text-black font-medium transition-colors hover:text-gray-700"
                  style={{
                    fontWeight: 600,
                    fontSize: 'clamp(11px, 2.2vw, 14px)',
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="mr-1.5 sm:mr-2 sm:w-4 sm:h-4 md:w-5 md:h-5"
                  >
                    <path
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      fill="currentColor"
                    />
                  </svg>
                  XEM THÊM
                </button>
              </div>
            </div>
            {/* Right Column - Image */}
            <div className="w-full md:w-1/2 relative min-h-[180px] sm:min-h-[220px] md:min-h-0 order-1 md:order-2">
              <Image
                src={currentBanner.imageUrl}
                alt={currentBanner.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>{' '}
        {/* Navigation Arrows */}
        <button
          onClick={prevBanner}
          className="absolute left-1 sm:left-2 md:left-3 lg:left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1 sm:p-1.5 md:p-2 shadow-md transition-all duration-200 z-10 hover:scale-105"
          aria-label="Previous banner"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="sm:w-5 sm:h-5 md:w-6 md:h-6"
          >
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          onClick={nextBanner}
          className="absolute right-1 sm:right-2 md:right-3 lg:right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1 sm:p-1.5 md:p-2 shadow-md transition-all duration-200 z-10 hover:scale-105"
          aria-label="Next banner"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="sm:w-5 sm:h-5 md:w-6 md:h-6"
          >
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>{' '}
        </button>
        {/* Indicator Dots */}
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBannerIndex(index)}
              className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-200 ${
                index === currentBannerIndex
                  ? 'bg-white scale-110'
                  : 'bg-white/60 hover:bg-white/80'
              }`}
              aria-label={`Go to banner ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default InternationalFlightBannerSection;
