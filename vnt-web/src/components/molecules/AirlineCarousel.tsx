'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

interface AirlineItem {
  src: string;
  alt: string;
}

interface AirlineCarouselProps {
  airlines?: AirlineItem[];
  linkHref?: string;
  autoplayDelay?: number;
  className?: string;
}

const defaultAirlines: AirlineItem[] = [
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
  { src: '/images/airlines/singapore-airlines.png', alt: 'Singapore Airlines' },
  { src: '/images/airlines/swiss.png', alt: 'Swiss Airlines' },
  { src: '/images/airlines/turkish-airlines.png', alt: 'Turkish Airlines' },
];

function AirlineCarousel({
  airlines = defaultAirlines,
  linkHref = '/chi-tiet-hang-bay',
  autoplayDelay = 3000,
  className = '',
}: AirlineCarouselProps) {
  // Duplicate airlines array to ensure seamless looping
  const duplicatedAirlines = [...airlines, ...airlines, ...airlines];

  return (
    <div className={`airline-carousel ${className}`}>
      {' '}
      {/* Mobile 2-Row Grid with Horizontal Scroll */}
      <div className="block md:hidden">
        <div className="overflow-x-auto scrollbar-hide pb-2 px-1">
          <div className="grid grid-rows-2 grid-flow-col gap-2 w-max">
            {airlines.map((airline, index) => (
              <Link
                key={`mobile-${airline.alt}-${index}`}
                href={linkHref}
                className="block hover:opacity-80 active:scale-95 transition-all duration-200"
              >
                <div className="bg-white rounded-[5px] flex items-center justify-center p-2 w-[120px] h-[40px] shadow-sm hover:shadow-md transition-shadow duration-200">
                  <Image
                    src={airline.src}
                    alt={airline.alt}
                    height={32}
                    width={100}
                    style={{
                      height: 'auto',
                      width: 'auto',
                      maxHeight: '32px',
                      maxWidth: '100px',
                      objectFit: 'contain',
                    }}
                    className="h-auto w-auto max-h-[32px] max-w-[100px]"
                    unoptimized
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      {/* Desktop Carousel */}
      <div className="hidden md:block">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={8}
          slidesPerView={6}
          slidesPerGroup={1}
          loop={true}
          centeredSlides={false}
          autoplay={{
            delay: autoplayDelay,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          speed={2000}
          allowTouchMove={false}
          breakpoints={{
            768: {
              slidesPerView: 4,
              slidesPerGroup: 1,
              spaceBetween: 8,
            },
            1024: {
              slidesPerView: 5,
              slidesPerGroup: 1,
              spaceBetween: 8,
            },
            1260: {
              slidesPerView: 6,
              slidesPerGroup: 1,
              spaceBetween: 8,
            },
          }}
          className="airline-swiper"
        >
          {duplicatedAirlines.map((airline, index) => (
            <SwiperSlide key={`${airline.alt}-${index}`}>
              <Link
                href={linkHref}
                className="block hover:opacity-80 transition-opacity duration-300"
              >
                <div className="bg-white rounded-[5px] flex items-center justify-center p-2 w-full h-[40px]">
                  <Image
                    src={airline.src}
                    alt={airline.alt}
                    height={32}
                    width={180}
                    style={{
                      height: 'auto',
                      width: 'auto',
                      maxHeight: '32px',
                      maxWidth: '180px',
                      objectFit: 'contain',
                    }}
                    className="h-auto w-auto max-h-[32px] max-w-[180px]"
                    unoptimized
                  />
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default AirlineCarousel;
