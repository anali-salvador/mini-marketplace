import type { NextRequest } from 'next/server';
import { API_URL } from '@/lib/api';
import { errorResponse, loginWithBackend } from '@/lib/session';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return errorResponse(400, 'Solicitud inválida');
  }

  const { nombre, email, password } = body;

  let res: Response;
  try {
    res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, email, password }),
      cache: 'no-store',
    });
  } catch {
    return errorResponse(502, 'No se pudo conectar con el servidor');
  }

  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.success) {
    return errorResponse(res.ok ? 500 : res.status, data?.message ?? 'Error al registrar usuario');
  }

  // Registro correcto: inicia sesión automáticamente
  return loginWithBackend(email, password);
}
