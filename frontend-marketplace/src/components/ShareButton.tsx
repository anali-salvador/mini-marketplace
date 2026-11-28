'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { cn } from '@/lib/cn';

export default function ShareButton() {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const showMessage = (text: string) => {
    setMessage(text);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(null), 2200);
  };

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showMessage('Enlace copiado');
    } catch {
      showMessage('No se pudo copiar el enlace');
    }
  };

  const copied = message === 'Enlace copiado';

  return (
    <div className="relative">
      <button
        type="button"
        onClick={share}
        aria-label="Compartir: copiar enlace"
        title="Compartir"
        className={cn(
          'flex h-11 w-11 items-center justify-center rounded-full bg-surface text-foreground transition-all duration-200',
          'hover:-translate-y-px hover:bg-[#e9e9e9] hover:shadow-md active:scale-90',
          'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/25'
        )}
      >
        {copied ? <Check size={20} aria-hidden="true" /> : <Share2 size={20} aria-hidden="true" />}
      </button>

      <div aria-live="polite" className="pointer-events-none absolute top-full right-0 z-20 mt-2">
        {message && (
          <span className="block animate-fade-up rounded-full bg-foreground px-4 py-2 text-sm font-semibold whitespace-nowrap text-white shadow-lg">
            {message}
          </span>
        )}
      </div>
    </div>
  );
}
