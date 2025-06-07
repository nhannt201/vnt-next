import HorizontalDesktop from '@/components/form/BookingForm/HorizontalDesktop';
import InternationalFlightBannerSection from './InternationalFlightBannerSection';
import InternationalTicketSection from './InternationalTicketSection';
import BookingFormMobile from '@/components/form/BookingForm/Mobile';

function ListArticleTemplate() {
  return (
    <div className="min-h-screen">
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
      <InternationalFlightBannerSection />
      <InternationalTicketSection />
    </div>
  );
}
export default ListArticleTemplate;
