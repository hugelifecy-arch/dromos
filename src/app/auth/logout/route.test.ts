// Tests for Sign Out. A small server plays the sign-in service.

import assert from 'node:assert/strict';
import { createServer, type RequestListener } from 'node:http';
import type { AddressInfo } from 'node:net';
import { beforeEach, mock, test, type TestContext } from 'node:test';
import { unstable_getResponseFromNextConfig } from 'next/experimental/testing/server';
import { NextRequest } from 'next/server';
import nextConfig from '../../../../next.config';
import * as route from './route';

const session = (expiresIn: number, name = '') => ({
  access_token: `${name}access`,
  refresh_token: `${name}refresh`,
  token_type: 'bearer',
  expires_in: expiresIn,
  expires_at: Math.round(Date.now() / 1000) + expiresIn,
  user: { id: '00000000-0000-4000-8000-000000000001' },
});

// The session as the browser keeps it.
const stored = (value: object) => `base64-${Buffer.from(JSON.stringify(value)).toString('base64url')}`;
const SIGNED_IN = `sb-127-auth-token=${stored(session(3600))}`;
const END_SESSION = 'POST /auth/v1/logout?scope=local Bearer access';

// Writes down every request and gives this answer.
async function startService(t: TestContext, answer: RequestListener) {
  const requests: string[] = [];
  const server = createServer((req, res) => {
    requests.push(`${req.method} ${req.url} ${req.headers.authorization}`);
    answer(req, res);
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const stop = () => {
    server.close();
    server.closeAllConnections();
  };
  t.after(stop);
  process.env.NEXT_PUBLIC_SUPABASE_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon';
  return { requests, stop };
}

// The reason why a session was not ended goes to the console. Here it is only counted.
const log = mock.method(console, 'error', () => {});
beforeEach(() => log.mock.resetCalls());

const signOut = (cookie?: string) =>
  route.POST(new NextRequest('http://localhost/auth/logout', { method: 'POST', headers: cookie ? { cookie } : {} }));

// The browser goes to the login page of the site it is on, and forgets these cookies, and no others.
function assertSignedOut(response: Response, cookies: string[]) {
  assert.equal(response.status, 303);
  assert.equal(response.headers.get('location'), '/auth/login');
  assert.deepEqual(
    response.headers.getSetCookie(),
    cookies.map((name) => `${name}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT`),
  );
}

test('it ends the session of this device and removes the session cookies only', async (t) => {
  const { requests } = await startService(t, (_, res) => res.writeHead(204).end());
  const response = await signOut(`theme=dark; ${SIGNED_IN}; sb-127-auth-token-code-verifier=abc`);
  assertSignedOut(response, ['sb-127-auth-token', 'sb-127-auth-token-code-verifier']);
  assert.deepEqual(requests, [END_SESSION]);
});

test('a session in several parts is read as one, and every part goes', async (t) => {
  const { requests } = await startService(t, (_, res) => res.writeHead(204).end());
  const value = stored(session(3600));
  const parts = [value.slice(0, 100), value.slice(100, 200), value.slice(200)];
  const response = await signOut(parts.map((part, i) => `sb-127-auth-token.${i}=${part}`).join('; '));
  assertSignedOut(response, ['sb-127-auth-token.0', 'sb-127-auth-token.1', 'sb-127-auth-token.2']);
  assert.deepEqual(requests, [END_SESSION]);
});

test('a session that has run out is ended too, and the browser gets no new one', async (t) => {
  const { requests } = await startService(t, (req, res) => {
    if (!req.url?.startsWith('/auth/v1/token')) return res.writeHead(204).end();
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(session(3600, 'new-')));
  });
  const response = await signOut(`sb-127-auth-token=${stored(session(-60))}`);
  assertSignedOut(response, ['sb-127-auth-token']);
  assert.deepEqual(requests, [
    'POST /auth/v1/token?grant_type=refresh_token Bearer anon',
    'POST /auth/v1/logout?scope=local Bearer new-access',
  ]);
});

test('the cookies go also when the sign-in service answers with an error', async (t) => {
  const { requests } = await startService(t, (_, res) => {
    res.writeHead(500, { 'content-type': 'application/json' }).end('{"message":"broken"}');
  });
  assertSignedOut(await signOut(SIGNED_IN), ['sb-127-auth-token']);
  assert.deepEqual(requests, [END_SESSION]);
  assert.equal(log.mock.callCount(), 1);
});

test('the cookies go also when the sign-in service cannot be reached', async (t) => {
  const { requests, stop } = await startService(t, () => {});
  stop();
  assertSignedOut(await signOut(SIGNED_IN), ['sb-127-auth-token']);
  assert.deepEqual(requests, []);
});

// With a limit of its own, so that `npm test` also ends when Sign Out waits for ever.
test('the cookies go also when the sign-in service gives no answer within five seconds', { timeout: 10_000 }, async (t) => {
  const { requests } = await startService(t, () => {});
  const start = performance.now();
  const response = await signOut(SIGNED_IN);
  const seconds = (performance.now() - start) / 1000;
  assertSignedOut(response, ['sb-127-auth-token']);
  assert.ok(seconds > 4.9 && seconds < 5.9, `${seconds} seconds`);
  assert.deepEqual(requests, [END_SESSION]);
  assert.equal(log.mock.callCount(), 1);
});

test('nobody signed in: it goes to the login without a request, and a leftover cookie goes', async (t) => {
  const { requests } = await startService(t, (_, res) => res.writeHead(204).end());
  assertSignedOut(await signOut(), []);
  assertSignedOut(await signOut('sb-127-auth-token=leftover'), ['sb-127-auth-token']);
  assert.deepEqual(requests, []);
});

test('it offers POST only: Next answers GET and the rest with 405', () => {
  assert.deepEqual(Object.keys(route), ['POST']);
});

test('the browser stores no page for people who are signed in, so Back asks the server again', async () => {
  const cacheControl = async (address: string) =>
    (await unstable_getResponseFromNextConfig({ url: `http://localhost${address}`, nextConfig })).headers.get('cache-control');
  for (const address of ['/app', '/app/rides', '/app/driver/1', '/admin', '/admin/users', '/auth/onboarding']) {
    assert.equal(await cacheControl(address), 'no-store', address);
  }
  for (const address of ['/', '/auth/login', '/apple']) assert.equal(await cacheControl(address), null, address);
});
