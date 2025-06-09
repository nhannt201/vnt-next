import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import BannerCarouselSection from './BannerCarouselSection';
import FlightListSection from './FlightListSection';

// Dynamic imports with suspense
const TravelGuidanceSection = dynamic(() => import('./TravelGuidanceSection'));
const PopularDestinationsSection = dynamic(
  () => import('@/components/organisms/PopularDestinationsSection')
);
const PartnerFlightSection = dynamic(() => import('./PartnerFlightSection'));
const TopPriceTableSection = dynamic(() => import('./TopPriceTableSection'));
const TouristAttractionsSection = dynamic(
  () => import('./TouristAttractionsSection')
);

interface ListTicketsTemplateProps {
  path: string;
}

const ListTicketsTemplate: React.FC<ListTicketsTemplateProps> = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <BannerCarouselSection />
      <FlightListSection />
      <Suspense fallback={null}>
        <TravelGuidanceSection />
      </Suspense>
      <Suspense fallback={null}>
        <FlightListSection
          title="Các chuyến bay đi Hà Nội"
          bannerImage="/images/banner/banner-green-2.png"
          bannerPosition="left"
          destination="Hà Nội"
        />
      </Suspense>
      <Suspense fallback={null}>
        <PartnerFlightSection />
      </Suspense>
      <Suspense fallback={null}>
        <TopPriceTableSection />
      </Suspense>
      <Suspense fallback={null}>
        <TouristAttractionsSection />
      </Suspense>
      <Suspense fallback={null}>
        <PopularDestinationsSection />
      </Suspense>
    </div>
  );
};

export default ListTicketsTemplate;
