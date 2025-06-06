import Image from 'next/image';

function TravelGuidanceSection() {
  return (
    <section className="w-full max-w-[1260px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto my-8 sm:my-12 md:my-16 lg:my-[65px]">
      <div
        className="flex flex-col sm:flex-row items-center min-h-[75px] px-4 sm:px-6 md:px-8 lg:px-[50px] py-4 sm:py-[15px] border border-[#FFAB38] rounded-lg sm:rounded-none gap-4 sm:gap-0"
        style={{
          background: 'linear-gradient(90deg, #FEFCF6 0%, #FBF1CD 100%)',
        }}
      >
        {/* Icon */}
        <Image
          src="/images/common/protect-earth.svg"
          alt="Protect Earth"
          width={35}
          height={35}
          className="flex-shrink-0 sm:w-[40px] sm:h-[40px] lg:w-[45px] lg:h-[45px]"
        />

        {/* Text content */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between flex-1 sm:ml-5 gap-3 sm:gap-4 text-center sm:text-left">
          <p className="text-black font-normal text-sm sm:text-[15px] lg:text-[16px] leading-relaxed">
            Đọc hướng dẫn du lịch trong nước và quốc tế mới nhất tại đây trước
            khi bạn đi du lịch. Giữ an toàn, đi lại an toàn.
          </p>

          {/* Read more link */}
          <a
            href="#"
            className="text-[#009944] font-normal text-sm sm:text-[15px] lg:text-[16px] whitespace-nowrap hover:underline transition-all duration-200 self-center sm:self-auto"
          >
            Đọc thêm
          </a>
        </div>
      </div>
    </section>
  );
}

export default TravelGuidanceSection;
