import { HotFlightCardProps } from './HotFlightCard';
import HotFlightCard from './HotFlightCard';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface FlightGridProps {
  title: string;
  flights: HotFlightCardProps[];
  backgroundImage: string;
  isAnimating: boolean;
}

const FlightGrid: React.FC<FlightGridProps> = ({
  title,
  flights,
  backgroundImage,
  isAnimating,
}) => {
  return (
    <motion.div 
      className="h-[418px] rounded-[5px] overflow-hidden relative bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
      animate={{ opacity: isAnimating ? 0 : 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="p-5">
        {/* Title - with background only around the text */}
        <div className="inline-block bg-[#FA7103] rounded-[4px] py-[5px] px-[13px] mb-[15px] w-auto">
          <h3 className="text-white font-semibold text-[23px]">
            {title}
          </h3>
        </div>
        
        {/* Flight cards grid */}
        <div className="grid grid-cols-2 gap-[15px]">
          {flights.map((flight, index) => (
            <div key={index} className="flex justify-center">
              <HotFlightCard {...flight} />
            </div>
          ))}
        </div>
        
        {/* See more button - centered */}
        <div className="mt-[15px] flex justify-center">
          <Link href="#" className="text-white font-semibold text-[16px] hover:underline">
            Xem thêm
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default FlightGrid;
