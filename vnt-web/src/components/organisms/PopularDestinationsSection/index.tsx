'use client';
import { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';

interface DestinationItem {
  name: string;
  image: string;
  url: string;
}

const POPULAR_LABELS = [
  'Hà Nội',
  'Đà Nẵng',
  'Nha Trang',
  'Phú Quốc',
  'Đà Lạt',
  'Phú Yên',
  'Hà Giang',
  'Sapa',
  'Hội An',
  'Huế',
  'Vũng Tàu',
  'Cần Thơ',
  'Quy Nhơn',
  'Bình Thuận',
  'Buôn Ma Thuột',
  'Cao Bằng',
  'Bắc Giang',
  'Thái Nguyên',
  'Lạng Sơn',
  'Quảng Ninh',
  'Hải Phòng',
  'Nam Định',
  'Ninh Bình',
  'Thanh Hóa',
  'Nghệ An',
  'Hà Tĩnh',
  'Quảng Bình',
  'Quảng Trị',
  'Thừa Thiên Huế',
  'Quảng Nam',
  'Quảng Ngãi',
  'Bình Định',
  'Phú Yên',
  'Khánh Hòa',
  'Ninh Thuận',
  'Lâm Đồng',
  'Bình Phước',
  'Tây Ninh',
  'Bình Dương',
  'Đồng Nai',
  'Bà Rịa',
  'Long An',
  'Tiền Giang',
  'Bến Tre',
  'Trà Vinh',
  'Vĩnh Long',
  'Đồng Tháp',
  'An Giang',
  'Kiên Giang',
  'Cà Mau',
];
const POPULAR_IMAGES = [
  '/images/popuplar/ha-noi.png',
  '/images/popuplar/da-nang.png',
  '/images/popuplar/nha-trang.png',
  '/images/popuplar/phu-quoc.png',
  '/images/popuplar/da-lat.png',
  '/images/popuplar/phu-yen.png',
  '/images/popuplar/ha-giang.png',
];

const getMockDestinations = (): DestinationItem[] => {
  const arr: DestinationItem[] = [];
  for (let i = 0; i < POPULAR_LABELS.length; ++i) {
    arr.push({
      name: POPULAR_LABELS[i],
      image: POPULAR_IMAGES[i % POPULAR_IMAGES.length],
      url: '/ve-may-bay-di-ha-noi',
    });
  }
  return arr;
};

const PopularDestinationsSection = () => {
  const destinations = useMemo(getMockDestinations, []);

  return (
    <section className="w-full bg-white pt-[15px] md:pt-[20px] lg:pt-[55px] border-t-0 lg:border-t lg:border-[#F2F2F2]">
      <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto pb-[20px] md:pb-[30px] lg:pb-[60px]">
        <div className="mb-2 md:mb-6 lg:mb-8">
          <h2
            className="text-[16px] sm:text-[20px] md:text-[23px] font-semibold text-black text-left"
            style={{ fontWeight: 600 }}
          >
            Điểm đến phổ biến
          </h2>
        </div>

        {/* Desktop: Auto scroll với 7 slides */}
        <div className="hidden lg:block">
          <Swiper
            modules={[Autoplay, FreeMode]}
            spaceBetween={15}
            slidesPerView={7}
            freeMode={false}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            speed={500}
            className="w-full"
          >
            {destinations.map((destination, idx) => (
              <SwiperSlide key={destination.name + idx}>
                <Link href={destination.url} className="block relative group">
                  <div className="relative w-full h-[249px]">
                    <Image
                      src={destination.image}
                      alt={destination.name}
                      fill
                      className="object-cover rounded-lg"
                      sizes="161px"
                    />
                    <div className="absolute bottom-[15px] left-[15px] right-[15px] pointer-events-none">
                      <span
                        className="block bg-white/80 font-semibold text-black text-center shadow px-3 py-2 w-full"
                        style={{
                          fontWeight: 600,
                          fontSize: 16,
                          lineHeight: '20px',
                          backdropFilter: 'blur(16px)',
                          wordBreak: 'break-word',
                          borderRadius: '5px',
                        }}
                      >
                        {destination.name}
                      </span>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Tablet: Manual swipe với 4 slides */}
        <div className="hidden md:block lg:hidden">
          <Swiper
            modules={[FreeMode]}
            spaceBetween={15}
            slidesPerView={4}
            freeMode={true}
            className="w-full py-4"
          >
            {destinations.map((destination, idx) => (
              <SwiperSlide key={destination.name + idx}>
                <Link href={destination.url} className="block relative group">
                  <div className="relative w-full h-[220px]">
                    <Image
                      src={destination.image}
                      alt={destination.name}
                      fill
                      className="object-cover rounded-lg"
                      sizes="180px"
                    />
                    <div className="absolute bottom-[15px] left-[15px] right-[15px] pointer-events-none">
                      <span
                        className="block bg-white/80 font-semibold text-black text-center shadow px-3 py-2 w-full"
                        style={{
                          fontWeight: 600,
                          fontSize: 15,
                          lineHeight: '18px',
                          backdropFilter: 'blur(16px)',
                          wordBreak: 'break-word',
                          borderRadius: '5px',
                        }}
                      >
                        {destination.name}
                      </span>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Mobile: Manual swipe với 2.2 slides */}
        <div className="block md:hidden">
          <Swiper
            modules={[FreeMode]}
            spaceBetween={15}
            slidesPerView={2.2}
            freeMode={true}
            className="w-full py-4"
          >
            {destinations.map((destination, idx) => (
              <SwiperSlide key={destination.name + idx}>
                <Link href={destination.url} className="block relative group">
                  <div className="relative w-full h-[190px]">
                    <Image
                      src={destination.image}
                      alt={destination.name}
                      fill
                      className="object-cover rounded-lg"
                      sizes="140px"
                    />
                    <div className="absolute bottom-[10px] left-[10px] right-[10px] pointer-events-none">
                      <span
                        className="block bg-white/80 font-semibold text-black text-center shadow px-2 py-1 w-full"
                        style={{
                          fontWeight: 600,
                          fontSize: 13,
                          lineHeight: '16px',
                          backdropFilter: 'blur(16px)',
                          wordBreak: 'break-word',
                          borderRadius: '5px',
                        }}
                      >
                        {destination.name}
                      </span>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default PopularDestinationsSection;
