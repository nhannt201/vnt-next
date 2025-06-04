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
        className={`fixed inset-0 bg-white z-50 flex flex-col transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        {' '}
        {/* Header with background, content with padding - auto height */}{' '}
        <div
          className="relative w-full overflow-hidden"
          style={{ minHeight: '208px' }}
        >
          {/* Background image full area */}
          <Image
            src="/images/common/bg-nav-mobile.png"
            alt="Background"
            width={430}
            height={208}
            priority
            style={{
              width: '100%',
              height: 'auto',
              objectFit: 'cover',
              objectPosition: 'center',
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
          {/* Logo top left */}
          <div className="absolute top-[25px] left-[20px] z-10">
            <ReactSVG
              src="/images/common/logo-white.svg"
              className="w-[120.3px] h-[28.42px]"
              beforeInjection={(svg) => {
                svg.setAttribute('width', '120.3');
                svg.setAttribute('height', '28.42');
              }}
            />
          </div>
          {/* Close button top right */}
          <button
            onClick={onClose}
            className="absolute top-[20px] right-[20px] text-white z-10"
            aria-label="Đóng menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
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
          {/* Centered welcome text - absolute center of header */}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center px-4 mt-2">
            <span
              style={{
                fontWeight: 800,
                fontSize: 20.99,
                color: '#fff',
                letterSpacing: 1,
                textTransform: 'uppercase',
                textAlign: 'center',
                textShadow: '0 1px 8px rgba(0,0,0,0.18)',
                width: '100%',
                display: 'block',
              }}
            >
              CHÀO MỪNG BẠN ĐẾN VỚI VIETNAM TICKETS
            </span>
          </div>
          {/* Login/Register buttons at bottom */}
          <div className="absolute bottom-[25px] left-1/2 -translate-x-1/2 z-10 flex gap-3">
            <Link
              href="#"
              className="flex items-center justify-center"
              style={{
                width: 123,
                height: 33,
                borderRadius: 55,
                borderWidth: 1,
                borderColor: '#FFF4CE',
                background: '#fff',
                color: '#000',
                fontWeight: 500,
                fontSize: 16,
                backdropFilter: 'blur(20px)',
                borderStyle: 'solid',
              }}
            >
              Đăng nhập
            </Link>
            <Link
              href="#"
              className="flex items-center justify-center"
              style={{
                width: 123,
                height: 33,
                borderRadius: 55,
                borderWidth: 1,
                borderColor: '#FFF4CE',
                background: '#FFC80B',
                color: '#000',
                fontWeight: 500,
                fontSize: 16,
                backdropFilter: 'blur(20px)',
                borderStyle: 'solid',
              }}
            >
              Đăng ký
            </Link>
          </div>
        </div>
        {/* Menu container with consistent padding */}
        <div className="flex flex-col flex-grow px-[20px] pt-[17px]">
          {/* Menu items */}
          <div className="flex-grow overflow-y-auto">
            {' '}
            <ul className="space-y-6">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`text-lg font-medium transition-colors duration-200 hover:text-[#1D4DE1] ${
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

          {/* Footer content */}
          <div className="mt-auto">
            {' '}
            {/* Support banner image */}
            <div className="w-full py-[20px]">
              <Image
                src="/images/common/support-banner.png"
                alt="Support"
                width={390}
                height={86}
                className="w-full h-auto"
              />
            </div>
            {/* Footer links - horizontally arranged but left-aligned */}
            <div className="py-3">
              <div className="flex flex-wrap justify-start gap-x-4 gap-y-2 mb-2 text-sm">
                <Link href="#" className="text-gray-700 font-medium">
                  Giới thiệu
                </Link>
                <Link href="#" className="text-gray-700 font-medium">
                  Liên hệ
                </Link>
                <Link href="#" className="text-gray-700 font-medium">
                  Thanh toán
                </Link>
                <Link href="#" className="text-gray-700 font-medium">
                  Chính sách bảo mật
                </Link>
                <Link href="#" className="text-gray-700 font-medium">
                  Các đơn vị hoạt động
                </Link>
                <Link href="#" className="text-gray-700 font-medium">
                  Đăng ký đối tác
                </Link>
                <Link href="#" className="text-gray-700 font-medium">
                  Hướng dẫn đặt vé
                </Link>
              </div>

              {/* Divider line */}
              <div className="w-full h-px bg-[#F1F1F1]"></div>

              {/* Copyright with dynamic year */}
              <div className="mt-4 text-xs text-center text-gray-400">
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
