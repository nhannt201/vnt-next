
import ExploreMoreSection from './ExploreMoreSection';
import PopularRoutesSection from './PopularRoutesSection';
import LatestRoutesSection from '@/components/organisms/LatestRoutesSection';
import FlightBookingSection from '@/components/organisms/FlightBookingSection';
import PopularDestinationsSection from '@/components/organisms/PopularDestinationsSection';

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
