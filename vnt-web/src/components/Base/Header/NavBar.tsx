import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactSVG } from 'react-svg';
import Image from 'next/image';

interface MenuItem {
  href: string;
  label: string;
}

interface NavBarProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  menuItems: MenuItem[];
}

const NavBar: React.FC<NavBarProps> = ({
  mobileMenuOpen,
  setMobileMenuOpen,
  menuItems,
}) => {
  const pathname = usePathname();

  return (
    <div className="bg-white xss:mt-4 w-full xss:h-[75px]">
      <div className="mx-auto">
        <nav className="flex items-center">
          {/* Logo - stays on the left */}
          <div className="xss:py-4 xss:ml-[70px] mx-[20px] xss:mx-0 flex-shrink-0">
            {' '}
            <Link href="/">
              <div className="hidden xss:block">
                <Image
                  src="/images/common/logo.svg"
                  alt="Logo"
                  width={234}
                  height={55}
                  className="w-[234px] h-[55px]"
                  priority
                  unoptimized
                />
              </div>
              <div className="block xss:hidden">
                <Image
                  src="/images/common/logo.svg"
                  alt="Logo"
                  width={120}
                  height={30}
                  className="w-[120px] h-[30px]"
                  priority
                  unoptimized
                />
              </div>
            </Link>
          </div>

          {/* Menu Items - positioned after logo on the left */}
          <div className="ml-6 flex-1 overflow-hidden mr-6">
            {' '}
            {/* Desktop Menu */}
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
              />{' '}
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <ReactSVG
                  src="/images/common/search.svg"
                  className="w-4 h-4"
                  beforeInjection={(svg) => {
                    svg.setAttribute('width', '16');
                    svg.setAttribute('height', '16');
                  }}
                />
              </div>
            </div>
          </div>
          {/* Mobile User and Menu Icons - Only visible on xs screens */}
          <div className="flex xss:hidden items-center gap-4 ml-auto mr-4">
            {' '}
            <div className="cursor-pointer">
              <ReactSVG
                src="/images/common/user-mb.svg"
                className="w-[25px] h-[25px]"
                beforeInjection={(svg) => {
                  svg.setAttribute('width', '25');
                  svg.setAttribute('height', '25');
                }}
              />
            </div>{' '}
            <div
              className="cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <ReactSVG
                src="/images/common/hamburger.svg"
                className="w-[25px] h-[25px]"
                beforeInjection={(svg) => {
                  svg.setAttribute('width', '25');
                  svg.setAttribute('height', '25');
                }}
              />
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default NavBar;
