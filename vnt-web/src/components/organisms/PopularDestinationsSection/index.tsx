'use client';
import { useState, useEffect, useMemo, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface DestinationItem {
  name: string;
  image: string;
  url: string;
}

const POPULAR_LABELS = [
  'Hà Nội',
  'Đà Nẵng',
  'Nha Trang',
  'Phú Quốc',
  'Đà Lạt',
  'Phú Yên',
  'Hà Giang',
  'Sapa',
  'Hội An',
  'Huế',
  'Vũng Tàu',
  'Cần Thơ',
  'Quy Nhơn',
  'Bình Thuận',
  'Buôn Ma Thuột',
  'Cao Bằng',
  'Bắc Giang',
  'Thái Nguyên',
  'Lạng Sơn',
  'Quảng Ninh',
  'Hải Phòng',
  'Nam Định',
  'Ninh Bình',
  'Thanh Hóa',
  'Nghệ An',
  'Hà Tĩnh',
  'Quảng Bình',
  'Quảng Trị',
  'Thừa Thiên Huế',
  'Quảng Nam',
  'Quảng Ngãi',
  'Bình Định',
  'Phú Yên',
  'Khánh Hòa',
  'Ninh Thuận',
  'Lâm Đồng',
  'Bình Phước',
  'Tây Ninh',
  'Bình Dương',
  'Đồng Nai',
  'Bà Rịa',
  'Long An',
  'Tiền Giang',
  'Bến Tre',
  'Trà Vinh',
  'Vĩnh Long',
  'Đồng Tháp',
  'An Giang',
  'Kiên Giang',
  'Cà Mau',
];
const POPULAR_IMAGES = [
  '/images/popuplar/ha-noi.png',
  '/images/popuplar/da-nang.png',
  '/images/popuplar/nha-trang.png',
  '/images/popuplar/phu-quoc.png',
  '/images/popuplar/da-lat.png',
  '/images/popuplar/phu-yen.png',
  '/images/popuplar/ha-giang.png',
];

const getMockDestinations = (): DestinationItem[] => {
  const arr: DestinationItem[] = [];
  for (let i = 0; i < POPULAR_LABELS.length; ++i) {
    arr.push({
      name: POPULAR_LABELS[i],
      image: POPULAR_IMAGES[i % POPULAR_IMAGES.length],
      url: '/ve-may-bay-di-ha-noi',
    });
  }
  return arr;
};

const AUTO_SCROLL_INTERVAL = 4500; // ms
const IMAGES_PER_VIEW = {
  desktop: 7,
  tablet: 4,
  mobile: 2,
};

const PopularDestinationsSection = () => {
  const destinations = useMemo(getMockDestinations, []);
  const [currentPage, setCurrentPage] = useState(0);
  const [isInstant, setIsInstant] = useState(false);
  const animatingRef = useRef(false);

  // Chia các slide cho desktop, clone slide đầu ở cuối
  const slides = [];
  for (let i = 0; i < destinations.length; i += IMAGES_PER_VIEW.desktop) {
    let slide = destinations.slice(i, i + IMAGES_PER_VIEW.desktop);
    if (slide.length < IMAGES_PER_VIEW.desktop) {
      slide = slide.concat(
        destinations.slice(0, IMAGES_PER_VIEW.desktop - slide.length)
      );
    }
    slides.push(slide);
  }
  const slidesWithClone = [...slides, slides[0]];
  const totalSlides = slides.length;

  // Reset state khi thay đổi số lượng ảnh/trang (nếu cần)
  useEffect(() => {
    setCurrentPage(0);
    setIsInstant(false);
    animatingRef.current = false;
  }, [destinations.length]);

  // Auto scroll desktop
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
    <section className="w-full bg-white pt-[15px] md:pt-[20px] lg:pt-[55px] border-t-0 lg:border-t lg:border-[#F2F2F2]">
      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto pb-[20px] md:pb-[30px] lg:pb-[60px]">
        <div className="mb-2 md:mb-6 lg:mb-8">
          <h2
            className="text-[16px] sm:text-[20px] md:text-[23px] font-semibold text-black text-left"
            style={{ fontWeight: 600 }}
          >
            Điểm đến phổ biến
          </h2>
        </div>
        {/* Desktop: auto scroll với 7 ảnh, hiệu ứng slide seamless */}
        <div className="hidden lg:block w-full overflow-hidden">
          <motion.div
            className="flex items-end w-full"
            animate={{ x: `${calcX()}%` }}
            transition={
              isInstant
                ? { duration: 0, ease: 'linear' }
                : { type: 'tween', duration: 0.5, ease: 'easeInOut' }
            }
            style={{ willChange: 'transform' }}
            onAnimationComplete={handleAnimationComplete}
          >
            {slidesWithClone.map((slide, slideIdx) => {
              // Chỉ padding left cho slide đầu thực, padding right cho slide cuối thực
              // Slide clone (cuối cùng) không padding để seamless
              let slideStyle: React.CSSProperties = { minWidth: '100%' };
              if (slideIdx === 0)
                slideStyle = {
                  ...slideStyle,
                  paddingLeft: 0,
                  paddingRight: 15,
                };
              else if (slideIdx === slides.length - 1)
                slideStyle = {
                  ...slideStyle,
                  paddingLeft: 15,
                  paddingRight: 0,
                };
              else if (slideIdx === slidesWithClone.length - 1)
                slideStyle = { minWidth: '100%', padding: 0 };
              else
                slideStyle = {
                  ...slideStyle,
                  paddingLeft: 15,
                  paddingRight: 15,
                };
              return (
                <div
                  key={slideIdx}
                  className="flex gap-[15px] w-full"
                  style={slideStyle}
                >
                  {slide.map((destination, idx) => (
                    <div
                      key={destination.name + idx}
                      className="flex-1 min-w-0"
                    >
                      <Link
                        href={destination.url}
                        className="block relative group"
                      >
                        <div className="relative w-full h-[249px]">
                          <Image
                            src={destination.image}
                            alt={destination.name}
                            fill
                            className="object-cover rounded-lg"
                            sizes="(min-width: 1024px) 161px, 180px"
                          />
                          {/* Label nằm trên ảnh, cách bottom/left/right 15px */}
                          <div className="absolute bottom-[15px] left-[15px] right-[15px] pointer-events-none">
                            <span
                              className="block bg-white/80 font-semibold text-black text-center shadow px-3 py-2 w-full"
                              style={{
                                fontWeight: 600,
                                fontSize: 16,
                                lineHeight: '20px',
                                backdropFilter: 'blur(16px)',
                                wordBreak: 'break-word',
                                borderRadius: '5px',
                              }}
                            >
                              {destination.name}
                            </span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              );
            })}
          </motion.div>
        </div>{' '}
        {/* Tablet: 4 ảnh với manual scroll, ẩn thanh cuộn */}
        <div className="hidden md:flex lg:hidden overflow-x-auto gap-[15px] py-4 scrollbar-hide">
          {destinations.map((destination, idx) => (
            <div
              key={destination.name + idx}
              className="flex-shrink-0 w-[180px]"
            >
              <Link href={destination.url} className="block relative group">
                <div className="relative w-full h-[220px]">
                  <Image
                    src={destination.image}
                    alt={destination.name}
                    fill
                    className="object-cover rounded-lg"
                    sizes="180px"
                  />
                  <div className="absolute bottom-[15px] left-[15px] right-[15px] pointer-events-none">
                    <span
                      className="block bg-white/80 font-semibold text-black text-center shadow px-3 py-2 w-full"
                      style={{
                        fontWeight: 600,
                        fontSize: 15,
                        lineHeight: '18px',
                        backdropFilter: 'blur(16px)',
                        wordBreak: 'break-word',
                        borderRadius: '5px',
                      }}
                    >
                      {destination.name}
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
        {/* Mobile: manual scroll horizontal, sát lề, ẩn thanh cuộn */}
        <div className="md:hidden overflow-x-auto scrollbar-hide">
          <div className="flex gap-[15px] py-4 pl-4 pr-4 min-w-max">
            {destinations.map((destination, idx) => (
              <div
                key={destination.name + idx}
                className="flex-shrink-0 w-[140px]"
              >
                <Link href={destination.url} className="block relative group">
                  <div className="relative w-full h-[190px]">
                    <Image
                      src={destination.image}
                      alt={destination.name}
                      fill
                      className="object-cover rounded-lg"
                      sizes="140px"
                    />
                    <div className="absolute bottom-[10px] left-[10px] right-[10px] pointer-events-none">
                      <span
                        className="block bg-white/80 font-semibold text-black text-center shadow px-2 py-1 w-full"
                        style={{
                          fontWeight: 600,
                          fontSize: 13,
                          lineHeight: '16px',
                          backdropFilter: 'blur(16px)',
                          wordBreak: 'break-word',
                          borderRadius: '5px',
                        }}
                      >
                        {destination.name}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularDestinationsSection;
