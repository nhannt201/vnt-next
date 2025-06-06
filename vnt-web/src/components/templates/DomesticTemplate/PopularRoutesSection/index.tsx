'use client';
import { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';

interface RouteItem {
  from: string;
  to: string;
  url: string;
}

const PopularRoutesSection = () => {
  // Mock data for popular flight routes
  const popularRoutes = useMemo(
    () => [
      { from: 'Hà Nội', to: 'TP Hồ Chí Minh', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Đà Nẵng', url: '#' },
      { from: 'Hà Nội', to: 'Đà Nẵng', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Nha Trang', url: '#' },
      { from: 'Hà Nội', to: 'Phú Quốc', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Phú Quốc', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Hải Phòng', url: '#' },
      { from: 'Đà Nẵng', to: 'Đà Lạt', url: '#' },
      { from: 'Hà Nội', to: 'Nha Trang', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Huế', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Pleiku', url: '#' },
      { from: 'Hà Nội', to: 'Quy Nhơn', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Quy Nhơn', url: '#' },
      { from: 'Hà Nội', to: 'Điện Biên', url: '#' },
      { from: 'Hà Nội', to: 'Côn Đảo', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Côn Đảo', url: '#' },
      { from: 'Đà Nẵng', to: 'TP Hồ Chí Minh', url: '#' },
      { from: 'Đà Nẵng', to: 'Hà Nội', url: '#' },
      { from: 'Cần Thơ', to: 'Hà Nội', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Vinh', url: '#' },
      { from: 'Đà Lạt', to: 'Hà Nội', url: '#' },
      { from: 'Buôn Ma Thuột', to: 'Hà Nội', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Buôn Ma Thuột', url: '#' },
      { from: 'TP Hồ Chí Minh', to: 'Thanh Hóa', url: '#' },
    ],
    []
  );

  // We'll organize the routes into columns for desktop view
  const [columnsData, setColumnsData] = useState<RouteItem[][]>([]);

  // Custom scrollbar states and ref
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollbarWidth, setScrollbarWidth] = useState<number>(0);
  const [scrollPosition, setScrollPosition] = useState<number>(0);

  useEffect(() => {
    // Organize data into 4 columns, 6 items each
    const itemsPerColumn = 6;
    const columns: RouteItem[][] = [];

    for (let i = 0; i < 4; i++) {
      columns.push(
        popularRoutes.slice(i * itemsPerColumn, (i + 1) * itemsPerColumn)
      );
    }
    setColumnsData(columns);
  }, [popularRoutes]); // Handle scrollbar click to position the scroll
  const handleScrollbarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (scrollContainerRef.current) {
      const { clientWidth, scrollWidth } = scrollContainerRef.current;

      // If there's no need for scrolling, exit early
      if (scrollWidth <= clientWidth) return;

      const { left, width } = e.currentTarget.getBoundingClientRect();
      const clickPosition = e.clientX - left;

      // Calculate new scroll position based on click position
      const clickPositionRatio = clickPosition / width;
      const newScrollPosition =
        (scrollWidth - clientWidth) * clickPositionRatio;

      // Smooth scroll to the new position
      scrollContainerRef.current.scrollTo({
        left: newScrollPosition,
        behavior: 'smooth',
      });
    }
  };
  useEffect(() => {
    const updateScrollbarWidth = () => {
      if (scrollContainerRef.current) {
        const { scrollWidth, clientWidth } = scrollContainerRef.current;
        const scrollableWidth = scrollWidth - clientWidth;

        if (scrollableWidth > 0) {
          // Calculate scrollbar width as a percentage of the container width
          const containerWidth = clientWidth;
          const viewportRatio = clientWidth / scrollWidth;
          setScrollbarWidth(Math.max(containerWidth * viewportRatio, 50)); // Minimum thumb size of 50px
        } else {
          setScrollbarWidth(0); // Hide scrollbar if no scrolling is needed
        }
      }
    };

    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } =
          scrollContainerRef.current;
        const maxScrollLeft = scrollWidth - clientWidth;

        if (maxScrollLeft <= 0) {
          setScrollPosition(0);
          return;
        }

        // Calculate scroll position as percentage
        const scrollPercentage = scrollLeft / maxScrollLeft;
        const maxScrollPosition = clientWidth - scrollbarWidth;
        setScrollPosition(Math.max(0, scrollPercentage * maxScrollPosition));
      }
    };

    // Initial calculation
    updateScrollbarWidth();

    // Add listeners
    const currentRef = scrollContainerRef.current;
    if (currentRef) {
      currentRef.addEventListener('scroll', handleScroll);
      window.addEventListener('resize', updateScrollbarWidth);
    }

    // Clean up
    return () => {
      if (currentRef) {
        currentRef.removeEventListener('scroll', handleScroll);
      }
      window.removeEventListener('resize', updateScrollbarWidth);
    };
  }, [scrollbarWidth]);
  return (
    <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto pb-[20px] xss:pb-[60px] pt-[30px] sm:pt-[20px] md:pt-[53px]">
      <div className="text-center mb-2 xss:mb-8">
        <h2
          className="text-[16px] sm:text-[20px] md:text-[23px] font-semibold text-[#1D4DE1]"
          style={{ fontWeight: 600 }}
        >
          Chặng bay nổi bật
        </h2>
      </div>
      {/* Desktop view - 4 columns grid */}
      <div className="hidden lg:grid grid-cols-4 gap-x-8 gap-y-4">
        {columnsData.map((column, colIndex) => (
          <div key={colIndex} className="flex flex-col space-y-4">
            {column.map((route, index) => (
              <Link
                key={`${colIndex}-${index}`}
                href={route.url}
                className="text-black hover:text-gray-700 hover:underline transition-colors text-[14px] xss:text-[16px]"
                style={{ fontWeight: 400 }}
              >
                Vé máy bay {route.from} - {route.to}
              </Link>
            ))}
          </div>
        ))}
      </div>

      {/* Mobile view - horizontal scrolling */}
      <div className="relative lg:hidden">
        {/* Scrollable container */}
        <div
          ref={scrollContainerRef}
          className="flex flex-row overflow-x-auto gap-6 py-4 px-2"
          style={{
            scrollBehavior: 'smooth',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          <style jsx>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          {columnsData.map((column, colIndex) => (
            <div
              key={colIndex}
              className="flex-shrink-0 flex flex-col space-y-4 min-w-[260px]"
            >
              {column.map((route, index) => (
                <Link
                  key={`${colIndex}-${index}`}
                  href={route.url}
                  className="text-black hover:text-gray-700 hover:underline transition-colors whitespace-nowrap text-[16px]"
                  style={{ fontWeight: 400 }}
                >
                  Vé máy bay {route.from} - {route.to}
                </Link>
              ))}
            </div>
          ))}
        </div>{' '}
        {/* Custom scrollbar */}
        <div
          className="relative h-[6px] bg-[#E8E8E8] rounded-full mt-6 cursor-pointer mx-[110px] sm:mx-[80px] md:mx-[60px]"
          onClick={handleScrollbarClick}
        >
          {scrollbarWidth > 0 && (
            <div
              className="absolute h-full bg-[#1D4DE1] rounded-full transition-all duration-200 hover:bg-[#1540c9]"
              style={{
                width: `${scrollbarWidth}px`,
                left: `${scrollPosition}px`,
              }}
            ></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PopularRoutesSection;
