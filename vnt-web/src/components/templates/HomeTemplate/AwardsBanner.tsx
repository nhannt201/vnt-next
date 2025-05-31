'use client';
import Image from 'next/image';

const AwardsBanner = () => {
  const awards = [
    {
      image: '/images/common/award.png',
      title: 'TẠO DỰNG LÒNG TIN',
      subtitle: 'Với 15 năm kinh nghiệm',
      isSpecial: true
    },
    {
      image: '/images/common/uytin.png',
      title: 'Uy tín đặt lên',
      subtitle: 'hàng đầu',
    },
    {
      image: '/images/common/mucgia.png',
      title: 'Luôn cung cấp mức giá',
      subtitle: 'hợp lý',
    },
    {
      image: '/images/common/hailong.png',
      title: '99% khách hàng hài lòng với',
      subtitle: 'dịnh vụ của chúng tôi',
    },
  ];  return (
    <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto -mt-8 sm:-mt-12 relative">
      <div 
        className="h-[95px] w-full rounded-[15px] flex flex-wrap md:flex-nowrap items-center justify-between px-4 py-4 sm:px-8 md:px-10"
        style={{ 
          background: 'linear-gradient(90deg, #FFF9F0 0%, #FFEFD5 53.09%, #FEE2BD 100%)'
        }}
      >        {awards.map((award, index) => (
          <div key={index} className="flex items-center gap-4 w-full sm:w-1/2 md:w-auto py-2 md:py-0">           
          <div className={`relative ${award.isSpecial ? 'w-[60px] h-[60px] sm:w-[65px] sm:h-[65px] md:w-[70px] md:h-[70px]' : 'w-[45px] h-[45px] sm:w-[50px] sm:h-[50px] md:w-[55px] md:h-[55px]'} flex items-center justify-center flex-shrink-0`}>
                {!award.isSpecial && (
                <div className="absolute inset-0 rounded-full bg-[#1D4A23] flex items-center justify-center" style={{ width: 55, height: 55, left: '50%', top: '50%', transform: 'translate(-50%, -50%)', position: 'absolute' }} />
                )}
                <div className="relative flex items-center justify-center" style={{ width: award.isSpecial ? 70 : 40, height: award.isSpecial ? 70 : 40 }}>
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
            </div><div className="flex flex-col max-w-full md:max-w-[180px] xl:max-w-[200px]">
              {award.isSpecial ? (
                <>
                  <p 
                    className="text-[#D62131] text-sm sm:text-base"
                    style={{ 
                      fontFamily: 'Roboto', 
                      fontWeight: 500, 
                      lineHeight: '100%',
                      letterSpacing: '0%'
                    }}
                  >
                    {award.subtitle}
                  </p>
                  <h3 
                    className="text-[#1D4A23] mt-1 text-base sm:text-lg md:text-xl"
                    style={{ 
                      fontFamily: 'Roboto',
                      fontWeight: 700, 
                      lineHeight: '100%',
                      letterSpacing: '0%'
                    }}
                  >
                    {award.title}
                  </h3>
                </>
              ) : (
                <div
                  className="text-[#D62131] text-sm sm:text-base"
                  style={{ 
                    fontFamily: 'Roboto', 
                    fontWeight: 500,
                    lineHeight: '100%',
                    letterSpacing: '0%'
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
