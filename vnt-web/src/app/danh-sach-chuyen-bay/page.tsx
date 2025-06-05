import ListFlightTemplate from '@/components/templates/ListFlightTemplate';
import type { Metadata } from 'next';
import { createMetadata } from '@/utils/metadata';
import SchemaScripts, { organizationSchema } from '@/components/base/SchemaScripts';

// Schema for flight list page
const flightListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  'name': 'Danh sách chuyến bay',
  'description': 'Xem danh sách chuyến bay, lịch trình và giá vé tại Vietnam Tickets.',
  'url': 'https://vietnam-tickets.com/danh-sach-chuyen-bay',
  'numberOfItems': 100,
  'itemListElement': [
    {
      '@type': 'ListItem',
      'position': 1,
      'item': {
        '@type': 'Product',
        'name': 'Vé máy bay Hà Nội - TP Hồ Chí Minh',
        'url': 'https://vietnam-tickets.com/danh-sach-chuyen-bay?from=HAN&to=SGN'
      }
    },
    {
      '@type': 'ListItem',
      'position': 2,
      'item': {
        '@type': 'Product',
        'name': 'Vé máy bay TP Hồ Chí Minh - Hà Nội',
        'url': 'https://vietnam-tickets.com/danh-sach-chuyen-bay?from=SGN&to=HAN'
      }
    },
    {
      '@type': 'ListItem',
      'position': 3,
      'item': {
        '@type': 'Product',
        'name': 'Vé máy bay Đà Nẵng - TP Hồ Chí Minh',
        'url': 'https://vietnam-tickets.com/danh-sach-chuyen-bay?from=DAD&to=SGN'
      }
    }
  ]
};

// Breadcrumb schema
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  'itemListElement': [
    {
      '@type': 'ListItem',
      'position': 1,
      'name': 'Trang chủ',
      'item': 'https://vietnam-tickets.com/'
    },
    {
      '@type': 'ListItem',
      'position': 2,
      'name': 'Danh sách chuyến bay',
      'item': 'https://vietnam-tickets.com/danh-sach-chuyen-bay'
    }
  ]
};

export const metadata: Metadata = createMetadata({
  title: 'Danh sách chuyến bay - Lịch trình & Giá vé | Vietnam Tickets',
  description: 'Xem danh sách chuyến bay, lịch trình và giá vé tại Vietnam Tickets. Tìm kiếm và so sánh giá vé từ nhiều hãng hàng không khác nhau.',
  keywords: 'danh sách chuyến bay, lịch trình bay, giá vé máy bay, Vietnam Tickets, so sánh giá vé',
  url: '/danh-sach-chuyen-bay',
  ogImage: '/images/thumbnails/danh-sach-chuyen-bay-og.jpg',
});

export default function ListFlight() {
  return (
    <>
      <SchemaScripts schemas={[flightListSchema, breadcrumbSchema, organizationSchema]} />
      <ListFlightTemplate />
    </>
  );
}
