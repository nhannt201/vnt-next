'use client';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ExploreCard, {
  ExploreCardProps,
} from '@/components/organisms/ExploreCard';

interface RelatedArticlesProps {
  articles: ExploreCardProps[];
}

function RelatedArticles({ articles }: RelatedArticlesProps) {
  // State for carousel navigation
  const [currentSlide, setCurrentSlide] = useState(0);
  // Responsive articles per slide
  const getArticlesPerSlide = () => {
    if (typeof window !== 'undefined') {
      return window.innerWidth >= 768 ? 3 : 1; // 3 on desktop, 1 on mobile
    }
    return 3; // default for SSR
  };

  const [articlesPerSlide, setArticlesPerSlide] = useState(
    getArticlesPerSlide()
  );
  const totalSlides = Math.ceil(articles.length / articlesPerSlide);

  // Check if arrows should be disabled
  const isPrevDisabled = currentSlide === 0;
  const isNextDisabled = currentSlide === totalSlides - 1;

  // Update articles per slide on window resize
  useEffect(() => {
    const handleResize = () => {
      setArticlesPerSlide(getArticlesPerSlide());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Navigation functions
  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : totalSlides - 1));
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev < totalSlides - 1 ? prev + 1 : 0));
  };

  // Get current articles to display
  const getCurrentArticles = () => {
    const startIndex = currentSlide * articlesPerSlide;
    return articles.slice(startIndex, startIndex + articlesPerSlide);
  };
  return (
    <div className="w-full bg-white p-4 md:p-[25px]">
      <div className="flex items-center justify-between mb-6">
        <h2
          className="text-black"
          style={{
            fontWeight: 600,
            fontSize: '23px',
          }}
        >
          Có thể bạn sẽ thích
        </h2>{' '}
        {/* Navigation arrows - Hidden on mobile */}
        <div className="hidden md:flex items-center space-x-2">
          <button
            onClick={goToPrevSlide}
            className={`flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
              isPrevDisabled
                ? 'border-gray-200 bg-gray-100 cursor-not-allowed opacity-50'
                : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
            }`}
            disabled={isPrevDisabled}
          >
            <ChevronLeft
              className={`w-5 h-5 ${isPrevDisabled ? 'text-gray-400' : 'text-gray-600'}`}
            />
          </button>
          <button
            onClick={goToNextSlide}
            className={`flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
              isNextDisabled
                ? 'border-gray-200 bg-gray-100 cursor-not-allowed opacity-50'
                : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
            }`}
            disabled={isNextDisabled}
          >
            <ChevronRight
              className={`w-5 h-5 ${isNextDisabled ? 'text-gray-400' : 'text-gray-600'}`}
            />
          </button>
        </div>{' '}
      </div>{' '}
      {/* Desktop grid layout */}
      <div className="hidden md:grid md:grid-cols-3 gap-4 md:gap-6">
        {getCurrentArticles().map((article) => (
          <ExploreCard key={article.id} card={article} />
        ))}
      </div>
      {/* Mobile horizontal scroll layout */}
      <div className="md:hidden overflow-x-auto scrollbar-hide">
        <div
          className="flex gap-4 pb-2"
          style={{ width: `${articles.length * 280}px` }}
        >
          {articles.map((article) => (
            <div key={article.id} className="flex-none w-64">
              <ExploreCard card={article} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RelatedArticles;
