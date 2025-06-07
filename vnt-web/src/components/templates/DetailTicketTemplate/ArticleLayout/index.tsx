'use client';
import { useState, useEffect } from 'react';
import ArticleContent from '@/components/organisms/ArticleContent';
import ArticleSidebar from '@/components/organisms/ArticleSidebar';
import { ChevronLeft } from 'lucide-react';
import Image from 'next/image';

interface ArticleLayoutProps {
  title: string;
}

function ArticleLayout({ title }: ArticleLayoutProps) {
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
    <>
      {/* Desktop Layout - Large screens only */}
      <div className="hidden lg:block">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 py-8">
          <div className="flex gap-[25px]">
            <div className="flex-1 min-w-0">
              <ArticleContent title={title} />
            </div>
            <div className="flex-shrink-0 w-full max-w-[395px]">
              <ArticleSidebar />
            </div>
          </div>
        </div>
      </div>
      {/* Tablet Layout - Single column */}
      <div className="hidden md:block lg:hidden">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 py-8">
          <div className="flex flex-col gap-8">
            <div className="w-full">
              <ArticleContent title={title} />
            </div>
            <div className="w-full">
              <ArticleSidebar />
            </div>
          </div>
        </div>
      </div>{' '}
      {/* Mobile Layout */}
      <div className="block md:hidden">
        {' '}
        {/* Mobile Header */}
        <div
          className={`flex items-center justify-center relative p-4 bg-white sticky top-0 z-50 transition-transform duration-300 shadow-md ${
            isHeaderVisible ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <button className="absolute left-4">
            <ChevronLeft className="w-6 h-6 text-black" />
          </button>
          <h1 className="text-black font-semibold text-lg">
            Chi tiết bài viết
          </h1>
        </div>
        {/* Mobile Thumbnail */}
        <div className="w-full">
          <Image
            src="/images/thumbnails/seoul-thumb.png"
            alt="Seoul thumbnail"
            width={390}
            height={220}
            className="w-full h-auto"
            priority
          />
        </div>{' '}
        {/* Mobile Article Content */}
        <ArticleContent title={title} />
      </div>
    </>
  );
}

export default ArticleLayout;
