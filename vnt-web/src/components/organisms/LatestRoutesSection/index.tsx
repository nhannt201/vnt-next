'use client';
import { useMemo } from 'react';
import Link from 'next/link';

interface RouteItem {
  from: string;
  to: string;
  url: string;
}

const LatestRoutesSection = () => {
  // Mock data for latest domestic flight routes
  const latestRoutes = useMemo(
    () => [
      { from: 'TP Hồ Chí Minh', to: 'Đà Lạt', url: '#' },
      { from: 'Hà Nội', to: 'Phú Quốc', url: '#' },
      { from: 'Đà Nẵng', to: 'Nha Trang', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Quy Nhơn', url: '#' },
      { from: 'Hà Nội', to: 'Buôn Ma Thuột', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Pleiku', url: '#' },
      { from: 'Đà Nẵng', to: 'Côn Đảo', url: '#' },
      { from: 'Hà Nội', to: 'Cà Mau', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Điện Biên', url: '#' },
      { from: 'Đà Nẵng', to: 'Phú Yên', url: '#' },
      { from: 'Hà Nội', to: 'Rạch Giá', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Tuy Hòa', url: '#' },
      { from: 'Đà Nẵng', to: 'Đà Lạt', url: '#' },
      { from: 'Hà Nội', to: 'Vân Đồn', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Chu Lai', url: '#' },
      { from: 'Đà Nẵng', to: 'Cần Thơ', url: '#' },
    ],
    []
  );

  // Organize routes into 4 columns with 4 routes each
  const columnsData = useMemo(() => {
    const itemsPerColumn = 4;
    const columns: RouteItem[][] = [];

    for (let i = 0; i < 4; i++) {
      columns.push(
        latestRoutes.slice(i * itemsPerColumn, (i + 1) * itemsPerColumn)
      );
    }
    return columns;
  }, [latestRoutes]);

  return (
    <section className="w-full bg-[#FAFAFA] py-[30px] md:py-[40px] lg:py-[60px]">
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto">
        {' '}
        {/* Section Title */}
        <div className="mb-[10px] md:mb-[20px]">
          <h2
            className="text-[16px] sm:text-[20px] md:text-[23px] font-semibold text-black md:text-[#1D4DE1] text-left py-[5px]"
            style={{ fontWeight: 600 }}
          >
            Đường bay nội địa mới nhất
          </h2>
        </div>
        {/* Content Container */}
        <div className="bg-white rounded-[5px] p-[25px]">
          {/* Desktop view - 4 columns grid */}
          <div className="hidden md:grid grid-cols-4 gap-x-6 gap-y-4">
            {columnsData.map((column, colIndex) => (
              <div key={colIndex} className="flex flex-col space-y-4">
                {column.map((route, index) => (
                  <Link
                    key={`${colIndex}-${index}`}
                    href={route.url}
                    className="text-black hover:text-gray-700 hover:underline transition-colors text-[16px]"
                    style={{
                      fontWeight: 400,
                      fontSize: 16,
                    }}
                  >
                    {route.from} - {route.to}
                  </Link>
                ))}
              </div>
            ))}
          </div>

          {/* Mobile view - 2 columns with horizontal scroll */}
          <div className="md:hidden">
            <style jsx>{`
              .scrollbar-hide {
                -ms-overflow-style: none;
                scrollbar-width: none;
              }
              .scrollbar-hide::-webkit-scrollbar {
                display: none;
              }
            `}</style>

            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex gap-6 min-w-max pb-2">
                {columnsData.map((column, colIndex) => (
                  <div
                    key={colIndex}
                    className="flex-shrink-0 w-[200px] flex flex-col space-y-4"
                  >
                    {column.map((route, index) => (
                      <Link
                        key={`${colIndex}-${index}`}
                        href={route.url}
                        className="text-black hover:text-gray-700 hover:underline transition-colors text-[16px] whitespace-nowrap"
                        style={{
                          fontWeight: 400,
                          fontSize: 16,
                          color: '#000000',
                        }}
                      >
                        {route.from} - {route.to}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestRoutesSection;
