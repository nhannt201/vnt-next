import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Header from '@/components/base/Header';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import 'swiper/css/pagination';

// Lazy load Footer component
const Footer = dynamic(() => import('@/components/base/Footer'), {
  ssr: true,
});

export const metadata: Metadata = {
  title: 'Vietnam Tickets',
  description: 'Đặt vé máy bay nội địa và quốc tế',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/site.webmanifest',
  other: {
    'application/ld+json': JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Vietnam Tickets',
      url: process.env.BASE_DOMAIN_URL || 'https://vietnam-tickets.com',
      logo: `${process.env.BASE_DOMAIN_URL || 'https://vietnam-tickets.com'}/images/common/vietnam-tickets-logo.png`,
      sameAs: [
        'https://www.facebook.com/vietnamtickets',
        'https://twitter.com/vietnamtickets',
        'https://www.instagram.com/vietnamtickets',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+84-1900-3173',
        contactType: 'customer service',
        areaServed: 'VN',
        availableLanguage: ['Vietnamese'],
      },
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'VN',
        addressLocality: 'Hà Nội',
        streetAddress: '123 Đường Nguyễn Văn Linh, Quận Đống Đa',
      },
    }),
  },
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Get domain from environment variable
  const domain = process.env.BASE_DOMAIN_URL
    ? new URL(process.env.BASE_DOMAIN_URL).hostname
    : 'vietnam-tickets.com';

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer domain={domain} />
    </>
  );
}
