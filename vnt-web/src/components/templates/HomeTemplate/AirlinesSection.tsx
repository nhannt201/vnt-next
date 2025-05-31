'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ChevronRight, ChevronLeft } from 'lucide-react';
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
  const [cardStartIndex, setCardStartIndex] = useState(0);
  
  // Reset card index when airline changes
  const handleAirlineChange = (airlineId: string) => {
    setActiveAirline(airlineId);
    setCardStartIndex(0); // Reset to show first cards when switching airlines
  };
  
  // Define the airline options
  const airlines = [
    { id: 'vietjet', name: 'VietJet Air', icon: '/images/airlines-icons/vietjet.svg' },
    { id: 'vietnam', name: 'Vietnam Airlines', icon: '/images/airlines/vietnam-airlines.png' },
    { id: 'qatar', name: 'Qatar Airways', icon: '/images/airlines/qatar-airways.png' },
    { id: 'eva', name: 'Eva Airways', icon: '/images/airlines/eva-airways.png' },
    { id: 'korean', name: 'Korean Air', icon: '/images/airlines/korean-air.png' },
    { id: 'cathay', name: 'Cathay Pacific Airways', icon: '/images/airlines/cathay-pacific.png' },
    { id: 'starlux', name: 'Starlux Airlines', icon: '/images/airlines/starlux-airlines.png' },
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
        airlineLogo: '/images/airlines/eva-airways.png',
        from: 'TP Hồ Chí Minh',
        to: 'Tokyo',
        price: '4,190,000đ',
        date: 'T2, thg 10 - T5, thg 10',
      },
      {
        id: 'eva-2',
        thumbnail: '/images/thumbnails/chuyen-bay-seoul.png',
        airlineName: 'Eva Airways',
        airlineLogo: '/images/airlines/eva-airways.png',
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
  
  return (    <div className="w-full pb-[95px] bg-white">
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto">
        <div className="w-full rounded-[15px] p-[30px]" style={{ background: 'linear-gradient(180deg, #E6F4FF 0%, #E1EEFB 100%)' }}>
        {/* Section Title */}
        <h2 
          className="text-[23px] font-bold mb-[20px] text-[#1D4DE1]"
          style={{ 
            fontFamily: 'Roboto',
            fontWeight: 700,
            fontSize: '23px',
            lineHeight: '16.82px',
            letterSpacing: '0%'
          }}
        >
          ĐỐI TÁC HÃNG HÀNG KHÔNG CỦA CHÚNG TÔI
        </h2>

        {/* Airline selector buttons */}
        <div className="flex flex-wrap gap-[10px] mb-[25px]">          {airlines.map((airline) => (            <button
              key={airline.id}
              onClick={() => handleAirlineChange(airline.id)}
              className={`
                flex items-center justify-center h-[37px] rounded-[50px]
                transition-colors duration-300 shadow-[0px_2px_4px_0px_#1D4DE11A]
                whitespace-nowrap px-4
                ${activeAirline === airline.id 
                  ? 'bg-[#1D4DE1] text-white' 
                  : 'bg-white text-[#00314D]'
                }
              `}
              style={{ 
                fontFamily: 'Roboto',
                fontWeight: activeAirline === airline.id ? 500 : 400,
                fontSize: '16px',
                lineHeight: '16.82px',
                letterSpacing: '0%'
              }}
            >
              {airline.name}
            </button>
          ))}
        </div>        {/* Cards and Mini Banner section */}
        <div className="relative">          {/* Navigation arrows - Left (hidden now that we have blue arrows on cards) */}<div className="grid grid-cols-4 gap-[25px]">            {/* Flight cards - show 3 cards starting from cardStartIndex */}
            {flightCards[activeAirline]?.slice(cardStartIndex, cardStartIndex + 3).map((card, index) => (
              <div key={card.id} className="col-span-1 relative">
                <AirlineFlightCard 
                  thumbnail={card.thumbnail}
                  airlineName={card.airlineName}
                  airlineLogo={card.airlineLogo}
                  from={card.from}
                  to={card.to}
                  price={card.price}
                  date={card.date}
                />                  {/* Back navigation arrow on the first card - only shown when we can navigate back */}
                {index === 0 && cardStartIndex > 0 && (
                  <button
                    className="absolute w-[35px] h-[35px] top-[151px] left-[-17.5px] bg-[#3264FF] rounded-[5px] flex items-center justify-center z-50"
                    style={{ 
                      boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.15)"
                    }}
                    onClick={() => {
                      setCardStartIndex(Math.max(0, cardStartIndex - 1));
                    }}
                  >
                    <ChevronLeft size={20} color="#FFFFFF" />
                  </button>
                )}

                {/* "See more" button on the third card - only shown when we can navigate forward */}
                {index === 2 && cardStartIndex + 3 < flightCards[activeAirline].length && (
                  <button
                    className="absolute w-[35px] h-[35px] top-[151px] right-[-17.5px] bg-[#3264FF] rounded-[5px] flex items-center justify-center z-50"
                    style={{ 
                      boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.15)"
                    }}
                    onClick={() => {
                      setCardStartIndex(Math.min(flightCards[activeAirline].length - 3, cardStartIndex + 1));
                    }}
                  >
                    <ChevronRight size={20} color="#FFFFFF" />
                  </button>
                )}
              </div>
            ))}
              {/* Mini Banner - always in the fourth column */}
            <div className="relative w-[262px] h-[320px] col-span-1">
              <Image 
                src="/images/banner/mini-banner-evaair.png"
                alt="EVA Air Special Offer"
                width={262}
                height={320}
                className="w-full h-full object-cover rounded-[10px]"
              />              {/* Gradient overlay */}
              <div 
                className="absolute w-full h-[149px] top-[171px]"
                style={{ 
                  background: 'linear-gradient(360deg, #000000 0%, rgba(0, 0, 0, 0) 100%)'
                }}
              ></div>
                {/* Overlay content */}
              <div className="absolute bottom-0 left-0 right-0 flex flex-col items-start">                {/* Banner text */}
                <div 
                  className="text-white mb-[15px] px-[15px] w-full"
                  style={{ 
                    fontFamily: 'Roboto',
                    fontWeight: 600,
                    fontSize: '16px',
                    lineHeight: '23px',
                    letterSpacing: '0%',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                >
                  Kinh nghiệm săn vé máy bay giá rẻ với nhiều tiện ích hấp...
                </div>
                
                {/* Banner button */}
                <button 
                  className="w-[calc(100%-30px)] h-[35px] bg-[#3264FF] text-white rounded-[5px] font-semibold mx-[15px] mb-[15px] flex items-center justify-center"
                  style={{ 
                    fontFamily: 'Roboto',
                    fontWeight: 600,
                    fontSize: '16px',
                    lineHeight: '25px',
                    letterSpacing: '0%'
                  }}
                >
                  Xem Ngay
                </button>
              </div>
            </div>
          </div>          {/* Navigation arrows - Right (hidden now that we have blue arrows on cards) */}
        </div>
        </div>
      </div>
    </div>
  );
};

export default AirlinesSection;
