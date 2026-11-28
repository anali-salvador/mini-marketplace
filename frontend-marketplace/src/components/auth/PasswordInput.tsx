'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import Input, { type InputProps } from '@/components/ui/Input';

export default function PasswordInput(props: Omit<InputProps, 'type' | 'endAdornment'>) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  return (
    <Input
      {...props}
      type={visible ? 'text' : 'password'}
      endAdornment={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          aria-pressed={visible}
          className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-all duration-200 hover:bg-surface hover:text-foreground active:scale-90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20"
        >
          <Icon size={18} aria-hidden="true" />
        </button>
      }
    />
  );
}
