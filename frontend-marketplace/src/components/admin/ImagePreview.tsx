'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ImageIcon, ImageOff } from 'lucide-react';
import { canOptimizeImage, parseImageUrl } from '@/lib/images';

// Vista previa en vivo de la URL de imagen. El padre usa key={url} para reiniciar el estado.
export default function ImagePreview({ url }: { url: string }) {
  const [failed, setFailed] = useState(false);
  const trimmed = url.trim();
  const parsed = parseImageUrl(trimmed);

  let content;
  if (!trimmed) {
    content = (
      <div className="flex flex-col items-center gap-1.5 text-muted/70">
        <ImageIcon size={28} strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium">Vista previa</span>
      </div>
    );
  } else if (!parsed || failed) {
    content = (
      <div className="flex flex-col items-center gap-1.5 px-2 text-center text-muted/70" role="img" aria-label="No se pudo cargar la imagen">
        <ImageOff size={28} strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium">No se pudo cargar</span>
      </div>
    );
  } else {
    content = (
      <Image
        src={parsed.href}
        alt="Vista previa de la imagen del producto"
        fill
        sizes="160px"
        unoptimized={!canOptimizeImage(parsed)}
        onError={() => setFailed(true)}
        className="animate-fade-in object-cover"
      />
    );
  }

  return (
    <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-dashed border-border bg-surface">
      {content}
    </div>
  );
}
