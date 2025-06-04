import BookingFormMobile from '@/components/form/BookingForm/Mobile';
import PartnerAirlinesSection from './PartnerAirlinesSection';
import PromotionsSection from './PromotionsSection';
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
         <PartnerAirlinesSection />
         <PromotionsSection />
     
    </>
  );
}
export default DomesticTemplate;
