'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface TouristAttractionProps {
  imageSrc: string;
  name: string;
  width: number;
  height: number;
  url?: string;
}

const attractions: TouristAttractionProps[] = [
  // Column 1
  {
    imageSrc: '/images/thumbnails/sontra.png',
    name: 'SƠN TRÀ',
    width: 276,
    height: 170,
    url: '#',
  },
  {
    imageSrc: '/images/thumbnails/myan.png',
    name: 'MỸ AN',
    width: 276,
    height: 224,
    url: '#',
  },
  // Column 2
  {
    imageSrc: '/images/thumbnails/haichau.png',
    name: 'HẢI CHÂU',
    width: 276,
    height: 224,
    url: '#',
  },
  {
    imageSrc: '/images/thumbnails/phuocmy.png',
    name: 'PHƯỚC MỸ',
    width: 276,
    height: 198,
    url: '#',
  },
  // Column 3
  {
    imageSrc: '/images/thumbnails/nguhanhson.png',
    name: 'NGŨ HÀNH SƠN',
    width: 276,
    height: 198,
    url: '#',
  },
  {
    imageSrc: '/images/thumbnails/anhaibac.png',
    name: 'AN HẢI BẮC',
    width: 276,
    height: 224,
    url: '#',
  },
  // Column 4
  {
    imageSrc: '/images/thumbnails/mykhe.png',
    name: 'MỸ KHÊ',
    width: 276,
    height: 224,
    url: '#',
  },
  {
    imageSrc: '/images/thumbnails/banahills.png',
    name: 'BÀ NÀ HILLS',
    width: 276,
    height: 170,
    url: '#',
  },
];

const TouristAttractionsSection: React.FC = () => {
  return (
    <section className="py-6 md:py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-[45px] py-6 md:py-[40px] bg-white">
        <h2 className="text-center text-black mb-6 md:mb-8 text-[16px] sm:text-[20px] md:text-[23px] font-semibold">
          NHỮNG ĐỊA ĐIỂM VUI CHƠI, CHECK IN HÓT NHẤT
        </h2>

        {/* Mobile: Two column layout */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {attractions.map((attraction, index) => (
            <AttractionCard key={index} attraction={attraction} />
          ))}
        </div>

        {/* Tablet: Two column layout */}
        <div className="hidden md:grid lg:hidden grid-cols-2 gap-4">
          {attractions.map((attraction, index) => (
            <AttractionCard key={index} attraction={attraction} />
          ))}
        </div>

        {/* Desktop: Four column layout */}
        <div className="hidden lg:flex justify-between gap-6">
          {/* Column 1 */}
          <div className="flex flex-col gap-6">
            <AttractionCard attraction={attractions[0]} />
            <AttractionCard attraction={attractions[1]} />
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-6">
            <AttractionCard attraction={attractions[2]} />
            <AttractionCard attraction={attractions[3]} />
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-6">
            <AttractionCard attraction={attractions[4]} />
            <AttractionCard attraction={attractions[5]} />
          </div>

          {/* Column 4 */}
          <div className="flex flex-col gap-6">
            <AttractionCard attraction={attractions[6]} />
            <AttractionCard attraction={attractions[7]} />
          </div>
        </div>
      </div>
    </section>
  );
};

const AttractionCard: React.FC<{ attraction: TouristAttractionProps }> = ({
  attraction,
}) => {
  return (
    <Link href={attraction.url || '#'} className="block relative group">
      <div className="relative w-full overflow-hidden rounded-lg aspect-[16/10] md:aspect-[4/3] lg:aspect-auto lg:h-auto">
        <div
          className="hidden lg:block relative w-full overflow-hidden rounded-lg"
          style={{ width: attraction.width, height: attraction.height }}
        >
          <Image
            src={attraction.imageSrc}
            alt={attraction.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover"
          />
        </div>

        <div className="lg:hidden relative w-full h-full">
          <Image
            src={attraction.imageSrc}
            alt={attraction.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover"
          />
        </div>

        {/* Mobile/Tablet: Always visible overlay */}
        <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-center pb-4">
          <h3 className="text-white text-center text-sm md:text-lg font-semibold px-2 drop-shadow-lg">
            {attraction.name}
          </h3>
        </div>

        {/* Desktop: Hover effect overlay */}
        <div className="hidden lg:block absolute inset-0 bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-300 shadow-lg"></div>

        <div className="hidden lg:flex absolute inset-0 items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h3 className="text-white text-center text-xl xl:text-2xl font-semibold px-2">
            {attraction.name}
          </h3>
        </div>
      </div>
    </Link>
  );
};

export default TouristAttractionsSection;
