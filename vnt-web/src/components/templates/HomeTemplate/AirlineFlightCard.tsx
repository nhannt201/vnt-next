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
  date = 'T2, thg 10 - T5, thg 10',
  tripType = 'Một chiều',
}: AirlineFlightCardProps) => {
  return (
    <div className="w-full max-w-[262px] h-[280px] md:h-[300px] lg:h-[320px] bg-white rounded-[8px] md:rounded-[10px] overflow-hidden shadow-[0px_2px_4px_0px_rgba(0,0,0,0.1)] hover:shadow-[0px_4px_8px_0px_rgba(0,0,0,0.15)] transition-shadow duration-200 mx-auto">
      {' '}
      {/* Card Image */}
      <div className="relative w-full h-[120px] md:h-[140px] lg:h-[152px]">
        <Image
          src={thumbnail}
          alt={`Flight to ${to}`}
          width={262}
          height={152}
          unoptimized
          className="w-full h-full object-cover"
          // style={{ width: '100%', height: 'auto' }}
        />
      </div>
      {/* Card Content */}
      <div className="px-3 md:px-[15px] py-2 md:py-[12px] flex flex-col h-[calc(100%-120px)] md:h-[calc(100%-140px)] lg:h-[calc(100%-152px)]">
        {/* Airline Info */}
        <div className="flex items-center mb-2 md:mb-3">
          <div className="w-[28px] h-[28px] md:w-[36px] md:h-[36px] mr-2 md:mr-3 relative flex-shrink-0">
            <Image
              src={airlineLogo}
              alt={airlineName}
              width={36}
              height={36}
              unoptimized
              className="object-contain"
            />
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <span className="font-medium text-sm md:text-base truncate">
              {airlineName}
            </span>
            <span className="text-gray-500 text-xs md:text-sm">{tripType}</span>
          </div>
        </div>{' '}
        {/* Route Info with arrow image */}{' '}
        <div className="flex items-center mb-2 md:mb-2">
          <span className="font-medium text-xs md:text-[14px] truncate flex-shrink-0">
            {from}
          </span>{' '}
          <div className="flex-shrink-0 mx-1 md:mx-2">
            <Image
              src="/images/common/vector-go-plane.svg"
              alt="to"
              width={18}
              height={7}
              className="w-[16px] md:w-[22px] h-auto"
              unoptimized
            />
          </div>
          <span className="font-medium text-xs md:text-[14px] truncate flex-shrink-0">
            {to}
          </span>
        </div>
        {/* Date Info */}{' '}
        <div className="text-xs md:text-[12px] text-gray-500 mb-2 md:mb-3 leading-tight">
          {date}
        </div>
        {/* Price Info */}{' '}
        <div className="mt-auto">
          <div className="flex flex-col">
            {/* Price Row */}{' '}
            <div className="flex justify-between items-center gap-2">
              <div className="flex items-center gap-1 flex-shrink-0">
                <span className="text-gray-600 text-xs md:text-[14px]">
                  Chỉ từ:
                </span>
                <span
                  className="text-black text-xs md:text-[14px] font-bold"
                  style={{
                    fontFamily: 'Roboto',
                    lineHeight: '18px',
                  }}
                >
                  {price}
                </span>
              </div>
              {/* CTA Button */}{' '}
              <Link href="/chi-tiet-ve-may-bay" passHref>
                <div className="text-[#1D4DE1] font-medium text-xs md:text-[14px] flex items-center hover:text-[#1a3db8] transition-colors duration-200 flex-shrink-0">
                  Xem thêm
                  <svg
                    className="ml-1 md:ml-2 w-3 h-3 md:w-4 md:h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9 18L15 12L9 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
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
