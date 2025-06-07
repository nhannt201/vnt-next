'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useAnimationControls } from 'framer-motion';

const PartnersSection: React.FC = () => {
  const controls = useAnimationControls();
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);
  // Create responsive background scaling for different device sizes
  const [backgroundStyle, setBackgroundStyle] = useState<React.CSSProperties>({
    objectFit: 'cover',
    objectPosition: 'center 25%',
    height: 'auto',
    minHeight: '350px',
    transform: 'scale(1.2)',
    transformOrigin: 'center top',
    display: 'block',
    maxWidth: '100%',
  });

  // Update background style based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        // Mobile
        setBackgroundStyle((prev) => ({
          ...prev,
          minHeight: '350px',
          transform: 'scale(1.2)',
          objectPosition: 'center 25%',
        }));
      } else if (window.innerWidth < 768) {
        // Tablet
        setBackgroundStyle((prev) => ({
          ...prev,
          minHeight: '320px',
          transform: 'scale(1.1)',
          objectPosition: 'center 30%',
        }));
      } else {
        // Desktop
        setBackgroundStyle((prev) => ({
          ...prev,
          minHeight: '280px',
          transform: 'scale(1)',
          objectPosition: 'center top',
        }));
      }
    };

    // Initial call
    handleResize();

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // List of airline logos
  const airlineLogos = [
    { src: '/images/airlines/vietnam-airlines.png', alt: 'Vietnam Airlines' },
    { src: '/images/airlines/cathay-pacific.png', alt: 'Cathay Pacific' },
    { src: '/images/airlines/malaysia-airines.png', alt: 'Malaysia Airlines' },
    { src: '/images/airlines/bamboo-airways.png', alt: 'Bamboo Airways' },
    { src: '/images/airlines/delta-airlines.png', alt: 'Delta Airlines' },
    { src: '/images/airlines/korean-air.png', alt: 'Korean Air' },
    {
      src: '/images/airlines/philippine-airlines.png',
      alt: 'Philippine Airlines',
    },
    {
      src: '/images/airlines/singapore-airlines.png',
      alt: 'Singapore Airlines',
    },
    { src: '/images/airlines/swiss.png', alt: 'Swiss Airlines' },
    { src: '/images/airlines/turkish-airlines.png', alt: 'Turkish Airlines' },
  ];

  // List of news sources
  const newsSources = [
    { src: '/images/news/vnexpress.png', alt: 'VN Express' },
    { src: '/images/news/cafef.png', alt: 'CafeF' },
    { src: '/images/news/thanhnien.png', alt: 'Thanh Nien' },
    { src: '/images/news/vtv3.png', alt: 'VTV3' },
    { src: '/images/news/htv9.png', alt: 'HTV9' },
  ];
  // List of awards with their exact dimensions
  // Now hardcoded in the JSX for exact size control

  // Calculate widths for the animation
  useEffect(() => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth;
      setContainerWidth(containerWidth);

      // Calculate logos content width - all logos plus gaps
      const logoElements =
        containerRef.current.querySelectorAll('.airline-logo');
      let totalWidth = 0;

      logoElements.forEach((logo) => {
        const element = logo as HTMLElement;
        // Width + gap (24px equivalent to gap-6)
        totalWidth += element.offsetWidth + 24;
      });

      setContentWidth(totalWidth);
    }
  }, []);

  // Start the animation - fixed ESLint warning by moving animation logic inside the useEffect
  useEffect(() => {
    if (contentWidth > 0 && containerWidth > 0) {
      controls.start({
        x: -contentWidth / 2,
        transition: {
          duration: 60, // Slower animation (60 seconds per cycle)
          ease: 'linear',
          repeat: Infinity,
          repeatType: 'loop',
        },
      });
    }
  }, [containerWidth, contentWidth, controls]);

  return (
    <section className="w-full bg-white pb-[50px] sm:pb-[70px] md:pb-[95px] relative">
      {' '}
      {/* Background image at top of section */}
      <div className="absolute top-0 left-0 right-0 w-full">
        <Image
          src="/images/common/doi-tac-bg.svg"
          alt="Background"
          width={1920}
          height={620}
          priority
          className="w-full h-auto"
          style={{
            ...backgroundStyle,
          }}
        />
      </div>
      <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 pt-12 sm:pt-8 md:pt-6 text-center">
        {' '}
        {/* Airlines Partners Section */}
        <div className="mb-10 sm:mb-12 md:mb-16">
          <h2
            className="text-white text-[16px] sm:text-[23px] font-bold mb-2 sm:mb-3"
            style={{
              fontFamily: 'Roboto',
              lineHeight: '120%',
              letterSpacing: '0%',
            }}
          >
            Đối tác hàng không
          </h2>
          <p
            className="text-white text-[12px] sm:text-[16px] font-semibold mb-6 sm:mb-8 md:mb-10 mx-auto max-w-[90%] md:max-w-[80%]"
            style={{
              fontFamily: 'Roboto',
              lineHeight: '120%',
              letterSpacing: '0%',
            }}
          >
            Chúng tôi hợp tác với nhiều hàng không trông nước và ngoài nước. Sẽ
            chắp cánh đưa bạn đến mọi địa điểm trên thế giới
          </p>

          <div className="overflow-hidden">
            <motion.div
              ref={containerRef}
              className="flex gap-6 items-center"
              animate={controls}
              style={{ width: 'max-content' }}
            >
              {[...airlineLogos, ...airlineLogos].map((logo, index) => (
                <Link
                  key={index}
                  href="/chi-tiet-hang-bay"
                  className="airline-logo flex-shrink-0 flex items-center justify-center"
                  style={{ height: '40px' }}
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    height={40}
                    width={120}
                    style={{
                      height: '40px',
                      width: 'auto',
                      objectFit: 'contain',
                    }}
                    className="h-[40px] w-auto"
                    unoptimized
                  />
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
        {/* Media Partners Section */}
        <div className="mb-10 sm:mb-12 md:mb-16">
          <h2
            className="text-black text-[16px] sm:text-[23px] font-bold mb-6 sm:mb-8 md:mb-10"
            style={{
              fontFamily: 'Roboto',
              lineHeight: '120%',
              letterSpacing: '0%',
            }}
          >
            Vietnam Tickets đã được nhắc đến trên
          </h2>
          <div className="mx-auto w-full max-w-[902px] h-auto sm:h-[96px] flex justify-center items-center gap-4 sm:gap-6 md:gap-8 flex-wrap py-2">
            {newsSources.map((source, index) => (
              <div key={index} className="media-source">
                {' '}
                <Image
                  src={source.src}
                  alt={source.alt}
                  width={150}
                  height={60}
                  style={{
                    width: 'auto',
                    height: 'auto',
                    maxHeight: '50px',
                    maxWidth: '120px',
                    objectFit: 'contain',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
        {/* Awards Section */}
        <div>
          <h2
            className="text-black text-[16px] sm:text-[23px] font-bold mb-6 sm:mb-8 md:mb-10"
            style={{
              fontFamily: 'Roboto',
              lineHeight: '120%',
              letterSpacing: '0%',
            }}
          >
            Thành tựu & giải thưởng
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
            <div className="award flex flex-col items-center text-center">
              {' '}
              <div className="mb-3 sm:mb-4">
                <Image
                  src="/images/awards/award-1.svg"
                  alt="Award 1"
                  width={51}
                  height={50}
                  style={{ width: 'auto', height: 'auto' }}
                />
              </div>
              <p
                className="text-center text-[12px] sm:text-[14px] font-semibold sm:font-normal"
                style={{
                  fontFamily: 'Roboto',
                  lineHeight: '120%',
                  letterSpacing: '0%',
                }}
              >
                Dịch vụ xuất sắc do người tiêu dùng bình chọn 2014 - 2023
              </p>
            </div>{' '}
            <div className="award flex flex-col items-center text-center">
              {' '}
              <div className="mb-3 sm:mb-4">
                <Image
                  src="/images/awards/award-2.svg"
                  alt="Award 2"
                  width={50}
                  height={50}
                  style={{ width: 'auto', height: 'auto' }}
                />
              </div>
              <p
                className="text-center text-[12px] sm:text-[14px] font-semibold sm:font-normal"
                style={{
                  fontFamily: 'Roboto',
                  lineHeight: '120%',
                  letterSpacing: '0%',
                }}
              >
                Thương hiệu việt năm 2020
              </p>
            </div>
            <div className="award flex flex-col items-center text-center">
              {' '}
              <div className="mb-3 sm:mb-4">
                <Image
                  src="/images/awards/award-3.svg"
                  alt="Award 3"
                  width={59}
                  height={49}
                  style={{ width: 'auto', height: 'auto' }}
                />
              </div>
              <p
                className="text-center text-[12px] sm:text-[14px] font-semibold sm:font-normal"
                style={{
                  fontFamily: 'Roboto',
                  lineHeight: '120%',
                  letterSpacing: '0%',
                }}
              >
                Công ty có khách đặt tour trực truyến nhiều nhất năm
              </p>
            </div>
            <div className="award flex flex-col items-center text-center">
              {' '}
              <div className="mb-3 sm:mb-4">
                <Image
                  src="/images/awards/award-4.svg"
                  alt="Award 4"
                  width={65}
                  height={41}
                  style={{ width: 'auto', height: 'auto' }}
                />
              </div>
              <p
                className="text-center text-[12px] sm:text-[14px] font-semibold sm:font-normal"
                style={{
                  fontFamily: 'Roboto',
                  lineHeight: '120%',
                  letterSpacing: '0%',
                }}
              >
                Doanh nghiệp uy tín phát triển thị vượng
              </p>
            </div>
            <div className="award flex flex-col items-center text-center">
              {' '}
              <div className="mb-3 sm:mb-4">
                <Image
                  src="/images/awards/award-5.svg"
                  alt="Award 5"
                  width={59}
                  height={49}
                  style={{ width: 'auto', height: 'auto' }}
                />
              </div>
              <p
                className="text-center text-[12px] sm:text-[14px] font-semibold sm:font-normal"
                style={{
                  fontFamily: 'Roboto',
                  lineHeight: '120%',
                  letterSpacing: '0%',
                }}
              >
                Top đại lý xuất sắt của các hãng hàng không
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
