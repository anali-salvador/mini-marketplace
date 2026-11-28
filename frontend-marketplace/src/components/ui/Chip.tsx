import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type ChipSize = 'sm' | 'md';

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  size?: ChipSize;
  // 'span' para usarlo como etiqueta no interactiva (por ejemplo, el rol del usuario)
  as?: 'button' | 'span';
}

const sizes: Record<ChipSize, string> = {
  sm: 'h-6 px-2.5 text-[11px] tracking-wide',
  md: 'h-10 px-4 text-sm',
};

const baseClasses = (selected: boolean, size: ChipSize) =>
  cn(
    'inline-flex shrink-0 items-center gap-1.5 rounded-full font-semibold whitespace-nowrap',
    sizes[size],
    selected ? 'bg-foreground text-white' : 'bg-surface text-foreground'
  );

// Clases del chip interactivo, reutilizables también en enlaces (<Link>)
export function chipClasses({
  selected = false,
  size = 'md',
  className,
}: { selected?: boolean; size?: ChipSize; className?: string } = {}) {
  return cn(
    baseClasses(selected, size),
    'transition-all duration-200 ease-out hover:-translate-y-px active:scale-95',
    'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/25',
    selected ? 'shadow-md' : 'hover:bg-[#e9e9e9]',
    className
  );
}

export default function Chip({
  selected = false,
  size = 'md',
  as = 'button',
  className,
  children,
  type = 'button',
  ...props
}: ChipProps) {
  if (as === 'span') {
    return <span className={cn(baseClasses(selected, size), className)}>{children}</span>;
  }

  return (
    <button
      type={type}
      aria-pressed={selected}
      className={chipClasses({ selected, size, className })}
      {...props}
    >
      {children}
    </button>
  );
}
