import Link from 'next/link';
import { redirect } from 'next/navigation';
import { LayoutGrid, SearchX, X } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { buttonClasses } from '@/components/ui/Button';
import { chipClasses } from '@/components/ui/Chip';
import { apiGet } from '@/lib/api';
import CategoryIcon from '@/components/CategoryIcon';
import { normalizeText } from '@/lib/format';
import type { Category, Product } from '@/types/product';

type SearchParams = Promise<{ categoria?: string | string[]; q?: string | string[] }>;

const first = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value);

// Construye el enlace conservando los filtros actuales
function buildHref(params: { categoria?: string; q?: string }) {
  const search = new URLSearchParams();
  if (params.categoria) search.set('categoria', params.categoria);
  if (params.q) search.set('q', params.q);
  const query = search.toString();
  return query ? `/?${query}` : '/';
}

export default async function HomePage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const categoria = first(params.categoria)?.trim() || undefined;
  const q = first(params.q)?.trim() || undefined;
  const categoryId = categoria && /^\d+$/.test(categoria) ? categoria : undefined;

  const [productsResult, categoriesResult] = await Promise.all([
    apiGet<Product[]>(categoryId ? `/products?categoryId=${categoryId}` : '/products'),
    apiGet<Category[]>('/categories'),
  ]);

  if (
    (!productsResult.ok && productsResult.status === 401) ||
    (!categoriesResult.ok && categoriesResult.status === 401)
  ) {
    redirect('/login');
  }

  const categories = categoriesResult.ok ? categoriesResult.data : [];
  const selectedCategory = categories.find((c) => String(c.id) === categoryId);

  // Búsqueda por nombre o descripción, sin distinguir mayúsculas ni tildes
  const term = q ? normalizeText(q) : '';
  const products = (productsResult.ok ? productsResult.data : []).filter(
    (p) =>
      !term ||
      normalizeText(p.nombre).includes(term) ||
      normalizeText(p.descripcion ?? '').includes(term)
  );

  const count = products.length;
  const summary = [
    `${count} ${count === 1 ? 'producto' : 'productos'}`,
    selectedCategory && `en ${selectedCategory.nombre}`,
    q && `para “${q}”`,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <header className="animate-fade-up pt-8 pb-4 sm:pt-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Descubre productos
        </h1>
        <p className="mt-2 text-muted">{summary}</p>
      </header>

      <nav
        aria-label="Categorías"
        className="sticky top-18 z-30 -mx-4 mb-6 bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
      >
        <ul className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <li>
            <Link
              href={buildHref({ q })}
              aria-current={!selectedCategory ? 'page' : undefined}
              className={chipClasses({ selected: !selectedCategory })}
            >
              <LayoutGrid size={16} aria-hidden="true" />
              Todos
            </Link>
          </li>
          {categories.map((category) => {
            const selected = selectedCategory?.id === category.id;
            return (
              <li key={category.id}>
                <Link
                  href={buildHref({ categoria: String(category.id), q })}
                  aria-current={selected ? 'page' : undefined}
                  className={chipClasses({ selected })}
                >
                  <CategoryIcon nombre={category.nombre} size={16} />
                  {category.nombre}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {count === 0 ? (
        <section className="flex animate-fade-up flex-col items-center py-20 text-center" aria-live="polite">
          <div className="relative mb-6">
            <div className="absolute inset-0 scale-125 rounded-full bg-brand-soft blur-xl" aria-hidden="true" />
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-brand-soft text-brand">
              <SearchX size={56} strokeWidth={1.5} aria-hidden="true" />
            </div>
          </div>
          <h2 className="text-2xl font-extrabold text-foreground">No encontramos productos</h2>
          <p className="mt-2 max-w-sm text-muted">
            Prueba con otra búsqueda o revisa todas las categorías.
          </p>
          <Link href="/" className={buttonClasses({ variant: 'primary', size: 'lg', className: 'mt-6' })}>
            <X size={20} aria-hidden="true" />
            Limpiar filtros
          </Link>
        </section>
      ) : (
        <section aria-label="Productos" className="columns-2 gap-4 md:columns-3 lg:columns-4 xl:columns-5">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </section>
      )}
    </div>
  );
}
