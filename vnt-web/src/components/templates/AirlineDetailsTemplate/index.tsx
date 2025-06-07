'use client';
import PopularRoutesSection from './PopularRoutesSection';
import AirlineServicesSection from './AirlineServicesSection';
import AirportsSection from './AirportsSection';
import PriceTableSection from './PriceTableSection';
import PopularDestinationsSection from './PopularDestinationsSection';
import AirlinesSection from './AirlinesSection';
import HorizontalDesktop from '@/components/form/BookingForm/HorizontalDesktop';
import BookingFormMobile from '@/components/form/BookingForm/Mobile';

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
      <AirlineServicesSection />
      <AirportsSection />
      <PriceTableSection />
      <PopularDestinationsSection />
      <AirlinesSection />
    </div>
  );
};

export default AirlineDetailsTemplate;
