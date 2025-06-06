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
    <section className="py-12 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div
          style={{
            height: '591px',
            background:
              'linear-gradient(180deg, rgba(46, 128, 228, 0) 0%, rgba(46, 128, 228, 0.15) 100%)',
          }}
          className="rounded-lg p-8"
        >
          <h2
            className="text-left text-black mb-3"
            style={{
              fontWeight: 600,
              fontSize: '23px',
            }}
          >
            BẢNG GIÁ VÉ MÁY BAY ĐI ĐÀ NẴNG THÁNG 10 MỚI NHẤT
          </h2>

          <p
            className="text-left text-black mb-8"
            style={{
              fontWeight: 400,
              fontSize: '16px',
            }}
          >
            Xem bảng giá tháng 10. Tìm hãng hàng không phù hợp nhất với nhu cầu
            đi lại của bạn bằng cách so sánh giá và tự thưởng cho mình một hành
            trình
          </p>

          <div className="flex flex-col space-y-4">
            {DANANG_AIRLINE_PRICES.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-white rounded-lg px-6"
                style={{
                  width: `${item.width}px`,
                  height: '60px',
                  maxWidth: '100%',
                }}
              >
                <div className="flex items-center">
                  <div className="w-[30px] h-[30px] flex items-center justify-center mr-3">
                    <Image
                      src={
                        airlineLogoMap[item.airline] ||
                        `/images/airlines-icons/${item.airline}.svg`
                      }
                      alt={item.airlineName}
                      width={30}
                      height={30}
                      className="object-contain"
                    />
                  </div>
                  <span style={{ fontWeight: 400, fontSize: '16px' }}>
                    {item.airlineName}
                  </span>
                </div>

                <div className="flex items-center">
                  <span
                    style={{
                      fontWeight: 400,
                      fontSize: '16px',
                      color: '#616161',
                    }}
                    className="mr-2"
                  >
                    Chỉ từ:
                  </span>
                  <span
                    style={{ fontWeight: 500, fontSize: '18px' }}
                    className="mr-6"
                  >
                    {item.price}
                  </span>
                  <Link
                    href={item.url || '#'}
                    className="bg-[#3264FF] text-white rounded px-4 py-2"
                    style={{ fontWeight: 600, fontSize: '16px' }}
                  >
                    Đặt vé ngay
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="#"
              className="text-blue-600 font-medium hover:underline flex items-center justify-center"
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
