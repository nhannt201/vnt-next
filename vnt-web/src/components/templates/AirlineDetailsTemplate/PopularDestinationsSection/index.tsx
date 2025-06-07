'use client';
import Link from 'next/link';

// Define destination interface
interface Destination {
  id: number;
  name: string;
  url: string;
}

// Mock data for T'Way Air popular destinations - First row
const POPULAR_DESTINATIONS_ROW1: Destination[] = [
  { id: 1, name: "Vé máy bay T'Way Air đi Cao Hùng", url: '#' },
  { id: 2, name: "Vé máy bay giá rẻ của T'Way Air đi Busan", url: '#' },
  { id: 3, name: "Vé máy bay giá rẻ của T'Way Air đi Daegu", url: '#' },
  { id: 4, name: "Vé máy bay giá rẻ của T'Way Air đi Cheong Ju", url: '#' },
];

// Mock data for T'Way Air popular destinations - Second row
const POPULAR_DESTINATIONS_ROW2: Destination[] = [
  { id: 5, name: "Vé máy bay T'Way Air đi Ulaanbaatar", url: '#' },
  { id: 6, name: "Vé máy bay giá rẻ của T'Way Air đi Osaka", url: '#' },
  { id: 7, name: "Vé máy bay giá rẻ của T'Way Air đi Nha Trang", url: '#' },
  { id: 8, name: "Vé máy bay giá rẻ của T'Way Air đi Hồng Kông", url: '#' },
];

// Mock data for T'Way Air popular destinations - Third row
const POPULAR_DESTINATIONS_ROW3: Destination[] = [
  { id: 9, name: "Vé máy bay giá rẻ của T'Way Air đi Tokyo", url: '#' },
  { id: 10, name: "Vé máy bay giá rẻ của T'Way Air đi Fukuoka", url: '#' },
  { id: 11, name: "Vé máy bay giá rẻ của T'Way Air đi Kumamoto", url: '#' },
  { id: 12, name: "Vé máy bay giá rẻ của T'Way Air đi Cebu", url: '#' },
];

// Mock data for T'Way Air popular destinations - Fourth row
const POPULAR_DESTINATIONS_ROW4: Destination[] = [
  { id: 13, name: "Vé máy bay T'Way Air đi Đảo Guam", url: '#' },
  {
    id: 14,
    name: "Vé máy bay giá rẻ của T'Way Air đi TP. Hồ Chí Minh",
    url: '#',
  },
  { id: 15, name: "Vé máy bay giá rẻ của T'Way Air đi Seoul", url: '#' },
  { id: 16, name: "Vé máy bay giá rẻ của T'Way Air đi Đài Bắc", url: '#' },
];

// Mock data for T'Way Air latest flight suggestions - First row
const LATEST_ROUTES_ROW1: Destination[] = [
  { id: 101, name: "Vé máy bay T'Way Air đi Bangkok", url: '#' },
  { id: 102, name: "Vé máy bay giá rẻ của T'Way Air đi Phuket", url: '#' },
  { id: 103, name: "Vé máy bay giá rẻ của T'Way Air đi Chiang Mai", url: '#' },
  { id: 104, name: "Vé máy bay giá rẻ của T'Way Air đi Krabi", url: '#' },
];

// Mock data for T'Way Air latest flight suggestions - Second row
const LATEST_ROUTES_ROW2: Destination[] = [
  { id: 105, name: "Vé máy bay T'Way Air đi Singapore", url: '#' },
  {
    id: 106,
    name: "Vé máy bay giá rẻ của T'Way Air đi Kuala Lumpur",
    url: '#',
  },
  { id: 107, name: "Vé máy bay giá rẻ của T'Way Air đi Penang", url: '#' },
  { id: 108, name: "Vé máy bay giá rẻ của T'Way Air đi Bali", url: '#' },
];

// Mock data for T'Way Air latest flight suggestions - Third row
const LATEST_ROUTES_ROW3: Destination[] = [
  { id: 109, name: "Vé máy bay giá rẻ của T'Way Air đi Phnom Penh", url: '#' },
  { id: 110, name: "Vé máy bay giá rẻ của T'Way Air đi Siem Reap", url: '#' },
  { id: 111, name: "Vé máy bay giá rẻ của T'Way Air đi Manila", url: '#' },
  { id: 112, name: "Vé máy bay giá rẻ của T'Way Air đi Boracay", url: '#' },
];

