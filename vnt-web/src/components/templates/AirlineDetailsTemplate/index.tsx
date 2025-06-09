'use client';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import HorizontalDesktop from '@/components/form/BookingForm/HorizontalDesktop';
import BookingFormMobile from '@/components/form/BookingForm/Mobile';
import PopularRoutesSection from './PopularRoutesSection';

const AirlineServicesSection = dynamic(
  () => import('./AirlineServicesSection')
);
const AirportsSection = dynamic(() => import('./AirportsSection'));
const PriceTableSection = dynamic(() => import('./PriceTableSection'));
const PopularDestinationsSection = dynamic(
  () => import('./PopularDestinationsSection')
);
const AirlinesSection = dynamic(() => import('./AirlinesSection'));

const AirlineDetailsTemplate = () => {
  return (
    <div className="bg-gray-50">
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
      <PopularRoutesSection />
      <Suspense fallback={null}>
        <AirlineServicesSection />
      </Suspense>
      <Suspense fallback={null}>
        <AirportsSection />
      </Suspense>
      <Suspense fallback={null}>
        <PriceTableSection />
      </Suspense>
      <Suspense fallback={null}>
        <PopularDestinationsSection />
      </Suspense>
      <Suspense fallback={null}>
        <AirlinesSection />
      </Suspense>
    </div>
  );
};

export default AirlineDetailsTemplate;
