import { jwtVerify } from 'jose';
import type { User } from '@/types/product';

export const TOKEN_COOKIE = 'token';

export type SessionUser = User;

const getSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET no está configurado');
  return new TextEncoder().encode(secret);
};

// Verifica el JWT emitido por el backend (HS256). Devuelve null si es inválido o venció.
export async function verifySessionToken(token: string): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret(), { algorithms: ['HS256'] });
    const { id, nombre, email, role } = payload as Record<string, unknown>;

    if (
      typeof id !== 'number' ||
      typeof nombre !== 'string' ||
      typeof email !== 'string' ||
      (role !== 'ADMIN' && role !== 'CUSTOMER')
    ) {
      return null;
    }

    return { id, nombre, email, role };
  } catch {
    return null;
  }
}
