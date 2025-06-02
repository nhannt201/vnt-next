'use client';
import React from 'react';
import Image from 'next/image';

interface TopBarProps {
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const TopBar: React.FC<TopBarProps> = ({ searchOpen, setSearchOpen }) => {
  return (
    <div className="bg-gradient-to-r from-[#1D4DE1] to-[#0038AB] w-auto h-[75px] rounded-[50px] relative mx-[50px]">
      {/* Left side: Logo and Search */}
      <div className="h-full relative">
        {/* Logo with text for desktop */}
        <div className="hidden md:block absolute" style={{ width: '357px', height: '52px', left: '20px', top: '12px', bottom: '12px' }}>
          <div className="absolute" style={{ width: '52px', height: '52px', left: '0px', top: '0px' }}>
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
          <div className="absolute flex flex-col justify-center" style={{ width: '295px', left: '62px', top: '0', bottom: '0' }}>
            <span className="font-hahmlet font-bold text-[20px] leading-[100%] tracking-[1%] text-[#EFCA7A] w-full text-left">
              CTCP VIETNAM TICKETS
            </span>
            <span className="font-roboto font-medium text-[14px] leading-[18px] text-white w-full text-left mt-1.5">
              Chuyên Nghiệp - Tận Tâm - Uy Tín - Giá Rẻ
            </span>
          </div>
        </div>
        
        {/* Small logo for mobile */}
        <div className="absolute block md:hidden" style={{ left: '20px', top: '12px' }}>
          <Image
            src="/images/common/logo.png"
            alt="Vietnam Tickets"
            width={50}
            height={50}
            style={{ width: 'auto', height: 'auto' }}
            className="object-contain"
            priority
          />
        </div>

        {/* Search field - expanded/collapsed based on screen size */}
        <div className="absolute hidden sm:block" style={{ left: '379px', top: '20px' }}>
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
              />
            </div>
          </div>
          
          {/* Icon-only search for medium screens */}
          <div 
            className="sm:block md-lg:hidden p-2 rounded-full bg-white cursor-pointer"
            onClick={() => setSearchOpen(true)}
          >
            <Image
              src="/images/common/search.svg"
              alt="Search"
              width={20}
              height={20}
              style={{ width: 'auto', height: 'auto' }}
            />
          </div>
        </div>
        
        {/* Search icon - mobile only */}
        <div className="absolute block sm:hidden" style={{ left: '80px', top: '20px' }}>
          <div 
            className="p-2 rounded-full bg-white cursor-pointer"
            onClick={() => setSearchOpen(true)}
          >
            <Image
              src="/images/common/search.svg"
              alt="Search"
              width={20}
              height={20}
              style={{ width: 'auto', height: 'auto' }}
            />
          </div>
        </div>
      </div>
      
      {/* Right side elements */}
      <div className="absolute right-6" style={{ top: '15px' }}>
        <div className="flex items-center gap-2">
          {/* Login/Register */}
          <div className="flex items-center gap-2 text-white">
            <div className="flex-shrink-0">
              <Image
                src="/images/common/user.svg"
                alt="User"
                width={20}
                height={20}
                style={{ width: 'auto', height: 'auto' }}
              />
            </div>
            <div className="hidden xl:flex items-center">
              <span className="whitespace-nowrap">Đăng nhập</span>
              <span className="px-2 text-white">|</span>
              <span className="whitespace-nowrap">Đăng ký</span>
            </div>
          </div>

          {/* Vertical divider */}
          <div className="mx-5 hidden sm:block">
            <div className="w-px h-[45px] bg-white"></div>
          </div>

          {/* Support 24/7 */}
          <div className="flex items-center justify-center border border-white rounded-full h-[45px] xl:w-[160px] w-[45px]">
            <div className="flex-shrink-0 mx-auto xl:mx-0 xl:ml-[0px] xl:mr-[10px]">
              <Image
                src="/images/common/support.png"
                alt="Support 24/7"
                width={35}
                height={35}
                style={{ width: 'auto', height: 'auto' }}
              />
            </div>
            <div className="hidden xl:flex flex-col ml-2 mr-1">
              <span className="text-white text-xs whitespace-nowrap">Hỗ trợ 24/7</span>
              <span className="text-[#FFD67D] font-extrabold text-base tracking-[1%] whitespace-nowrap">
                1900 3173
              </span>
            </div>
          </div>
          
          {/* Book Flight Button */}
          <div className="flex items-center justify-center bg-[#FFD67D] rounded-[50px] h-[45px] ml-[15px] 2xl:w-auto w-[45px]">
            <div className="flex-shrink-0 mx-auto 2xl:mx-0 2xl:ml-[5px] 2xl:mr-[10px]">
              <Image
                src="/images/common/airplane.svg"
                alt="Airplane"
                width={35}
                height={35}
                style={{ width: 'auto', height: 'auto' }}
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
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setSearchOpen(false)}
          ></div>
          <div className="fixed top-20 left-1/2 transform -translate-x-1/2 w-[90%] max-w-md z-50">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Nhập nội dung cần tìm..." 
                className="pl-3 pr-10 py-3 rounded-[50px] w-full h-[45px] text-sm bg-white placeholder-black shadow-lg"
                autoFocus
              />
              <button 
                className="absolute top-1/2 right-3 transform -translate-y-1/2"
                onClick={() => setSearchOpen(false)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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