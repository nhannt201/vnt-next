import React from 'react';
import FlightListSection from './FlightListSection';
import TravelGuidanceSection from './TravelGuidanceSection';
import PartnerFlightSection from './PartnerFlightSection';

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
    </div>
  );
};

export default ListTicketsTemplate;
