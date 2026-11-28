import 'server-only';
import { NextResponse } from 'next/server';
import { API_URL } from './api';
import { TOKEN_COOKIE } from './jwt';
import type { ApiResponse, User } from '@/types/product';

const ONE_DAY = 60 * 60 * 24;

export function setTokenCookie(response: NextResponse, token: string) {
  response.cookies.set(TOKEN_COOKIE, token, {
    httpOnly: true,
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: ONE_DAY,
  });
}

export function clearTokenCookie(response: NextResponse) {
  response.cookies.set(TOKEN_COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
}

export function errorResponse(status: number, message: string) {
  return NextResponse.json({ success: false, message, data: null }, { status });
}

// Llama a POST /auth/login del backend y, si sale bien, guarda el token en la cookie
export async function loginWithBackend(email: unknown, password: unknown) {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
      cache: 'no-store',
    });
  } catch {
    return errorResponse(502, 'No se pudo conectar con el servidor');
  }

  const data = (await res.json().catch(() => null)) as ApiResponse<{
    token: string;
    user: User;
  }> | null;

  if (!res.ok || !data?.success) {
    return errorResponse(res.ok ? 500 : res.status, data?.message ?? 'Error al iniciar sesión');
  }

  const response = NextResponse.json({
    success: true,
    message: data.message,
    data: data.data.user,
  });
  setTokenCookie(response, data.data.token);
  return response;
}
