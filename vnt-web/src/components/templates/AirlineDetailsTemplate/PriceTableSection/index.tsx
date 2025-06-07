'use client';
import Image from 'next/image';
import React from 'react';

// Define flight price interface
interface FlightPrice {
  id: number;
  from: string;
  to: string;
  airline: string;
  date: string;
  price: string;
}

// Mock data for flight prices
const FLIGHT_PRICES: FlightPrice[] = [
  {
    id: 1,
    from: 'TP Hồ Chí Minh',
    to: 'Hà Nội',
    airline: 'VietJet Air',
    date: 'T7, 12 thg 10',
    price: '445,000₫',
  },
  {
    id: 2,
    from: 'TP Hồ Chí Minh',
    to: 'Hà Nội',
    airline: 'VietJet Air',
    date: 'CN, 13 thg 10',
    price: '590,000₫',
  },
  {
    id: 3,
    from: 'TP Hồ Chí Minh',
    to: 'Hà Nội',
    airline: 'VietJet Air',
    date: 'T2, 14 thg 10',
    price: '593,000₫',
  },
  {
    id: 4,
    from: 'TP Hồ Chí Minh',
    to: 'Hà Nội',
    airline: 'VietJet Air',
    date: 'T3, 15 thg 10',
    price: '395,000₫',
  },
  {
    id: 5,
    from: 'TP Hồ Chí Minh',
    to: 'Hà Nội',
    airline: 'VietJet Air',
    date: 'T4, 16 thg 10',
    price: '667,000₫',
  },
  {
    id: 6,
    from: 'TP Hồ Chí Minh',
    to: 'Hà Nội',
    airline: 'VietJet Air',
    date: 'T5, 17 thg 10',
    price: '790,000₫',
  },
];

