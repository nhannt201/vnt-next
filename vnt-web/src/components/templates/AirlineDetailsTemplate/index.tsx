'use client';
import PopularRoutesSection from './PopularRoutesSection';
import AirlineServicesSection from './AirlineServicesSection';
import AirportsSection from './AirportsSection';
import PriceTableSection from './PriceTableSection';

const AirlineDetailsTemplate = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <main>
        <PopularRoutesSection />
        <AirlineServicesSection />
        <AirportsSection />
        <PriceTableSection />
      </main>
    </div>
  );
};

export default AirlineDetailsTemplate;
