'use client';
import Banner from './Banner';
import BookingForm from './BookingForm';
import AwardsBanner from './AwardsBanner';
import PromotionBanner from './PromotionBanner';
import AboutSection from './AboutSection';
import FlightCatalogSection from './FlightCatalogSection';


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
      </div>
      {/* Nội dung khác của trang Home */}
    </div>
  );
};

export default HomeTemplate;