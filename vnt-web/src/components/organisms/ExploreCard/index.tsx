'use client';
import Image from 'next/image';
import Link from 'next/link';

// Define props interface
export interface ExploreCardProps {
  id: string;
  image: string;
  title: string;
  description: string;
  link: string;
}

const ExploreCard = ({ card }: { card: ExploreCardProps }) => {
  return (
    <div className="w-full max-w-[291px] h-[200px] sm:h-[320px] md:h-[353px] bg-white rounded-[10px] shadow-[0px_2px_5px_0px_#0000001A] overflow-hidden flex flex-col">
      {/* Card Image */}
      <div className="relative w-full h-[80px] sm:h-[150px] md:h-[174.6px]">
        <Image
          src={card.image}
          alt={card.title}
          width={291}
          height={174.6}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Card Content */}
      <div className="p-2 sm:p-3 md:p-4 flex flex-col flex-grow">
        <h3 className="font-bold text-[11px] sm:text-sm md:text-base line-clamp-2 mb-1 sm:mb-1 md:mb-2 text-black">
          {card.title}
        </h3>
        <p className="text-[9px] sm:text-xs md:text-sm text-gray-600 line-clamp-2 sm:line-clamp-3 mb-1 sm:mb-1 md:mb-3">
          {card.description}
        </p>

        {/* Button at the bottom */}
        <div className="mt-auto">
          {/* <Link href={card.link} className="block"> */}
          <Link href={'/chi-tiet-ve-may-bay'} className="block">
            <button className="w-full py-1 sm:py-1.5 md:py-2 bg-[#3264FF] text-white rounded-[50px] text-[9px] sm:text-xs md:text-sm font-medium hover:bg-blue-600 transition-colors duration-300 cursor-pointer">
              Xem ngay
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ExploreCard;
