import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ReactSVG } from 'react-svg';

interface MenuItem {
  href: string;
  label: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems: MenuItem[];
}

const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  menuItems,
}) => {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Menu - Full screen when open */}
      <div
        className={`fixed inset-0 bg-white z-50 flex flex-col transition-opacity duration-300 overflow-hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        style={{
          maxWidth: '100vw',
          width: '100%',
          overflowX: 'hidden',
        }}
      >
        {' '}
        {/* Header with background, content with padding - responsive height */}
        <div
          className="relative w-full overflow-hidden h-52 sm:h-60"
          style={{
            maxWidth: '100vw',
            width: '100%',
          }}
        >
          {/* Background image full area */}
          <Image
            src="/images/common/bg-nav-mobile.png"
            alt="Background"
            fill
            priority
            sizes="100vw"
            style={{
              objectFit: 'cover',
              objectPosition: 'center',
              maxWidth: '100%',
              width: '100%',
            }}
            className="absolute inset-0"
          />
          {/* Overlay with 70% opacity */}
          <div
            className="absolute inset-0 z-0"
            style={{
              background: 'rgba(0,54,123,0.7)',
            }}
          />{' '}
          {/* Logo top left - responsive positioning */}
          <div className="absolute top-4 sm:top-6 left-4 sm:left-5 z-10 max-w-[120px]">
            <ReactSVG
              src="/images/common/logo-white.svg"
              className="w-20 h-5 sm:w-24 sm:h-6 max-w-full"
              beforeInjection={(svg) => {
                svg.setAttribute('width', '100%');
                svg.setAttribute('height', 'auto');
              }}
            />
          </div>
          {/* Close button top right - responsive positioning */}
          <button
            onClick={onClose}
            className="absolute top-4 sm:top-5 right-4 sm:right-5 text-white z-10"
            aria-label="Đóng menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              className="sm:w-[30px] sm:h-[30px]"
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
          {/* Centered welcome text - responsive positioning and sizing */}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center px-6 sm:px-4">
            <span className="font-extrabold text-sm sm:text-base md:text-xl text-white tracking-wide uppercase text-center drop-shadow-md w-full block leading-tight max-w-full break-words">
              CHÀO MỪNG BẠN ĐẾN VỚI VIETNAM TICKETS
            </span>
          </div>
          {/* Login/Register buttons at bottom - responsive sizing and positioning */}
          <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2 sm:gap-3 px-4 w-full justify-center">
            <Link
              href="#"
              className="flex items-center justify-center min-w-0 flex-1 max-w-[120px] h-8 sm:h-[33px] rounded-full border border-[#FFF4CE] bg-white text-black font-medium text-xs sm:text-sm backdrop-blur-xl"
            >
              Đăng nhập
            </Link>
            <Link
              href="#"
              className="flex items-center justify-center min-w-0 flex-1 max-w-[120px] h-8 sm:h-[33px] rounded-full border border-[#FFF4CE] bg-[#FFC80B] text-black font-medium text-xs sm:text-sm backdrop-blur-xl"
            >
              Đăng ký
            </Link>
          </div>
        </div>
        {/* Menu container with responsive padding */}
        <div
          className="flex flex-col flex-grow px-4 sm:px-5 pt-4 sm:pt-[17px] overflow-hidden"
          style={{
            maxWidth: '100vw',
            width: '100%',
          }}
        >
          {/* Menu items with responsive spacing */}
          <div className="flex-grow overflow-y-auto overflow-x-hidden">
            <ul className="space-y-4 sm:space-y-6">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`text-base sm:text-lg font-medium transition-colors duration-200 hover:text-[#1D4DE1] block truncate ${
                        isActive ? 'text-[#3264FF]' : 'text-gray-700'
                      }`}
                      onClick={onClose}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Footer content with responsive spacing */}
          <div className="mt-auto overflow-hidden">
            {/* Support banner image with responsive sizing */}
            <div className="w-full py-4 sm:py-5 overflow-hidden">
              <Image
                src="/images/common/support-banner.png"
                alt="Support"
                width={390}
                height={86}
                sizes="(max-width: 768px) 100vw, 390px"
                style={{
                  maxWidth: '100%',
                  width: '100%',
                  height: 'auto',
                }}
                className="w-full h-auto max-w-full object-contain block"
              />
            </div>
            {/* Footer links - responsive layout */}
            <div className="py-3 overflow-hidden">
              <div className="flex flex-wrap justify-start gap-x-3 sm:gap-x-4 gap-y-2 mb-2 text-xs sm:text-sm break-words">
                <Link
                  href="#"
                  className="text-gray-700 font-medium whitespace-nowrap"
                >
                  Giới thiệu
                </Link>
                <Link
                  href="#"
                  className="text-gray-700 font-medium whitespace-nowrap"
                >
                  Liên hệ
                </Link>
                <Link
                  href="#"
                  className="text-gray-700 font-medium whitespace-nowrap"
                >
                  Thanh toán
                </Link>
                <Link
                  href="#"
                  className="text-gray-700 font-medium whitespace-nowrap"
                >
                  Chính sách bảo mật
                </Link>
                <Link
                  href="#"
                  className="text-gray-700 font-medium whitespace-nowrap"
                >
                  Các đơn vị hoạt động
                </Link>
                <Link
                  href="#"
                  className="text-gray-700 font-medium whitespace-nowrap"
                >
                  Đăng ký đối tác
                </Link>
                <Link
                  href="#"
                  className="text-gray-700 font-medium whitespace-nowrap"
                >
                  Hướng dẫn đặt vé
                </Link>
              </div>

              {/* Divider line */}
              <div className="w-full h-px bg-[#F1F1F1]"></div>

              {/* Copyright with dynamic year */}
              <div className="mt-4 text-xs text-center text-gray-400 px-2 break-words">
                © Copyright {new Date().getFullYear()}. Bản quyền thuộc về CÔNG
                TY CỔ PHẦN VIỆT NAM TICKETS
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
