import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface NavBarProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const NavBar: React.FC<NavBarProps> = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  return (
    <div className="bg-white mt-4 w-full">
      <div className="mx-auto">
        <nav className="flex items-center">
          {/* Logo - stays on the left */}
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
          
          {/* Menu Items - positioned after logo on the left */}
          <div className="hidden xs:flex flex-wrap md:space-x-6 space-x-2 ml-6 overflow-hidden">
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
          
          {/* Mobile search bar replaces menu on xs screens */}
          <div className="flex xs:hidden w-full max-w-[200px] mx-auto my-4">
            <input 
              type="text" 
              placeholder="Nhập nội dung cần tìm..." 
              className="pl-3 pr-10 py-1.5 rounded-[50px] w-full h-[35px] text-sm bg-white placeholder-black border border-gray-300"
            />
            <div className="absolute right-3 transform translate-y-1/2">
              <Image
                src="/images/common/search.svg"
                alt="Search"
                width={16}
                height={16}
                style={{ width: 'auto', height: 'auto' }}
              />
            </div>
          </div>
          
          {/* Mobile User and Menu Icons - Only visible on xs screens */}
          <div className="flex xs:hidden items-center gap-4 ml-auto mr-4">
            <div className="cursor-pointer">
              <Image
                src="/images/common/user-mb.svg"
                alt="User"
                width={25}
                height={25}
                style={{ width: 'auto', height: 'auto' }}
              />
            </div>
            <div className="cursor-pointer" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Image
                src="/images/common/hamburger.svg"
                alt="Menu"
                width={25}
                height={25}
                style={{ width: 'auto', height: 'auto' }}
              />
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default NavBar;
