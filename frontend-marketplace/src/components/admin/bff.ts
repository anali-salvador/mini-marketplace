// Cliente del proxy /api/bff (el navegador nunca llama directo al backend)
export type BffResult<T> =
  | { ok: true; status: number; data: T; message: string }
  | { ok: false; status: number; message: string };

export async function bff<T>(path: string, init: RequestInit = {}): Promise<BffResult<T>> {
  try {
    const res = await fetch(`/api/bff/${path.replace(/^\//, '')}`, {
      ...init,
      headers: init.body ? { 'Content-Type': 'application/json', ...init.headers } : init.headers,
      cache: 'no-store',
    });
    const body = await res.json().catch(() => null);

    if (!res.ok || !body?.success) {
      return {
        ok: false,
        status: res.status,
        message: body?.message ?? 'Ocurrió un error inesperado',
      };
    }

    return { ok: true, status: res.status, data: body.data as T, message: body.message };
  } catch {
    return { ok: false, status: 0, message: 'No se pudo conectar con el servidor' };
  }
}
