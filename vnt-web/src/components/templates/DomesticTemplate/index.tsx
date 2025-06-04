import BookingFormMobile from '@/components/form/BookingForm/Mobile';
import PartnerAirlinesSection from './PartnerAirlinesSection';
import HorizontalDesktop from '@/components/form/BookingForm/HorizontalDesktop';

function DomesticTemplate() {
  return (
    <>
      <div className="relative">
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
        </div>{' '}
        {/* Partner Airlines Section with gradient background */}
        <div
          className="hidden xss:block w-full"
          style={{
            background: 'linear-gradient(to bottom, #3163fe 35%, white 35%)',
            paddingBottom: '5%',
          }}
        >
          <PartnerAirlinesSection />
        </div>
      </div>
    </>
  );
}
export default DomesticTemplate;
