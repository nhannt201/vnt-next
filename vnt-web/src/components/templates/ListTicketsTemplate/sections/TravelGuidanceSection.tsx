import Image from 'next/image';

function TravelGuidanceSection() {
  return (
      <section className="w-full max-w-[1260px] h-[75px] px-4 sm:px-6 md:px-8 lg:px-10 mx-auto my-[65px]" 
         >
        <div className="flex items-center h-full px-[50px] py-[15px] border border-[#FFAB38] "   style={{
             background: 'linear-gradient(90deg, #FEFCF6 0%, #FBF1CD 100%)'
           }}>
          {/* Icon */}
          <Image 
            src="/images/common/protect-earth.svg" 
            alt="Protect Earth" 
            width={45}
            height={45}
            className="flex-shrink-0"
          />
          
          {/* Text content */}
          <div className="flex items-center justify-between flex-1 ml-5">
            <p className="text-black font-normal text-[16px] leading-relaxed">
              Đọc hướng dẫn du lịch trong nước và quốc tế mới nhất tại đây trước khi bạn đi du lịch. Giữ an toàn, đi lại an toàn.
            </p>
            
            {/* Read more link */}
            <a href="#" className="text-[#009944] font-normal text-[16px] ml-4 whitespace-nowrap">
              Đọc thêm
            </a>
          </div>
        </div>
      </section>
  );
}

export default TravelGuidanceSection;