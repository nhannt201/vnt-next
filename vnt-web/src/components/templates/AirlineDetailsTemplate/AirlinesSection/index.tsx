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
    url: '#',
  },
  {
    id: 2,
    name: 'Cathay Pacific',
    logoPath: '/images/airlines/cathay-pacific.png',
    url: '#',
  },
  {
    id: 3,
    name: 'Delta Airlines',
    logoPath: '/images/airlines/delta-airlines.png',
    url: '#',
  },
  {
    id: 4,
    name: 'Korean Air',
    logoPath: '/images/airlines/korean-air.png',
    url: '#',
  },
  {
    id: 5,
    name: 'Malaysia Airlines',
    logoPath: '/images/airlines/malaysia-airines.png',
    url: '#',
  },
  {
    id: 6,
    name: 'Philippine Airlines',
    logoPath: '/images/airlines/philippine-airlines.png',
    url: '#',
  },
  {
    id: 7,
    name: 'Singapore Airlines',
    logoPath: '/images/airlines/singapore-airlines.png',
    url: '#',
  },
  { id: 8, name: 'Swiss', logoPath: '/images/airlines/swiss.png', url: '#' },
  {
    id: 9,
    name: 'Turkish Airlines',
    logoPath: '/images/airlines/turkish-airlines.png',
    url: '#',
  },
  {
    id: 10,
    name: 'Vietnam Airlines',
    logoPath: '/images/airlines/vietnam-airlines.png',
    url: '#',
  },
];

const AirlinesSection = () => {
  return (
    <section className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto pt-8 md:pt-12 pb-20">
      <h2
        style={{
          fontWeight: 600,
          fontSize: '23px',
          color: '#000000',
        }}
        className="text-left mb-4"
      >
        Đối tác hãng hàng không khác của chúng tôi
      </h2>
      <p
        style={{
          fontWeight: 400,
          fontSize: '16px',
          color: '#000000',
        }}
        className="text-left mb-6"
      >
        Chúng tôi hợp tác với nhiều hàng không trong nước và ngoài nước. Sẽ chắp
        cánh đưa bạn đến mọi địa điểm trên thế giới
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
        {AIRLINES.map((airline) => (
          <Link key={airline.id} href={airline.url} className="block">
            <Image
              src={airline.logoPath}
              alt={airline.name}
              width={209}
              height={40}
              style={{ width: 'auto', height: '40px' }}
              className="object-contain"
            />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default AirlinesSection;
