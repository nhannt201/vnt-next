'use client';
import React from 'react';
import Image from 'next/image';
import TabButton from './TabButton';
import FlightCard from './FlightCard';

interface FlightListSectionProps {
  title?: string;
  bannerImage?: string;
  bannerPosition?: 'left' | 'right';
  destination?: string;
}

const FlightListSection: React.FC<FlightListSectionProps> = ({
  title = 'Các chuyến bay đi Đà Nẵng',
  bannerImage = '/images/banner/banner-green-1.png',
  bannerPosition = 'right',
  destination = 'Đà Nẵng',
}) => {
  const [activeTab, setActiveTab] = React.useState('direct');

  const tabs = [
    { id: 'direct', label: 'Chuyến bay thẳng' },
    { id: 'round-trip', label: 'Chuyến bay khứ hồi' },
    { id: 'cheapest', label: 'Chuyến bay rẻ nhất' },
  ];
  // Mock flight data - dynamic based on destination
  const flights = [
    {
      id: '1',
      from: destination === 'Đà Nẵng' ? 'Sài Gòn' : 'Sài Gòn',
      to: destination,
      date: 'T7, 12 thg 10',
      price: '1.576.000đ',
    },
    {
      id: '2',
      from: destination === 'Đà Nẵng' ? 'Hà Nội' : 'Đà Nẵng',
      to: destination,
      date: 'T7, 12 thg 10',
      price: '1.577.000đ',
    },
    {
      id: '3',
      from: 'Hải Phòng',
      to: destination,
      date: 'T7, 12 thg 10',
      price: '1.750.000đ',
    },
    {
      id: '4',
      from: 'Phú Quốc',
      to: destination,
      date: 'T7, 12 thg 10',
      price: '3.668.000đ',
    },
    {
      id: '5',
      from: 'Nha Trang',
      to: destination,
      date: 'T7, 12 thg 10',
      price: '3.768.000đ',
    },
    {
      id: '6',
      from: 'Tuy Hòa',
      to: destination,
      date: 'T7, 12 thg 10',
      price: '4.838.000đ',
    },
  ];
  return (
    <section className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto pt-6 md:pt-[52px]">
      <div className="flex flex-col mb-4 md:mb-6">
        <div className="flex flex-col md:flex-row md:items-center">
          <h2 className="text-[16px] sm:text-[20px] md:text-[23px] font-semibold text-black mb-3 md:mb-0 md:mr-6">
            {title}
          </h2>

          {/* Tab buttons with horizontal scroll on mobile */}
          <div className="flex overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            <div className="flex space-x-3 md:space-x-4 min-w-max">
              {tabs.map((tab) => (
                <TabButton
                  key={tab.id}
                  active={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </TabButton>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 lg:gap-5">
        {/* Conditional layout based on banner position */}
        {bannerPosition === 'left' ? (
          <>
            {/* Left side - Banner */}
            <div className="w-full lg:w-[283px] order-2 lg:order-1">
              <div className="w-full h-[240px] sm:h-[280px] md:h-[320px] lg:h-[393px] rounded-[10px] relative">
                <Image
                  src={bannerImage}
                  alt="Promotion Banner"
                  fill
                  className="object-cover rounded-[10px]"
                  priority
                />
              </div>
            </div>

            {/* Right side - Flight cards */}
            <div className="flex-1 space-y-4 lg:space-y-5 order-1 lg:order-2">
              {/* Flight cards grid - responsive count with 3 breakpoints */}
              <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-2 md:gap-4 xl:gap-5">
                {/* Mobile: 4 cards (2x2), Tablet: 4 cards (2x2), Desktop: 6 cards (3x2) */}
                {flights.slice(0, 2).map((flight) => (
                  <div
                    key={flight.id}
                    className="w-full md:max-w-[340px] xl:max-w-none mx-auto"
                  >
                    <FlightCard
                      from={flight.from}
                      to={flight.to}
                      date={flight.date}
                      price={flight.price}
                    />
                  </div>
                ))}
                {/* Additional cards for all screen sizes */}
                <div className="contents">
                  {flights.slice(2, 4).map((flight) => (
                    <div
                      key={flight.id}
                      className="w-full md:max-w-[340px] xl:max-w-none mx-auto"
                    >
                      <FlightCard
                        from={flight.from}
                        to={flight.to}
                        date={flight.date}
                        price={flight.price}
                      />
                    </div>
                  ))}
                </div>
                {/* Additional cards for desktop only */}
                <div className="hidden xl:contents">
                  {flights.slice(4, 6).map((flight) => (
                    <div key={flight.id} className="w-full">
                      <FlightCard
                        from={flight.from}
                        to={flight.to}
                        date={flight.date}
                        price={flight.price}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center mt-6 lg:mt-8">
                <a
                  href="#"
                  className="flex items-center text-blue-500 font-medium text-[14px] lg:text-[16px]"
                >
                  Xem thêm chuyến bay
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 lg:h-5 lg:w-5 ml-1"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Left side - Flight cards */}
            <div className="flex-1 space-y-4 lg:space-y-5">
              {/* Flight cards grid - responsive count with 3 breakpoints */}
              <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-2 md:gap-4 xl:gap-5">
                {/* Mobile: 4 cards (2x2), Tablet: 4 cards (2x2), Desktop: 6 cards (3x2) */}
                {flights.slice(0, 2).map((flight) => (
                  <div
                    key={flight.id}
                    className="w-full md:max-w-[340px] xl:max-w-none mx-auto"
                  >
                    <FlightCard
                      from={flight.from}
                      to={flight.to}
                      date={flight.date}
                      price={flight.price}
                    />
                  </div>
                ))}
                {/* Additional cards for all screen sizes */}
                <div className="contents">
                  {flights.slice(2, 4).map((flight) => (
                    <div
                      key={flight.id}
                      className="w-full md:max-w-[340px] xl:max-w-none mx-auto"
                    >
                      <FlightCard
                        from={flight.from}
                        to={flight.to}
                        date={flight.date}
                        price={flight.price}
                      />
                    </div>
                  ))}
                </div>
                {/* Additional cards for desktop only */}
                <div className="hidden xl:contents">
                  {flights.slice(4, 6).map((flight) => (
                    <div key={flight.id} className="w-full">
                      <FlightCard
                        from={flight.from}
                        to={flight.to}
                        date={flight.date}
                        price={flight.price}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center mt-6 lg:mt-8">
                <a
                  href="#"
                  className="flex items-center text-blue-500 font-medium text-[14px] lg:text-[16px]"
                >
                  Xem thêm chuyến bay
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 lg:h-5 lg:w-5 ml-1"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Right side - Banner */}
            <div className="w-full lg:w-[283px]">
              <div className="w-full h-[240px] sm:h-[280px] md:h-[320px] lg:h-[393px] rounded-[10px] relative">
                <Image
                  src={bannerImage}
                  alt="Promotion Banner"
                  fill
                  className="object-cover rounded-[10px]"
                  priority
                />
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default FlightListSection;
