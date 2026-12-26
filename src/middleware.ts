import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { isSwitchedOff } from '@/lib/config/features';
import { AFTER_LOGIN } from '@/lib/constants';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Functions that are switched off answer "not found", before the login check and without Supabase
  if (isSwitchedOff(pathname)) {
    // Also for a form (POST): Next would hand it on to the page that owns it, and that page is closed
    if (pathname.startsWith('/api') || request.method === 'POST') {
      return NextResponse.json({ error: 'not_found' }, { status: 404 });
    }
    // No page can ever have this address, so the app shows not-found.tsx with status 404
    return NextResponse.rewrite(new URL('/_switched-off', request.url));
  }

  // The open server addresses do their own checks. Sign Out ends the session: nothing may renew it on the way
  if (pathname.startsWith('/api') || pathname === '/auth/logout') {
    return NextResponse.next();
  }

  let response = NextResponse.next({ request: { headers: request.headers } });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({ name, value, ...options });
          response = NextResponse.next({ request: { headers: request.headers } });
          response.cookies.set({ name, value, ...options });
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({ name, value: '', ...options });
          response = NextResponse.next({ request: { headers: request.headers } });
          response.cookies.set({ name, value: '', ...options });
        },
      },
    }
  );

  const { data: { session } } = await supabase.auth.getSession();

  // Protected routes — redirect to login if not authenticated
  if ((pathname.startsWith('/app') || pathname.startsWith('/auth/onboarding')) && !session) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // Admin routes — check admin status
  if (pathname.startsWith('/admin')) {
    if (!session) {
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }
    const { data: admin } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', session.user.id)
      .single();

    if (!admin) {
      return NextResponse.redirect(new URL(AFTER_LOGIN, request.url));
    }
  }

  // Already logged in — redirect away from auth pages
  if (pathname.startsWith('/auth/login') && session) {
    return NextResponse.redirect(new URL(AFTER_LOGIN, request.url));
  }

  return response;
}

export const config = {
  matcher: ['/app/:path*', '/admin/:path*', '/auth/:path*', '/concierge/:path*', '/api/:path*', '/pricing/:path*'],
};
