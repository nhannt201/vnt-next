import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Header: React.FC = () => {
  return (
    <header className="w-full py-[17px] h-auto bg-white shadow-md">
      {/* Top header with gradient background */}
      <div className="bg-gradient-to-r from-[#1D4DE1] to-[#0038AB] w-auto h-[75px] rounded-[50px] relative mx-[50px]">        {/* Left side: Logo and Search */}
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
              />            </div>            <div className="absolute flex flex-col justify-center" style={{ width: '295px', left: '62px', top: '0', bottom: '0' }}>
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
            />          </div>
            {/* Search field - desktop */}
          <div className="absolute hidden sm:block" style={{ left: '379px', top: '20px' }}>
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
          
          {/* Search icon - mobile only */}
          <div className="absolute block sm:hidden" style={{ left: '80px', top: '20px' }}>
            <div className="p-2 rounded-full bg-white">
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
        
        {/* Right side elements - pushed to the right edge */}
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
            <div className="flex items-center justify-center border border-white rounded-full h-[45px] xl:px-3 p-0 xl:w-auto w-[45px]">
              <div className="flex-shrink-0">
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
            
            {/* Support icon for small screens */}
            <div className="flex sm:hidden items-center mx-2 flex-shrink-0">
              <Image
                src="/images/common/support.png"
                alt="Support 24/7"
                width={35}
                height={35}
                style={{ width: 'auto', height: 'auto' }}
              />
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
      </div>

      {/* Navigation menu */}
      <div className="bg-white mt-4 w-full">
        <div className="mx-auto">
          <nav className="flex items-center overflow-hidden">
            {/* Logo */}
            <div className="py-4 ml-[70px] flex-shrink-0">
              <Link href="/">
                <Image
                  src="/images/common/logo.png"
                  alt="Vietnam Tickets"
                  width={234}
                  height={55}
                  style={{ width: 'auto', height: 'auto' }}
                  className="object-contain hidden sm:block"
                />
                <Image
                  src="/images/common/logo.png"
                  alt="Vietnam Tickets"
                  width={120}
                  height={30}
                  style={{ width: 'auto', height: 'auto' }}
                  className="object-contain block sm:hidden"
                />
              </Link>
            </div>

            {/* Menu Items */}
            <div className="flex flex-wrap md:space-x-6 space-x-2 ml-8 overflow-hidden">
              <Link href="/" className="py-4 font-medium text-sm sm:text-base text-[#3264FF] whitespace-nowrap">
                TRANG CHỦ
              </Link>
              <div className="py-4 font-medium text-sm sm:text-base text-gray-700 cursor-pointer whitespace-nowrap hidden sm:block">
                VÉ MÁY BAY NỘI ĐỊA
              </div>
              <div className="py-4 font-medium text-sm sm:text-base text-gray-700 cursor-pointer whitespace-nowrap hidden md:block">
                VÉ MÁY BAY QUỐC TẾ
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;