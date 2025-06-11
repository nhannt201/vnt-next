import { Metadata } from 'next';
import AdminMediaTemplate from '@/components/templates/AdminMediaTemplate';

// Force dynamic rendering for admin routes that use cookies/session
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Quản lý Media - Admin',
  description: 'Trang quản lý file và thư mục media',
};

export default function MediaPage() {
  return <AdminMediaTemplate />;
}
