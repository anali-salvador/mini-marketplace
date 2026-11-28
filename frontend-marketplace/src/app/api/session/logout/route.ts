import { NextResponse } from 'next/server';
import { clearTokenCookie } from '@/lib/session';

export async function POST() {
  const response = NextResponse.json({
    success: true,
    message: 'Sesión cerrada correctamente',
    data: null,
  });
  clearTokenCookie(response);
  return response;
}
