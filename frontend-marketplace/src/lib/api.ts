import 'server-only';
import { getToken } from './auth';

export const API_URL =
  process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// Llama al backend enviando el token de la cookie (solo servidor)
export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const token = await getToken();
  const headers = new Headers(init.headers);

  if (token) headers.set('Authorization', `Bearer ${token}`);
  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const url = `${API_URL}${path.startsWith('/') ? path : `/${path}`}`;
  return fetch(url, { ...init, headers, cache: 'no-store' });
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; status: number };

// GET al backend que devuelve solo `data` o el status del error (0 si no hubo conexión)
export async function apiGet<T>(path: string): Promise<ApiResult<T>> {
  try {
    const res = await apiFetch(path);
    if (!res.ok) return { ok: false, status: res.status };
    const body = (await res.json()) as { success: boolean; data: T };
    return body.success ? { ok: true, data: body.data } : { ok: false, status: 500 };
  } catch (error) {
    console.error(`Error al llamar a ${path}:`, error);
    return { ok: false, status: 0 };
  }
}
