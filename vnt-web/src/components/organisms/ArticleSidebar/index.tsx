import Image from 'next/image';
import PopularFlights from '@/components/molecules/PopularFlights';

function ArticleSidebar() {
  return (
    <div className="w-[395px]">
      {/* Hotline Banner */}
      <div className="mb-6">
        <Image
          src="/images/banner/hotline.png"
          alt="Hotline banner"
          width={395}
          height={225}
          className="rounded-[10px] w-full h-auto"
          style={{ borderRadius: '10px' }}
        />
      </div>

      {/* Popular Flights Component */}
      <PopularFlights className="mb-6" />
    </div>
  );
}

export default ArticleSidebar;
