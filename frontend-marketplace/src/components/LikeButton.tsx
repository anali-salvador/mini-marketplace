'use client';

import { useState } from 'react';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/cn';

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  // Cambia en cada clic para reiniciar la animación de pulso
  const [pulseKey, setPulseKey] = useState(0);

  const toggle = () => {
    setLiked((v) => !v);
    setPulseKey((k) => k + 1);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={liked}
      aria-label={liked ? 'Quitar me gusta' : 'Me gusta'}
      title={liked ? 'Quitar me gusta' : 'Me gusta'}
      className={cn(
        'flex h-11 w-11 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-px hover:shadow-md active:scale-90',
        'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/25',
        liked ? 'bg-brand-soft text-brand' : 'bg-surface text-foreground hover:bg-[#e9e9e9]'
      )}
    >
      <Heart
        key={pulseKey}
        size={20}
        aria-hidden="true"
        className={cn(pulseKey > 0 && 'animate-heart-pop', liked && 'fill-brand')}
      />
    </button>
  );
}
