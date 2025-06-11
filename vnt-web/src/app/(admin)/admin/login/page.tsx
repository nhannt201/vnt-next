// Force dynamic rendering for admin routes that use cookies/session
export const dynamic = 'force-dynamic';

import AdminLoginTemplate from '@/components/templates/AdminLoginTemplate';
import { getSession } from '@/actions/auth';
import { redirect } from 'next/navigation';

export default async function AdminLoginPage() {
  // If already logged in, redirect to dashboard
  const session = await getSession();
  if (session) {
    redirect('/admin');
  }

  return <AdminLoginTemplate />;
}
