'use client';

import { useId, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export default function Select({ label, error, id, className, children, ...props }: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const errorId = `${selectId}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={selectId} className="text-sm font-semibold text-foreground">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'h-12 w-full cursor-pointer appearance-none rounded-2xl border bg-white pr-11 pl-4 text-foreground',
            'transition-all duration-200 focus:outline-none focus:ring-4',
            error
              ? 'border-brand focus:ring-brand/20'
              : 'border-border hover:border-[#c8c8c8] focus:border-brand focus:ring-brand/15',
            className
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          size={18}
          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
      </div>
      {error && (
        <p id={errorId} className="animate-fade-up text-sm font-medium text-brand">
          {error}
        </p>
      )}
    </div>
  );
}
