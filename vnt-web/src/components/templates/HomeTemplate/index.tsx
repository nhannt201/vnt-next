'use client';
import Banner from './Banner';
import BookingForm from './BookingForm';
import AwardsBanner from './AwardsBanner';
import PromotionBanner from './PromotionBanner';
import AboutSection from './AboutSection';
import FlightCatalogSection from './FlightCatalogSection';
import AirlinesSection from './AirlinesSection';
import DestinationSection from './DestinationSection';


const HomeTemplate = () => {
  return (
    <div className="w-full">
      <div className="relative">
        <Banner />
        <BookingForm />
        <AwardsBanner />
        <PromotionBanner />
        <AboutSection />      
        <FlightCatalogSection />
        <AirlinesSection />
        <DestinationSection />
      </div>
    </div>
  );
};

export default HomeTemplate;