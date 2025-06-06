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
    <>
      {/* Mobile vertical layout (< 768px) */}
      <div className="md:hidden bg-white rounded-[10px] shadow-[0px_2px_5px_0px_#0577CA26] w-full overflow-hidden">
        <div className="p-3">
          {/* Image section - taller for better visibility */}
          <div className="relative w-full h-[140px] mb-3 flex-shrink-0">
            <Image
              src="/images/thumbnails/thumb-green.png"
              alt="Flight thumbnail"
              fill
              className="object-cover rounded-[5px]"
              priority
            />
          </div>

          {/* Flight details section - left aligned */}
          <div className="space-y-2 mb-3 min-h-[50px] flex flex-col justify-center">
            <div className="flex items-center justify-start">
              <span className="text-[#00314D] font-semibold text-[14px] text-left">
                {from}
              </span>
              <Image
                src="/images/common/vector-go-plane.svg"
                alt="Arrow"
                width={16}
                height={5}
                className="mx-2 flex-shrink-0"
              />
              <span className="text-[#00314D] font-semibold text-[14px] text-left">
                {to}
              </span>
            </div>
            <p className="text-black text-[12px] font-normal text-left">
              {date}
            </p>
          </div>

          {/* Price section */}
          <div className="border-t border-gray-200 pt-2">
            <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-2 xs:gap-0">
              <div className="flex items-center">
                <span className="text-[#929292] text-[11px] font-medium mr-1">
                  Chỉ từ:
                </span>
                <span className="text-[#CC0228] text-[14px] font-semibold">
                  {price}
                </span>
              </div>
              <a
                href="#"
                className="text-blue-500 text-[11px] flex items-center hover:underline self-end xs:self-auto"
              >
                Xem thêm
                <span className="ml-1">›</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Tablet horizontal layout (768px - 1199px) */}
      <div className="hidden md:block xl:hidden bg-white rounded-[10px] shadow-[0px_2px_5px_0px_#0577CA26] h-[140px] w-full overflow-hidden relative">
        <div className="flex h-full">
          {/* Left column with thumbnail */}
          <div className="p-[8px]">
            <Image
              src="/images/thumbnails/thumb-green.png"
              alt="Flight thumbnail"
              width={100}
              height={80}
              className="object-cover rounded-[5px]"
              priority
            />
          </div>
          {/* Right column with flight details */}
          <div className="flex flex-col flex-1 p-[8px] pl-0">
            {/* Flight info */}
            <div className="flex items-center mb-1">
              <span className="text-[#00314D] font-semibold text-[16px]">
                {from}
              </span>
              <Image
                src="/images/common/vector-go-plane.svg"
                alt="Arrow"
                width={20}
                height={7}
                className="ml-2"
              />
            </div>
            <div className="mb-1">
              <span className="text-[#00314D] font-semibold text-[16px]">
                {to}
              </span>
            </div>
            <p className="text-black text-[13px] font-normal">{date}</p>
          </div>
        </div>

        {/* Bottom row - Price info (absolute positioned) */}
        <div className="absolute bottom-0 left-0 right-0 px-[8px] pb-[8px]">
          <div className="h-[1px] bg-gray-200 mb-2"></div>
          <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-1 xs:gap-0">
            <div className="flex items-center">
              <span className="text-[#929292] text-[13px] font-medium mr-1">
                Chỉ từ:
              </span>
              <span className="text-[#CC0228] text-[16px] font-semibold">
                {price}
              </span>
            </div>
            <a
              href="#"
              className="text-blue-500 text-[13px] flex items-center hover:underline self-end xs:self-auto"
            >
              Xem thêm
              <span className="ml-1">›</span>
            </a>
          </div>
        </div>
      </div>

      {/* Desktop horizontal layout (≥1200px) - completely restored to original */}
      <div className="hidden xl:block bg-white rounded-[10px] shadow-[0px_2px_5px_0px_#0577CA26] h-[159px] w-full max-w-[305px] overflow-hidden relative">
        <div className="flex h-full">
          {/* Left column with thumbnail */}
          <div className="p-[10px]">
            <Image
              src="/images/thumbnails/thumb-green.png"
              alt="Flight thumbnail"
              width={120}
              height={84}
              className="object-cover rounded-[5px]"
              priority
            />
          </div>
          {/* Right column with flight details */}
          <div className="flex flex-col flex-1 p-[10px] pl-0">
            {/* Flight info */}
            <div className="flex items-center mb-1">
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
            <div className="mb-1">
              <span className="text-[#00314D] font-semibold text-[18px]">
                {to}
              </span>
            </div>
            <p className="text-black text-[14px] font-normal">{date}</p>
          </div>
        </div>

        {/* Bottom row - Price info (absolute positioned) */}
        <div className="absolute bottom-0 left-0 right-0 px-[10px] pb-[10px]">
          <div className="h-[1px] bg-gray-200 mb-2"></div>
          <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-1 xs:gap-0">
            <div className="flex items-center">
              <span className="text-[#929292] text-[14px] font-medium mr-1">
                Chỉ từ:
              </span>
              <span className="text-[#CC0228] text-[18px] font-semibold">
                {price}
              </span>
            </div>
            <a
              href="#"
              className="text-blue-500 text-[14px] flex items-center hover:underline self-end xs:self-auto"
            >
              Xem thêm
              <span className="ml-1">›</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default FlightCard;
