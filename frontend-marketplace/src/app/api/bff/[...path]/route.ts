import { NextResponse, type NextRequest } from 'next/server';
import { API_URL } from '@/lib/api';
import { TOKEN_COOKIE } from '@/lib/jwt';
import { clearTokenCookie, errorResponse } from '@/lib/session';

type Context = { params: Promise<{ path: string[] }> };

// Proxy para componentes cliente: reenvía la petición al backend con el token de la cookie
async function forward(request: NextRequest, { params }: Context) {
  const token = request.cookies.get(TOKEN_COOKIE)?.value;
  if (!token) {
    return errorResponse(401, 'No autenticado');
  }

  const { path } = await params;
  const url = `${API_URL}/${path.map(encodeURIComponent).join('/')}${request.nextUrl.search}`;

  const headers = new Headers({ Authorization: `Bearer ${token}` });
  let body: string | undefined;
  if (request.method === 'POST' || request.method === 'PUT') {
    body = await request.text();
    headers.set('Content-Type', 'application/json');
  }

  let res: Response;
  try {
    res = await fetch(url, { method: request.method, headers, body, cache: 'no-store' });
  } catch {
    return errorResponse(502, 'No se pudo conectar con el servidor');
  }

  const data = await res.json().catch(() => ({
    success: res.ok,
    message: res.ok ? 'OK' : 'Error en el servidor',
    data: null,
  }));

  const response = NextResponse.json(data, { status: res.status });
  // Si el backend rechaza el token (vencido o inválido), se elimina la cookie
  if (res.status === 401) clearTokenCookie(response);
  return response;
}

export const GET = forward;
export const POST = forward;
export const PUT = forward;
export const DELETE = forward;
