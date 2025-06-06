'use client';
import Image from 'next/image';
import Link from 'next/link';

// Define airline interface
interface AirlinePrice {
  airline:
    | 'vietnam-airline'
    | 'vietjet'
    | 'bamboo'
    | 'vietravel-airlines'
    | 'pacific-airlines';
  airlineName: string;
  price: string;
  width: number;
  url?: string;
}

// Define airline logo mapping
const airlineLogoMap = {
  'vietnam-airline': '/images/airlines-icons/vietnam-airline.svg',
  vietjet: '/images/airlines-icons/vietjet.svg',
  bamboo: '/images/airlines-icons/bamboo.svg',
  'vietravel-airlines': '/images/airlines-icons/viettravel.svg',
  'pacific-airlines': '/images/airlines-icons/vietjet.svg', // Using Vietjet as a fallback for Pacific Airlines
};

// Mock data for airline prices
const DANANG_AIRLINE_PRICES: AirlinePrice[] = [
  {
    airline: 'vietnam-airline',
    airlineName: 'Vietnam Airlines',
    price: '269,000đ',
    width: 1160,
    url: '#',
  },
  {
    airline: 'pacific-airlines',
    airlineName: 'Pacific Airlines',
    price: '179,000đ',
    width: 1086,
    url: '#',
  },
  {
    airline: 'bamboo',
    airlineName: 'Bamboo Airways',
    price: '169,000đ',
    width: 1050,
    url: '#',
  },
  {
    airline: 'vietjet',
    airlineName: 'Vietjet Air',
    price: '149,000đ',
    width: 938,
    url: '#',
  },
  {
    airline: 'vietravel-airlines',
    airlineName: 'Vietravel Airlines',
    price: '58,000đ',
    width: 716,
    url: '#',
  },
];

const TopPriceTableSection = () => {
  return (
    <section className="py-8 md:py-12 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div
          style={{
            background:
              'linear-gradient(180deg, rgba(46, 128, 228, 0) 0%, rgba(46, 128, 228, 0.15) 100%)',
          }}
          className="rounded-lg p-4 md:p-6 lg:p-8 min-h-[400px] md:min-h-[500px] lg:min-h-[591px]"
        >
          <h2 className="text-left text-black mb-3 text-[16px] sm:text-[20px] md:text-[23px] font-semibold">
            BẢNG GIÁ VÉ MÁY BAY ĐI ĐÀ NẴNG THÁNG 10 MỚI NHẤT
          </h2>

          <p className="text-left text-black mb-6 md:mb-8 text-sm md:text-base text-gray-700">
            Xem bảng giá tháng 10. Tìm hãng hàng không phù hợp nhất với nhu cầu
            đi lại của bạn bằng cách so sánh giá và tự thưởng cho mình một hành
            trình
          </p>

          <div className="flex flex-col space-y-3 md:space-y-4">
            {DANANG_AIRLINE_PRICES.map((item, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white rounded-lg p-4 md:px-6 md:py-4 shadow-sm gap-3 sm:gap-0"
                style={{
                  width: `min(${item.width}px, 100%)`,
                  minHeight: '60px',
                }}
              >
                <div className="flex items-center">
                  <div className="w-[24px] h-[24px] md:w-[30px] md:h-[30px] flex items-center justify-center mr-2 md:mr-3 flex-shrink-0">
                    <Image
                      src={
                        airlineLogoMap[item.airline] ||
                        `/images/airlines-icons/${item.airline}.svg`
                      }
                      alt={item.airlineName}
                      width={30}
                      height={30}
                      className="object-contain w-full h-full"
                    />
                  </div>
                  <span className="text-sm md:text-base font-normal">
                    {item.airlineName}
                  </span>
                </div>

                <div className="flex items-center justify-between sm:justify-end">
                  <div className="flex items-center">
                    <span className="text-sm md:text-base text-[#616161] mr-2">
                      Chỉ từ:
                    </span>
                    <span className="text-base md:text-lg font-medium mr-3 md:mr-6">
                      {item.price}
                    </span>
                  </div>
                  <Link
                    href={item.url || '#'}
                    className="bg-[#3264FF] text-white rounded px-3 md:px-4 py-2 text-sm md:text-base font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap"
                  >
                    Đặt vé ngay
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-6 md:mt-8">
            <Link
              href="#"
              className="text-blue-600 font-medium hover:underline flex items-center justify-center text-sm md:text-base"
            >
              Tìm thêm chuyến bay và hãng hàng không
              <svg className="ml-1 w-4 h-4" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 18L15 12L9 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopPriceTableSection;
