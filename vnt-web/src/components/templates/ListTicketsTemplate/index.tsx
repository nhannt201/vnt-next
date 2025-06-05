import React from 'react';
import FlightListSection from './sections/FlightListSection';
import TravelGuidanceSection from './sections/TravelGuidanceSection';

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
    </div>
  );
};

export default ListTicketsTemplate;
