'use client';
import React from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

interface TopBarProps {
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const TopBar: React.FC<TopBarProps> = ({ searchOpen, setSearchOpen }) => {
  const pathname = usePathname();
  const handleCallSupport = () => {
    window.location.href = 'tel:19003173';
  };

  return (
    <div
      className={`bg-gradient-to-r from-[#1D4DE1] to-[#0038AB] w-auto h-[50px] xss:h-[75px] rounded-[0px] xss:rounded-[50px] relative mx-[0px] xss:mx-[50px] h-[50px] xss:h-[75px] ${pathname !== '/' ? 'hidden xss:block' : ''}`}
    >
      {/* Left side: Logo and Search */}
      <div className="h-full relative">
        {/* Logo with text - always show */}
        <div className="absolute w-[250px] xs:w-[300px] xss:w-[357px] h-[35px] xs:h-[40px] xss:h-[52px] left-[10px] xs:left-[15px] xss:left-[20px] top-[7px] xs:top-[5px] xss:top-[12px]">
          <div className="absolute w-[30px] xs:w-[35px] xss:w-[52px] h-[30px] xs:h-[35px] xss:h-[52px] left-[0px] top-[0px]">
            <Image
              src="/images/common/award.png"
              alt="Award"
              width={52}
              height={52}
              style={{ width: 'auto', height: 'auto' }}
              className="object-contain"
              priority
            />
          </div>
          <div className="absolute flex flex-col justify-center w-[210px] xs:w-[250px] xss:w-[295px] left-[35px] xs:left-[40px] xss:left-[62px] top-[0] bottom-[0]">
            <span className="font-hahmlet font-bold text-[12px] xs:text-[14px] xss:text-[20px] leading-[100%] tracking-[1%] text-[#EFCA7A] w-full text-left">
              CTCP VIETNAM TICKETS
            </span>
            <span className="font-roboto font-medium text-[9px] xs:text-[10px] xss:text-[14px] leading-[10px] xs:leading-[12px] xss:leading-[18px] text-white w-full text-left mt-[1px] xs:mt-[2px] xss:mt-1.5">
              Chuyên Nghiệp - Tận Tâm - Uy Tín - Giá Rẻ
            </span>
          </div>
        </div>

        {/* Mobile Support - nằm ngang hàng với logo */}
        <div className="xss:hidden absolute top-[7px] xs:top-[5px] right-[10px] xs:right-[15px]">
          <div
            className="flex items-center justify-center border border-white rounded-full h-[35px] xs:h-[40px] w-[100px] xs:w-[110px] cursor-pointer hover:bg-white hover:bg-opacity-10 transition-colors"
            onClick={handleCallSupport}
          >
            <div className="flex-shrink-0 mr-[5px] xs:mr-[7px]">
              <Image
                src="/images/common/support.png"
                alt="Support 24/7"
                width={22}
                height={22}
                className="xs:w-[25px] xs:h-[25px]"
                style={{ width: 'auto', height: 'auto' }}
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-white text-[9px] xs:text-[10px] whitespace-nowrap leading-[10px] xs:leading-[11px]">
                Hỗ trợ 24/7
              </span>
              <span className="text-[#FFD67D] font-extrabold text-[11px] xs:text-[13px] tracking-[1%] whitespace-nowrap leading-[12px] xs:leading-[14px]">
                1900 3173
              </span>
            </div>
          </div>
        </div>

        {/* Search field - only show on xss and above */}
        <div
          className="absolute hidden xss:block"
          style={{ left: '379px', top: '20px' }}
        >
          {/* Full search box for larger screens */}
          <div className="hidden md-lg:block">
            <input
              type="text"
              placeholder="Nhập nội dung cần tìm..."
              className="pl-3 pr-10 py-1.5 rounded-[50px] w-[180px] md:w-[220px] lg:w-[294px] h-[35px] text-sm bg-white placeholder-black"
            />
            <div className="absolute top-1/2 right-3 transform -translate-y-1/2">
              <Image
                src="/images/common/search.svg"
                alt="Search"
                width={16}
                height={16}
                style={{ width: 'auto', height: 'auto' }}
                priority
              />
            </div>
          </div>

          {/* Icon-only search for medium screens */}
          <div
            className="xss:block md-lg:hidden p-2 rounded-full bg-white cursor-pointer"
            onClick={() => setSearchOpen(true)}
          >
            <Image
              src="/images/common/search.svg"
              alt="Search"
              width={20}
              height={20}
              style={{ width: 'auto', height: 'auto' }}
              priority
            />
          </div>
        </div>
      </div>

      {/* Right side elements */}
      <div className="absolute right-3 xss:right-6 top-[2px] xss:top-[15px]">
        <div className="flex items-center gap-2">
          {/* Login/Register - hidden on mobile */}
          <div className="hidden xss:flex items-center gap-2 text-white">
            <div className="flex-shrink-0">
              <Image
                src="/images/common/user.svg"
                alt="User"
                width={20}
                height={20}
                style={{ width: 'auto', height: 'auto' }}
                priority
              />
            </div>
            <div className="hidden xl:flex items-center">
              <span className="whitespace-nowrap">Đăng nhập</span>
              <span className="px-2 text-white">|</span>
              <span className="whitespace-nowrap">Đăng ký</span>
            </div>
          </div>

          {/* Vertical divider - hidden on mobile */}
          <div className="mx-5 hidden xss:block">
            <div className="w-px h-[45px] bg-white"></div>
          </div>

          {/* Support 24/7 - responsive display */}
          <div
            className="hidden xss:flex items-center justify-center border border-white rounded-full h-[45px] xl-lg:w-[160px] w-[45px] cursor-pointer hover:bg-[#3B82F6] hover:bg-opacity-20 transition-colors"
            onClick={handleCallSupport}
          >
            <div className="flex-shrink-0 mx-auto xl-lg:mx-0 xl-lg:ml-[0px] xl-lg:mr-[10px]">
              <Image
                src="/images/common/support.png"
                alt="Support 24/7"
                width={35}
                height={35}
                style={{ width: 'auto', height: 'auto' }}
                priority
              />
            </div>
            <div className="hidden xl-lg:flex flex-col ml-2 mr-1">
              <span className="text-white text-xs whitespace-nowrap">
                Hỗ trợ 24/7
              </span>
              <span className="text-[#FFD67D] font-extrabold text-base tracking-[1%] whitespace-nowrap">
                1900 3173
              </span>
            </div>
          </div>

          {/* Book Flight Button - hidden on mobile */}
          <div
            className="hidden xss:flex items-center justify-center bg-[#FFD67D] rounded-[50px] h-[45px] ml-[15px] 2xl:w-auto w-[45px] cursor-pointer hover:bg-[#F5C26B] transition-colors"
            onClick={handleCallSupport}
          >
            <div className="flex-shrink-0 mx-auto 2xl:mx-0 2xl:ml-[5px] 2xl:mr-[10px]">
              <Image
                src="/images/common/airplane.svg"
                alt="Airplane"
                width={35}
                height={35}
                style={{ width: 'auto', height: 'auto' }}
                priority
              />
            </div>
            <span className="font-roboto font-medium text-[16px] leading-[100%] tracking-[1%] text-transparent bg-clip-text bg-gradient-to-r from-[#1D4DE1] to-[#0038AB] hidden 2xl:inline whitespace-nowrap pr-4">
              Đặt vé máy bay
            </span>
          </div>
        </div>
      </div>

      {/* Expanded Search Overlay */}
      {searchOpen && (
        <>
          <div
            className="fixed inset-0 bg-white bg-opacity-20 z-40"
            onClick={() => setSearchOpen(false)}
          ></div>
          <div className="fixed top-20 left-1/2 transform -translate-x-1/2 w-[90%] max-w-md z-50">
            <div className="relative">
              <input
                type="text"
                placeholder="Nhập nội dung cần tìm..."
                className="pl-3 pr-10 py-3 rounded-[50px] w-full h-[45px] text-sm bg-white placeholder-gray-400 shadow-lg border border-gray-200"
                autoFocus
              />
              <button
                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                onClick={() => setSearchOpen(false)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TopBar;
