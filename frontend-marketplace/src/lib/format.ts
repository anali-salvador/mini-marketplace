// "1599.9" | 1599.9 → "S/ 1,599.90"
export function formatPrice(precio: number | string): string {
  const value = Number(precio);
  if (!Number.isFinite(value)) return 'S/ —';
  return `S/ ${value.toLocaleString('es-PE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

// Minúsculas y sin tildes, para búsquedas
export function normalizeText(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
}
