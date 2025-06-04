'use client';
import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ReactSVG } from 'react-svg';

interface AboutBanner {
  image: string;
  title: string;
  description: string;
}

const AboutSection = () => {
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

  // Banner data with different titles and descriptions
  const banners: AboutBanner[] = [
    {
      image: '/images/banner/about-why-1.png',
      title: 'UY TÍN VÀ KINH NGHIỆM',
      description:
        'Với hơn 15 năm kinh nghiệm, Vietnam Tickets đã tạo dựng được lòng tin và sự yêu mến của khách hàng trên khắp trong và ngài nước',
    },
    {
      image: '/images/banner/about-why-2.png',
      title: 'PHƯƠNG THỨC THANH TOÁN',
      description:
        'Vietnam Tickets cung cấp đa dạng phương thức thanh toán an toàn và tiện lợi, giúp quý khách dễ dàng đặt vé mọi lúc mọi nơi',
    },
    {
      image: '/images/banner/about-why-3.png',
      title: 'TỰ HÀO THƯƠNG HIỆU VIỆT 2022',
      description:
        'Vietnam Tickets tự hào là thương hiệu Việt được tin cậy, với chất lượng dịch vụ xuất sắc và tiêu chuẩn quốc tế trong ngành du lịch',
    },
  ];

  const nextBanner = () => {
    setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
  };

  return (
    <div className="w-full bg-[#EBF0FF] py-[30px] xss:py-[40px]">
      <div className="w-full max-w-[1260px] px-4 xss:px-0 mx-auto">
        <div className="bg-white p-[15px_20px] xss:p-[25px_30px] rounded-[25px] relative">
          {' '}
          {/* About Us Top Button */}
          <div className="flex items-center gap-1 xss:gap-2 bg-[#1D4DE1] rounded-[38.89px] w-[130px] xss:w-[158px] h-[30px] xss:h-[35px] absolute left-[15px] xss:left-[30px] shadow-md px-2 xss:px-3">
            {' '}
            <Image
              src="/images/common/globe.svg"
              alt="Globe"
              width={20}
              height={20}
              style={{ width: 'auto', height: 'auto' }}
              className="w-[18px] h-[18px] xss:w-5 xss:h-5"
            />
            <span className="text-white font-medium text-[14px] xss:text-base">
              Về chúng tôi
            </span>
          </div>{' '}
          <div className="flex flex-col lg:flex-row pt-[45px] xss:pt-15">
            {/* Left column - content */}
            <div className="w-full">
              {/* Heading */}
              <h2 className="text-[#1D4DE1] font-medium text-[20px] lg:text-[28px] xss:text-[32px] leading-[120%] xss:leading-[100%] mb-[15px] xss:mb-[20px]">
                WE ARE PIONEERS IN THE WORLD OF DIGITAL MARKETING
                PERSONALIZATION
              </h2>
              {/* Description */}
              <div className="max-w-full xss:max-w-[500px]">
                <p className="text-[16px] xss:text-[18px] leading-[150%] text-justify mb-[15px] xss:mb-[25px]">
                  Vietnam Tickets là công ty lữ hành được thành lập với tiêu chí
                  &quot;Luôn Đồng Hành Cùng Bạn Trên Mọi Chuyến Bay&quot;, có
                  trụ sở tại TP Hồ Chí Minh. Với 15 năm kinh nghiệm, Vietnam
                  Tickets đã tạo dựng được lòng tin và sự yêu mến của khách hàng
                  trên khắp trong và ngoài nước.
                </p>
                <p className="text-[16px] xss:text-[18px] leading-[150%] text-justify">
                  Hiểu rằng việc đặt vé và lên kế hoạch du lịch có thể gây khó
                  khăn cho nhiều người, Vietnam Tickets đã tận dụng sự phát
                  triển của công nghệ, nhằm xây dựng một hệ thống đặt vé tiện
                  lợi và dễ sử dụng
                </p>
              </div>
            </div>{' '}
            {/* Right column - image */}
            <div className="w-full relative mt-[25px] lg:mt-0">
              {/* Rectangle shape */}
              <div className="absolute right-0 top-0 z-0 pr-10 pt-0 hidden xss:block">
                {' '}
                <Image
                  src="/images/common/rectangle-about.svg"
                  alt="Rectangle shape"
                  width={212.5}
                  height={189.5}
                  className="rounded-[25px] w-auto h-auto"
                />
              </div>
              {/* About image */}{' '}
              <div className="relative mx-auto lg:ml-auto mt-5 xss:mt-25">
                {' '}
                <Image
                  src="/images/banner/about.png"
                  alt="About Vietnam Tickets"
                  width={585}
                  height={424}
                  style={{ width: '100%', height: 'auto' }}
                  className="rounded-[15px] lg:w-auto lg:h-auto"
                />
              </div>
            </div>
          </div>
          {/* Why Choose Us Banner - Hidden on mobile and tablet, visible only on larger screens */}
          <div className="hidden xss:block relative mt-[-85] ml-20 z-5">
            {/* Background shape */}
            <div className="absolute left-0 top-0 z-0 w-full max-w-[572px]">
              <ReactSVG
                src="/images/common/rectangle-about-bg.svg"
                className="w-full h-auto rounded-[25px] block"
              />
            </div>
            <div className="relative z-10 p-[25px_25px_25px_25px]">
              {/* Circle with number and Navigation dots in the same row */}
              <div className="flex justify-between items-center mb-[20px] max-w-[572px]">
                {/* Circle with number - left aligned */}
                <div className="flex items-center">
                  <div className="w-[43px] h-[43px] rounded-full border-2 border-[#333333] flex items-center justify-center">
                    <span className="text-[18px] font-semibold leading-[100%]">{`0${currentBannerIndex + 1}`}</span>
                  </div>
                </div>
                {/* Navigation dots - right aligned */}
                <div className="flex items-center pr-15">
                  <div className="flex space-x-2 mr-2">
                    {banners.map((_, index) => (
                      <div
                        key={index}
                        onClick={() => setCurrentBannerIndex(index)}
                        className={`w-[15px] h-[15px] rounded-full cursor-pointer ${
                          index === currentBannerIndex
                            ? 'bg-black'
                            : 'border-1 border-black'
                        }`}
                      />
                    ))}
                  </div>
                  {/* Right arrow navigation */}
                  <div className="cursor-pointer" onClick={nextBanner}>
                    {' '}
                    <Image
                      src="/images/common/arrow-nav.svg"
                      alt="Next"
                      width={30}
                      height={30}
                      className="w-auto h-auto"
                    />
                  </div>
                </div>
              </div>
              {/* Title */}
              <h3 className="text-[23px] font-semibold leading-[100%] mb-[25px]">
                TẠI SAO PHẢI CHỌN VIETNAM TICKETS?
              </h3>
              {/* Banner Content */}
              <div className="flex flex-col lg:flex-row">
                {/* Banner Image */}
                <div className="w-full lg:w-3/5 pr-[25px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentBannerIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Image
                        src={banners[currentBannerIndex].image}
                        alt="Why choose Vietnam Tickets"
                        width={470}
                        height={263}
                        className="rounded-[15px] "
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                {/* Description */}
                <div className="w-full lg:w-2/5 pt-30 lg:pt-0">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentBannerIndex}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5 }}
                    >
                      <h4 className="text-[23px] font-semibold leading-[100%] text-[#1D4DE1] mb-[20px] mt-[15px]">
                        {banners[currentBannerIndex].title}
                      </h4>
                      <p className="text-[18px] leading-[150%] text-justify pr-0">
                        {banners[currentBannerIndex].description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
