'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UserPlus } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import PasswordInput from './PasswordInput';
import FormAlert from './FormAlert';

interface FieldErrors {
  password?: string;
  confirm?: string;
}

export default function RegisterForm() {
  const router = useRouter();
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};
    if (password.length < 6) errors.password = 'La contraseña debe tener al menos 6 caracteres';
    if (confirm !== password) errors.confirm = 'Las contraseñas no coinciden';
    return errors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    try {
      const res = await fetch('/api/session/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email, password }),
      });
      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        setError(data?.message ?? 'No se pudo crear la cuenta');
        setLoading(false);
        return;
      }

      router.push('/');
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
        label="Nombre"
        name="nombre"
        autoComplete="name"
        placeholder="Tu nombre"
        required
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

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
        autoComplete="new-password"
        placeholder="Mínimo 6 caracteres"
        required
        minLength={6}
        value={password}
        error={fieldErrors.password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <PasswordInput
        label="Confirmar contraseña"
        name="confirm"
        autoComplete="new-password"
        placeholder="Repite tu contraseña"
        required
        value={confirm}
        error={fieldErrors.confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />

      <Button type="submit" size="lg" icon={UserPlus} loading={loading} className="w-full">
        Crear cuenta
      </Button>

      <p className="text-center text-sm text-muted">
        ¿Ya tienes cuenta?{' '}
        <Link
          href="/login"
          className="font-semibold text-foreground underline-offset-4 transition-colors hover:text-brand hover:underline"
        >
          Inicia sesión
        </Link>
      </p>
    </form>
  );
}
