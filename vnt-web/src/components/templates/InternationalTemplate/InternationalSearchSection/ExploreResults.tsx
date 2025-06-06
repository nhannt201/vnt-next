'use client';
import Link from 'next/link';
import ExploreCard, {
  ExploreCardProps,
} from '@/components/organisms/ExploreCard';

interface ExploreResultsProps {
  cards: ExploreCardProps[];
}

const ExploreResults = ({ cards }: ExploreResultsProps) => {
  return (
    <>
      {/* Cards Container - Desktop: 4 columns, Tablet: 3 columns, Mobile: 2 columns */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-4 sm:gap-y-6 md:gap-y-8 gap-x-3 sm:gap-x-5 md:gap-x-[30px] lg:gap-x-[50px]">
        {cards.map((card) => (
          <div key={card.id} className="flex justify-center">
            <ExploreCard card={card} />
          </div>
        ))}
      </div>

      {/* See More Link at the bottom */}
      <div className="mt-6 sm:mt-8 text-center">
        <Link
          href="#"
          className="text-[#1D4DE1] text-xs sm:text-sm md:text-base font-medium hover:underline"
        >
          Xem thêm
        </Link>
      </div>
    </>
  );
};

export default ExploreResults;
