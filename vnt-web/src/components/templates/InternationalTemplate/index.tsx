import FlightBookingSection from "@/components/organisms/FlightBookingSection";
import HotFlightSection from "./HotFlightSection";
import PopularDestinationsSection from "@/components/organisms/PopularDestinationsSection";
import LatestRoutesSection from "@/components/organisms/LatestRoutesSection";

function InternationalTemplate() {
  return (
    <>
        <FlightBookingSection/>
        <HotFlightSection/>
        <PopularDestinationsSection />
         <LatestRoutesSection />

    </>
  );
}
export default InternationalTemplate;
