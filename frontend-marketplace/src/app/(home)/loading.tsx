import Skeleton from '@/components/ui/Skeleton';

const ASPECTS = ['aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[2/3]', 'aspect-[5/6]'];

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8" aria-busy="true">
      <span className="sr-only" role="status">
        Cargando productos…
      </span>

      <div className="pt-8 pb-4 sm:pt-10">
        <Skeleton className="h-12 w-72 max-w-full" />
        <Skeleton className="mt-3 h-5 w-40" />
      </div>

      <div className="mb-6 flex gap-2 overflow-hidden py-3">
        {Array.from({ length: 7 }, (_, i) => (
          <Skeleton key={i} className="h-10 w-28 shrink-0 rounded-full" />
        ))}
      </div>

      <div className="columns-2 gap-4 md:columns-3 lg:columns-4 xl:columns-5">
        {Array.from({ length: 15 }, (_, i) => (
          <div key={i} className="mb-4 break-inside-avoid">
            <Skeleton className={ASPECTS[i % ASPECTS.length]} />
            <Skeleton className="mt-2.5 h-4 w-4/5 rounded-full" />
            <Skeleton className="mt-2 h-4 w-1/3 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
