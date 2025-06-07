'use client';
import Image from 'next/image';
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
      className={`bg-white rounded-lg p-0 ${className}`}
      style={{
        boxShadow: '0px 3px 5px 0px #0000001A',
        borderRadius: '8px',
      }}
    >
      {/* Content with padding */}
      <div style={{ padding: '20px 25px' }}>
        {/* Title */}
        <h3
          className="text-black text-left mb-4"
          style={{
            fontWeight: 500,
            fontSize: '18px',
          }}
        >
          Chặng bay phổ biến
        </h3>

        {/* Tabs */}
        <div className="mb-4">
          <div className="flex">
            <button
              onClick={() => setActiveTab('cheapest')}
              className={`${
                activeTab === 'cheapest'
                  ? 'bg-[#1D4DE1] text-white'
                  : 'bg-gray-100 text-gray-700'
              } transition-colors`}
              style={{
                width: '172px',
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
              } transition-colors`}
              style={{
                width: '172px',
                height: '35px',
                borderTopLeftRadius: '5px',
                borderTopRightRadius: '5px',
              }}
            >
              Chuyến bay thẳng
            </button>
          </div>

          {/* Separator line */}
          <div className="w-full h-px bg-gray-200 mb-4"></div>
        </div>

        {/* Flight Cards */}
        <div className="space-y-3">
          {currentFlights.map((flight, index) => (
            <div
              key={index}
              className="bg-white border border-[#E7E7E7] p-3"
              style={{
                width: '345px',

                borderRadius: '5px',
                borderWidth: '1px',
              }}
            >
              {/* Route and destination */}
              <div className="flex items-center mb-2">
                <span
                  className="text-black"
                  style={{
                    fontWeight: 600,
                    fontSize: '16px',
                  }}
                >
                  {flight.from}
                </span>
                <Image
                  src="/images/common/plane-v2.svg"
                  alt="plane"
                  width={14}
                  height={14}
                  className="mx-2"
                  style={{
                    width: '13.971410512232264px',
                    height: '13.973755597336172px',
                  }}
                />
                <span
                  className="text-black"
                  style={{
                    fontWeight: 600,
                    fontSize: '16px',
                  }}
                >
                  {flight.to}
                </span>
              </div>

              {/* Price and description */}
              <div className="flex items-center justify-between mb-2">
                <span
                  className="text-black"
                  style={{
                    fontWeight: 400,
                    fontSize: '14px',
                  }}
                >
                  Các chuyến bay có giá từ
                </span>
                <span
                  className="text-[#ED1C24]"
                  style={{
                    fontWeight: 600,
                    fontSize: '16px',
                    textAlign: 'right',
                  }}
                >
                  {flight.price}
                </span>
              </div>

              {/* Flight type and view more */}
              <div className="flex items-center justify-between">
                <span
                  className="text-black"
                  style={{
                    fontWeight: 400,
                    fontSize: '14px',
                  }}
                >
                  {flight.type}
                </span>
                <span
                  className="text-[#1D4DE1] cursor-pointer hover:underline"
                  style={{
                    fontWeight: 500,
                    fontSize: '14px',
                    textAlign: 'right',
                  }}
                >
                  xem thêm &gt;
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PopularFlights;
