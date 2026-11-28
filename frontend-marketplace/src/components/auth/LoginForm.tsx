'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogIn } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import PasswordInput from './PasswordInput';
import FormAlert from './FormAlert';

export default function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/session/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        setError(data?.message ?? 'No se pudo iniciar sesión');
        setLoading(false);
        return;
      }

      router.push(next);
      router.refresh();
    } catch {
      setError('No se pudo conectar con el servidor');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && <FormAlert message={error} />}

      <Input
        label="Email"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="tu@correo.com"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <PasswordInput
        label="Contraseña"
        name="password"
        autoComplete="current-password"
        placeholder="Tu contraseña"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button type="submit" size="lg" icon={LogIn} loading={loading} className="w-full">
        Iniciar sesión
      </Button>

      <p className="text-center text-sm text-muted">
        ¿No tienes cuenta?{' '}
        <Link
          href="/register"
          className="font-semibold text-foreground underline-offset-4 transition-colors hover:text-brand hover:underline"
        >
          Regístrate
        </Link>
      </p>
    </form>
  );
}
