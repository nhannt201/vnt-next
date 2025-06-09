import { Roboto, Hahmlet } from 'next/font/google';
import '@/app/globals.css';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import 'swiper/css/pagination';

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${roboto.variable} ${hahmlet.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
