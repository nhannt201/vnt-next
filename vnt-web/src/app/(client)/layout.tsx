import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Header from '@/components/base/Header';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import 'swiper/css/pagination';

// Lazy load Footer component - không cần SSR vì ở cuối trang
const Footer = dynamic(() => import('@/components/base/Footer'));

export const metadata: Metadata = {
  title: 'Vietnam Tickets - Đặt vé máy bay giá rẻ nội địa và quốc tế',
  description:
    'Đặt vé máy bay nội địa và quốc tế giá rẻ tại Vietnam Tickets. So sánh giá vé từ nhiều hãng hàng không. Booking online nhanh chóng, an toàn.',
  keywords:
    'vé máy bay, vé máy bay giá rẻ, đặt vé máy bay, vietnam tickets, vé nội địa, vé quốc tế',
  authors: [{ name: 'Vietnam Tickets' }],
  publisher: 'Vietnam Tickets',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Vietnam Tickets - Đặt vé máy bay giá rẻ',
    description: 'Đặt vé máy bay nội địa và quốc tế giá rẻ tại Vietnam Tickets',
    url: process.env.BASE_DOMAIN_URL || 'https://vietnam-tickets.com',
    siteName: 'Vietnam Tickets',
    locale: 'vi_VN',
    type: 'website',
    images: [
      {
        url: `${process.env.BASE_DOMAIN_URL || 'https://vietnam-tickets.com'}/images/common/vietnam-tickets-og.png`,
        width: 1200,
        height: 630,
        alt: 'Vietnam Tickets',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vietnam Tickets - Đặt vé máy bay giá rẻ',
    description: 'Đặt vé máy bay nội địa và quốc tế giá rẻ tại Vietnam Tickets',
    images: [
      `${process.env.BASE_DOMAIN_URL || 'https://vietnam-tickets.com'}/images/common/vietnam-tickets-og.png`,
    ],
    creator: '@vietnamtickets',
  },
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
      <main className="min-h-screen">{children}</main>
      <Footer domain={domain} />
    </>
  );
}
