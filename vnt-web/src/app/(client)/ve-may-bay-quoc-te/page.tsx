import InternationalTemplate from '@/components/templates/InternationalTemplate';
import type { Metadata } from 'next';
import { createMetadata } from '@/utils/metadata';
import SchemaScripts, {
  organizationSchema,
} from '@/components/base/SchemaScripts';

// Schema for international flights page
const baseDomain = process.env.BASE_DOMAIN_URL || 'https://vietnam-tickets.com';
const internationalFlightsSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Vé máy bay quốc tế Vietnam Tickets',
  description:
    'Đặt vé máy bay quốc tế tại Vietnam Tickets. Cung cấp vé máy bay đi các nước Châu Á, Châu Âu, Châu Mỹ, Châu Phi, Châu Đại Dương với giá tốt nhất.',
  url: `${baseDomain}/ve-may-bay-quoc-te`,
  provider: {
    '@type': 'Organization',
    name: 'Vietnam Tickets',
    url: baseDomain,
  },
  areaServed: [
    {
      '@type': 'Continent',
      name: 'Châu Á',
    },
    {
      '@type': 'Continent',
      name: 'Châu Âu',
    },
    {
      '@type': 'Continent',
      name: 'Châu Mỹ',
    },
    {
      '@type': 'Continent',
      name: 'Châu Phi',
    },
    {
      '@type': 'Continent',
      name: 'Châu Đại Dương',
    },
  ],
  serviceType: 'Dịch vụ đặt vé máy bay quốc tế',
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'VND',
    lowPrice: '1000000',
    highPrice: '30000000',
    offerCount: '1000+',
    offers: {
      '@type': 'Offer',
      url: `${baseDomain}/ve-may-bay-quoc-te`,
    },
  },
};

// Breadcrumb schema
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Trang chủ',
      item: `${baseDomain}/`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Vé máy bay quốc tế',
      item: `${baseDomain}/ve-may-bay-quoc-te`,
    },
  ],
};

export const metadata: Metadata = createMetadata({
  title: 'Vé máy bay quốc tế - Đa dạng điểm đến | Vietnam Tickets',
  description:
    'Đặt vé máy bay quốc tế tại Vietnam Tickets. Cung cấp vé máy bay đi các nước Châu Á, Châu Âu, Châu Mỹ, Châu Phi, Châu Đại Dương với giá tốt nhất.',
  keywords:
    'vé máy bay quốc tế, vé máy bay đi nước ngoài, vé quốc tế, Vietnam Tickets, đặt vé máy bay',
  url: '/ve-may-bay-quoc-te',
  ogImage: '/images/thumbnails/ve-may-bay-quoc-te-og.jpg',
});

function InternationalFlightsPage() {
  return (
    <>
      <SchemaScripts
        schemas={[
          internationalFlightsSchema,
          breadcrumbSchema,
          organizationSchema,
        ]}
      />
      <InternationalTemplate />
    </>
  );
}

export default InternationalFlightsPage;
