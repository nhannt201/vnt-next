'use client';
import { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface DestinationItem {
  name: string;
  url: string;
}

const PopularDestinationsSection = () => {
  // Create an array of 20 destination items (4 columns x 5 rows)
  const destinations = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      name: 'Vé máy bay đi Hàn Quốc',
      url: '#',
    }));
  }, []);

  return (
    <section 
      className="w-full py-12 sm:py-16 md:py-20"
      style={{
        background: 'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #CEE6F8 100%)'
      }}
    >
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto">
        {/* Section Title and Subtitle - left aligned */}
        <div className="mb-6 sm:mb-8 md:mb-10">
          <h2 className="text-xl text-[16px] sm:text-[20px] md:text-[23px] font-bold mb-2">
            Điểm đến phổ biến
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Kiểm tra những tuyến đường phổ biến trên Vietnam Tickets
          </p>
        </div>
        
        {/* Cards Container - 4 columns grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-[25px]">
          {destinations.map((destination, index) => (
            <Link 
              key={index} 
              href={destination.url}
              className="bg-white rounded-[5px] flex items-center overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              style={{ width: '262px', height: '65px' }}
            >
              {/* Thumbnail */}
              <div className="flex-shrink-0">
                <Image
                  src="/images/thumbnails/mini-thumb.png"
                  alt={destination.name}
                  width={110}
                  height={65}
                  className="object-cover"
                />
              </div>
              
              {/* Destination Name */}
              <div className="flex-grow px-3">
                <p className="text-sm font-medium text-gray-800 line-clamp-2">
                  {destination.name}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDestinationsSection;
