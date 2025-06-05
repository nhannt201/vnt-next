import FlightBookingSection from "@/components/organisms/FlightBookingSection";
import HotFlightSection from "./HotFlightSection";
import PopularDestinationsSection from "@/components/organisms/PopularDestinationsSection";
import LatestRoutesSection from "@/components/organisms/LatestRoutesSection";
import CustomPopularDestinationsSection from "./PopularDestinationsSection";

function InternationalTemplate() {
  return (
    <>
        <FlightBookingSection/>
        <HotFlightSection/>
        <CustomPopularDestinationsSection />
        <PopularDestinationsSection />
         <LatestRoutesSection />

    </>
  );
}
export default InternationalTemplate;
