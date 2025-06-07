import HorizontalDesktop from '@/components/form/BookingForm/HorizontalDesktop';
import BookingFormMobile from '@/components/form/BookingForm/Mobile';
import ArticleLayout from './ArticleLayout';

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

      {/* Article Layout - Handles both mobile and desktop */}
      <ArticleLayout title={title} />
    </div>
  );
}

export default DetailTicketTemplate;
