import type { Metadata } from 'next';
import { Roboto, Hahmlet } from 'next/font/google';
import './globals.css';
import Header from '@/components/base/Header';
import Footer from '@/components/base/Footer';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'], // Weights needed for the header
  variable: '--font-roboto',
  display: 'swap',
});

const hahmlet = Hahmlet({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-hahmlet',
  display: 'swap',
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
      'name': 'Vietnam Tickets',
      'url': 'https://vietnam-tickets.com',
      'logo': 'https://vietnam-tickets.com/images/common/vietnam-tickets-logo.png',
      'sameAs': [
        'https://www.facebook.com/vietnamtickets',
        'https://twitter.com/vietnamtickets',
        'https://www.instagram.com/vietnamtickets'
      ],
      'contactPoint': {
        '@type': 'ContactPoint',
        'telephone': '+84-1900-3173',
        'contactType': 'customer service',
        'areaServed': 'VN',
        'availableLanguage': ['Vietnamese']
      },
      'address': {
        '@type': 'PostalAddress',
        'addressCountry': 'VN',
        'addressLocality': 'Hà Nội',
        'streetAddress': '123 Đường Nguyễn Văn Linh, Quận Đống Đa'
      }
    })
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${roboto.variable} ${hahmlet.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
