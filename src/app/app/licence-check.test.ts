// Tests for what the pages of a driver show about the check of his licence. A small server plays the sign-in service and
// the data interface.

import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test, type TestContext } from 'node:test';
import headers from 'next/headers';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import DriverPage from './driver/[id]/page';
import ProfilePage from './profile/page';

const ME = { id: '00000000-0000-4000-8000-000000000001', email: 'driver@example.test' };
const COLLEAGUE = { id: '00000000-0000-4000-8000-000000000002' };
const SESSION = {
  access_token: 'access',
  refresh_token: 'refresh',
  token_type: 'bearer',
  expires_in: 3600,
  expires_at: Math.round(Date.now() / 1000) + 3600,
  user: ME,
};

// The test runner turns JSX into React.createElement and leaves React to us.
Object.assign(globalThis, { React });

// Signs me in and gives back the two rows, so that a test can change them. Both belong to the driver whose page is open.
async function start(t: TestContext, driver: { id: string }) {
  t.mock.method(headers, 'cookies', async () => ({
    get: (name: string) => (name === 'sb-127-auth-token' ? { name, value: JSON.stringify(SESSION) } : undefined),
    set: () => {},
  }));

  const profile = { id: driver.id, full_name: 'Test driver', created_at: '2026-12-01T10:00:00Z', is_verified: false };
  const licence = { verification_status: 'pending' };
  const server = createServer((request, response) => {
    const { pathname } = new URL(request.url!, 'http://localhost');
    let content: unknown;
    if (pathname === '/auth/v1/user') content = ME;
    else if (pathname === '/rest/v1/profiles') content = profile;
    else if (pathname === '/rest/v1/feed_posts') content = [];
    // Everybody can open only his own licence details
    else if (pathname === '/rest/v1/driver_verification' && driver === ME) content = licence;
    response.writeHead(content ? 200 : 406, { 'content-type': 'application/json' });
    response.end(JSON.stringify(content ?? { code: 'PGRST116', message: 'no rows' }));
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  process.env.NEXT_PUBLIC_SUPABASE_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon';

  return { profile, licence };
}

test('the page of a colleague shows the badge when his licence is checked, and only then', async (t) => {
  const { profile } = await start(t, COLLEAGUE);
  for (const checked of [false, true]) {
    profile.is_verified = checked;
    const html = renderToStaticMarkup(await DriverPage({ params: Promise.resolve(COLLEAGUE) }));
    assert.match(html, /Test driver/);
    assert.equal(html.includes('lucide-badge-check'), checked, `checked: ${checked}`);
  }
});

test('my profile leads to the licence page while I wait, and when I am not accepted', async (t) => {
  const { licence } = await start(t, ME);
  for (const status of ['pending', 'rejected']) {
    licence.verification_status = status;
    const html = renderToStaticMarkup(await ProfilePage());
    assert.ok(/<a [^>]*href="\/app\/profile\/verification"/.test(html), status);
  }
});
