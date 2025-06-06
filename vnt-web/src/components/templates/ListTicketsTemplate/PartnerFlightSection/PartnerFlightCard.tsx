'use client';
import Image from 'next/image';
import Link from 'next/link';

export interface PartnerFlightCardProps {
  airline: 'vietnam-airline' | 'vietjet' | 'bamboo' | 'vietravel-airlines';
  airlineName: string;
  fromLocation: string;
  toLocation: string;
  date: string;
  price: string;
  url?: string;
}

const airlineLogoMap = {
  'vietnam-airline': '/images/airlines-icons/vietnam-airline.svg',
  vietjet: '/images/airlines-icons/vietjet.svg',
  bamboo: '/images/airlines-icons/bamboo.svg',
  'vietravel-airlines': '/images/airlines-icons/viettravel.svg',
};

const PartnerFlightCard: React.FC<PartnerFlightCardProps> = ({
  airline,
  airlineName,
  fromLocation,
  toLocation,
  date,
  price,
  url = '#',
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 w-full flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
      <div>
        {/* Airline logo and name */}
        <div className="flex items-center mb-3">
          <div className="w-[46px] h-[46px] rounded-full overflow-hidden relative mr-3 flex items-center justify-center bg-gray-50">
            <Image
              src={
                airlineLogoMap[airline] ||
                `/images/airlines-icons/${airline}.svg`
              }
              alt={airlineName}
              width={36}
              height={36}
              className="object-contain"
            />
          </div>
          <span className="font-medium text-base">{airlineName}</span>
        </div>

        {/* Route */}
        <div className="flex items-center mb-2">
          <span className="font-medium text-base">{fromLocation}</span>
          <div className="mx-2 flex items-center">
            <Image
              src="/images/common/vector-go-plane.svg"
              alt="Plane"
              width={18}
              height={18}
              className="object-contain transform"
            />
          </div>
          <span className="font-medium text-base">{toLocation}</span>
        </div>

        {/* Date */}
        <div className="mb-3">
          <span className="text-sm text-gray-600">{date}</span>
        </div>
      </div>

      {/* Price */}
      <div className="flex justify-between items-center mt-2">
        <div>
          <span className="text-sm text-gray-600 mr-1">Chỉ từ:</span>
          <span className="text-black font-bold text-lg">{price}</span>
        </div>
        <Link
          href={url}
          className="text-blue-600 text-sm font-medium hover:underline flex items-center"
        >
          Xem thêm
          <svg className="ml-1 w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default PartnerFlightCard;
