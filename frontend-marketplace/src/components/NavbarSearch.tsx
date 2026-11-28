'use client';

import type { FormEvent } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';

const pillClasses =
  'flex h-12 w-full max-w-xl items-center gap-3 rounded-full bg-surface px-5 transition-all duration-200 hover:bg-[#ececec] focus-within:bg-white focus-within:ring-4 focus-within:ring-brand/15';

// Buscador del Navbar: al enviar navega a /?q=<texto> conservando ?categoria=
export default function NavbarSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentQ = pathname === '/' ? (searchParams.get('q') ?? '') : '';
  const categoria = pathname === '/' ? searchParams.get('categoria') : null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = String(new FormData(e.currentTarget).get('q') ?? '').trim();
    const params = new URLSearchParams();
    if (categoria) params.set('categoria', categoria);
    if (value) params.set('q', value);
    const query = params.toString();
    router.push(query ? `/?${query}` : '/');
  };

  return (
    <form role="search" onSubmit={handleSubmit} className={pillClasses}>
      <Search size={18} className="shrink-0 text-muted" aria-hidden="true" />
      <input
        // La key reinicia el valor cuando cambia la URL
        key={currentQ}
        type="search"
        name="q"
        defaultValue={currentQ}
        placeholder="Buscar productos"
        aria-label="Buscar productos"
        enterKeyHint="search"
        className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
      />
    </form>
  );
}

export function NavbarSearchFallback() {
  return (
    <div className={pillClasses} aria-hidden="true">
      <Search size={18} className="shrink-0 text-muted" />
      <span className="text-sm text-muted">Buscar productos</span>
    </div>
  );
}
