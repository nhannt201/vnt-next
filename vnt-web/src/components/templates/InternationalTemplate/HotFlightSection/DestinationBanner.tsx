import Image from 'next/image';
import { motion } from 'framer-motion';

interface DestinationBannerProps {
  imageUrl: string;
  isAnimating: boolean;
}

const DestinationBanner: React.FC<DestinationBannerProps> = ({
  imageUrl,
  isAnimating,
}) => {
  return (    <motion.div 
      className="relative h-[250px] sm:h-[350px] lg:h-[418px] w-full rounded-[5px] overflow-hidden"
      animate={{ opacity: isAnimating ? 0 : 1 }}
      transition={{ duration: 0.5 }}
    >
      <Image 
        src={imageUrl}
        alt="Hot Flight Deal"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 45vw"
        style={{ objectFit: 'cover', objectPosition: 'center' }}
        className="rounded-[5px]"
      />
    </motion.div>
  );
};

export default DestinationBanner;
