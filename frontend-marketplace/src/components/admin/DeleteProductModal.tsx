'use client';

import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import ProductImage from '@/components/ProductImage';
import { bff, type BffResult } from './bff';
import { formatPrice } from '@/lib/format';
import type { Product } from '@/types/product';

interface DeleteProductModalProps {
  product: Product | null;
  onClose: () => void;
  onDeleted: (product: Product) => void;
  onError: (result: Extract<BffResult<unknown>, { ok: false }>) => void;
}

export default function DeleteProductModal({ product, onClose, onDeleted, onError }: DeleteProductModalProps) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!product) return;
    setDeleting(true);
    const result = await bff<null>(`products/${product.id}`, { method: 'DELETE' });
    setDeleting(false);

    if (result.ok) onDeleted(product);
    else onError(result);
  };

  return (
    <Modal
      open={product !== null}
      onClose={onClose}
      busy={deleting}
      size="sm"
      title={product ? `¿Eliminar ${product.nombre}?` : ''}
      description="Esta acción no se puede deshacer."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={deleting}>
            Cancelar
          </Button>
          <Button variant="danger" icon={Trash2} loading={deleting} onClick={handleDelete}>
            Eliminar
          </Button>
        </>
      }
    >
      {product && (
        <div className="flex items-center gap-4 rounded-2xl bg-surface p-3">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white">
            <ProductImage src={product.ImageUrl} alt={product.nombre} sizes="64px" />
          </div>
          <div className="min-w-0">
            <p className="truncate font-semibold text-foreground">{product.nombre}</p>
            <p className="text-sm font-bold text-muted">{formatPrice(product.precio)}</p>
          </div>
        </div>
      )}
    </Modal>
  );
}
