import HomeTemplate from '@/components/templates/HomeTemplate';
import type { Metadata } from 'next';
import { createMetadata } from '@/utils/metadata';
import SchemaScripts, {
  organizationSchema,
} from '@/components/base/SchemaScripts';

// Schema for home page
const baseDomain = process.env.BASE_DOMAIN_URL || 'https://vietnam-tickets.com';
const homeSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Vietnam Tickets',
  url: `${baseDomain}/`,
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate:
        `${baseDomain}/danh-sach-chuyen-bay?from={from}&to={to}&date={date}`,
    },
    'query-input': [
      'required name=from',
      'required name=to',
      'required name=date',
    ],
  },
  description:
    'Trang web đặt vé máy bay Vietnam Tickets - Dịch vụ đặt vé máy bay nội địa, quốc tế giá rẻ, uy tín, chất lượng.',
  publisher: {
    '@type': 'Organization',
    name: 'Vietnam Tickets',
    logo: {
      '@type': 'ImageObject',
      url: `${baseDomain}/images/common/vietnam-tickets-logo.png`,
    },
  },
};

export const metadata: Metadata = createMetadata({
  title: 'Vietnam Tickets - Đặt vé máy bay giá rẻ, uy tín & chất lượng',
  description:
    'Trang web đặt vé máy bay Vietnam Tickets - Dịch vụ đặt vé máy bay nội địa, quốc tế giá rẻ, uy tín, chất lượng. Đặt vé online nhanh chóng, tiện lợi.',
  keywords:
    'đặt vé máy bay, vé máy bay giá rẻ, Vietnam Tickets, vé máy bay nội địa, vé máy bay quốc tế',
  ogImage: '/images/common/vietnam-tickets-og.jpg',
});

export default function Home() {
  return (
    <>
      <SchemaScripts schemas={[homeSchema, organizationSchema]} />
      <HomeTemplate />
    </>
  );
}
