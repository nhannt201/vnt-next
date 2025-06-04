import BookingFormMobile from '@/components/form/BookingForm/Mobile';
import RecentSearchSection from './RecentSearchSection';
import PromotionsSection from './PromotionsSection';
import ExploreMoreSection from './ExploreMoreSection';
import PopularRoutesSection from './PopularRoutesSection';
import PopularDestinationsSection from './PopularDestinationsSection';
import LatestRoutesSection from './LatestRoutesSection';
import HorizontalDesktop from '@/components/form/BookingForm/HorizontalDesktop';

function DomesticTemplate() {
  return (
    <>
      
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
        {/* Partner Airlines Section with gradient background */}
         <RecentSearchSection />
         <PromotionsSection />
         {/* Explore More Flights Section */}
         <ExploreMoreSection />
          {/* Popular Flight Routes Section */}
         <PopularRoutesSection />
         {/* Popular Destinations Section */}
         <PopularDestinationsSection />
         {/* Latest Routes Section */}
         <LatestRoutesSection />
     
    </>
  );
}
export default DomesticTemplate;
