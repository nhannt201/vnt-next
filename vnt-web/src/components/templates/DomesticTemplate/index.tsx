import dynamic from 'next/dynamic';
import FlightBookingSection from '@/components/organisms/FlightBookingSection';
import { Suspense } from 'react';

const PopularRoutesSection = dynamic(() => import('./PopularRoutesSection'));

const ExploreMoreSection = dynamic(() => import('./ExploreMoreSection'));
const PopularDestinationsSection = dynamic(
  () => import('@/components/organisms/PopularDestinationsSection')
);
const LatestRoutesSection = dynamic(
  () => import('@/components/organisms/LatestRoutesSection')
);

function DomesticTemplate() {
  return (
    <>
      <FlightBookingSection />

      <Suspense fallback={null}>
        <ExploreMoreSection />
      </Suspense>

      <Suspense fallback={null}>
        <PopularRoutesSection />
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
export default DomesticTemplate;
