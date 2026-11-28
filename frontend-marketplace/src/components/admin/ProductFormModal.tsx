'use client';

import { useState, type FormEvent } from 'react';
import { Save } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import ImagePreview from './ImagePreview';
import { bff, type BffResult } from './bff';
import { parseImageUrl } from '@/lib/images';
import type { Category, Product } from '@/types/product';

interface ProductFormModalProps {
  open: boolean;
  product: Product | null;
  categories: Category[];
  onClose: () => void;
  onSaved: (mode: 'create' | 'edit') => void;
  onError: (result: Extract<BffResult<unknown>, { ok: false }>) => void;
}

interface FormErrors {
  nombre?: string;
  precio?: string;
  ImageUrl?: string;
}

const FORM_ID = 'product-form';

// El padre lo monta con una key distinta en cada apertura para que el estado se inicialice
export default function ProductFormModal({
  open,
  product,
  categories,
  onClose,
  onSaved,
  onError,
}: ProductFormModalProps) {
  const isEdit = product !== null;
  const [nombre, setNombre] = useState(product?.nombre ?? '');
  const [precio, setPrecio] = useState(product ? String(Number(product.precio)) : '');
  const [categoryId, setCategoryId] = useState(product?.CategoryId ? String(product.CategoryId) : '');
  const [imageUrl, setImageUrl] = useState(product?.ImageUrl ?? '');
  const [descripcion, setDescripcion] = useState(product?.descripcion ?? '');
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const name = nombre.trim();
    if (!name) next.nombre = 'El nombre es obligatorio';
    else if (name.length > 100) next.nombre = 'Máximo 100 caracteres';

    const price = Number(precio);
    if (precio.trim() === '') next.precio = 'El precio es obligatorio';
    else if (!Number.isFinite(price) || price <= 0) next.precio = 'El precio debe ser mayor a 0';
    else if (price > 99999999.99) next.precio = 'El precio es demasiado alto';

    const url = imageUrl.trim();
    if (url && !parseImageUrl(url)) next.ImageUrl = 'Ingresa una URL válida que empiece con http:// o https://';
    else if (url.length > 500) next.ImageUrl = 'La URL no puede superar los 500 caracteres';

    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const url = imageUrl.trim();
    const body: Record<string, unknown> = {
      nombre: nombre.trim(),
      precio: Number(precio),
      descripcion: descripcion.trim() || null,
      CategoryId: categoryId ? Number(categoryId) : null,
    };
    if (url) body.ImageUrl = url;
    // Al editar, si se borró la URL se envía null para quitar la imagen
    else if (isEdit && product.ImageUrl) body.ImageUrl = null;

    setSaving(true);
    const result = await bff<Product>(isEdit ? `products/${product.id}` : 'products', {
      method: isEdit ? 'PUT' : 'POST',
      body: JSON.stringify(body),
    });
    setSaving(false);

    if (result.ok) onSaved(isEdit ? 'edit' : 'create');
    else onError(result);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      busy={saving}
      size="lg"
      title={isEdit ? 'Editar producto' : 'Nuevo producto'}
      description={isEdit ? 'Actualiza los datos del producto.' : 'Completa los datos para publicarlo en la tienda.'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" form={FORM_ID} icon={Save} loading={saving}>
            {isEdit ? 'Guardar cambios' : 'Crear producto'}
          </Button>
        </>
      }
    >
      <form id={FORM_ID} onSubmit={handleSubmit} noValidate className="space-y-5">
        <Input
          label="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Ej. Laptop Lenovo IdeaPad"
          maxLength={100}
          required
          error={errors.nombre}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Precio (S/)"
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0.01"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            placeholder="0.00"
            required
            error={errors.precio}
          />
          <Select label="Categoría" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">Sin categoría</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </Select>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_9rem] sm:items-start">
          <Input
            label="URL de imagen (opcional)"
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://images.unsplash.com/…"
            error={errors.ImageUrl}
          />
          <div className="mx-auto w-36 sm:mt-7 sm:w-full">
            <ImagePreview key={imageUrl.trim()} url={imageUrl} />
          </div>
        </div>

        <Textarea
          label="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          placeholder="Describe el producto en una o dos frases"
          rows={3}
        />
      </form>
    </Modal>
  );
}
