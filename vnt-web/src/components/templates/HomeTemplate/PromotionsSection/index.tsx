'use client';
import Image from 'next/image';
import Link from 'next/link';

const PromotionsSection = () => {
  const promotions = [
    { id: 1, image: '/images/promotions/promo-1.png', link: '/promotions/1' },
    { id: 2, image: '/images/promotions/promo-2.png', link: '/promotions/2' },
    { id: 3, image: '/images/promotions/promo-3.png', link: '/promotions/3' },
  ];

  return (
    <div className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto -mt-8 sm:-mt-12 md:mt-8 lg:-mt-12 relative">
      <h2 className="text-black text-[23px] font-semibold mb-5">
        Ưu đãi đặc biệt đặc quyền của Vietnam Tickets
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[15px]">
        {promotions.map((promo) => (
          <Link href={promo.link} key={promo.id} className="block">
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
        ))}
      </div>
    </div>
  );
};

export default PromotionsSection;
