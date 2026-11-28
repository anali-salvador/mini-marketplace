import Link from 'next/link';
import { Compass, Home } from 'lucide-react';
import { buttonClasses } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-7xl animate-fade-up flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="relative mb-8">
        <div className="absolute inset-0 scale-125 rounded-full bg-brand-soft blur-xl" aria-hidden="true" />
        <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-brand-soft text-brand">
          <Compass size={64} strokeWidth={1.5} aria-hidden="true" />
        </div>
      </div>
      <p className="text-sm font-bold tracking-widest text-brand">ERROR 404</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        No encontramos esta página
      </h1>
      <p className="mt-3 max-w-md text-muted">
        Puede que el producto ya no exista o que el enlace esté mal escrito.
      </p>
      <Link href="/" className={buttonClasses({ variant: 'primary', size: 'lg', className: 'mt-8' })}>
        <Home size={20} aria-hidden="true" />
        Volver al inicio
      </Link>
    </div>
  );
}
