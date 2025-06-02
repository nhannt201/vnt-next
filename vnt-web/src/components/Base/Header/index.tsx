'use client';
import React, { useState } from 'react';
import TopBar from './TopBar';
import MobileMenu from './MobileMenu';
import NavBar from './NavBar';


const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <header className="w-full py-0 xss:py-[17px]  h-[50px] xss:h-auto bg-white shadow-md">
      <TopBar searchOpen={searchOpen} setSearchOpen={setSearchOpen} />
      <NavBar 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
      />
      <MobileMenu 
        isOpen={mobileMenuOpen} 
        onClose={() => setMobileMenuOpen(false)} 
      />
    </header>
  );
};

export default Header;
