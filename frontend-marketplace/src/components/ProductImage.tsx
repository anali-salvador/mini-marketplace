import Image from 'next/image';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/cn';
import { canOptimizeImage, parseImageUrl } from '@/lib/images';

interface ProductImageProps {
  src?: string | null;
  alt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
}

export function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="absolute inset-0 flex items-center justify-center bg-surface text-muted/60"
    >
      <ImageOff className="h-1/4 max-h-16 w-1/4 max-w-16" strokeWidth={1.5} aria-hidden="true" />
    </div>
  );
}

// Imagen que llena su contenedor (posición relativa) o un recuadro gris si no hay URL válida
export default function ProductImage({ src, alt, sizes, preload, className }: ProductImageProps) {
  const url = parseImageUrl(src);
  if (!url) return <ImagePlaceholder label={`${alt} (sin imagen)`} />;

  return (
    <Image
      src={url.href}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      unoptimized={!canOptimizeImage(url)}
      className={cn('object-cover', className)}
    />
  );
}
