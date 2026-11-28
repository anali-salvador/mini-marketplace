import Link from 'next/link';
import { Eye } from 'lucide-react';
import ProductImage from './ProductImage';
import Chip from '@/components/ui/Chip';
import { formatPrice } from '@/lib/format';
import type { Product } from '@/types/product';

// Proporciones que se repiten según el id para el efecto masonry
const ASPECTS = ['aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[2/3]', 'aspect-[5/6]'];

export const MASONRY_SIZES =
  '(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw';

const MAX_DELAY_STEPS = 10;

interface ProductCardProps {
  product: Product;
  index?: number;
  sizes?: string;
}

export default function ProductCard({ product, index = 0, sizes = MASONRY_SIZES }: ProductCardProps) {
  const aspect = ASPECTS[Math.abs(product.id) % ASPECTS.length];
  const delay = `${Math.min(index, MAX_DELAY_STEPS) * 60}ms`;

  return (
    <Link
      href={`/products/${product.id}`}
      className="group mb-4 block animate-fade-up break-inside-avoid rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/25"
      style={{ animationDelay: delay }}
    >
      <div className={`relative ${aspect} overflow-hidden rounded-2xl bg-surface`}>
        <ProductImage
          src={product.ImageUrl}
          alt={product.nombre}
          sizes={sizes}
          className="transition-transform duration-500 ease-out group-hover:scale-105 group-focus-visible:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/55 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
        <span className="pointer-events-none absolute right-3 bottom-3 inline-flex translate-y-3 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-foreground opacity-0 shadow-lg transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <Eye size={16} aria-hidden="true" />
          Ver
        </span>
      </div>

      <div className="px-1 pt-2.5 pb-1">
        <h3 className="line-clamp-2 text-sm leading-snug font-semibold text-foreground">
          {product.nombre}
        </h3>
        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-base font-extrabold text-foreground">{formatPrice(product.precio)}</span>
          {product.category && (
            <Chip as="span" size="sm">
              {product.category.nombre}
            </Chip>
          )}
        </div>
      </div>
    </Link>
  );
}
