import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { AFTER_LOGIN } from '@/lib/constants';

// The answers name addresses without a host: request.url can name another one than the browser uses
export async function GET(request: Request) {
  const code = new URL(request.url).searchParams.get('code');

  if (code) {
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value;
          },
          set(name: string, value: string, options: CookieOptions) {
            cookieStore.set({ name, value, ...options });
          },
          remove(name: string, options: CookieOptions) {
            cookieStore.delete({ name, ...options });
          },
        },
      }
    );

    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // Check if profile is complete (has phone number)
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile, error: notLoaded } = await supabase
          .from('profiles')
          .select('phone')
          .eq('id', user.id)
          .maybeSingle();

        if (!notLoaded && !profile?.phone) {
          return new NextResponse(null, { status: 307, headers: { location: '/auth/onboarding' } });
        }
      }
      return new NextResponse(null, { status: 307, headers: { location: AFTER_LOGIN } });
    }
  }

  return new NextResponse(null, { status: 307, headers: { location: '/auth/login?error=auth' } });
}
