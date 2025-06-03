'use client';
import React, { useState } from 'react';
import TopBar from './TopBar';
import MobileMenu from './MobileMenu';
import NavBar from './NavBar';

interface MenuItem {
  href: string;
  label: string;
}

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  
  const menuItems: MenuItem[] = [
    { href: '/', label: 'TRANG CHỦ' },
    { href: '/ve-may-bay-noi-dia', label: 'VÉ MÁY BAY NỘI ĐỊA' },
    { href: '/ve-may-bay-quoc-te', label: 'VÉ MÁY BAY QUỐC TẾ' },
  ];  return (
    <header className="w-full py-0 xss:py-[17px] h-auto bg-white shadow-md">
      <TopBar searchOpen={searchOpen} setSearchOpen={setSearchOpen} />
      <NavBar 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen}
        menuItems={menuItems}
      />
      <MobileMenu 
        isOpen={mobileMenuOpen} 
        onClose={() => setMobileMenuOpen(false)}
        menuItems={menuItems}
      />
    </header>
  );
};

export default Header;
