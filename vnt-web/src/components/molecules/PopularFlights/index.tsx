'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

interface FlightRoute {
  from: string;
  to: string;
  price: string;
  type: string;
}

interface PopularFlightsProps {
  className?: string;
}

function PopularFlights({ className = '' }: PopularFlightsProps) {
  const [activeTab, setActiveTab] = useState<'cheapest' | 'direct'>('cheapest');

  // Mock data for flight routes
  const cheapestFlights: FlightRoute[] = [
    {
      from: 'Đà Nẵng',
      to: 'Hàn Quốc',
      price: '5.594.379 đ',
      type: 'Bay trực tiếp',
    },
    {
      from: 'TP Hồ Chí Minh',
      to: 'Hàn Quốc',
      price: '5.708.742 đ',
      type: '1 chặng dừng trở lên',
    },
    {
      from: 'Hà Nội',
      to: 'Hàn Quốc',
      price: '5.845.978 đ',
      type: '1 chặng dừng trở lên',
    },
    {
      from: 'Nha Trang',
      to: 'Hàn Quốc',
      price: '6.115.701 đ',
      type: 'Bay trực tiếp',
    },
  ];

  const directFlights: FlightRoute[] = [
    {
      from: 'Hà Nội',
      to: 'Hàn Quốc',
      price: '6.200.000 đ',
      type: 'Bay trực tiếp',
    },
    {
      from: 'TP Hồ Chí Minh',
      to: 'Hàn Quốc',
      price: '6.350.000 đ',
      type: 'Bay trực tiếp',
    },
    {
      from: 'Đà Nẵng',
      to: 'Hàn Quốc',
      price: '6.500.000 đ',
      type: 'Bay trực tiếp',
    },
    {
      from: 'Nha Trang',
      to: 'Hàn Quốc',
      price: '6.800.000 đ',
      type: 'Bay trực tiếp',
    },
  ];

  const currentFlights =
    activeTab === 'cheapest' ? cheapestFlights : directFlights;
  return (
    <div
      className={`bg-white rounded-lg p-0 w-full max-w-full ${className}`}
      style={{
        boxShadow: '0px 3px 5px 0px #0000001A',
        borderRadius: '8px',
      }}
    >
      {/* Content with padding */}
      <div style={{ padding: '16px 20px' }} className="sm:p-6 md:p-[25px]">
        {' '}
        {/* Title */}
        <h3
          className="text-black text-left mb-3 sm:mb-4 text-base sm:text-lg"
          style={{
            fontWeight: 500,
          }}
        >
          Chặng bay phổ biến
        </h3>{' '}
        {/* Tabs */}
        <div className="mb-3 sm:mb-4">
          <div className="flex flex-col sm:flex-row">
            <button
              onClick={() => setActiveTab('cheapest')}
              className={`${
                activeTab === 'cheapest'
                  ? 'bg-[#1D4DE1] text-white'
                  : 'bg-gray-100 text-gray-700'
              } transition-colors text-sm sm:text-base mb-1 sm:mb-0`}
              style={{
                width: '100%',
                maxWidth: '172px',
                height: '35px',
                borderTopLeftRadius: '5px',
                borderTopRightRadius: '5px',
              }}
            >
              Chuyến bay rẻ nhất
            </button>
            <button
              onClick={() => setActiveTab('direct')}
              className={`${
                activeTab === 'direct'
                  ? 'bg-[#1D4DE1] text-white'
                  : 'bg-gray-100 text-gray-700'
              } transition-colors text-sm sm:text-base`}
              style={{
                width: '100%',
                maxWidth: '172px',
                height: '35px',
                borderTopLeftRadius: '5px',
                borderTopRightRadius: '5px',
              }}
            >
              Chuyến bay thẳng
            </button>
          </div>{' '}
          {/* Separator line */}
          <div className="w-full h-px bg-gray-200 mb-3 sm:mb-4"></div>
        </div>{' '}
        {/* Flight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 lg:space-y-3 lg:gap-0">
          {currentFlights.map((flight, index) => (
            <div
              key={index}
              className="bg-white border border-[#E7E7E7] p-3 w-full lg:max-w-[345px]"
              style={{
                borderRadius: '5px',
                borderWidth: '1px',
              }}
            >
              {/* Route and destination */}
              <div className="flex items-center mb-2">
                <span
                  className="text-black text-sm sm:text-base"
                  style={{
                    fontWeight: 600,
                  }}
                >
                  {flight.from}
                </span>
                <Image
                  src="/images/common/plane-v2.svg"
                  alt="plane"
                  width={14}
                  height={14}
                  className="mx-2 flex-shrink-0"
                  style={{
                    width: '13.971410512232264px',
                    height: '13.973755597336172px',
                  }}
                />
                <span
                  className="text-black text-sm sm:text-base"
                  style={{
                    fontWeight: 600,
                  }}
                >
                  {flight.to}
                </span>
              </div>{' '}
              {/* Price and description */}
              <div className="flex items-center justify-between mb-2">
                <span
                  className="text-black text-xs sm:text-sm"
                  style={{
                    fontWeight: 400,
                  }}
                >
                  Các chuyến bay có giá từ
                </span>
                <span
                  className="text-[#ED1C24] text-sm sm:text-base"
                  style={{
                    fontWeight: 600,
                    textAlign: 'right',
                  }}
                >
                  {flight.price}
                </span>
              </div>{' '}
              {/* Flight type and view more */}
              <div className="flex items-center justify-between">
                <span
                  className="text-black text-xs sm:text-sm"
                  style={{
                    fontWeight: 400,
                  }}
                >
                  {flight.type}
                </span>
                <Link
                  href="/chi-tiet-ve-may-bay"
                  className="text-[#1D4DE1] cursor-pointer hover:underline text-xs sm:text-sm"
                  style={{
                    fontWeight: 500,
                    textAlign: 'right',
                  }}
                >
                  xem thêm &gt;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PopularFlights;
