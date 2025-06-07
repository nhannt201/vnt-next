import HorizontalDesktop from '@/components/form/BookingForm/HorizontalDesktop';
import BookingFormMobile from '@/components/form/BookingForm/Mobile';
import ArticleContent from '@/components/organisms/ArticleContent';
import ArticleSidebar from '@/components/organisms/ArticleSidebar';

interface DetailTicketTemplateProps {
  title?: string;
}

function DetailTicketTemplate({
  title = 'Vé máy bay đi Hàn Quốc Tháng 4 chỉ từ 55 USD | Vietnam Tickets',
}: DetailTicketTemplateProps) {
  return (
    <div className="bg-gray-50">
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
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 py-8">
        <div className="flex gap-[25px]">
          <ArticleContent title={title} />
          <ArticleSidebar />
        </div>
      </div>
    </div>
  );
}

export default DetailTicketTemplate;
