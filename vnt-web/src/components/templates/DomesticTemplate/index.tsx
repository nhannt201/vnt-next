import HorizontalDesktop from "@/components/form/BookingForm/HorizontalDesktop";
import BookingFormMobile from "@/components/form/BookingForm/Mobile";

function DomesticTemplate() {
  return (
    <>
       <div className="hidden xss:block">
       <HorizontalDesktop />
    </div>
    <div className="block xss:hidden">
      <BookingFormMobile showTabs={false} defaultTab="flight" title="Tìm kiếm vé máy bay giá rẻ và đa dạng khung giờ bay" />
    </div>
    </>
  );
}
export default DomesticTemplate;