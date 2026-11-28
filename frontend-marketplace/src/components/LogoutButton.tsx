'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await fetch('/api/session/logout', { method: 'POST' });
    } finally {
      router.push('/login');
      router.refresh();
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      icon={LogOut}
      loading={loading}
      onClick={handleLogout}
      aria-label="Cerrar sesión"
    >
      <span className="hidden sm:inline">Cerrar sesión</span>
    </Button>
  );
}
