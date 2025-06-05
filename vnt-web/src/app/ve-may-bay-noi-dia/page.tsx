import DomesticTemplate from '@/components/templates/DomesticTemplate';
import type { Metadata } from 'next';
import { createMetadata } from '@/utils/metadata';
import SchemaScripts, { organizationSchema } from '@/components/base/SchemaScripts';

// Schema for domestic flights page
const domesticFlightsSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  'name': 'Vé máy bay nội địa Vietnam Tickets',
  'description': 'Đặt vé máy bay nội địa giá rẻ tại Vietnam Tickets. Cung cấp vé máy bay nội địa đến tất cả các tỉnh thành Việt Nam với giá tốt nhất, dịch vụ chuyên nghiệp.',
  'url': 'https://vietnam-tickets.com/ve-may-bay-noi-dia',
  'provider': {
    '@type': 'Organization',
    'name': 'Vietnam Tickets',
    'url': 'https://vietnam-tickets.com'
  },
  'areaServed': {
    '@type': 'Country',
    'name': 'Việt Nam'
  },
  'serviceType': 'Dịch vụ đặt vé máy bay nội địa',
  'offers': {
    '@type': 'AggregateOffer',
    'priceCurrency': 'VND',
    'lowPrice': '500000',
    'highPrice': '5000000',
    'offerCount': '1000+',
    'offers': {
      '@type': 'Offer',
      'url': 'https://vietnam-tickets.com/ve-may-bay-noi-dia'
    }
  }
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
      'name': 'Vé máy bay nội địa',
      'item': 'https://vietnam-tickets.com/ve-may-bay-noi-dia'
    }
  ]
};

export const metadata: Metadata = createMetadata({
  title: 'Vé máy bay nội địa - Giá rẻ, uy tín | Vietnam Tickets',
  description: 'Đặt vé máy bay nội địa giá rẻ tại Vietnam Tickets. Cung cấp vé máy bay nội địa đến tất cả các tỉnh thành Việt Nam với giá tốt nhất, dịch vụ chuyên nghiệp.',
  keywords: 'vé máy bay nội địa, vé máy bay trong nước, vé nội địa, Vietnam Tickets, đặt vé máy bay',
  url: '/ve-may-bay-noi-dia',
  ogImage: '/images/thumbnails/ve-may-bay-noi-dia-og.jpg',
});

function DomesticFlightsPage() {
  return (
    <>
      <SchemaScripts schemas={[domesticFlightsSchema, breadcrumbSchema, organizationSchema]} />
      <DomesticTemplate />
    </>
  );
}
export default DomesticFlightsPage;
