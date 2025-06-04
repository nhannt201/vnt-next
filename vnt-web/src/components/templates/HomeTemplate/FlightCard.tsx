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
    <div className="w-[280px] min-w-[280px] h-[380px] rounded-[15px] overflow-hidden shadow-[0px_1px_4px_0px_rgba(0,0,0,0.25)]">
      {' '}
      {/* Card Image */}
      <div className="relative w-full h-[180px]">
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
      <div className="px-[15px] pt-[15px] pb-[15px] flex flex-col h-[calc(375px-180px)]">
        {/* Time indicator moved from image to inside the card */}
        <div className="flex items-center mb-[10px]">
          <div className="bg-gray-100 h-[23px] w-[98px] rounded-[35px] flex items-center justify-center gap-[5px]">
            {' '}
            <Image
              src="/images/common/clock.svg"
              alt="Time"
              width={14}
              height={14}
              style={{ width: 'auto', height: 'auto' }}
            />
            <span className="text-[12px] font-medium">4 giờ trước</span>
          </div>
        </div>
        <div className="flex items-center gap-[10px] mb-[10px]">
          <span className="font-medium text-[16px]">{departure}</span>{' '}
          <Image
            src="/images/booking/airline-fly.svg"
            alt="Flight"
            width={18}
            height={18}
            style={{ filter: 'brightness(0)', width: 'auto', height: 'auto' }} // Make the SVG black
          />
          <span className="font-medium text-[16px]">{destination}</span>
        </div>
        <div className="text-[14px] text-gray-600 mb-[10px]">{date}</div>{' '}
        <div className="flex items-baseline justify-between mb-[10px]">
          <div className="flex items-baseline">
            <span className="text-gray-600 text-[14px] mr-[5px]">Giá từ:</span>
            <span className="text-[#CC0228] text-[20px] font-semibold">
              {price}
            </span>
          </div>
          <span className="text-gray-600 text-[14px]">một chiều</span>
        </div>{' '}
        <button
          className="mt-auto mb-0 w-[250px] py-2 rounded-[15px] border-[1.5px] border-[#FC790D] bg-[#FC790D] text-white transition-colors duration-300 hover:opacity-90 cursor-pointer"
          style={{
            fontFamily: 'Roboto',
            fontWeight: 600,
            fontSize: '16px',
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
