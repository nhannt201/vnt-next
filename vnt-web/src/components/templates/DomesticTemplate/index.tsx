
import ExploreMoreSection from './ExploreMoreSection';
import PopularRoutesSection from './PopularRoutesSection';
import PopularDestinationsSection from './PopularDestinationsSection';
import LatestRoutesSection from './LatestRoutesSection';
import FlightBookingSection from '@/components/base/FlightBookingSection';

function DomesticTemplate() {
  return (
    <>
        <FlightBookingSection/>
 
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
