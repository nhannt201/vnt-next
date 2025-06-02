'use client';
import Image from 'next/image';
import { Award } from './types';

const AwardsBanner = ({ awards }: { awards: Award[] }) => {

  return (
    <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto mt-[35px] mb-[45px] sm:-mt-12 relative">      
      <div 
        className="h-auto md:h-[95px] w-full rounded-[15px] flex flex-col md:flex-row md:flex-nowrap items-center md:justify-between relative bg-white"
        style={{ 
          background: 'linear-gradient(90deg, #FFF9F0 0%, #FFEFD5 53.09%, #FEE2BD 100%)'
        }}
      >
        <div className="w-full flex flex-col md:flex-row">
          {/* Special item centered on top row for mobile */}
          <div className="w-full flex justify-center md:justify-start mb-[15px] md:mb-0">
            {awards.filter(award => award.isSpecial).map((award, index) => (
              <div 
                key={`special-${index}`} 
                className="flex items-center gap-1 py-2 md:py-0 relative md:px-2 lg:px-3 md:flex-shrink-0"
              >           
                <div className="relative mr-1">
                  <Image
                    src={award.image}
                    alt={award.title}
                    width={55}
                    height={55}
                    className="w-[55px] h-[55px] md:w-[70px] md:h-[70px] object-contain"
                    priority
                  />
                </div>
                <div className="flex flex-col">
                  <p 
                    className="text-[#D62131] text-sm sm:text-base"
                    style={{ 
                      fontFamily: 'Roboto', 
                      fontWeight: 500, 
                      lineHeight: '120%',
                    }}
                  >
                    {award.subtitle}
                  </p>
                  <h3 
                    className="text-[#1D4A23] mt-1 text-base sm:text-lg md:text-xl whitespace-nowrap"
                    style={{ 
                      fontFamily: 'Roboto',
                      fontWeight: 700, 
                      lineHeight: '120%',
                    }}
                  >
                    {award.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Regular items on second row for mobile, in a row for desktop */}
          <div className="w-full grid grid-cols-3 gap-2 md:flex md:flex-row md:ml-auto md:items-center">
            {awards.filter(award => !award.isSpecial).map((award, index) => (
              <div 
                key={index} 
                className="flex flex-col items-center md:flex-row md:items-center md:w-auto py-3 px-1 md:px-3 lg:px-4 relative bg-[#FEE4C2] md:bg-transparent rounded-md md:rounded-none"
              >           
                <div className="mb-2 md:mb-0 md:mr-3 rounded-full bg-[#1D4A23] md:bg-transparent flex items-center justify-center w-[30px] h-[30px] md:w-[55px] md:h-[55px]">
                  {/* Green background circle for desktop only */}
                  <div className="hidden md:block absolute inset-0 rounded-full bg-[#1D4A23] flex items-center justify-center" style={{ width: 55, height: 55, left: '50%', top: '50%', transform: 'translate(-50%, -50%)', position: 'absolute' }} />
                  
                  <Image
                    src={award.image}
                    alt={award.title}
                    width={20}
                    height={20}
                    className="w-[20px] h-[20px] md:w-[40px] md:h-[40px] object-contain"
                    style={{ objectFit: 'contain' }}
                    priority
                  />
                </div>
                <div className="text-center md:text-left">
                  <div
                    className="text-[#D62131] text-xs sm:text-sm md:text-base line-clamp-3 md:line-clamp-2"
                    style={{ 
                      fontFamily: 'Roboto', 
                      fontWeight: 500,
                      lineHeight: '120%',
                    }}
                  >
                    {award.title} {award.subtitle}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AwardsBanner;
