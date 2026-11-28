import { Heart, ShoppingBag } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-bold text-foreground">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white">
            <ShoppingBag size={14} strokeWidth={2.5} aria-hidden="true" />
          </span>
          ProductStore
        </div>
        <p className="flex items-center gap-1.5">
          © {new Date().getFullYear()} ProductStore · Hecho con
          <Heart size={14} className="fill-brand text-brand" aria-label="amor" />
        </p>
      </div>
    </footer>
  );
}
