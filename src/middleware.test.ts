import test, { type TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { NextRequest } from 'next/server';
import { unstable_doesMiddlewareMatch } from 'next/experimental/testing/server';
import { FEATURES } from './lib/config/features';
import { AFTER_LOGIN } from './lib/constants';
import { config, middleware } from './middleware';

const FEATURE_LIST = Object.values(FEATURES);
const OFF = FEATURE_LIST.filter(({ on }) => !on).flatMap(({ paths }) => [...paths]);
const OFF_PAGES = OFF.filter((address) => !address.startsWith('/api/'));
const OFF_SERVER_ADDRESSES = OFF.filter((address) => address.startsWith('/api/'));

// Plays Supabase, writes down every request and knows no office member.
async function startSupabase(t: TestContext): Promise<string[]> {
  const requests: string[] = [];
  const server = createServer((req, res) => {
    requests.push(`${req.method} ${req.url}`);
    res.writeHead(406, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ code: 'PGRST116', message: 'no rows', details: null, hint: null }));
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => {
    server.close();
    withoutSettings();
  });
  process.env.NEXT_PUBLIC_SUPABASE_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon';
  return requests;
}

function withoutSettings() {
  delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
}

// The cookie of somebody who is signed in for one more hour.
const signedIn = () => ({
  cookie: `sb-127-auth-token=${encodeURIComponent(JSON.stringify({
    access_token: 'access',
    refresh_token: 'refresh',
    token_type: 'bearer',
    expires_in: 3600,
    expires_at: Math.round(Date.now() / 1000) + 3600,
    user: { id: '00000000-0000-4000-8000-000000000001' },
  }))}`,
});

const request = (address: string, init: ConstructorParameters<typeof NextRequest>[1] = {}) =>
  new NextRequest(`http://localhost${address}`, init);

const redirectTarget = (response: Response) => new URL(response.headers.get('location') ?? '', 'http://localhost').pathname;

test('the matcher covers every address that has a switch', () => {
  for (const address of FEATURE_LIST.flatMap(({ paths }) => [...paths])) {
    for (const url of [address, `${address}/123`]) {
      assert.ok(unstable_doesMiddlewareMatch({ config, nextConfig: {}, url }), url);
    }
  }
});

test('a switched-off page leads to an address without a page, without Supabase settings', async () => {
  withoutSettings();
  for (const address of OFF_PAGES) {
    const response = await middleware(request(address));
    const target = response.headers.get('x-middleware-rewrite') ?? '';
    // A folder whose name starts with an underscore can never become a page.
    assert.match(new URL(target).pathname, /^\/_/, address);
  }
});

test('a form sent to a switched-off page gets the answer 404 at once and is not handed on', async () => {
  withoutSettings();
  for (const address of OFF_PAGES) {
    const response = await middleware(request(address, { method: 'POST' }));
    assert.equal(response.status, 404, address);
    assert.equal(response.headers.get('x-middleware-rewrite'), null, address);
  }
});

test('a switched-off server address answers 404 with JSON for every method, without Supabase settings', async () => {
  withoutSettings();
  for (const address of OFF_SERVER_ADDRESSES) {
    for (const method of ['GET', 'POST', 'PATCH', 'DELETE']) {
      const response = await middleware(request(address, { method }));
      assert.equal(response.status, 404, `${method} ${address}`);
      assert.deepEqual(await response.json(), { error: 'not_found' });
    }
  }
});

test('Supabase is not asked for a switched-off address', async (t) => {
  const requests = await startSupabase(t);
  for (const address of OFF) await middleware(request(address, { headers: signedIn() }));
  assert.deepEqual(requests, []);
});

test('an open server address passes at once with its body', async () => {
  withoutSettings();
  const message = request('/api/whatsapp/webhook', { method: 'POST', body: 'From=1&Body=Hello' });
  const response = await middleware(message);
  assert.deepEqual([...response.headers], [['x-middleware-next', '1']]);
  assert.equal(await message.text(), 'From=1&Body=Hello');
});

test('Sign Out passes at once, nothing renews the session on the way', async () => {
  withoutSettings();
  const response = await middleware(request('/auth/logout', { method: 'POST', headers: signedIn() }));
  assert.deepEqual([...response.headers], [['x-middleware-next', '1']]);
});

test('a visitor on the list or on the onboarding page goes to the login', async (t) => {
  await startSupabase(t);
  for (const address of ['/app/rides', '/auth/onboarding']) {
    assert.equal(redirectTarget(await middleware(request(address))), '/auth/login', address);
  }
});

test('the onboarding page opens for somebody who is signed in', async (t) => {
  await startSupabase(t);
  const response = await middleware(request('/auth/onboarding', { headers: signedIn() }));
  assert.equal(response.headers.get('location'), null);
});

test('somebody who is signed in goes from the login to the list, and so does a driver from the office', async (t) => {
  const requests = await startSupabase(t);
  assert.equal(AFTER_LOGIN, '/app/rides');
  for (const address of ['/auth/login', '/admin/users']) {
    const response = await middleware(request(address, { headers: signedIn() }));
    assert.equal(redirectTarget(response), AFTER_LOGIN, address);
  }
  assert.equal(requests.length, 1);
  assert.match(requests[0], /^GET \/rest\/v1\/admin_users\?/);
});
