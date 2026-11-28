import type { ButtonHTMLAttributes } from 'react';
import { Loader2, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  loading?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary: 'shine bg-brand text-white hover:bg-brand-hover hover:shadow-lg hover:shadow-brand/25',
  secondary: 'bg-surface text-foreground hover:bg-[#e9e9e9] hover:shadow-md',
  ghost: 'bg-transparent text-foreground hover:bg-surface',
  danger: 'bg-brand-soft text-brand-hover hover:bg-[#ffd6dc] hover:shadow-md',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-13 px-7 text-base gap-2.5',
};

export const buttonIconSizes: Record<ButtonSize, number> = {
  sm: 16,
  md: 18,
  lg: 20,
};

// Clases del botón, reutilizables también en enlaces (<Link>)
export function buttonClasses({
  variant = 'primary',
  size = 'md',
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(
    'group inline-flex items-center justify-center rounded-full font-semibold select-none whitespace-nowrap',
    'transition-all duration-200 ease-out hover:-translate-y-px active:translate-y-0 active:scale-95',
    'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/25',
    'disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    sizes[size],
    className
  );
}

export default function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  loading = false,
  disabled,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses({ variant, size, className })}
      {...props}
    >
      {loading ? (
        <Loader2 size={buttonIconSizes[size]} className="animate-spin" aria-hidden="true" />
      ) : (
        Icon && (
          <Icon
            size={buttonIconSizes[size]}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        )
      )}
      {children}
    </button>
  );
}
