import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Đăng nhập Admin - Vietnam Tickets',
  robots: 'noindex, nofollow',
};

export default function AdminLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
