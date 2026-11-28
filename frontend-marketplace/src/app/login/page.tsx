import type { Metadata } from 'next';
import AuthShell from '@/components/auth/AuthShell';
import LoginForm from '@/components/auth/LoginForm';
import { safeNextPath } from '@/lib/redirect';

export const metadata: Metadata = {
  title: 'Iniciar sesión · ProductStore',
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const { next } = await searchParams;

  return (
    <AuthShell title="Bienvenido de nuevo" subtitle="Inicia sesión para ver los productos">
      <LoginForm next={safeNextPath(Array.isArray(next) ? next[0] : next)} />
    </AuthShell>
  );
}
