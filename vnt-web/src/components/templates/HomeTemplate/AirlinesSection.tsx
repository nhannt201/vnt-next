'use client';
import { useState, useRef } from 'react';
import Image from 'next/image';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import AirlineFlightCard from './AirlineFlightCard';

interface AirlineCard {
  id: string;
  thumbnail: string;
  airlineName: string;
  airlineLogo: string;
  from: string;
  to: string;
  price: string;
  date?: string;
}

const AirlinesSection = () => {
  const [activeAirline, setActiveAirline] = useState('vietjet');
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const swiperRef = useRef<SwiperType | null>(null);
  // Reset swiper when airline changes
  const handleAirlineChange = (airlineId: string) => {
    setActiveAirline(airlineId);
    // Reset swiper to first slide when switching airlines
    if (swiperRef.current) {
      swiperRef.current.slideTo(0);
    }
  };

  // Define the airline options
  const airlines = [
    {
      id: 'vietjet',
      name: 'VietJet Air',
      icon: '/images/airlines-icons/vietjet.svg',
    },
    {
      id: 'vietnam',
      name: 'Vietnam Airlines',
      icon: '/images/airlines/vietnam-airlines.png',
    },
    {
      id: 'qatar',
      name: 'Qatar Airways',
      icon: '/images/airlines/qatar-airways.png',
    },
    {
      id: 'eva',
      name: 'Eva Airways',
      icon: '/images/airlines-icons/eva.svg',
    },
    {
      id: 'korean',
      name: 'Korean Air',
      icon: '/images/airlines/korean-air.png',
    },
    {
      id: 'cathay',
      name: 'Cathay Pacific Airways',
      icon: '/images/airlines/cathay-pacific.png',
    },
    {
      id: 'starlux',
      name: 'Starlux Airlines',
      icon: '/images/airlines/starlux-airlines.png',
    },
  ];

  // Define the flight cards for each airline
  const flightCards: Record<string, AirlineCard[]> = {
    vietjet: [
      {
        id: 'vj-1',
        thumbnail: '/images/thumbnails/chuyen-bay-seoul.png',
        airlineName: 'Vietjet Air',
        airlineLogo: '/images/airlines-icons/vietjet.svg',
        from: 'TP Hồ Chí Minh',
        to: 'Seoul',
        price: '2,847,000đ',
        date: 'T2, thg 10 - T5, thg 10',
      },
      {
        id: 'vj-2',
        thumbnail: '/images/thumbnails/chuyen-bai-dai-bac.png',
        airlineName: 'Vietjet Air',
        airlineLogo: '/images/airlines-icons/vietjet.svg',
        from: 'TP Hồ Chí Minh',
        to: 'Đài Bắc',
        price: '1,890,000đ',
        date: 'T2, thg 10 - T5, thg 10',
      },
      {
        id: 'vj-3',
        thumbnail: '/images/thumbnails/chuyen-bay-tokyo.png',
        airlineName: 'Vietjet Air',
        airlineLogo: '/images/airlines-icons/vietjet.svg',
        from: 'TP Hồ Chí Minh',
        to: 'Tokyo',
        price: '4,190,000đ',
        date: 'T2, thg 10 - T5, thg 10',
      },
      {
        id: 'vj-4',
        thumbnail: '/images/thumbnails/chuyen-bay-1.png',
        airlineName: 'Vietjet Air',
        airlineLogo: '/images/airlines-icons/vietjet.svg',
        from: 'TP Hồ Chí Minh',
        to: 'Bangkok',
        price: '1,750,000đ',
        date: 'T3, thg 10 - T6, thg 10',
      },
      {
        id: 'vj-5',
        thumbnail: '/images/thumbnails/chuyen-bay-2.png',
        airlineName: 'Vietjet Air',
        airlineLogo: '/images/airlines-icons/vietjet.svg',
        from: 'TP Hồ Chí Minh',
        to: 'Singapore',
        price: '1,950,000đ',
        date: 'T4, thg 10 - T7, thg 10',
      },
      {
        id: 'vj-6',
        thumbnail: '/images/thumbnails/chuyen-bay-3.png',
        airlineName: 'Vietjet Air',
        airlineLogo: '/images/airlines-icons/vietjet.svg',
        from: 'TP Hồ Chí Minh',
        to: 'Hong Kong',
        price: '2,320,000đ',
        date: 'T5, thg 10 - CN, thg 10',
      },
    ],
    vietnam: [
      {
        id: 'vn-1',
        thumbnail: '/images/thumbnails/chuyen-bay-tokyo.png',
        airlineName: 'Vietnam Airlines',
        airlineLogo: '/images/airlines/vietnam-airlines.png',
        from: 'TP Hồ Chí Minh',
        to: 'Tokyo',
        price: '4,490,000đ',
        date: 'T2, thg 10 - T5, thg 10',
      },
      {
        id: 'vn-2',
        thumbnail: '/images/thumbnails/chuyen-bai-dai-bac.png',
        airlineName: 'Vietnam Airlines',
        airlineLogo: '/images/airlines/vietnam-airlines.png',
        from: 'TP Hồ Chí Minh',
        to: 'Đài Bắc',
        price: '2,350,000đ',
        date: 'T2, thg 10 - T5, thg 10',
      },
      {
        id: 'vn-3',
        thumbnail: '/images/thumbnails/chuyen-bay-seoul.png',
        airlineName: 'Vietnam Airlines',
        airlineLogo: '/images/airlines/vietnam-airlines.png',
        from: 'TP Hồ Chí Minh',
        to: 'Seoul',
        price: '3,290,000đ',
        date: 'T2, thg 10 - T5, thg 10',
      },
    ],
    qatar: [
      {
        id: 'qa-1',
        thumbnail: '/images/thumbnails/chuyen-bay-tokyo.png',
        airlineName: 'Qatar Airways',
        airlineLogo: '/images/airlines/qatar-airways.png',
        from: 'TP Hồ Chí Minh',
        to: 'Tokyo',
        price: '4,790,000đ',
        date: 'T2, thg 10 - T5, thg 10',
      },
      {
        id: 'qa-2',
        thumbnail: '/images/thumbnails/chuyen-bai-dai-bac.png',
        airlineName: 'Qatar Airways',
        airlineLogo: '/images/airlines/qatar-airways.png',
        from: 'TP Hồ Chí Minh',
        to: 'Đài Bắc',
        price: '2,550,000đ',
        date: 'T2, thg 10 - T5, thg 10',
      },
    ],
    eva: [
      {
        id: 'eva-1',
        thumbnail: '/images/thumbnails/chuyen-bay-tokyo.png',
        airlineName: 'Eva Airways',
        airlineLogo: '/images/airlines-icons/eva.svg',
        from: 'TP Hồ Chí Minh',
        to: 'Tokyo',
        price: '4,190,000đ',
        date: 'T2, thg 10 - T5, thg 10',
      },
      {
        id: 'eva-2',
        thumbnail: '/images/thumbnails/chuyen-bay-seoul.png',
        airlineName: 'Eva Airways',
        airlineLogo: '/images/airlines-icons/eva.svg',
        from: 'TP Hồ Chí Minh',
        to: 'Seoul',
        price: '3,490,000đ',
        date: 'T2, thg 10 - T5, thg 10',
      },
    ],
    korean: [
      {
        id: 'kr-1',
        thumbnail: '/images/thumbnails/chuyen-bay-seoul.png',
        airlineName: 'Korean Air',
        airlineLogo: '/images/airlines/korean-air.png',
        from: 'TP Hồ Chí Minh',
        to: 'Seoul',
        price: '3,190,000đ',
        date: 'T2, thg 10 - T5, thg 10',
      },
    ],
    cathay: [
      {
        id: 'ca-1',
        thumbnail: '/images/thumbnails/chuyen-bai-dai-bac.png',
        airlineName: 'Cathay Pacific',
        airlineLogo: '/images/airlines/cathay-pacific.png',
        from: 'TP Hồ Chí Minh',
        to: 'Đài Bắc',
        price: '2,390,000đ',
        date: 'T2, thg 10 - T5, thg 10',
      },
    ],
    starlux: [
      {
        id: 'st-1',
        thumbnail: '/images/thumbnails/chuyen-bai-dai-bac.png',
        airlineName: 'Starlux Airlines',
        airlineLogo: '/images/airlines/starlux-airlines.png',
        from: 'TP Hồ Chí Minh',
        to: 'Đài Bắc',
        price: '2,290,000đ',
        date: 'T2, thg 10 - T5, thg 10',
      },
    ],
  };

  // Check if current airline has enough cards to scroll (more than 3 cards)
  const currentAirlineCards = flightCards[activeAirline] || [];
  const needsNavigation = currentAirlineCards.length > 3;

  return (
    <div className="w-full pb-[60px] md:pb-[95px] bg-white">
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto">
        <div
          className="w-full rounded-[10px] md:rounded-[15px] p-[15px] md:p-[30px]"
          style={{
            background: 'linear-gradient(180deg, #E6F4FF 0%, #E1EEFB 100%)',
          }}
        >
          {/* Section Title */}
          <h2
            className="text-[18px] md:text-[23px] font-bold mb-[15px] md:mb-[20px] text-[#1D4DE1]"
            style={{
              fontFamily: 'Roboto',
              fontWeight: 700,
              lineHeight: '1.2',
              letterSpacing: '0%',
            }}
          >
            ĐỐI TÁC HÃNG HÀNG KHÔNG CỦA CHÚNG TÔI
          </h2>{' '}
          {/* Airline selector buttons */}
          <div className="flex flex-wrap gap-[8px] md:gap-[10px] mb-[20px] md:mb-[25px]">
            {airlines.map((airline) => (
              <button
                key={airline.id}
                onClick={() => handleAirlineChange(airline.id)}
                className={`
                flex items-center justify-center h-[32px] md:h-[37px] rounded-[50px]
                transition-colors duration-300 shadow-[0px_2px_4px_0px_#1D4DE11A]
                whitespace-nowrap px-3 md:px-4 text-sm md:text-base cursor-pointer
                ${
                  activeAirline === airline.id
                    ? 'bg-[#1D4DE1] text-white'
                    : 'bg-white text-[#00314D]'
                }
              `}
                style={{
                  fontFamily: 'Roboto',
                  fontWeight: activeAirline === airline.id ? 500 : 400,
                  letterSpacing: '0%',
                }}
              >
                {airline.name}
              </button>
            ))}
          </div>{' '}
          {/* Cards and Mini Banner section */}
          <div className="relative">
            {/* Mobile and Tablet horizontal scroll layout */}
            <div className="lg:hidden">
              <div className="flex gap-[15px] md:gap-[20px] overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4">
                {flightCards[activeAirline]?.map((card) => (
                  <div
                    key={card.id}
                    className="flex-shrink-0 w-[270px] md:w-[280px]"
                  >
                    <AirlineFlightCard
                      thumbnail={card.thumbnail}
                      airlineName={card.airlineName}
                      airlineLogo={card.airlineLogo}
                      from={card.from}
                      to={card.to}
                      price={card.price}
                      date={card.date}
                    />
                  </div>
                ))}
              </div>
            </div>{' '}
            {/* Desktop swiper layout */}
            <div className="hidden lg:block">
              <div className="grid grid-cols-4 gap-[25px]">
                {/* Flight cards with Swiper */}
                <div className="col-span-3 relative">
                  {' '}
                  <Swiper
                    modules={[Navigation]}
                    spaceBetween={25}
                    slidesPerView={3}
                    navigation={{
                      prevEl: '.swiper-button-prev-custom',
                      nextEl: '.swiper-button-next-custom',
                    }}
                    onSwiper={(swiper) => {
                      swiperRef.current = swiper;
                      // Check initial state
                      setIsBeginning(swiper.isBeginning);
                      setIsEnd(swiper.isEnd);
                    }}
                    onSlideChange={(swiper) => {
                      setIsBeginning(swiper.isBeginning);
                      setIsEnd(swiper.isEnd);
                    }}
                    className="h-[320px]"
                  >
                    {flightCards[activeAirline]?.map((card) => (
                      <SwiperSlide key={card.id}>
                        <AirlineFlightCard
                          thumbnail={card.thumbnail}
                          airlineName={card.airlineName}
                          airlineLogo={card.airlineLogo}
                          from={card.from}
                          to={card.to}
                          price={card.price}
                          date={card.date}
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>{' '}
                  {/* Custom Navigation Arrows - show only when there are more than 3 cards */}
                  <button
                    className={`swiper-button-prev-custom absolute w-[35px] h-[35px] top-[151px] left-[-17.5px] bg-[#3264FF] rounded-[5px] flex items-center justify-center z-50 transition-all duration-300 ease-in-out hover:bg-[#2555e8] hover:scale-105 ${
                      !needsNavigation || isBeginning
                        ? 'opacity-0 pointer-events-none'
                        : 'opacity-100 cursor-pointer'
                    }`}
                    style={{
                      boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.15)',
                    }}
                  >
                    <ChevronLeft size={20} color="#FFFFFF" />
                  </button>
                  <button
                    className={`swiper-button-next-custom absolute w-[35px] h-[35px] top-[151px] right-[-17.5px] bg-[#3264FF] rounded-[5px] flex items-center justify-center z-50 transition-all duration-300 ease-in-out hover:bg-[#2555e8] hover:scale-105 ${
                      !needsNavigation || isEnd
                        ? 'opacity-0 pointer-events-none'
                        : 'opacity-100 cursor-pointer'
                    }`}
                    style={{
                      boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.15)',
                    }}
                  >
                    <ChevronRight size={20} color="#FFFFFF" />
                  </button>
                </div>
                {/* Mini Banner - only on desktop */}
                <div className="relative w-full h-[320px] col-span-1">
                  <Image
                    src="/images/banner/mini-banner-evaair.png"
                    alt="EVA Air Special Offer"
                    fill
                    className="object-cover rounded-[10px]"
                    sizes="(min-width: 1024px) 100vw, 100vw"
                    style={{ objectFit: 'cover' }}
                  />

                  {/* Gradient overlay */}
                  <div
                    className="absolute w-full h-[149px] bottom-0"
                    style={{
                      background:
                        'linear-gradient(360deg, #000000 0%, rgba(0, 0, 0, 0) 100%)',
                    }}
                  ></div>

                  {/* Overlay content */}
                  <div className="absolute bottom-0 left-0 right-0 flex flex-col items-start">
                    {/* Banner text */}
                    <div
                      className="text-white mb-[15px] px-[15px] w-full text-base"
                      style={{
                        fontFamily: 'Roboto',
                        fontWeight: 600,
                        lineHeight: '1.4',
                        letterSpacing: '0%',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      Kinh nghiệm săn vé máy bay giá rẻ với nhiều tiện ích
                      hấp...
                    </div>

                    {/* Banner button */}
                    <button
                      className="w-[calc(100%-30px)] h-[35px] bg-[#3264FF] text-white rounded-[5px] font-semibold mx-[15px] mb-[15px] flex items-center justify-center text-base cursor-pointer"
                      style={{
                        fontFamily: 'Roboto',
                        fontWeight: 600,
                        lineHeight: '1.2',
                        letterSpacing: '0%',
                      }}
                    >
                      Xem Ngay
                    </button>
                  </div>
                </div>
              </div>
            </div>{' '}
            {/* Mobile and Tablet Banner - shown below cards with better proportions */}
            <div className="lg:hidden mt-[20px]">
              <div className="relative w-full h-[240px] sm:h-[280px] md:h-[320px]">
                <Image
                  src="/images/banner/mini-banner-evaair.png"
                  alt="EVA Air Special Offer"
                  fill
                  className="object-cover rounded-[8px] md:rounded-[10px]"
                  sizes="100vw"
                  style={{ objectFit: 'cover' }}
                  unoptimized
                />
                {/* Gradient overlay */}
                <div
                  className="absolute w-full h-[120px] sm:h-[140px] md:h-[160px] bottom-0"
                  style={{
                    background:
                      'linear-gradient(360deg, #000000 0%, rgba(0, 0, 0, 0) 100%)',
                  }}
                ></div>
                {/* Overlay content */}
                <div className="absolute bottom-0 left-0 right-0 flex flex-col items-start">
                  {/* Banner text */}
                  <div
                    className="text-white mb-[8px] sm:mb-[10px] md:mb-[12px] px-[12px] md:px-[15px] w-full text-sm md:text-base"
                    style={{
                      fontFamily: 'Roboto',
                      fontWeight: 600,
                      lineHeight: '1.4',
                      letterSpacing: '0%',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    Kinh nghiệm săn vé máy bay giá rẻ với nhiều tiện ích hấp...
                  </div>

                  {/* Banner button */}
                  <button
                    className="w-[calc(100%-24px)] md:w-[calc(100%-30px)] h-[30px] md:h-[35px] bg-[#3264FF] text-white rounded-[5px] font-semibold mx-[12px] md:mx-[15px] mb-[12px] md:mb-[15px] flex items-center justify-center text-sm md:text-base cursor-pointer"
                    style={{
                      fontFamily: 'Roboto',
                      fontWeight: 600,
                      lineHeight: '1.2',
                      letterSpacing: '0%',
                    }}
                  >
                    Xem Ngay
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AirlinesSection;
