import 'server-only';
import { cookies } from 'next/headers';
import { TOKEN_COOKIE, verifySessionToken, type SessionUser } from './jwt';

export async function getToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(TOKEN_COOKIE)?.value ?? null;
}

export async function getSession(): Promise<SessionUser | null> {
  const token = await getToken();
  if (!token) return null;
  return verifySessionToken(token);
}
