'use client';
import { useState, useEffect } from 'react';
import { ChevronLeft } from 'lucide-react';

interface MobileArticleHeaderProps {
  title?: string;
  onBackClick?: () => void;
}

function MobileArticleHeader({
  title = 'Chi tiết bài viết',
  onBackClick,
}: MobileArticleHeaderProps) {
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Nếu scroll xuống và đã scroll hơn 100px thì ẩn header
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHeaderVisible(false);
      }
      // Nếu scroll lên thì hiện header
      else if (currentScrollY < lastScrollY) {
        setIsHeaderVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <div
      className={`flex items-center justify-center relative p-4 bg-white sticky top-0 z-50 transition-transform duration-300 shadow-md ${
        isHeaderVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <button
        className="absolute left-4"
        onClick={onBackClick}
        aria-label="Quay lại"
      >
        <ChevronLeft className="w-6 h-6 text-black" />
      </button>
      <h1 className="text-black font-semibold text-lg">{title}</h1>
    </div>
  );
}

export default MobileArticleHeader;
