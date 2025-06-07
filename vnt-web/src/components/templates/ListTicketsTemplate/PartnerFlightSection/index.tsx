'use client';
import PartnerFlightCard, { PartnerFlightCardProps } from './PartnerFlightCard';

interface PartnerFlightSectionProps {
  flights?: PartnerFlightCardProps[];
}

// Mock data for partner flights
const MOCK_PARTNER_FLIGHTS: PartnerFlightCardProps[] = [
  {
    airline: 'vietnam-airline',
    airlineName: 'Vietnam Airlines',
    fromLocation: 'TP Hồ Chí Minh',
    toLocation: 'Đà Nẵng',
    date: 'T7, 12 thg 10',
    price: '239,000đ',
  },
  {
    airline: 'vietjet',
    airlineName: 'Vietjet Air',
    fromLocation: 'TP Hồ Chí Minh',
    toLocation: 'Đà Nẵng',
    date: 'T7, 12 thg 10',
    price: '99,000đ',
  },
  {
    airline: 'bamboo',
    airlineName: 'Bamboo Airways',
    fromLocation: 'TP Hồ Chí Minh',
    toLocation: 'Đà Nẵng',
    date: 'T7, 12 thg 10',
    price: '169,000đ',
  },
  {
    airline: 'vietravel-airlines',
    airlineName: 'Vietravel Airlines',
    fromLocation: 'Hà Nội',
    toLocation: 'Đà Nẵng',
    date: 'T7, 12 thg 10',
    price: '58,000đ',
  },
  {
    airline: 'vietjet',
    airlineName: 'Vietjet Air',
    fromLocation: 'Hà Nội',
    toLocation: 'Đà Nẵng',
    date: 'T7, 12 thg 10',
    price: '99,000đ',
  },
  {
    airline: 'bamboo',
    airlineName: 'Bamboo Airways',
    fromLocation: 'Hà Nội',
    toLocation: 'Đà Nẵng',
    date: 'T7, 12 thg 10',
    price: '169,000đ',
  },
  {
    airline: 'vietjet',
    airlineName: 'Vietjet Air',
    fromLocation: 'Nha Trang',
    toLocation: 'Đà Nẵng',
    date: 'T7, 12 thg 10',
    price: '99,000đ',
  },
  {
    airline: 'vietnam-airline',
    airlineName: 'Vietnam Airlines',
    fromLocation: 'Nha Trang',
    toLocation: 'Đà Nẵng',
    date: 'T7, 12 thg 10',
    price: '239,000đ',
  },
];

const PartnerFlightSection: React.FC<PartnerFlightSectionProps> = ({
  flights = MOCK_PARTNER_FLIGHTS,
}) => {
  return (
    <div className="py-6 lg:py-10">
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto mt-8 lg:mt-[52px]">
        <h2 className="font-semibold text-[16px] sm:text-[20px] md:text-[23px] mb-4 lg:mb-6 text-black">
          Bay cùng hãng hàng không đối tác của chúng tôi
        </h2>

        {/* Mobile & Tablet: Horizontal scroll */}
        <div className="lg:hidden">
          <div className="flex gap-3 sm:gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
            {flights.map((flight, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[260px] sm:w-[300px] md:w-[320px]"
              >
                <PartnerFlightCard {...flight} />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: Grid layout */}
        <div className="hidden lg:grid lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {flights.map((flight, index) => (
            <div key={index} className="w-full">
              <PartnerFlightCard {...flight} />
            </div>
          ))}
        </div>

        {/* "See more flights" button at bottom */}
        <div className="mt-6 lg:mt-8 flex justify-center">
          <a
            href="#"
            className="flex items-center text-blue-600 font-medium hover:underline text-sm sm:text-base"
          >
            Xem thêm chuyến bay
            <svg className="ml-1 w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 18L15 12L9 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default PartnerFlightSection;
