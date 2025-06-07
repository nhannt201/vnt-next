'use client';
import { useState } from 'react';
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
  const articlesPerSlide = 3;
  const totalSlides = Math.ceil(articles.length / articlesPerSlide);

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
    <div className="w-[840px] bg-white p-[25px]">
      <div className="flex items-center justify-between mb-6">
        <h2
          className="text-black"
          style={{
            fontWeight: 600,
            fontSize: '23px',
          }}
        >
          Có thể bạn sẽ thích
        </h2>

        {/* Navigation arrows */}
        <div className="flex items-center space-x-2">
          <button
            onClick={goToPrevSlide}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-colors"
            disabled={currentSlide === 0}
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={goToNextSlide}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-colors"
            disabled={currentSlide === totalSlides - 1}
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>{' '}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {getCurrentArticles().map((article) => (
          <ExploreCard key={article.id} card={article} />
        ))}
      </div>
    </div>
  );
}

export default RelatedArticles;
