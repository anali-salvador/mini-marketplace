import type { NextRequest } from 'next/server';
import { errorResponse, loginWithBackend } from '@/lib/session';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return errorResponse(400, 'Solicitud inválida');
  }

  return loginWithBackend(body.email, body.password);
}
