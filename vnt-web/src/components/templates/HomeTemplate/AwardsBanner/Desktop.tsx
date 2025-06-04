'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Award } from './types';

const AwardsBanner = ({ awards }: { awards: Award[] }) => {
  const [isClient, setIsClient] = useState(false);
  const [screenWidth, setScreenWidth] = useState(0);

  useEffect(() => {
    setIsClient(true);
    setScreenWidth(window.innerWidth);

    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getImageSize = (isSpecial: boolean) => {
    if (!isClient) {
      // Default sizes for SSR
      return {
        width: isSpecial ? 70 : 40,
        height: isSpecial ? 70 : 40,
      };
    }

    if (isSpecial) {
      return {
        width: screenWidth >= 1024 ? 70 : screenWidth >= 768 ? 68 : 65,
        height: screenWidth >= 1024 ? 70 : screenWidth >= 768 ? 68 : 65,
      };
    } else {
      return {
        width: screenWidth >= 1024 ? 40 : screenWidth >= 768 ? 38 : 35,
        height: screenWidth >= 1024 ? 40 : screenWidth >= 768 ? 38 : 35,
      };
    }
  };

  return (
    <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto -mt-8 sm:-mt-12 md:mt-8 lg:-mt-12 relative">
      <div
        className="h-auto md:h-[95px] w-full rounded-[15px] flex flex-wrap md:flex-nowrap items-center md:justify-between px-4 py-4 sm:px-6 md:px-8 lg:px-10 relative"
        style={{
          background:
            'linear-gradient(90deg, #FFF9F0 0%, #FFEFD5 53.09%, #FEE2BD 100%)',
        }}
      >
        {awards.map((award, index) => (
          <div
            key={index}
            className="flex items-center gap-3 w-full sm:w-1/2 md:w-auto py-2 md:py-0 relative md:px-1 lg:px-3"
          >
            <div
              className={`relative ${award.isSpecial ? 'w-[60px] h-[60px] sm:w-[65px] sm:h-[65px] md:w-[68px] md:h-[68px] lg:w-[70px] lg:h-[70px]' : 'w-[45px] h-[45px] sm:w-[50px] sm:h-[50px] md:w-[52px] md:h-[52px] lg:w-[55px] lg:h-[55px]'} flex items-center justify-center flex-shrink-0`}
            >
              {!award.isSpecial && (
                <div
                  className="absolute inset-0 rounded-full bg-[#1D4A23] flex items-center justify-center"
                  style={{
                    width: '100%',
                    height: '100%',
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    position: 'absolute',
                  }}
                />
              )}{' '}
              <div
                className="relative flex items-center justify-center"
                style={{
                  width: getImageSize(!!award.isSpecial).width,
                  height: getImageSize(!!award.isSpecial).height,
                }}
              >
                <Image
                  src={award.image}
                  alt={award.title}
                  width={award.isSpecial ? 70 : 40}
                  height={award.isSpecial ? 70 : 40}
                  className="w-full h-full object-contain"
                  style={{ objectFit: 'contain' }}
                  priority
                />
              </div>
            </div>
            <div
              className={`flex flex-col ${
                award.isSpecial
                  ? 'max-w-[160px] sm:max-w-[170px] md:max-w-[180px] lg:max-w-[240px]'
                  : award.image === '/images/common/hailong.png'
                    ? 'max-w-[140px] sm:max-w-[150px] md:max-w-[160px] lg:max-w-[220px]'
                    : award.image === '/images/common/uytin.png'
                      ? 'max-w-[80px] sm:max-w-[90px] md:max-w-[85px] lg:max-w-[120px]'
                      : award.image === '/images/common/mucgia.png'
                        ? 'max-w-[100px] sm:max-w-[110px] md:max-w-[105px] lg:max-w-[150px]'
                        : 'max-w-[120px] sm:max-w-[130px] md:max-w-[125px] lg:max-w-[180px]'
              }`}
            >
              {award.isSpecial ? (
                <>
                  <p
                    className="text-[#D62131] text-sm sm:text-sm md:text-base"
                    style={{
                      fontFamily: 'Roboto',
                      fontWeight: 500,
                      lineHeight: '120%',
                      letterSpacing: '0%',
                    }}
                  >
                    {award.subtitle}
                  </p>
                  <h3
                    className="text-[#1D4A23] mt-1 text-base sm:text-base md:text-lg lg:text-xl whitespace-nowrap"
                    style={{
                      fontFamily: 'Roboto',
                      fontWeight: 700,
                      lineHeight: '120%',
                      letterSpacing: '0%',
                    }}
                  >
                    {award.title}
                  </h3>
                </>
              ) : (
                <div
                  className="text-[#D62131] text-sm sm:text-sm md:text-sm lg:text-base line-clamp-2"
                  style={{
                    fontFamily: 'Roboto',
                    fontWeight: 500,
                    lineHeight: '120%',
                    letterSpacing: '0%',
                  }}
                >
                  {award.title} {award.subtitle}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AwardsBanner;
