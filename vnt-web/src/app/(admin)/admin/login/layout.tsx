import { Metadata } from 'next';

// Force dynamic rendering for admin routes that use cookies/session
export const dynamic = 'force-dynamic';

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
