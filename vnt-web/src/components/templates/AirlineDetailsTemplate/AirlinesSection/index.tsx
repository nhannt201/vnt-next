'use client';
import Link from 'next/link';
import Image from 'next/image';

// Define airline interface
interface Airline {
  id: number;
  name: string;
  logoPath: string;
  url: string;
}

// Mock data for airlines
const AIRLINES: Airline[] = [
  {
    id: 1,
    name: 'Bamboo Airways',
    logoPath: '/images/airlines/bamboo-airways.png',
    url: '/chi-tiet-hang-bay',
  },
  {
    id: 2,
    name: 'Cathay Pacific',
    logoPath: '/images/airlines/cathay-pacific.png',
    url: '/chi-tiet-hang-bay',
  },
  {
    id: 3,
    name: 'Delta Airlines',
    logoPath: '/images/airlines/delta-airlines.png',
    url: '/chi-tiet-hang-bay',
  },
  {
    id: 4,
    name: 'Korean Air',
    logoPath: '/images/airlines/korean-air.png',
    url: '/chi-tiet-hang-bay',
  },
  {
    id: 5,
    name: 'Malaysia Airlines',
    logoPath: '/images/airlines/malaysia-airines.png',
    url: '/chi-tiet-hang-bay',
  },
  {
    id: 6,
    name: 'Philippine Airlines',
    logoPath: '/images/airlines/philippine-airlines.png',
    url: '/chi-tiet-hang-bay',
  },
  {
    id: 7,
    name: 'Singapore Airlines',
    logoPath: '/images/airlines/singapore-airlines.png',
    url: '/chi-tiet-hang-bay',
  },
  {
    id: 8,
    name: 'Swiss',
    logoPath: '/images/airlines/swiss.png',
    url: '/chi-tiet-hang-bay',
  },
  {
    id: 9,
    name: 'Turkish Airlines',
    logoPath: '/images/airlines/turkish-airlines.png',
    url: '/chi-tiet-hang-bay',
  },
  {
    id: 10,
    name: 'Vietnam Airlines',
    logoPath: '/images/airlines/vietnam-airlines.png',
    url: '/chi-tiet-hang-bay',
  },
];

const AirlinesSection = () => {
  return (
    <section className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto pt-6 sm:pt-8 md:pt-12 pb-12 sm:pb-16 md:pb-20">
      <h2
        style={{
          fontWeight: 600,
          color: '#000000',
        }}
        className="text-left mb-3 sm:mb-4 text-[18px] sm:text-[20px] md:text-[23px]"
      >
        Đối tác hãng hàng không khác của chúng tôi
      </h2>
      <p
        style={{
          fontWeight: 400,
          color: '#000000',
        }}
        className="text-left mb-4 sm:mb-5 md:mb-6 text-sm sm:text-[15px] md:text-[16px] leading-relaxed"
      >
        Chúng tôi hợp tác với nhiều hàng không trong nước và ngoài nước. Sẽ chắp
        cánh đưa bạn đến mọi địa điểm trên thế giới
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
        {AIRLINES.map((airline) => (
          <Link key={airline.id} href={airline.url} className="block">
            {' '}
            <Image
              src={airline.logoPath}
              alt={airline.name}
              width={209}
              height={40}
              style={{ width: 'auto', height: '32px' }}
              className="object-contain sm:h-[36px] md:h-[40px] hover:opacity-80 transition-opacity"
            />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default AirlinesSection;
