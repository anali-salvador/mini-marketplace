// Hosts configurados en next.config.ts (images.remotePatterns)
const OPTIMIZED_HOSTS = ['images.unsplash.com', 'picsum.photos'];

// Devuelve la URL si es http(s) válida, o null
export function parseImageUrl(src?: string | null): URL | null {
  if (!src) return null;
  try {
    const url = new URL(src);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url : null;
  } catch {
    return null;
  }
}

// Solo las imágenes de hosts configurados pasan por el optimizador de Next;
// el resto se muestra tal cual para que una URL externa no rompa la página.
export function canOptimizeImage(url: URL): boolean {
  return url.protocol === 'https:' && OPTIMIZED_HOSTS.includes(url.hostname);
}
