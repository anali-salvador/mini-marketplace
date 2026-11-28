import type { Metadata } from 'next';
import AuthShell from '@/components/auth/AuthShell';
import RegisterForm from '@/components/auth/RegisterForm';

export const metadata: Metadata = {
  title: 'Crear cuenta · ProductStore',
};

export default function RegisterPage() {
  return (
    <AuthShell title="Crea tu cuenta" subtitle="Regístrate gratis y empieza a explorar">
      <RegisterForm />
    </AuthShell>
  );
}
