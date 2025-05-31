'use client';
import Image from 'next/image';
import Link from 'next/link';

interface AirlineFlightCardProps {
  thumbnail: string;
  airlineName: string;
  airlineLogo: string; 
  from: string;
  to: string;
  price: string;
  date?: string;
  tripType?: string;
}

const AirlineFlightCard = ({ 
  thumbnail, 
  airlineName, 
  airlineLogo,
  from, 
  to, 
  price, 
  date = "T2, thg 10 - T5, thg 10",
  tripType = "Một chiều"
}: AirlineFlightCardProps) => {  return (
    <div className="w-[262px] h-[320px] bg-white rounded-[10px] overflow-hidden shadow-[0px_2px_4px_0px_rgba(0,0,0,0.1)]">
      {/* Card Image */}
      <div className="relative w-full h-[152px]">
        <Image
          src={thumbnail}
          alt={`Flight to ${to}`}
          width={262}
          height={152}
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Card Content */}
      <div className="px-[15px] py-[12px] flex flex-col h-[calc(320px-152px)]">
        {/* Airline Info */}
        <div className="flex items-center mb-3">
          <div className="w-[36px] h-[36px] mr-3 relative">
            <Image 
              src={airlineLogo}
              alt={airlineName}
              width={36}
              height={36}
              className="object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-base">{airlineName}</span>
            <span className="text-gray-500 text-sm">{tripType}</span>
          </div>
        </div>
          {/* Route Info with arrow image */}
        <div className="flex items-center mb-2">
          <span className="font-medium text-[14px]">{from}</span>
          <div className="flex-shrink-0 mx-2">
            <Image 
              src="/images/common/vector-go-plane.svg"
              alt="to"
              width={22}
              height={7}
            />
          </div>
          <span className="font-medium text-[14px]">{to}</span>
        </div>
        
        {/* Date Info */}
        <div className="text-[12px] text-gray-500 mb-3">
          {date}
        </div>          {/* Price Info */}        <div className="mt-auto">
          <div className="flex flex-col">
            {/* Price Row */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <span className="text-gray-600 text-[14px]">Chỉ từ:</span>
                <span className="text-black text-[14px] font-bold" style={{ 
                  fontFamily: 'Roboto',
                  lineHeight: '18px',
                }}>
                  {price}
                </span>
              </div>
              
              {/* CTA Button */}
              <Link href="#" passHref>
                <div className="text-[#1D4DE1] font-medium text-[14px] flex items-center">
                  Xem thêm
                  <svg className="ml-2" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 18L15 12L9 6" stroke="#1D4DE1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AirlineFlightCard;
