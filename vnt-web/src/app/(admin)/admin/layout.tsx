import type { Metadata } from 'next';
import AdminLayoutTemplate from '@/components/templates/AdminLayoutTemplate';
import { getSession } from '@/actions/auth';

// Force dynamic rendering for admin routes that use cookies/session
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Panel - Vietnam Tickets',
  description: 'Trang quản trị Vietnam Tickets',
  robots: 'noindex, nofollow',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/site.webmanifest',
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Use getSession instead of verifySession to avoid redirect loops
  // Middleware already handles authentication checks
  const session = await getSession();

  return (
    <>
      {session?.user ? (
        <AdminLayoutTemplate user={session.user}>
          {children}
        </AdminLayoutTemplate>
      ) : (
        // No layout wrapper for login page - just the page content
        children
      )}
    </>
  );
}
