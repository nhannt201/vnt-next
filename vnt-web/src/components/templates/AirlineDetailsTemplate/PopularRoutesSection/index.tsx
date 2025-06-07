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
    <section className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto pt-6 sm:pt-8 md:pt-12">
      <div
        style={{
          background:
            'linear-gradient(180deg, rgba(46, 128, 228, 0) 0%, rgba(46, 128, 228, 0.15) 100%)',
        }}
        className="rounded-lg p-4 sm:p-5 md:p-6 lg:p-8"
      >
        <h2 className="text-left text-black mb-3 sm:mb-4 text-[16px] sm:text-[18px] md:text-[20px] lg:text-[23px] font-semibold leading-tight">
          NHỮNG ĐƯỜNG BAY PHỔ BIẾN CỦA HÃNG HÀNG T&apos;WAY AIR
        </h2>
        <p className="text-left text-black mb-6 md:mb-8 text-sm sm:text-[15px] md:text-base text-gray-700 leading-relaxed">
          Khám phá những điểm đến nổi tiếng do T&apos;Way Air cung cấp dịch vụ
          và mua vé máy bay cho hành trình tiếp theo của bạn!
        </p>{' '}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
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

                {/* Hover overlay with search button */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                    Tìm kiếm ngay
                  </button>
                </div>

                {/* Bottom gradient with route info */}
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
                        className="invert"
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
      </div>
    </section>
  );
};

export default PopularRoutesSection;
