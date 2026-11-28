'use client';

import { useId, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export default function Textarea({ label, error, id, className, rows = 4, ...props }: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const errorId = `${textareaId}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={textareaId} className="text-sm font-semibold text-foreground">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'w-full resize-y rounded-2xl border bg-white px-4 py-3 text-foreground placeholder:text-muted/70',
          'transition-all duration-200 focus:outline-none focus:ring-4',
          error
            ? 'border-brand focus:ring-brand/20'
            : 'border-border hover:border-[#c8c8c8] focus:border-brand focus:ring-brand/15',
          className
        )}
        {...props}
      />
      {error && (
        <p id={errorId} className="text-sm font-medium text-brand">
          {error}
        </p>
      )}
    </div>
  );
}
