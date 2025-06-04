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
    <div className="relative w-full pb-[75px]"    style={{
            background: 'linear-gradient(to bottom, #3163fe 41%, white 41%)',
            paddingBottom: '5%',
          }}>
      <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8">
        <h2 className="text-left text-white font-medium text-xl">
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
