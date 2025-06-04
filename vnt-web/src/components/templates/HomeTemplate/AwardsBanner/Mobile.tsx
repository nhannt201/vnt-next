'use client';
import Image from 'next/image';
import { Award } from './types';

const AwardsBannerMobile = ({ awards }: { awards: Award[] }) => {
  return (
    <div className="w-full max-w-[1260px] px-4 mx-auto mt-[35px] mb-[45px] relative">
      <div className="h-auto w-full flex flex-col items-center relative bg-white">
        <div className="w-full flex flex-col">
          {/* Special item centered on top row */}
          <div className="w-full flex justify-center mb-[15px]">
            {awards
              .filter((award) => award.isSpecial)
              .map((award, index) => (
                <div
                  key={`special-${index}`}
                  className="flex items-center gap-1 py-2 relative"
                >
                  <div className="relative mr-1">
                    <Image
                      src={award.image}
                      alt={award.title}
                      width={55}
                      height={55}
                      className="w-[55px] h-[55px] object-contain"
                      priority
                    />
                  </div>
                  <div className="flex flex-col">
                    <p
                      className="text-[#D62131] text-[14px]"
                      style={{
                        fontFamily: 'Roboto',
                        fontWeight: 500,
                        lineHeight: '120%',
                      }}
                    >
                      {award.subtitle}
                    </p>
                    <h3
                      className="text-[#1D4A23] mt-1 text-[16px] whitespace-nowrap"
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

          {/* Regular items on second row, stacked vertically */}
          <div className="w-full grid grid-cols-3 gap-2">
            {awards
              .filter((award) => !award.isSpecial)
              .map((award, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center py-3 px-1 relative bg-[#FEE4C2] rounded-md"
                >
                  <div className="mb-2 rounded-full bg-[#1D4A23] flex items-center justify-center w-[30px] h-[30px]">
                    <Image
                      src={award.image}
                      alt={award.title}
                      width={20}
                      height={20}
                      className="w-[20px] h-[20px] object-contain"
                      priority
                    />
                  </div>
                  <div className="text-center w-full">
                    <div
                      className="text-[#D62131] text-[12px] line-clamp-3"
                      style={{
                        fontFamily: 'Roboto',
                        fontWeight: 500,
                        lineHeight: '120%',
                        textAlign: 'center',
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

export default AwardsBannerMobile;
