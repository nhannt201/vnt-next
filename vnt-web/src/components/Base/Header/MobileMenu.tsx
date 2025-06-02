import React from 'react';
import Link from 'next/link';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile Menu - Slide in from right when open */}
      <div className={`fixed top-0 right-0 bottom-0 w-[250px] bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-4 flex justify-between items-center border-b">
          <h3 className="font-bold text-lg">Menu</h3>
          <button onClick={onClose} className="text-black">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div className="p-4">
          <ul className="space-y-4">
            <li>
              <Link href="/" className="block py-2 text-[#3264FF] font-medium">
                TRANG CHỦ
              </Link>
            </li>
            <li>
              <Link href="#" className="block py-2 text-gray-700 font-medium">
                VÉ MÁY BAY NỘI ĐỊA
              </Link>
            </li>
            <li>
              <Link href="#" className="block py-2 text-gray-700 font-medium">
                VÉ MÁY BAY QUỐC TẾ
              </Link>
            </li>
            <li className="border-t pt-4 mt-4">
              <Link href="#" className="block py-2 text-gray-700 font-medium">
                Đăng nhập
              </Link>
            </li>
            <li>
              <Link href="#" className="block py-2 text-gray-700 font-medium">
                Đăng ký
              </Link>
            </li>
            <li>
              <Link href="#" className="block py-2 text-[#1D4DE1] font-medium">
                Đặt vé máy bay
              </Link>
            </li>
          </ul>
        </div>
      </div>
      
      {/* Overlay for mobile menu */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        ></div>
      )}
    </>
  );
};

export default MobileMenu;
