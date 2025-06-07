import Image from 'next/image';
import PopularFlights from '@/components/molecules/PopularFlights';
import BookingMethods from '@/components/molecules/BookingMethods';

function ArticleSidebar() {
  return (
    <div className="w-full lg:max-w-[395px] space-y-6">
      {/* Hotline Banner */}
      <div>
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
      <PopularFlights />

      {/* VN Pay Banner */}
      <div>
        <Image
          src="/images/banner/vn-pay.png"
          alt="VN Pay banner"
          width={395}
          height={395}
          className="w-full h-auto aspect-square"
        />
      </div>

      {/* Booking Methods */}
      <BookingMethods />
    </div>
  );
}

export default ArticleSidebar;
