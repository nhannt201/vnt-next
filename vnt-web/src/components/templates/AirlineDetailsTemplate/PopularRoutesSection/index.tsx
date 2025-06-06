'use client';
import Image from 'next/image';
import Link from 'next/link';

// Define route interface
interface FlightRoute {
  id: number;
  from: string;
  to: string;
  imageUrl: string;
  url: string;
}

// Mock data for T&apos;Way Air popular routes
const POPULAR_ROUTES: FlightRoute[] = [
  {
    id: 1,
    from: 'TP Hồ Chí Minh',
    to: 'Seoul',
    imageUrl: '/images/thumbnails/chuyen-bay-seoul.png',
    url: '#',
  },
  {
    id: 2,
    from: 'TP Hồ Chí Minh',
    to: 'Osaka',
    imageUrl: '/images/thumbnails/chuyen-bai-dai-bac.png',
    url: '#',
  },
  {
    id: 3,
    from: 'TP Hồ Chí Minh',
    to: 'Fukuoka',
    imageUrl: '/images/thumbnails/chuyen-bay-1.png',
    url: '#',
  },
  {
    id: 4,
    from: 'TP Hồ Chí Minh',
    to: 'Tokyo',
    imageUrl: '/images/thumbnails/chuyen-bay-tokyo.png',
    url: '#',
  },
  {
    id: 5,
    from: 'TP Hồ Chí Minh',
    to: 'Rome',
    imageUrl: '/images/thumbnails/quoc-te-2.png',
    url: '#',
  },
  {
    id: 6,
    from: 'TP Hồ Chí Minh',
    to: 'Paris',
    imageUrl: '/images/thumbnails/quoc-te-1.png',
    url: '#',
  },
  {
    id: 7,
    from: 'TP Hồ Chí Minh',
    to: 'Okinawa',
    imageUrl: '/images/thumbnails/han-quoc-3.png',
    url: '#',
  },
  {
    id: 8,
    from: 'TP Hồ Chí Minh',
    to: 'Sapporo',
    imageUrl: '/images/thumbnails/han-quoc-4.png',
    url: '#',
  },
];

const PopularRoutesSection = () => {
  return (
    <section className="py-8 md:py-12 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div
          style={{
            background:
              'linear-gradient(180deg, rgba(46, 128, 228, 0) 0%, rgba(46, 128, 228, 0.15) 100%)',
          }}
          className="rounded-lg p-4 md:p-6 lg:p-8"
        >
          {' '}
          <h2 className="text-left text-black mb-3 text-[16px] sm:text-[20px] md:text-[23px] font-semibold">
            NHỮNG ĐƯỜNG BAY PHỔ BIẾN CỦA HÃNG HÀNG T&apos;WAY AIR
          </h2>
          <p className="text-left text-black mb-6 md:mb-8 text-sm md:text-base text-gray-700">
            Khám phá những điểm đến nổi tiếng do T&apos;Way Air cung cấp dịch vụ
            và mua vé máy bay cho hành trình tiếp theo của bạn!
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
            {POPULAR_ROUTES.map((route) => (
              <Link
                key={route.id}
                href={route.url || '#'}
                className="block group"
              >
                <div className="relative rounded-lg overflow-hidden h-[170px]">
                  <Image
                    src={route.imageUrl}
                    alt={`${route.from} to ${route.to}`}
                    width={285}
                    height={170}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent py-4 px-4">
                    <div className="flex items-center">
                      <span className="text-white font-bold text-[16px]">
                        {route.from}
                      </span>
                      <div className="mx-2">
                        <Image
                          src="/images/common/vector-go-plane.svg"
                          alt="Flight direction"
                          width={25}
                          height={9}
                          className="invert" /* Make SVG white */
                        />
                      </div>
                      <span className="text-white font-bold text-[16px]">
                        {route.to}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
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

export default PopularRoutesSection;
