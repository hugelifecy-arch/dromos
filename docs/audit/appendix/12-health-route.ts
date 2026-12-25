// DROMOS, health address: answers "ok" only when the app AND the database work. Belongs to 12-INFRASTRUCTURE.md, chapter 8.3 (OPS-10).
// Place in the repository: src/app/api/health/route.ts
// State on 24 December 2026: tested in a local copy (database reachable, not reachable, reachable but silent). NOT part of the product yet.
// It reads one line of the table with the official fares and shows no personal data. GIT_COMMIT is set by the release button.
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const started = Date.now();
  let database: 'ok' | 'down' = 'down';
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/regulated_meter_rates?select=id&limit=1`, {
      headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '' },
      signal: AbortSignal.timeout(3000),
      cache: 'no-store',
    });
    if (res.ok && Array.isArray(await res.json())) database = 'ok';
  } catch {
    // no answer within 3 seconds: "down" is the right answer
  }
  const ok = database === 'ok';
  return NextResponse.json(
    { ok, database, ms: Date.now() - started, commit: process.env.GIT_COMMIT ?? 'unknown' },
    { status: ok ? 200 : 503, headers: { 'Cache-Control': 'no-store' } },
  );
}
