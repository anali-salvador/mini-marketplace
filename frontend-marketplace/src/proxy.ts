import { NextResponse, type NextRequest } from 'next/server';
import { TOKEN_COOKIE, verifySessionToken } from '@/lib/jwt';

const AUTH_PAGES = ['/login', '/register'];

const clearCookie = (response: NextResponse) => {
  response.cookies.set(TOKEN_COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
  return response;
};

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(TOKEN_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  const invalidToken = Boolean(token) && !session;

  const finish = (response: NextResponse) => (invalidToken ? clearCookie(response) : response);

  // /login y /register: públicas, pero un usuario logueado vuelve al inicio
  if (AUTH_PAGES.includes(pathname)) {
    if (session) return NextResponse.redirect(new URL('/', request.url));
    return finish(NextResponse.next());
  }

  // Rutas de API internas (BFF): responden 401 en JSON en vez de redirigir
  if (pathname.startsWith('/api/')) {
    if (!session) {
      return finish(
        NextResponse.json({ success: false, message: 'No autenticado', data: null }, { status: 401 })
      );
    }
    return NextResponse.next();
  }

  // Sin sesión válida → login, recordando la ruta original
  if (!session) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', `${pathname}${search}`);
    return finish(NextResponse.redirect(loginUrl));
  }

  // /admin solo para ADMIN
  if ((pathname === '/admin' || pathname.startsWith('/admin/')) && session.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Todo excepto /api/session, archivos estáticos, optimización de imágenes, favicon e imágenes
    '/((?!api/session|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|avif|ico)$).*)',
  ],
};
