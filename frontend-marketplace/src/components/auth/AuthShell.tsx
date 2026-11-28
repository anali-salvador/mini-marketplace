import type { CSSProperties, ReactNode } from 'react';
import {
  Gamepad2,
  Headphones,
  Keyboard,
  Laptop,
  Monitor,
  ShoppingBag,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';

interface FloatingIcon {
  icon: LucideIcon;
  position: string;
  rotate: string;
  delay: string;
  size: string;
}

const floatingIcons: FloatingIcon[] = [
  { icon: Laptop, position: 'left-[8%] top-[6%]', rotate: '-6deg', delay: '0s', size: 'h-28 w-28' },
  { icon: Smartphone, position: 'right-[10%] top-[2%]', rotate: '8deg', delay: '1.2s', size: 'h-24 w-24' },
  { icon: Headphones, position: 'left-[38%] top-[30%]', rotate: '4deg', delay: '0.6s', size: 'h-32 w-32' },
  { icon: Monitor, position: 'left-[4%] top-[58%]', rotate: '6deg', delay: '2s', size: 'h-24 w-24' },
  { icon: Gamepad2, position: 'right-[6%] top-[52%]', rotate: '-8deg', delay: '1.6s', size: 'h-28 w-28' },
  { icon: Keyboard, position: 'left-[36%] top-[78%]', rotate: '-3deg', delay: '0.9s', size: 'h-24 w-24' },
];

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

// Pantalla dividida: panel rojo decorativo (desktop) + tarjeta con el formulario
export default function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-7xl gap-6 p-4 sm:p-6 lg:grid-cols-2 lg:p-8">
      <aside className="relative hidden overflow-hidden rounded-[2rem] bg-linear-to-br from-brand via-[#cc001f] to-brand-hover p-10 text-white lg:flex lg:flex-col">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-black/10 blur-2xl" />

        <div className="relative flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand shadow-lg">
            <ShoppingBag size={24} strokeWidth={2.25} aria-hidden="true" />
          </span>
          <span className="text-2xl font-extrabold tracking-tight">ProductStore</span>
        </div>

        <div className="relative mt-10 max-w-md">
          <h2 className="text-4xl leading-tight font-extrabold">
            Descubre la tecnología que te inspira
          </h2>
          <p className="mt-3 text-lg text-white/85">
            Laptops, celulares, audio y gaming en un solo lugar.
          </p>
        </div>

        <div className="relative mt-8 min-h-80 flex-1" aria-hidden="true">
          {floatingIcons.map(({ icon: Icon, position, rotate, delay, size }) => (
            <div
              key={position}
              className={`absolute ${position} ${size} flex animate-float items-center justify-center rounded-3xl bg-white text-brand shadow-2xl shadow-black/20`}
              style={{ animationDelay: delay, '--float-rotate': rotate } as CSSProperties}
            >
              <Icon className="h-1/2 w-1/2" strokeWidth={1.75} />
            </div>
          ))}
        </div>
      </aside>

      <section className="flex items-center justify-center py-6">
        <div className="w-full max-w-md animate-fade-up rounded-[2rem] border border-border bg-white p-8 shadow-[0_12px_40px_rgba(0,0,0,0.08)] sm:p-10">
          <div className="mb-8 text-center">
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white lg:hidden">
              <ShoppingBag size={22} strokeWidth={2.25} aria-hidden="true" />
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground">{title}</h1>
            <p className="mt-2 text-muted">{subtitle}</p>
          </div>
          {children}
        </div>
      </section>
    </div>
  );
}
