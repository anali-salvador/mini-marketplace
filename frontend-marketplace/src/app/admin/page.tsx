import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import AdminPanel from '@/components/admin/AdminPanel';
import { ToastProvider } from '@/components/ui/Toast';
import { getSession } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'Panel de administración · ProductStore',
};

export default async function AdminPage() {
  const session = await getSession();
  if (!session || session.role !== 'ADMIN') redirect('/');

  return (
    <ToastProvider>
      <AdminPanel />
    </ToastProvider>
  );
}
