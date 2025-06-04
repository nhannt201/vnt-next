'use client';
import FlightCarousel from '../FlightCarousel';

const sampleFlights = [
  {
    airline: 'vietnam-airline' as const,
    airlineName: 'Vietnam Airlines',
    fromLocation: 'TP Hồ Chí Minh',
    toLocation: 'Seoul',
    date: 'T3, 9 Thg4',
    seatClass: 'Phổ thông',
    price: '1.403.000đ',
    url: '#',
  },
  {
    airline: 'vietjet' as const,
    airlineName: 'Vietjet Air',
    fromLocation: 'Đà Nẵng',
    toLocation: 'HongKong',
    date: 'T3, 9 Thg4',
    seatClass: 'Phổ thông',
    price: '1.950.000đ',
    url: '#',
  },
  {
    airline: 'vietnam-airline' as const,
    airlineName: 'Vietnam Airlines',
    fromLocation: 'TP Hồ Chí Minh',
    toLocation: 'Bangkok',
    date: 'T3, 9 Thg4',
    price: '1.115.000đ',
    url: '#',
  },
  {
    airline: 'bamboo' as const,
    airlineName: 'Bamboo Airways',
    fromLocation: 'Hà Nội',
    toLocation: 'Tokyo',
    date: 'T3, 9 Thg4',
    price: '1.809.000đ',
    url: '#',
  },
  {
    airline: 'vietjet' as const,
    airlineName: 'Vietjet Air',
    fromLocation: 'Hà Nội',
    toLocation: 'Singapore',
    date: 'T4, 10 Thg4',
    seatClass: 'Phổ thông',
    price: '1.205.000đ',
    url: '#',
  },
  {
    airline: 'vietnam-airline' as const,
    airlineName: 'Vietnam Airlines',
    fromLocation: 'Đà Nẵng',
    toLocation: 'Taipei',
    date: 'T5, 11 Thg4',
    seatClass: 'Phổ thông',
    price: '2.350.000đ',
    url: '#',
  },
  {
    airline: 'bamboo' as const,
    airlineName: 'Bamboo Airways',
    fromLocation: 'TP Hồ Chí Minh',
    toLocation: 'Beijing',
    date: 'T6, 12 Thg4',
    price: '3.105.000đ',
    url: '#',
  },
  {
    airline: 'vietnam-airline' as const,
    airlineName: 'Vietnam Airlines',
    fromLocation: 'Hà Nội',
    toLocation: 'London',
    date: 'T7, 13 Thg4',
    seatClass: 'Phổ thông',
    price: '15.403.000đ',
    url: '#',
  },
];

const PartnerAirlinesSection = () => {
  return (
    <div className="relative w-full pt-6 pb-5 xss:pb-[45px] md:pb-[5%]">
      {/* Background styling for all devices */}
      <div className="absolute inset-0 w-full h-full">
        {/* Mobile/tablet gradient background */}
        <div className="block md:hidden absolute inset-0 w-full h-full" 
          style={{
            background: 'linear-gradient(353.32deg, #3264FF 4.68%, #0032CD 94.21%)'
          }}
        ></div>
        {/* Desktop background with partial blue */}
        <div className="hidden md:block absolute inset-0 w-full h-full" 
          style={{
            background: 'linear-gradient(to bottom, #3163fe 51%, white 51%)'
          }}
        ></div>
      </div>
      <div className="relative w-full max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8">
        <h2 className="text-left font-medium text-xl text-white">
          Bay cùng hãng hàng không đối tác của chúng tôi
        </h2>
        <div className="w-full">
          <FlightCarousel flights={sampleFlights} />
        </div>
      </div>
    </div>
  );
};

export default PartnerAirlinesSection;
