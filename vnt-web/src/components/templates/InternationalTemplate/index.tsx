import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import FlightBookingSection from '@/components/organisms/FlightBookingSection';

const HotFlightSection = dynamic(() => import('./HotFlightSection'));
const PopularDestinationsSection = dynamic(
  () => import('@/components/organisms/PopularDestinationsSection')
);
const LatestRoutesSection = dynamic(
  () => import('@/components/organisms/LatestRoutesSection')
);
const CustomPopularDestinationsSection = dynamic(
  () => import('./PopularDestinationsSection')
);
const InternationalSearchSection = dynamic(
  () => import('./InternationalSearchSection')
);

function InternationalTemplate() {
  return (
    <>
      <FlightBookingSection />
      <Suspense fallback={null}>
        <HotFlightSection />
      </Suspense>
      <Suspense fallback={null}>
        <InternationalSearchSection />
      </Suspense>
      <Suspense fallback={null}>
        <CustomPopularDestinationsSection />
      </Suspense>
      <Suspense fallback={null}>
        <PopularDestinationsSection />
      </Suspense>
      <Suspense fallback={null}>
        <LatestRoutesSection />
      </Suspense>
    </>
  );
}
export default InternationalTemplate;
