'use client';
import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface DestinationItem {
  name: string;
  url: string;
}

const PopularDestinationsSection = () => {
  // Mock data for popular destinations
  const popularDestinations = useMemo(
    () => [
      { name: 'Vé máy bay đi Hàn Quốc', url: '#' },
      { name: 'Vé máy bay đi Nhật Bản', url: '#' },
      { name: 'Vé máy bay đi HongKong', url: '#' },
      { name: 'Vé máy bay đi Thái Lan', url: '#' },
      { name: 'Vé máy bay đi Đức', url: '#' },
      { name: 'Vé máy bay đi Mỹ', url: '#' },
      { name: 'Vé máy bay đi Trung Quốc', url: '#' },
      { name: 'Vé máy bay đi Đài Loan', url: '#' },
      { name: 'Vé máy bay đi Úc', url: '#' },
      { name: 'Vé máy bay đi Canada', url: '#' },
      { name: 'Vé máy bay đi Singapore', url: '#' },
      { name: 'Vé máy bay đi Anh', url: '#' },
      { name: 'Vé máy bay đi Thụy Điển', url: '#' },
      { name: 'Vé máy bay đi Thụy Sĩ', url: '#' },
      { name: 'Vé máy bay đi London', url: '#' },
      { name: 'Vé máy bay đi Philippines', url: '#' },
      { name: 'Vé máy bay đi Ba Lan', url: '#' },
      { name: 'Vé máy bay đi Brasil', url: '#' },
      { name: 'Vé máy bay đi Dubai', url: '#' },
      { name: 'Vé máy bay đi Pháp', url: '#' },
    ],
    []
  );

  // We'll organize the destinations into rows and columns for the grid
  const [gridData, setGridData] = useState<DestinationItem[][]>([]);
  useEffect(() => {
    // For desktop view, organize all data into rows of 4 items each
    const itemsPerRow = 4;
    const rows: DestinationItem[][] = [];

    // Calculate how many full rows we need
    const numRows = Math.ceil(popularDestinations.length / itemsPerRow);

    // Create rows with 4 items each
    for (let i = 0; i < numRows; i++) {
      rows.push(
        popularDestinations.slice(i * itemsPerRow, (i + 1) * itemsPerRow)
      );
    }
    setGridData(rows);
  }, [popularDestinations]);
  return (
    <div
      className="w-full py-4 md:py-12"
      style={{
        background:
          'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #CEE6F8 100%)',
      }}
    >
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto">
        {' '}
        <div className="mb-6">
          <h2
            className="text-[16px] sm:text-[20px] md:text-[23px]"
            style={{ fontWeight: 600 }}
          >
            Điểm đến phổ biến
          </h2>
          <p
            className="text-[14px] sm:text-[15px] md:text-[16px]"
            style={{ fontWeight: 300 }}
          >
            Kiểm tra những tuyến đường phổ biến trên Vietnam Tickets
          </p>
        </div>
        {/* Large desktop view (1200px+) - regular grid */}
        <div className="hidden xl:block">
          {gridData.map((row, rowIndex) => (
            <div key={rowIndex} className="flex mb-6">
              {row.map((destination, colIndex) => (
                <Link
                  key={`${rowIndex}-${colIndex}`}
                  href={destination.url}
                  className="mr-6 last:mr-0"
                >
                  <div
                    className="flex items-center bg-white shadow-sm rounded-md"
                    style={{
                      width: '262px',
                      height: '65px',
                      borderRadius: '5px',
                    }}
                  >
                    <div className="flex-shrink-0">
                      <Image
                        src="/images/thumbnails/mini-thumb.png"
                        alt={destination.name}
                        width={110}
                        height={65}
                        className="rounded-l-md object-cover"
                      />
                    </div>
                    <div className="ml-4 flex-1 pr-2">
                      <p className="text-[14px] text-gray-800 font-medium">
                        {destination.name}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ))}
        </div>
        {/* Medium screens - tablet/small desktop (768px-1200px) */}
        <div className="hidden md:block xl:hidden pb-4">
          <div
            className="scroll-container overflow-x-auto"
            style={{ scrollBehavior: 'smooth' }}
          >
            <div style={{ minWidth: '1100px' }}>
              {' '}
              {/* Ensure container is wide enough to prevent wrapping */}
              {gridData.map((row, rowIndex) => (
                <div key={rowIndex} className="flex mb-6">
                  {row.map((destination, colIndex) => (
                    <Link
                      key={`${rowIndex}-${colIndex}`}
                      href={destination.url}
                      className="mr-6 last:mr-0"
                    >
                      <div
                        className="flex items-center bg-white shadow-sm rounded-md"
                        style={{
                          width: '262px',
                          height: '65px',
                          borderRadius: '5px',
                        }}
                      >
                        <div className="flex-shrink-0">
                          <Image
                            src="/images/thumbnails/mini-thumb.png"
                            alt={destination.name}
                            width={110}
                            height={65}
                            className="rounded-l-md object-cover"
                          />
                        </div>
                        <div className="ml-4 flex-1 pr-2">
                          <p className="text-[14px] text-gray-800 font-medium">
                            {destination.name}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Mobile view - horizontally scrollable section with 3 rows */}
        <div className="md:hidden pb-4">
          <div
            className="scroll-container overflow-x-auto"
            style={{ scrollBehavior: 'smooth' }}
          >
            <div style={{ minWidth: '1100px' }}>
              {' '}
              {/* Ensure container is wide enough to prevent wrapping */}
              {gridData.slice(0, 3).map((row, rowIndex) => (
                <div key={rowIndex} className="flex mb-6">
                  {row.map((destination, colIndex) => (
                    <Link
                      key={`${rowIndex}-${colIndex}`}
                      href={destination.url}
                      className="mr-6 last:mr-0"
                    >
                      <div
                        className="flex items-center bg-white shadow-sm rounded-md"
                        style={{
                          width: '262px',
                          height: '65px',
                          borderRadius: '5px',
                        }}
                      >
                        <div className="flex-shrink-0">
                          <Image
                            src="/images/thumbnails/mini-thumb.png"
                            alt={destination.name}
                            width={110}
                            height={65}
                            className="rounded-l-md object-cover"
                          />
                        </div>
                        <div className="ml-4 flex-1 pr-2">
                          <p className="text-[14px] text-gray-800">
                            {destination.name}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopularDestinationsSection;
