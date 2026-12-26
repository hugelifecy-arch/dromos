import { setTimeout as wait } from 'node:timers/promises';
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

/** Sign Out. Only POST: a link or a page that is loaded ahead must never sign anybody out. */
export async function POST(request: NextRequest) {
  try {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      // Nothing to write: all session cookies go below
      { cookies: { getAll: () => request.cookies.getAll(), setAll: () => {} } }
    );
    const { error } = await Promise.race([
      supabase.auth.signOut({ scope: 'local' }),
      wait(5000, { error: new Error('No answer within five seconds') }, { ref: false }),
    ]);
    if (error) throw error;
  } catch (error) {
    console.error('Sign Out: the session was not ended at the sign-in service', error);
  }

  // The browser forgets the session in any case, whatever the sign-in service did.
  // The address has no host: request.url can name another one than the browser uses
  const response = new NextResponse(null, { status: 303, headers: { location: '/auth/login' } });
  for (const { name } of request.cookies.getAll()) {
    if (name.startsWith('sb-')) response.cookies.delete(name);
  }
  return response;
}
