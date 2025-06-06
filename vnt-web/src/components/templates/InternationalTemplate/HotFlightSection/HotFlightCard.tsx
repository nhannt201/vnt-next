import Image from 'next/image';
import Link from 'next/link';

// Define interface for flight card props
export interface HotFlightCardProps {
  airline: 'ana' | 'vietnam-airline' | 'vietjet' | 'bamboo' | string;
  airlineName: string;
  fromLocation: string;
  toLocation: string;
  date: string;
  seatClass?: string;
  price: string;
}

// Flight card component
const HotFlightCard: React.FC<HotFlightCardProps> = ({
  airline,
  airlineName,
  fromLocation,
  toLocation,
  date,
  seatClass,
  price,
}) => {
  return (
    <div className="bg-white rounded-[5px] shadow-md p-3 w-full sm:w-[320px] lg:w-[290px] h-auto flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 cursor-pointer">
      <div>
        {/* Airline logo and name */}
        <div className="flex items-center mb-1.5">
          <div className="relative w-[35px] sm:w-[40px] h-[25px] sm:h-[27px] mr-2 flex items-center justify-center">
            <Image
              src={`/images/airlines-icons/${airline}.svg`}
              alt={airlineName}
              width={40}
              height={27}
              className="object-contain max-w-full max-h-full"
            />
          </div>
          <span className="font-bold text-[12px] sm:text-[13px] truncate">
            {airlineName}
          </span>
        </div>
        {/* Route */}
        <div className="flex items-center mb-1">
          <span className="text-xs sm:text-sm font-bold truncate max-w-[95px] sm:max-w-[100px]">
            {fromLocation}
          </span>
          <div className="mx-1 sm:mx-1.5 flex-shrink-0">
            <Image
              src="/images/common/plane-v2.svg"
              alt="Plane"
              width={14}
              height={14}
              className="object-contain w-[12px] sm:w-[14px] h-[12px] sm:h-[14px]"
            />
          </div>
          <span className="text-xs sm:text-sm font-bold truncate max-w-[95px] sm:max-w-[100px]">
            {toLocation}
          </span>
        </div>{' '}
        {/* Date and seat class */}
        <div className="mb-1">
          <span className="text-[10px] sm:text-xs">{date}</span>
          {seatClass && (
            <>
              <span className="mx-1">•</span>
              <span className="text-[10px] sm:text-xs text-[#F94C86]">
                {seatClass}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Price with "Chi tu" label and Xem them on the same line */}
      <div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-black font-normal text-[10px] sm:text-[12px]">
              Chỉ từ:
            </span>
            <span className="text-[#CC0228] font-semibold text-[14px] sm:text-[16px] ml-1 sm:ml-1.5">
              {price}
            </span>
          </div>
          <Link
            href="#"
            className="text-[#CC0228] font-medium text-[10px] sm:text-[11px] hover:underline"
          >
            Xem thêm
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotFlightCard;
