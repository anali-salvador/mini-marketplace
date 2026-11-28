import { createElement } from 'react';
import type { LucideProps } from 'lucide-react';
import { getCategoryIcon } from '@/lib/category-icons';

// Icono de lucide según el nombre de la categoría (genérico si no hay uno propio)
export default function CategoryIcon({ nombre, ...props }: LucideProps & { nombre: string }) {
  return createElement(getCategoryIcon(nombre), { 'aria-hidden': true, ...props });
}
