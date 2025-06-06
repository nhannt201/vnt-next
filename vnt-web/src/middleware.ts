import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { decrypt } from '@/actions/auth';

export async function middleware(request: NextRequest): Promise<NextResponse> {
  // Block robots from accessing admin routes
  if (request.nextUrl.pathname.startsWith('/admin')) {
    const userAgent: string = request.headers.get('user-agent') || '';
    const isBot: boolean = /bot|crawler|spider|scraper/i.test(userAgent);

    if (isBot) {
      return new NextResponse('Access denied', { status: 403 });
    }

    // Skip authentication check for login page
    if (request.nextUrl.pathname === '/admin/login') {
      // If already logged in, redirect to dashboard
      const session: string | undefined =
        request.cookies.get('admin-session')?.value;
      if (session) {
        try {
          const payload = await decrypt(session);
          if (payload && payload.expires && Date.now() < payload.expires) {
            return NextResponse.redirect(new URL('/admin', request.url));
          }
        } catch {
          // Invalid session, clear cookie and continue to login page
          const response = NextResponse.next();
          response.cookies.delete('admin-session');
          return response;
        }
      }
      return NextResponse.next();
    }

    // Check authentication for other admin routes
    const session: string | undefined =
      request.cookies.get('admin-session')?.value;

    if (!session) {
      console.log('No session found, redirecting to login');
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    try {
      const payload = await decrypt(session);

      // Check if session is expired or invalid
      if (!payload || (payload.expires && Date.now() > payload.expires)) {
        console.log('Session expired or invalid, redirecting to login');
        const response = NextResponse.redirect(
          new URL('/admin/login', request.url)
        );
        response.cookies.delete('admin-session');
        return response;
      }

      // Session is valid, allow access
      console.log(
        'Session valid, allowing access to:',
        request.nextUrl.pathname
      );
      return NextResponse.next();
    } catch (error) {
      // Invalid session, clear cookie and redirect to login
      console.log('Session decryption failed, redirecting to login:', error);
      const response = NextResponse.redirect(
        new URL('/admin/login', request.url)
      );
      response.cookies.delete('admin-session');
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
