// Force dynamic rendering for admin routes that use cookies/session
export const dynamic = 'force-dynamic';

import AdminDashboardTemplate from '@/components/templates/AdminDashboardTemplate';

export default function AdminDashboardPage() {
  return <AdminDashboardTemplate />;
}
