import React from 'react';
import FlightListSection from './FlightListSection';
import TravelGuidanceSection from './TravelGuidanceSection';
import PopularDestinationsSection from '@/components/organisms/PopularDestinationsSection';
import PartnerFlightSection from './PartnerFlightSection';
import TopPriceTableSection from './TopPriceTableSection';
import TouristAttractionsSection from './TouristAttractionsSection';

interface ListTicketsTemplateProps {
  path: string;
}

const ListTicketsTemplate: React.FC<ListTicketsTemplateProps> = () => {  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <FlightListSection />
            <TravelGuidanceSection />
      <FlightListSection 
        title="Các chuyến bay đi Hà Nội"
        bannerImage="/images/banner/banner-green-2.png"
        bannerPosition="left"
        destination="Hà Nội"
      />
      <PartnerFlightSection />
      <TopPriceTableSection />
      <TouristAttractionsSection />
      <PopularDestinationsSection />
    </div>
  );
};

export default ListTicketsTemplate;
