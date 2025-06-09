import HorizontalDesktop from '@/components/form/BookingForm/HorizontalDesktop';
import BookingFormMobile from '@/components/form/BookingForm/Mobile';
import RecentSearchSection from './RecentSearchSection';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';
const PromotionsSection = dynamic(() => import('./PromotionsSection'));

function FlightBookingSection() {
  return (
    <>
      {/* Desktop Booking Form */}
      <div className="hidden xss:block relative">
        <HorizontalDesktop />
      </div>
      {/* Mobile Booking Form */}
      <div className="block xss:hidden">
        <BookingFormMobile
          showTabs={false}
          defaultTab="flight"
          title="Tìm kiếm vé máy bay giá rẻ và đa dạng khung giờ bay"
        />
      </div>
      {/* Partner Airlines Section with gradient background */}

      <RecentSearchSection />

      <Suspense fallback={null}>
        <PromotionsSection />
      </Suspense>
    </>
  );
}
export default FlightBookingSection;
