'use client';
import PopularRoutesSection from './PopularRoutesSection';
import AirlineServicesSection from './AirlineServicesSection';

const AirlineDetailsTemplate = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <main>
        <PopularRoutesSection />
        <AirlineServicesSection />
        {/* Add more sections here as needed */}
      </main>
    </div>
  );
};

export default AirlineDetailsTemplate;
