'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  Banknote,
  PackageOpen,
  Package,
  Pencil,
  Plus,
  RotateCw,
  Search,
  SearchX,
  Tags,
  Trash2,
  type LucideIcon,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Chip from '@/components/ui/Chip';
import Select from '@/components/ui/Select';
import Skeleton from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import ProductImage from '@/components/ProductImage';
import ProductFormModal from './ProductFormModal';
import DeleteProductModal from './DeleteProductModal';
import { bff, type BffResult } from './bff';
import { formatPrice, normalizeText } from '@/lib/format';
import { cn } from '@/lib/cn';
import type { Category, Product } from '@/types/product';

type BffError = Extract<BffResult<unknown>, { ok: false }>;

interface FormState {
  open: boolean;
  product: Product | null;
  key: number;
}

async function fetchAll() {
  const [products, categories] = await Promise.all([
    bff<Product[]>('products'),
    bff<Category[]>('categories'),
  ]);
  return { products, categories };
}

export default function AdminPanel() {
  const router = useRouter();
  const toast = useToast();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [form, setForm] = useState<FormState>({ open: false, product: null, key: 0 });
  const [toDelete, setToDelete] = useState<Product | null>(null);

  const handleError = useCallback(
    (result: BffError) => {
      if (result.status === 401) {
        toast.error('Tu sesión expiró. Vuelve a iniciar sesión.');
        router.push('/login?next=/admin');
        router.refresh();
        return;
      }
      toast.error(result.message);
    },
    [router, toast]
  );

  const applyData = useCallback(
    ({ products: p, categories: c }: Awaited<ReturnType<typeof fetchAll>>) => {
      if (!p.ok) {
        if (p.status === 401) return handleError(p);
        setLoadError(p.message);
      } else {
        setProducts(p.data);
        setLoadError(null);
      }
      if (c.ok) setCategories(c.data);
      setLoading(false);
    },
    [handleError]
  );

  // Carga inicial
  useEffect(() => {
    let active = true;
    (async () => {
      const data = await fetchAll();
      if (active) applyData(data);
    })();
    return () => {
      active = false;
    };
  }, [applyData]);

  // Refresca la lista sin recargar la página
  const refresh = useCallback(async () => {
    applyData(await fetchAll());
  }, [applyData]);

  const retry = async () => {
    setLoading(true);
    await refresh();
  };

  const stats = useMemo(() => {
    const total = products.reduce((sum, p) => sum + Number(p.precio || 0), 0);
    return {
      products: products.length,
      categories: categories.length,
      average: products.length ? total / products.length : 0,
    };
  }, [products, categories]);

  const filtered = useMemo(() => {
    const term = normalizeText(search);
    return products.filter(
      (p) =>
        (!term || normalizeText(p.nombre).includes(term)) &&
        (!categoryFilter || String(p.CategoryId ?? '') === categoryFilter)
    );
  }, [products, search, categoryFilter]);

  const openCreate = () => setForm((f) => ({ open: true, product: null, key: f.key + 1 }));
  const openEdit = (product: Product) => setForm((f) => ({ open: true, product, key: f.key + 1 }));
  const closeForm = () => setForm((f) => ({ ...f, open: false }));

  const handleSaved = async (mode: 'create' | 'edit') => {
    closeForm();
    toast.success(mode === 'create' ? 'Producto creado correctamente' : 'Producto actualizado correctamente');
    await refresh();
  };

  const handleDeleted = async (product: Product) => {
    setToDelete(null);
    toast.success(`“${product.nombre}” se eliminó correctamente`);
    await refresh();
  };

  const clearFilters = () => {
    setSearch('');
    setCategoryFilter('');
  };

  const statCards: { label: string; value: string; icon: LucideIcon }[] = [
    { label: 'Productos', value: String(stats.products), icon: Package },
    { label: 'Categorías', value: String(stats.categories), icon: Tags },
    { label: 'Precio promedio', value: formatPrice(stats.average), icon: Banknote },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 sm:pt-10 lg:px-8">
      <header className="flex animate-fade-up flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Panel de administración
          </h1>
          <p className="mt-2 text-muted">Crea, edita y organiza los productos de la tienda.</p>
        </div>
        <Button size="lg" icon={Plus} onClick={openCreate} className="self-start sm:self-auto">
          Nuevo producto
        </Button>
      </header>

      {/* Resumen */}
      <section aria-label="Resumen" className="mt-8 grid gap-4 sm:grid-cols-3">
        {statCards.map(({ label, value, icon: Icon }, i) => (
          <div
            key={label}
            className="group flex animate-fade-up items-center gap-4 rounded-2xl bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            style={{ animationDelay: `${80 + i * 60}ms` }}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-brand shadow-sm transition-transform duration-300 group-hover:scale-110">
              <Icon size={22} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-muted">{label}</p>
              {loading ? (
                <Skeleton className="mt-1 h-7 w-24 rounded-full" />
              ) : (
                <p className="truncate text-2xl font-extrabold text-foreground">{value}</p>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* Herramientas */}
      <section
        aria-label="Filtros"
        className="mt-8 flex animate-fade-up flex-col gap-3 [animation-delay:200ms] sm:flex-row sm:items-center"
      >
        <label className="flex h-12 flex-1 items-center gap-3 rounded-full bg-surface px-5 transition-all duration-200 hover:bg-[#ececec] focus-within:bg-white focus-within:ring-4 focus-within:ring-brand/15">
          <Search size={18} className="shrink-0 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre"
            aria-label="Buscar productos por nombre"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
          />
        </label>
        <div className="sm:w-64">
          <Select
            aria-label="Filtrar por categoría"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-full"
          >
            <option value="">Todas las categorías</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </Select>
        </div>
      </section>

      {/* Lista */}
      <section aria-label="Productos" className="mt-6" aria-busy={loading}>
        {loading ? (
          <ListSkeleton />
        ) : loadError ? (
          <EmptyState
            icon={AlertTriangle}
            title="No pudimos cargar los productos"
            text={loadError}
            action={
              <Button variant="secondary" icon={RotateCw} onClick={retry}>
                Reintentar
              </Button>
            }
          />
        ) : products.length === 0 ? (
          <EmptyState
            icon={PackageOpen}
            title="Aún no hay productos"
            text="Crea el primero para que aparezca en la tienda."
            action={
              <Button icon={Plus} onClick={openCreate}>
                Nuevo producto
              </Button>
            }
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="Sin resultados"
            text="Ningún producto coincide con la búsqueda o la categoría."
            action={
              <Button variant="secondary" onClick={clearFilters}>
                Limpiar filtros
              </Button>
            }
          />
        ) : (
          <>
            <p className="mb-3 text-sm text-muted">
              Mostrando {filtered.length} de {products.length} productos
            </p>

            {/* Tabla (desktop) */}
            <div className="hidden overflow-hidden rounded-2xl border border-border bg-white/80 backdrop-blur md:block">
              <table className="w-full text-left">
                <thead className="bg-surface text-xs font-bold tracking-wide text-muted uppercase">
                  <tr>
                    <th scope="col" className="px-5 py-3.5">Producto</th>
                    <th scope="col" className="px-5 py-3.5">Categoría</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Precio</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((product, i) => (
                    <tr
                      key={product.id}
                      className="animate-fade-up transition-colors hover:bg-surface/60"
                      style={{ animationDelay: `${Math.min(i, 10) * 30}ms` }}
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-4">
                          <Thumb product={product} />
                          <span className="line-clamp-2 font-semibold text-foreground">{product.nombre}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <CategoryTag product={product} />
                      </td>
                      <td className="px-5 py-3 text-right font-extrabold whitespace-nowrap text-foreground">
                        {formatPrice(product.precio)}
                      </td>
                      <td className="px-5 py-3">
                        <RowActions product={product} onEdit={openEdit} onDelete={setToDelete} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Tarjetas (móvil) */}
            <ul className="space-y-3 md:hidden">
              {filtered.map((product, i) => (
                <li
                  key={product.id}
                  className="flex animate-fade-up items-center gap-3 rounded-2xl border border-border bg-white/85 p-3"
                  style={{ animationDelay: `${Math.min(i, 10) * 30}ms` }}
                >
                  <Thumb product={product} size="lg" />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm font-semibold text-foreground">{product.nombre}</p>
                    <p className="mt-0.5 font-extrabold text-foreground">{formatPrice(product.precio)}</p>
                    <div className="mt-1">
                      <CategoryTag product={product} />
                    </div>
                  </div>
                  <RowActions product={product} onEdit={openEdit} onDelete={setToDelete} vertical />
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      {form.open && (
        <ProductFormModal
          key={form.key}
          open={form.open}
          product={form.product}
          categories={categories}
          onClose={closeForm}
          onSaved={handleSaved}
          onError={handleError}
        />
      )}

      <DeleteProductModal
        product={toDelete}
        onClose={() => setToDelete(null)}
        onDeleted={handleDeleted}
        onError={handleError}
      />
    </div>
  );
}

function Thumb({ product, size = 'md' }: { product: Product; size?: 'md' | 'lg' }) {
  return (
    <div
      className={cn(
        'relative shrink-0 overflow-hidden rounded-xl bg-surface',
        size === 'lg' ? 'h-18 w-18' : 'h-14 w-14'
      )}
    >
      <ProductImage src={product.ImageUrl} alt={product.nombre} sizes={size === 'lg' ? '72px' : '56px'} />
    </div>
  );
}

function CategoryTag({ product }: { product: Product }) {
  return product.category ? (
    <Chip as="span" size="sm">
      {product.category.nombre}
    </Chip>
  ) : (
    <span className="text-xs text-muted">Sin categoría</span>
  );
}

function RowActions({
  product,
  onEdit,
  onDelete,
  vertical = false,
}: {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  vertical?: boolean;
}) {
  const base =
    'group/action flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-px hover:shadow-md active:scale-90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/25';

  return (
    <div className={cn('flex justify-end gap-2', vertical && 'flex-col')}>
      <button
        type="button"
        onClick={() => onEdit(product)}
        aria-label={`Editar ${product.nombre}`}
        title="Editar"
        className={cn(base, 'bg-surface text-foreground hover:bg-foreground hover:text-white')}
      >
        <Pencil size={16} className="transition-transform duration-200 group-hover/action:-rotate-12" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => onDelete(product)}
        aria-label={`Eliminar ${product.nombre}`}
        title="Eliminar"
        className={cn(base, 'bg-brand-soft text-brand-hover hover:bg-brand hover:text-white')}
      >
        <Trash2 size={16} className="transition-transform duration-200 group-hover/action:scale-110" aria-hidden="true" />
      </button>
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  text,
  action,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex animate-fade-up flex-col items-center rounded-3xl border border-dashed border-border bg-white/80 px-6 py-16 text-center backdrop-blur">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-soft text-brand">
        <Icon size={36} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h2 className="mt-5 text-xl font-extrabold text-foreground">{title}</h2>
      <p className="mt-1.5 max-w-sm text-muted">{text}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

function ListSkeleton() {
  return (
    <div>
      <span className="sr-only" role="status">
        Cargando productos…
      </span>
      <div className="space-y-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex items-center gap-4 rounded-2xl border border-border bg-white/85 p-3">
            <Skeleton className="h-14 w-14 shrink-0 rounded-xl" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-1/2 rounded-full" />
              <Skeleton className="h-3 w-1/4 rounded-full" />
            </div>
            <Skeleton className="hidden h-5 w-20 rounded-full sm:block" />
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-10 w-10 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
