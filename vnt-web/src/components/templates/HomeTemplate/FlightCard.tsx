'use client';
import Image from 'next/image';

interface FlightCardProps {
  thumbnail: string;
  departure: string;
  destination: string;
  date: string;
  price: string;
}

const FlightCard = ({
  thumbnail,
  departure,
  destination,
  date,
  price,
}: FlightCardProps) => {
  return (
    <div className="w-full min-w-[240px] max-w-[320px] sm:w-[280px] sm:min-w-[280px] h-auto sm:h-[380px] rounded-[15px] overflow-hidden shadow-[0px_1px_4px_0px_rgba(0,0,0,0.25)]">
      {/* Card Image */}
      <div className="relative w-full h-[140px] sm:h-[180px]">
        <Image
          src={thumbnail}
          alt={`Flight to ${destination}`}
          width={380}
          height={180}
          className="w-full h-full object-cover"
          style={{ width: '100%', height: '100%' }}
        />
      </div>
      {/* Card Content */}
      <div className="px-3 sm:px-[15px] pt-3 sm:pt-[15px] pb-3 sm:pb-[15px] flex flex-col min-h-[180px] sm:h-[calc(380px-180px)]">
        {/* Time indicator moved from image to inside the card */}
        <div className="flex items-center mb-2 sm:mb-[10px]">
          <div className="bg-gray-100 h-5 sm:h-[23px] w-20 sm:w-[98px] rounded-[35px] flex items-center justify-center gap-1 sm:gap-[5px]">
            <Image
              src="/images/common/clock.svg"
              alt="Time"
              width={12}
              height={12}
              className="sm:w-[14px] sm:h-[14px]"
              style={{ width: 'auto', height: 'auto' }}
            />
            <span className="text-[10px] sm:text-[12px] font-medium">
              4 giờ trước
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-[10px] mb-2 sm:mb-[10px]">
          <span className="font-medium text-sm sm:text-[16px] truncate">
            {departure}
          </span>
          <Image
            src="/images/booking/airline-fly.svg"
            alt="Flight"
            width={16}
            height={16}
            className="sm:w-[18px] sm:h-[18px] flex-shrink-0"
            style={{ filter: 'brightness(0)', width: 'auto', height: 'auto' }}
          />
          <span className="font-medium text-sm sm:text-[16px] truncate">
            {destination}
          </span>
        </div>
        <div className="text-xs sm:text-[14px] text-gray-600 mb-2 sm:mb-[10px]">
          {date}
        </div>
        <div className="flex items-baseline justify-between mb-2 sm:mb-[10px]">
          <div className="flex items-baseline">
            <span className="text-gray-600 text-xs sm:text-[14px] mr-1 sm:mr-[5px]">
              Giá từ:
            </span>
            <span className="text-[#CC0228] text-base sm:text-[20px] font-semibold">
              {price}
            </span>
          </div>
          <span className="text-gray-600 text-xs sm:text-[14px]">
            một chiều
          </span>
        </div>
        <button
          className="mt-auto mb-0 w-full sm:w-[250px] py-2 rounded-[15px] border-[1.5px] border-[#FC790D] bg-[#FC790D] text-white transition-colors duration-300 hover:opacity-90 cursor-pointer text-sm sm:text-base font-semibold"
          style={{
            fontFamily: 'Roboto',
            fontWeight: 600,
            lineHeight: '100%',
            letterSpacing: '0%',
          }}
        >
          Đặt Vé Ngay
        </button>
      </div>
    </div>
  );
};

export default FlightCard;
