'use client';

import FlightCarousel from '../FlightCarousel';

// Function to generate dynamic dates
const generateDynamicFlights = () => {
  const today = new Date();
  const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const monthNames = [
    'Thg1',
    'Thg2',
    'Thg3',
    'Thg4',
    'Thg5',
    'Thg6',
    'Thg7',
    'Thg8',
    'Thg9',
    'Thg10',
    'Thg11',
    'Thg12',
  ];

  const formatDate = (date: Date) => {
    const dayName = dayNames[date.getDay()];
    const day = date.getDate();
    const month = monthNames[date.getMonth()];
    return `${dayName}, ${day} ${month}`;
  };

  const formatUrlDate = (date: Date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}${month}${year}`;
  };

  const flights = [
    {
      airline: 'vietnam-airline' as const,
      airlineName: 'Vietnam Airlines',
      fromLocation: 'TP Hồ Chí Minh',
      toLocation: 'Seoul',
      seatClass: 'Phổ thông',
      price: '1.403.000đ',
      origin: 'SGN',
      destination: 'ICN',
      returnDays: 7,
    },
    {
      airline: 'vietjet' as const,
      airlineName: 'Vietjet Air',
      fromLocation: 'Đà Nẵng',
      toLocation: 'HongKong',
      seatClass: 'Phổ thông',
      price: '1.950.000đ',
      origin: 'DAD',
      destination: 'HKG',
      returnDays: 7,
    },
    {
      airline: 'vietnam-airline' as const,
      airlineName: 'Vietnam Airlines',
      fromLocation: 'TP Hồ Chí Minh',
      toLocation: 'Bangkok',
      price: '1.115.000đ',
      origin: 'SGN',
      destination: 'BKK',
      returnDays: 7,
    },
    {
      airline: 'bamboo' as const,
      airlineName: 'Bamboo Airways',
      fromLocation: 'Hà Nội',
      toLocation: 'Tokyo',
      price: '1.809.000đ',
      origin: 'HAN',
      destination: 'NRT',
      returnDays: 7,
    },
    {
      airline: 'vietjet' as const,
      airlineName: 'Vietjet Air',
      fromLocation: 'Hà Nội',
      toLocation: 'Singapore',
      seatClass: 'Phổ thông',
      price: '1.205.000đ',
      origin: 'HAN',
      destination: 'SIN',
      returnDays: 7,
    },
    {
      airline: 'vietnam-airline' as const,
      airlineName: 'Vietnam Airlines',
      fromLocation: 'Đà Nẵng',
      toLocation: 'Taipei',
      seatClass: 'Phổ thông',
      price: '2.350.000đ',
      origin: 'DAD',
      destination: 'TPE',
      returnDays: 7,
    },
    {
      airline: 'bamboo' as const,
      airlineName: 'Bamboo Airways',
      fromLocation: 'TP Hồ Chí Minh',
      toLocation: 'Beijing',
      price: '3.105.000đ',
      origin: 'SGN',
      destination: 'PEK',
      returnDays: 7,
    },
    {
      airline: 'vietnam-airline' as const,
      airlineName: 'Vietnam Airlines',
      fromLocation: 'Hà Nội',
      toLocation: 'London',
      seatClass: 'Phổ thông',
      price: '15.403.000đ',
      origin: 'HAN',
      destination: 'LHR',
      returnDays: 7,
    },
  ];

  return flights.map((flight, index) => {
    const departureDate = new Date(today);
    departureDate.setDate(today.getDate() + index);

    const returnDate = new Date(departureDate);
    returnDate.setDate(departureDate.getDate() + flight.returnDays);

    const departureDateStr = formatUrlDate(departureDate);
    const returnDateStr = formatUrlDate(returnDate);

    return {
      airline: flight.airline,
      airlineName: flight.airlineName,
      fromLocation: flight.fromLocation,
      toLocation: flight.toLocation,
      date: formatDate(departureDate),
      seatClass: flight.seatClass,
      price: flight.price,
      url: `/danh-sach-chuyen-bay?dtcr=${flight.origin}${flight.destination}${departureDateStr}-${flight.destination}${flight.origin}${returnDateStr}&dtcp=100`,
    };
  });
};

const sampleFlights = generateDynamicFlights();

const RecentSearchSection = () => {
  return (
    <div className="relative w-full pt-6  bg-[#F2F3F3] md:bg-transparent">
      {/* Background styling for desktop only */}
      <div className="absolute inset-0 w-full h-full">
        {/* Desktop background with partial blue */}
        <div
          className="hidden md:block absolute inset-0 w-full h-full"
          style={{
            background: 'linear-gradient(to bottom, #3163fe 60%, white 60%)',
          }}
        ></div>
      </div>
      <div className="relative w-full max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8">
        <h2 className="text-left font-medium text-[16px] sm:text-[20px] md:text-[23px] text-black md:text-white">
          Tìm kiếm gần đây
        </h2>
        <div className="w-full">
          <FlightCarousel flights={sampleFlights} />
        </div>
      </div>
    </div>
  );
};

export default RecentSearchSection;
