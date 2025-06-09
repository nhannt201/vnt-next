'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';

const PromotionsSection = () => {
  const promotions = [
    { id: 1, image: '/images/promotions/promo-1.png', link: '/promotions/1' },
    { id: 2, image: '/images/promotions/promo-2.png', link: '/promotions/2' },
    { id: 3, image: '/images/promotions/promo-3.png', link: '/promotions/3' },
    { id: 4, image: '/images/promotions/promo-4.png', link: '/promotions/4' },
    { id: 5, image: '/images/promotions/promo-5.png', link: '/promotions/5' },
    { id: 6, image: '/images/promotions/promo-6.png', link: '/promotions/6' },
  ];

  return (
    <div className="w-full max-w-[1260px] pb-[49px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto relative mt-5">
      <h2
        className="text-black text-[16px] sm:text-[20px] md:text-[23px] font-semibold mb-5"
        style={{ fontWeight: 600 }}
      >
        Ưu đãi đặc biệt đặc quyền của Vietnam Tickets
      </h2>

      <Swiper
        modules={[Autoplay, FreeMode]}
        spaceBetween={15}
        slidesPerView={1}
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        freeMode={false}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        speed={500}
        className="w-full"
      >
        {promotions.map((promo) => (
          <SwiperSlide key={promo.id}>
            <Link href={promo.link} className="block">
              <div className="relative overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <Image
                  src={promo.image}
                  alt={`Promotion ${promo.id}`}
                  width={410}
                  height={195}
                  className="w-full h-auto object-cover"
                />
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default PromotionsSection;
