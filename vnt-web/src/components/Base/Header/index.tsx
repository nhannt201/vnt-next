'use client';
import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import TopBar from './TopBar';
import NavBar from './NavBar';

interface MenuItem {
  href: string;
  label: string;
}

// Lazy load MobileMenu vì chỉ hiển thị khi user click
const MobileMenu = dynamic(() => import('./MobileMenu'), {
  ssr: false,
});

// Move menuItems ra ngoài để tránh recreate mỗi lần render
const menuItems: MenuItem[] = [
  { href: '/', label: 'TRANG CHỦ' },
  { href: '/ve-may-bay-noi-dia', label: 'VÉ MÁY BAY NỘI ĐỊA' },
  { href: '/ve-may-bay-quoc-te', label: 'VÉ MÁY BAY QUỐC TẾ' },
];

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <header className="w-full py-0 xss:py-[17px] h-auto bg-white shadow-md">
      <TopBar searchOpen={searchOpen} setSearchOpen={setSearchOpen} />
      <NavBar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        menuItems={menuItems}
      />
      {/* Chỉ render MobileMenu khi cần thiết */}
      {mobileMenuOpen && (
        <MobileMenu
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          menuItems={menuItems}
        />
      )}
    </header>
  );
};

export default Header;
