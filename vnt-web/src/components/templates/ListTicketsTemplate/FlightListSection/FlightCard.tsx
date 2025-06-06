import React from 'react';
import Image from 'next/image';

interface FlightCardProps {
  from: string;
  to: string;
  date: string;
  price: string;
}

const FlightCard: React.FC<FlightCardProps> = ({ from, to, date, price }) => {
  return (
    <div className="bg-white rounded-[10px] shadow-[0px_2px_5px_0px_#0577CA26] w-full max-w-[305px] h-[159px] overflow-hidden relative">
      <div className="flex h-full">
        {' '}
        {/* Left column with thumbnail */}
        <div className="relative p-[10px]">
          <Image
            src="/images/thumbnails/thumb-green.png"
            alt="Flight thumbnail"
            width={160}
            height={84}
            className="object-cover rounded-[5px]"
            style={{ height: '84px' }}
            priority
          />
        </div>
        {/* Right column with flight details */}
        <div className="flex flex-col w-full p-[10px] pl-0">
          {/* Top row - Flight info */}
          <div>
            <div className="flex items-center">
              <span className="text-[#00314D] font-semibold text-[18px]">
                {from}
              </span>
              <Image
                src="/images/common/vector-go-plane.svg"
                alt="Arrow"
                width={25}
                height={9}
                className="ml-2"
              />
            </div>
            <div className="mt-1">
              <span className="text-[#00314D] font-semibold text-[18px]">
                {to}
              </span>
            </div>
            <p className="text-black text-[14px] font-normal mt-1">{date}</p>
          </div>
        </div>
      </div>

      {/* Bottom row - Price info (full width) */}
      <div className="absolute bottom-0 left-0 right-0 px-[10px] pb-[10px]">
        <div className="h-[1px] bg-gray-200 mb-2"></div>
        <div className="flex items-center justify-between">
          {' '}
          <div className="flex items-center">
            <span className="text-[#929292] text-[14px] font-medium mr-1">
              Chỉ từ:
            </span>
            <span className="text-[#CC0228] text-[18px] font-semibold">
              {price}
            </span>
          </div>
          <a href="#" className="text-blue-500 text-[14px] flex items-center">
            Xem thêm
            <span className="ml-1">›</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default FlightCard;
