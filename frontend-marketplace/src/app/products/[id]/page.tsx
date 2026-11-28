import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft, RotateCcw, ShieldCheck, Truck, type LucideIcon } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import ProductImage from '@/components/ProductImage';
import LikeButton from '@/components/LikeButton';
import ShareButton from '@/components/ShareButton';
import { buttonClasses } from '@/components/ui/Button';
import { chipClasses } from '@/components/ui/Chip';
import { apiGet } from '@/lib/api';
import CategoryIcon from '@/components/CategoryIcon';
import { formatPrice } from '@/lib/format';
import type { Product } from '@/types/product';

type Params = Promise<{ id: string }>;

const benefits: { icon: LucideIcon; title: string }[] = [
  { icon: Truck, title: 'Envío a todo el Perú' },
  { icon: ShieldCheck, title: 'Garantía de 12 meses' },
  { icon: RotateCcw, title: 'Devolución en 7 días' },
];

async function getProduct(id: string): Promise<Product> {
  if (!/^\d+$/.test(id)) notFound();

  const result = await apiGet<Product>(`/products/${id}`);
  if (!result.ok) {
    if (result.status === 401) redirect('/login');
    notFound();
  }
  return result.data;
}

async function getRelated(product: Product): Promise<Product[]> {
  if (!product.CategoryId) return [];
  const result = await apiGet<Product[]>(`/products?categoryId=${product.CategoryId}`);
  if (!result.ok) return [];
  return result.data.filter((p) => p.id !== product.id).slice(0, 4);
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const result = /^\d+$/.test(id) ? await apiGet<Product>(`/products/${id}`) : null;
  return {
    title: result?.ok ? `${result.data.nombre} · ProductStore` : 'Producto · ProductStore',
  };
}

export default async function ProductDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const product = await getProduct(id);
  const related = await getRelated(product);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative aspect-4/5 animate-fade-up overflow-hidden rounded-3xl bg-surface shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
            <ProductImage
              src={product.ImageUrl}
              alt={product.nombre}
              sizes="(min-width: 1024px) 50vw, 100vw"
              preload
            />
          </div>
        </div>

        <div className="flex animate-fade-up flex-col [animation-delay:80ms]">
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <Link href="/" className={buttonClasses({ variant: 'secondary', size: 'sm' })}>
              <ArrowLeft
                size={16}
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Volver
            </Link>
            <div className="ml-auto flex items-center gap-2">
              <LikeButton />
              <ShareButton />
            </div>
          </div>

          {product.category && (
            <Link
              href={`/?categoria=${product.category.id}`}
              className={chipClasses({ size: 'md', className: 'self-start' })}
            >
              <CategoryIcon nombre={product.category.nombre} size={16} />
              {product.category.nombre}
            </Link>
          )}

          <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {product.nombre}
          </h1>

          <p className="mt-4 text-3xl font-extrabold text-brand sm:text-4xl">
            {formatPrice(product.precio)}
          </p>

          {product.descripcion && (
            <p className="mt-6 text-lg leading-relaxed text-muted">{product.descripcion}</p>
          )}

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {benefits.map(({ icon: Icon, title }) => (
              <li
                key={title}
                className="flex items-center gap-3 rounded-2xl bg-surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:flex-col sm:items-start"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-brand shadow-sm">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-foreground">{title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {related.length > 0 && product.category && (
        <section className="mt-16" aria-labelledby="related-title">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 id="related-title" className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Más en {product.category.nombre}
            </h2>
            <Link
              href={`/?categoria=${product.category.id}`}
              className="shrink-0 text-sm font-semibold text-muted underline-offset-4 transition-colors hover:text-brand hover:underline"
            >
              Ver todo
            </Link>
          </div>
          <div className="columns-2 gap-4 md:columns-4">
            {related.map((item, index) => (
              <ProductCard
                key={item.id}
                product={item}
                index={index}
                sizes="(min-width: 768px) 25vw, 50vw"
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
