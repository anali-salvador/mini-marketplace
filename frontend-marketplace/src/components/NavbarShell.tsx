'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid,
  LogIn,
  ShieldCheck,
  ShoppingBag,
  UserPlus,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { buttonClasses, buttonIconSizes } from '@/components/ui/Button';
import Chip from '@/components/ui/Chip';
import LogoutButton from './LogoutButton';
import NavbarSearch, { NavbarSearchFallback } from './NavbarSearch';
import type { User } from '@/types/product';

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  isActive: (pathname: string) => boolean;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  {
    href: '/',
    label: 'Productos',
    icon: LayoutGrid,
    isActive: (pathname) => pathname === '/' || pathname.startsWith('/products'),
  },
  {
    href: '/admin',
    label: 'Admin',
    icon: ShieldCheck,
    isActive: (pathname) => pathname.startsWith('/admin'),
    adminOnly: true,
  },
];

export default function NavbarShell({ user }: { user: User | null }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const visibleItems = user
    ? navItems.filter((item) => !item.adminOnly || user.role === 'ADMIN')
    : [];

  return (
    <header
      className={cn(
        'sticky top-0 z-40 bg-white/95 backdrop-blur transition-shadow duration-300',
        scrolled && 'shadow-[0_4px_20px_rgba(0,0,0,0.08)]'
      )}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/25"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
            <ShoppingBag size={20} strokeWidth={2.25} aria-hidden="true" />
          </span>
          <span className="hidden text-lg font-extrabold tracking-tight text-foreground sm:inline">
            ProductStore
          </span>
        </Link>

        {user && (
          <div className="hidden flex-1 justify-center lg:flex">
            <Suspense fallback={<NavbarSearchFallback />}>
              <NavbarSearch />
            </Suspense>
          </div>
        )}

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          {visibleItems.map(({ href, label, icon: Icon, isActive }) => {
            const active = isActive(pathname);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                aria-label={label}
                className={cn(
                  'group inline-flex h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold md:px-4',
                  'transition-all duration-200 active:scale-95',
                  'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/25',
                  active ? 'bg-foreground text-white' : 'text-foreground hover:bg-surface'
                )}
              >
                <Icon
                  size={18}
                  className="transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span className="hidden md:inline">{label}</span>
              </Link>
            );
          })}

          {user ? (
            <div className="ml-1 flex items-center gap-2 border-l border-border pl-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-base font-extrabold text-brand"
                aria-hidden="true"
              >
                {user.nombre.trim().charAt(0).toUpperCase() || '?'}
              </span>
              <div className="hidden flex-col items-start gap-0.5 md:flex">
                <span className="max-w-36 truncate text-sm leading-tight font-bold text-foreground">
                  {user.nombre}
                </span>
                <Chip as="span" size="sm" selected={user.role === 'ADMIN'}>
                  {user.role}
                </Chip>
              </div>
              <LogoutButton />
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" className={buttonClasses({ variant: 'secondary', size: 'sm' })}>
                <LogIn size={buttonIconSizes.sm} aria-hidden="true" />
                Iniciar sesión
              </Link>
              <Link href="/register" className={buttonClasses({ variant: 'primary', size: 'sm' })}>
                <UserPlus size={buttonIconSizes.sm} aria-hidden="true" />
                Registrarse
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
