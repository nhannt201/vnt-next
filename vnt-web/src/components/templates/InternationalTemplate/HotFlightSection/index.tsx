'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import DestinationBanner from './DestinationBanner';
import FlightGrid from './FlightGrid';
import { bannerContents } from './bannerData';

const AUTO_SCROLL_INTERVAL = 6000;

const HotFlightSection = () => {
  return (
    <div className="w-full bg-white py-6 sm:py-8">
      <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8">
        <h2 className="text-left font-semibold text-[16px] sm:text-[20px] md:text-[23px] mb-4 sm:mb-5 text-[#CC0228]">
          Vé máy bay HOT nhất tháng 4 này
        </h2>
        {/* Responsive: auto scroll với Swiper */}
        <div className="w-full">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: AUTO_SCROLL_INTERVAL,
              disableOnInteraction: false,
            }}
            loop={true}
            speed={500}
            className="w-full"
          >
            {bannerContents.map((banner, index) => (
              <SwiperSlide key={index}>
                <div className="flex w-full gap-5 sm:gap-[18px] flex-col lg:flex-row">
                  {/* Left column - Hot destination banner */}
                  <div className="w-full lg:w-[45%]">
                    <DestinationBanner
                      imageUrl={banner.leftImage}
                      isAnimating={false}
                    />
                  </div>
                  {/* Right column - Hot flights */}
                  <div className="w-full lg:w-[55%] flex">
                    <FlightGrid
                      title={banner.title}
                      flights={banner.flights}
                      backgroundImage={banner.rightBackground}
                      isAnimating={false}
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default HotFlightSection;
