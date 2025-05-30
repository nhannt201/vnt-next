import type { Metadata } from "next";
import { Roboto, Hahmlet } from "next/font/google";
import "./globals.css";
import Header from "@/components/base/Header";
import Footer from "@/components/base/Footer";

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
  title: "Vietnam Tickets",
  description: "Đặt vé máy bay nội địa và quốc tế",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${roboto.variable} ${hahmlet.variable} font-roboto antialiased`}
      >
        <Header />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
