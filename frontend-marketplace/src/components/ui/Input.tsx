'use client';

import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  // Elemento al final del campo (por ejemplo, el botón para mostrar la contraseña)
  endAdornment?: ReactNode;
}

export default function Input({ label, error, endAdornment, id, className, ...props }: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-semibold text-foreground">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'h-12 w-full rounded-2xl border bg-white px-4 text-foreground placeholder:text-muted/70',
            'transition-all duration-200 focus:outline-none focus:ring-4',
            error
              ? 'border-brand focus:ring-brand/20'
              : 'border-border hover:border-[#c8c8c8] focus:border-brand focus:ring-brand/15',
            endAdornment ? 'pr-12' : null,
            className
          )}
          {...props}
        />
        {endAdornment && (
          <div className="absolute inset-y-0 right-1.5 flex items-center">{endAdornment}</div>
        )}
      </div>
      {error && (
        <p id={errorId} className="animate-fade-up text-sm font-medium text-brand">
          {error}
        </p>
      )}
    </div>
  );
}