// Mock data for T'Way Air latest flight suggestions - Fourth row
const LATEST_ROUTES_ROW4: Destination[] = [
  { id: 113, name: "Vé máy bay T'Way Air đi Vientiane", url: '#' },
  {
    id: 114,
    name: "Vé máy bay giá rẻ của T'Way Air đi Luang Prabang",
    url: '#',
  },
  { id: 115, name: "Vé máy bay giá rẻ của T'Way Air đi Yangon", url: '#' },
  { id: 116, name: "Vé máy bay giá rẻ của T'Way Air đi Dhaka", url: '#' },
];

const PopularDestinationsSection = () => {
  return (
    <section className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto py-6 sm:py-8 md:py-12">
      {/* Popular Destinations Section */}
      <div className="mb-8 sm:mb-10 md:mb-12">
        <h2
          style={{
            fontWeight: 600,
            color: '#00314D',
          }}
          className="text-left mb-3 sm:mb-4 text-[24px] sm:text-[28px] md:text-[32px] leading-tight"
        >
          Các địa điểm nổi bật T&apos;Way Air
        </h2>
        <p
          style={{
            fontWeight: 600,
            color: '#00314D',
          }}
          className="text-left mb-4 sm:mb-5 md:mb-6 text-[16px] sm:text-[17px] md:text-[18px]"
        >
          Các địa điểm nổi bật
        </p>
        {/* First row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-5 md:mb-6">
          {' '}
          {POPULAR_DESTINATIONS_ROW1.map((destination) => (
            <Link key={destination.id} href={destination.url} className="block">
              <span
                style={{
                  fontWeight: 500,
                  color: '#000000',
                }}
                className="hover:text-blue-600 hover:underline text-sm sm:text-[15px] md:text-[16px] leading-relaxed"
              >
                {destination.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Second row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-5 md:mb-6">
          {POPULAR_DESTINATIONS_ROW2.map((destination) => (
            <Link key={destination.id} href={destination.url} className="block">
              <span
                style={{
                  fontWeight: 500,
                  color: '#000000',
                }}
                className="hover:text-blue-600 hover:underline text-sm sm:text-[15px] md:text-[16px] leading-relaxed"
              >
                {destination.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Third row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-5 md:mb-6">
          {POPULAR_DESTINATIONS_ROW3.map((destination) => (
            <Link key={destination.id} href={destination.url} className="block">
              <span
                style={{
                  fontWeight: 500,
                  color: '#000000',
                }}
                className="hover:text-blue-600 hover:underline text-sm sm:text-[15px] md:text-[16px] leading-relaxed"
              >
                {destination.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Fourth row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {POPULAR_DESTINATIONS_ROW4.map((destination) => (
            <Link key={destination.id} href={destination.url} className="block">
              <span
                style={{
                  fontWeight: 500,
                  color: '#000000',
                }}
                className="hover:text-blue-600 hover:underline text-sm sm:text-[15px] md:text-[16px] leading-relaxed"
              >
                {destination.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
      {/* Latest Flight Routes Suggestions Section */}
      <div>
        <p
          style={{
            fontWeight: 600,
            color: '#00314D',
          }}
          className="text-left mb-4 sm:mb-5 md:mb-6 text-[16px] sm:text-[17px] md:text-[18px]"
        >
          Gợi ý đường bay mới nhất của T&apos;Way Air
        </p>

        {/* First row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-5 md:mb-6">
          {LATEST_ROUTES_ROW1.map((destination) => (
            <Link key={destination.id} href={destination.url} className="block">
              {' '}
              <span
                style={{
                  fontWeight: 500,
                  color: '#000000',
                }}
                className="hover:text-blue-600 hover:underline text-sm sm:text-[15px] md:text-[16px] leading-relaxed"
              >
                {destination.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Second row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-5 md:mb-6">
          {LATEST_ROUTES_ROW2.map((destination) => (
            <Link key={destination.id} href={destination.url} className="block">
              <span
                style={{
                  fontWeight: 500,
                  color: '#000000',
                }}
                className="hover:text-blue-600 hover:underline text-sm sm:text-[15px] md:text-[16px] leading-relaxed"
              >
                {destination.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Third row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-5 md:mb-6">
          {LATEST_ROUTES_ROW3.map((destination) => (
            <Link key={destination.id} href={destination.url} className="block">
              <span
                style={{
                  fontWeight: 500,
                  color: '#000000',
                }}
                className="hover:text-blue-600 hover:underline text-sm sm:text-[15px] md:text-[16px] leading-relaxed"
              >
                {destination.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Fourth row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {LATEST_ROUTES_ROW4.map((destination) => (
            <Link key={destination.id} href={destination.url} className="block">
              <span
                style={{
                  fontWeight: 500,
                  color: '#000000',
                }}
                className="hover:text-blue-600 hover:underline text-sm sm:text-[15px] md:text-[16px] leading-relaxed"
              >
                {destination.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDestinationsSection;
