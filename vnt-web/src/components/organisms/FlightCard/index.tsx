'use client';
import Image from 'next/image';
import Link from 'next/link';

export interface FlightCardProps {
  airline: 'vietnam-airline' | 'vietjet' | 'bamboo';
  airlineName: string;
  fromLocation: string;
  toLocation: string;
  date: string;
  seatClass?: string;
  price: string;
  url?: string;
}

const airlineNameMap = {
  'vietnam-airline': 'Vietnam Airlines',
  vietjet: 'Vietjet Air',
  bamboo: 'Bamboo Airways',
};

const FlightCard: React.FC<FlightCardProps> = ({
  airline,
  airlineName,
  fromLocation,
  toLocation,
  date,
  seatClass,
  price,
  url = '#',
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 pb-6 w-full min-w-[260px] h-full flex flex-col justify-between hover:shadow-xl transition-shadow duration-300 cursor-pointer mb-4">
      <div>
        {/* Airline logo and name */}
        <div className="flex items-center mb-3">
          <div className="w-[37px] h-[37px] relative mr-2">
            <Image
              src={`/images/airlines-icons/${airline}.svg`}
              alt={airlineNameMap[airline] || airlineName}
              width={37}
              height={37}
              className="object-contain"
            />
          </div>
          <span className="font-medium text-sm">
            {airlineNameMap[airline] || airlineName}
          </span>
        </div>

        {/* Route */}
        <div className="flex items-center mb-2">
          <span className="text-sm font-medium">{fromLocation}</span>
          <div className="mx-2">
            <Image
              src="/images/common/plane-v2.svg"
              alt="Plane"
              width={16}
              height={16}
              className="object-contain"
            />
          </div>
          <span className="text-sm font-medium">{toLocation}</span>
        </div>

        {/* Date and seat class */}
        <div className="mb-3">
          <span className="text-sm">{date}</span>
          {seatClass && (
            <span className="text-[#F94C86] text-[14.7px] font-medium ml-2">
              {seatClass}
            </span>
          )}
        </div>
      </div>

      {/* Price */}
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <span className="text-sm mr-1">Chỉ từ:</span>
          <span className="text-[#2E80E4] font-medium">{price}</span>
        </div>
        <Link
          href={url}
          className="text-[#CC0228] text-sm font-medium cursor-pointer hover:underline"
        >
          Xem thêm
        </Link>
      </div>
    </div>
  );
};

export default FlightCard;