const PriceTableSection = () => {
  return (
    <section className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto py-8 sm:py-10 md:py-12">
      <div className="px-4 sm:px-6 md:px-8 lg:px-[78px] py-8 sm:py-10 md:py-[50px] bg-white rounded-lg">
        {/* Section Title */}
        <div className="text-center mb-6 sm:mb-7 md:mb-8">
          <h2 className="text-black text-[18px] sm:text-[20px] md:text-[23px] font-semibold mb-2 leading-tight">
            BẢNG GIÁ VÉ MÁY BAY ĐI ĐÀ NẴNG THÁNG 10/2024
          </h2>
          <p className="text-[#717171] text-sm sm:text-[15px] md:text-[16px] font-normal">
            Cập nhật ngày: 12/10/2024
          </p>
        </div>{' '}
        {/* Departure and Destination Selection */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-7 md:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
            <label className="text-black text-sm font-medium">
              Khởi hành từ
            </label>
            <div className="relative">
              <select
                className="w-full sm:w-[180px] md:w-[220px] border border-gray-300 rounded px-3 sm:px-4 py-2 bg-[#F5F5F5] appearance-none pr-8 sm:pr-10 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                onChange={() => {}}
                onClick={(e) => {
                  const select = e.currentTarget;
                  const arrow = select.nextElementSibling?.querySelector('svg');
                  if (arrow) {
                    arrow.classList.toggle('rotate-180');
                  }
                }}
                onBlur={(e) => {
                  const select = e.currentTarget;
                  const arrow = select.nextElementSibling?.querySelector('svg');
                  if (arrow) {
                    arrow.classList.remove('rotate-180');
                  }
                }}
              >
                <option value="tphcm">TP Hồ Chí Minh</option>
                <option value="hanoi">Hà Nội</option>
                <option value="danang">Đà Nẵng</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 sm:px-3 pointer-events-none">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="transition-transform duration-200"
                >
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
            <label className="text-black text-sm font-medium">Đi</label>
            <div className="relative">
              <select
                className="w-full sm:w-[180px] md:w-[220px] border border-gray-300 rounded px-3 sm:px-4 py-2 bg-[#F5F5F5] appearance-none pr-8 sm:pr-10 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                onChange={() => {}}
                onClick={(e) => {
                  const select = e.currentTarget;
                  const arrow = select.nextElementSibling?.querySelector('svg');
                  if (arrow) {
                    arrow.classList.toggle('rotate-180');
                  }
                }}
                onBlur={(e) => {
                  const select = e.currentTarget;
                  const arrow = select.nextElementSibling?.querySelector('svg');
                  if (arrow) {
                    arrow.classList.remove('rotate-180');
                  }
                }}
              >
                <option value="hanoi">Hà Nội</option>
                <option value="danang">Đà Nẵng</option>
                <option value="tphcm">TP Hồ Chí Minh</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 sm:px-3 pointer-events-none">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="transition-transform duration-200"
                >
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>{' '}
        {/* Price Table */}
        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <div className="min-w-[600px] sm:min-w-0">
            <table
              className="w-full border-separate border-spacing-y-[15px] sm:border-spacing-y-[20px] border-spacing-x-0"
              style={{ borderCollapse: 'separate' }}
            >
              {/* Table Header */}
              <thead>
                <tr
                  style={{
                    background:
                      'linear-gradient(90deg, #F9A51A 0%, #FFDD00 100%)',
                    height: '55px',
                    borderTopLeftRadius: '7px',
                    borderTopRightRadius: '7px',
                  }}
                  className="sm:h-[65px]"
                >
                  <th
                    colSpan={3}
                    className="text-black font-semibold text-[16px] sm:text-[18px] text-left py-4 sm:py-5 px-4 sm:px-6 w-1/3"
                    style={{
                      borderTopLeftRadius: '7px',
                    }}
                  >
                    Chặng bay
                  </th>
                  <th className="text-black font-semibold text-[16px] sm:text-[18px] text-left py-4 sm:py-5 px-4 sm:px-6 w-1/3">
                    Lịch bay
                  </th>
                  <th className="text-black font-semibold text-[14px] sm:text-[16px] md:text-[18px] text-right py-4 sm:py-5 px-4 sm:px-6 w-1/6">
                    Giá vé rẻ nhất
                    <br />
                    <span className="text-xs sm:text-sm font-normal">
                      (một chiều)
                    </span>
                  </th>
                  <th
                    className="text-black font-semibold text-[14px] sm:text-[16px] md:text-[18px] text-right py-4 sm:py-5 px-4 sm:px-6 w-1/6"
                    style={{
                      borderTopRightRadius: '7px',
                    }}
                  >
                    Chi tiết
                    <br />
                    <span className="text-xs sm:text-sm font-normal">
                      (Chưa thuế phí)
                    </span>
                  </th>
                </tr>
              </thead>{' '}
              {/* Table Body */}
              <tbody className="border-spacing-y-[15px] sm:border-spacing-y-[20px]">
                {FLIGHT_PRICES.map((flight) => (
                  <tr
                    key={flight.id}
                    className="border border-[#E3E3E3] hover:bg-gray-50"
                    style={{
                      height: '55px',
                      borderRadius: '7px',
                      borderWidth: '1px',
                      borderStyle: 'solid',
                      borderColor: '#E3E3E3',
                      marginBottom: '15px',
                      display: 'table-row',
                      borderSpacing: '0 15px',
                    }}
                  >
                    <td
                      className="py-3 sm:py-4 px-4 sm:px-6 align-middle"
                      colSpan={3}
                    >
                      <div className="flex flex-col">
                        <div className="flex items-center">
                          <span className="font-medium mr-2 text-sm sm:text-base">
                            {flight.from}
                          </span>
                          <Image
                            src="/images/common/vector-go-plane.svg"
                            alt="Flight direction"
                            width={20}
                            height={7}
                            className="sm:w-[25px] sm:h-[9px]"
                          />
                          <span className="font-medium ml-2 text-sm sm:text-base">
                            {flight.to}
                          </span>
                        </div>
                        <div className="text-red-500 text-xs sm:text-sm mt-1">
                          {flight.airline}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6 align-middle text-sm sm:text-base">
                      {flight.date}
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6 font-medium text-right align-middle text-sm sm:text-base">
                      {flight.price}
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6 text-right align-middle">
                      <button
                        className="px-3 sm:px-4 py-2 rounded-[5px] text-white font-semibold text-[14px] sm:text-[16px] w-full max-w-[100px] sm:max-w-[126px] h-[35px] sm:h-[40px]"
                        style={{
                          background:
                            'linear-gradient(90deg, #FD6020 0%, #EE2124 100%)',
                        }}
                      >
                        Đặt vé ngay
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceTableSection;
