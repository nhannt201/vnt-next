import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

interface MenuItem {
  href: string;
  label: string;
}

interface NavBarProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  menuItems: MenuItem[];
}

const NavBar: React.FC<NavBarProps> = ({ mobileMenuOpen, setMobileMenuOpen, menuItems }) => {
  const pathname = usePathname();
  
  return (
    <div className="bg-white xss:mt-4 w-full xss:h-[75px]">
      <div className="mx-auto">
        <nav className="flex items-center">
          {/* Logo - stays on the left */}
          <div className="xss:py-4 xss:ml-[70px] mx-[20px] xss:mx-0 flex-shrink-0">
            <Link href="/">
              <Image
                src="/images/common/logo.png"
                alt="Vietnam Tickets"
                width={234}
                height={55}
                style={{ width: 'auto', height: 'auto' }}
                className="object-contain hidden xss:block"
              />
              <Image
                src="/images/common/logo.png"
                alt="Vietnam Tickets"
                width={120}
                height={30}
                style={{ width: 'auto', height: 'auto' }}
                className="object-contain block xss:hidden"
              />
            </Link>
          </div>
          
          {/* Menu Items - positioned after logo on the left */}
          <div className="ml-6 flex-1 overflow-hidden mr-6">            {/* Desktop Menu */}
            <div className="hidden xss:flex overflow-x-auto scrollbar-hide pr-4">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link 
                    key={item.href}
                    href={item.href} 
                    className={`py-4 font-medium text-sm sm:text-base whitespace-nowrap flex-shrink-0 mr-6 transition-colors duration-200 hover:text-[#1D4DE1] ${
                      isActive ? 'text-[#3264FF]' : 'text-gray-700'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            {/* Mobile search bar replaces menu on xs screens, same position */}
            <div className="flex xss:hidden w-full max-w-[200px] my-4 relative items-center">
              <input 
                type="text" 
                placeholder="Nhập nội dung cần tìm..." 
                className="pl-3 pr-8 py-0.5 rounded-[50px] w-full h-[25px] text-xs bg-white placeholder-black border border-gray-300"
                style={{ minHeight: 25, height: 25, fontSize: 12 }}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <Image
                  src="/images/common/search.svg"
                  alt="Search"
                  width={16}
                  height={16}
                  style={{ width: 'auto', height: 'auto' }}
                />
              </div>
            </div>
          </div>
          {/* Mobile User and Menu Icons - Only visible on xs screens */}
          <div className="flex xss:hidden items-center gap-4 ml-auto mr-4">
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
