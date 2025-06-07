'use client';
import Image from 'next/image';

// Define service class interface
interface ServiceClass {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  features: string[];
}

// Mock data for T'Way Air service classes
const SERVICE_CLASSES: ServiceClass[] = [
  {
    id: 1,
    title: 'HẠNG PHỔ THÔNG',
    description:
      "Trải nghiệm sự thoải mái và tiện lợi khi bay Hạng Phổ Thông của T'Way Air, mang đến hành trình bay suôn sẻ cho những du khách có ngân sách tiết kiệm.",
    imageUrl: '/images/thumbnails/hang-pho-thong.png',
    features: ['Đồ ăn và đồ uống miễn phí', 'Giải trí trên chuyến bay'],
  },
];

const AirlineServicesSection = () => {
  return (
    <section className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto py-6 sm:py-8 md:py-12">
      <div className="px-4 sm:px-6 md:px-8 lg:px-[35px] bg-white py-6 sm:py-8 md:py-[35px] rounded-lg">
        {/* Text description part with 3 repetitions */}
        <div className="mb-6 sm:mb-8 md:mb-[35px]">
          <p className="text-black text-sm sm:text-[15px] md:text-base mb-5 sm:mb-6 md:mb-[30px] leading-relaxed">
            T&apos;Way Air là một trong những hãng hàng không nổi tiếng tại Việt
            Nam, mang đến cho du khách những trải nghiệm bay tuyệt vời và giá cả
            hợp lý. Với mạng lưới bay rộng khắp cả nước và quốc tế, T&apos;Way
            Air là sự lựa chọn hàng đầu cho những ai muốn khám phá những địa
            điểm du lịch hấp dẫn.
          </p>
          <p className="text-black text-sm sm:text-[15px] md:text-base mb-5 sm:mb-6 md:mb-[30px] leading-relaxed">
            T&apos;Way Air là một trong những hãng hàng không nổi tiếng tại Việt
            Nam, mang đến cho du khách những trải nghiệm bay tuyệt vời và giá cả
            hợp lý. Với mạng lưới bay rộng khắp cả nước và quốc tế, T&apos;Way
            Air là sự lựa chọn hàng đầu cho những ai muốn khám phá những địa
            điểm du lịch hấp dẫn.
          </p>
          <p className="text-black text-sm sm:text-[15px] md:text-base leading-relaxed">
            T&apos;Way Air là một trong những hãng hàng không nổi tiếng tại Việt
            Nam, mang đến cho du khách những trải nghiệm bay tuyệt vời và giá cả
            hợp lý. Với mạng lưới bay rộng khắp cả nước và quốc tế, T&apos;Way
            Air là sự lựa chọn hàng đầu cho những ai muốn khám phá những địa
            điểm du lịch hấp dẫn.
          </p>
        </div>

        {/* Service Classes Heading */}
        <h2 className="text-left text-black mb-4 sm:mb-5 md:mb-[25px] text-[18px] sm:text-[20px] md:text-[23px] font-medium">
          Các hạng dịch vụ của T&apos;Way Air
        </h2>

        {/* Service Class Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
          {SERVICE_CLASSES.map((serviceClass) => (
            <div
              key={serviceClass.id}
              className="w-full max-w-[552px] mx-auto lg:mx-0 border border-gray-200 rounded-[15px] overflow-hidden shadow-sm"
            >
              {' '}
              {/* Card Image */}
              <div className="w-full h-[200px] sm:h-[240px] md:h-[284px] relative">
                <Image
                  src={serviceClass.imageUrl}
                  alt={serviceClass.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent py-4 sm:py-5 md:py-6 px-4 sm:px-5 md:px-6">
                  <h3 className="text-white font-bold text-lg sm:text-xl md:text-2xl">
                    {serviceClass.title}
                  </h3>
                </div>
              </div>
              {/* Card Content */}
              <div className="p-4 sm:p-5 md:p-6">
                <p className="text-black text-sm sm:text-[15px] md:text-[16px] font-normal mb-4 sm:mb-5 md:mb-6 line-clamp-3 leading-relaxed">
                  {serviceClass.description}
                </p>

                {/* Divider line */}
                <div className="w-full h-[1px] bg-[#E6E6E6] mb-4 sm:mb-5 md:mb-6"></div>

                {/* Features */}
                <div className="space-y-3">
                  {serviceClass.features.map((feature, idx) => (
                    <p
                      key={idx}
                      className="text-[#9C6B4D] text-[14px] font-normal flex items-center"
                    >
                      <svg
                        className="w-4 h-4 mr-2"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M13.3334 4L6.00002 11.3333L2.66669 8"
                          stroke="#9C6B4D"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {feature}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AirlineServicesSection;
