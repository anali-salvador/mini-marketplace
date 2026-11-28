// Solo permite volver a rutas internas de la app (evita redirecciones abiertas)
export function safeNextPath(next: unknown): string {
  if (typeof next !== 'string') return '/';
  if (!next.startsWith('/') || next.startsWith('//') || next.startsWith('/\\')) return '/';
  if (/^\/(login|register|api)(\/|\?|$)/.test(next)) return '/';
  return next;
}
