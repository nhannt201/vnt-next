import { Metadata } from 'next';
import AirlineDetailsTemplate from '@/components/templates/AirlineDetailsTemplate';

export const metadata: Metadata = {
  title: 'Chi tiết hãng bay T&apos;Way Air | VietnamTickets',
  description:
    'Khám phá các đường bay phổ biến và dịch vụ của hãng hàng không T&apos;Way Air. Đặt vé máy bay giá rẻ và tiện lợi.',
};

function AirlineDetailPage() {
  return <AirlineDetailsTemplate />;
}

export default AirlineDetailPage;
