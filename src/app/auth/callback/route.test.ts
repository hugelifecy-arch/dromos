// Tests for the address behind a sign-in link. A small server plays the sign-in service and the data interface.

import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test, type TestContext } from 'node:test';
import headers from 'next/headers';
import { GET } from './route';

const USER = { id: '00000000-0000-4000-8000-000000000001', email: 'driver@example.test' };
const SESSION = { access_token: 'access', refresh_token: 'refresh', token_type: 'bearer', expires_in: 3600, user: USER };

// Starts the server and gives back a function that opens the address as the browser does, with the code "right" or another one.
// The cookies of the visitor are in a small list, because only Next has the real ones.
// The data interface gives back the profiles named here, or an error for "broken".
async function start(t: TestContext, profiles: { phone: string | null }[] | 'broken') {
  const cookies = new Map([['sb-127-auth-token-code-verifier', JSON.stringify('verifier')]]);
  t.mock.method(headers, 'cookies', async () => ({
    get: (name: string) => (cookies.has(name) ? { name, value: cookies.get(name) } : undefined),
    set: ({ name, value }: { name: string; value: string }) => cookies.set(name, value),
    delete: ({ name }: { name: string }) => cookies.delete(name),
  }));

  const server = createServer(async (request, response) => {
    let body = '';
    for await (const part of request) body += part;
    const answer = (status: number, content: unknown) => {
      response.writeHead(status, { 'content-type': 'application/json' });
      response.end(JSON.stringify(content));
    };
    if (request.url === '/auth/v1/token?grant_type=pkce') {
      const { auth_code, code_verifier } = JSON.parse(body);
      if (auth_code === 'right' && code_verifier === 'verifier') answer(200, SESSION);
      else answer(404, { code: 404, error_code: 'flow_state_not_found', msg: 'invalid flow state' });
    } else if (request.url === '/auth/v1/user') answer(200, USER);
    else if (request.url === `/rest/v1/profiles?select=phone&id=eq.${USER.id}` && profiles !== 'broken') answer(200, profiles);
    else answer(500, { message: `not expected: ${request.url}` });
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  process.env.NEXT_PUBLIC_SUPABASE_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon';

  return { cookies, open: (query: string) => GET(new Request(`http://localhost/auth/callback${query}`)) };
}

// The address has no host, so the browser stays on the site it is on.
function assertGoesTo(response: Response, address: string, message?: string) {
  assert.equal(response.status, 307, message);
  assert.equal(response.headers.get('location'), address, message);
}

test('after a sign-in link the first page of the app opens, whatever else the address says', async (t) => {
  for (const rest of ['', '&next=@other.example', '&next=//other.example', '&next=/app/feed']) {
    const { cookies, open } = await start(t, [{ phone: '+357 99 123456' }]);
    assertGoesTo(await open(`?code=right${rest}`), '/app/rides', rest);
    assert.ok(cookies.has('sb-127-auth-token'), 'signed in');
  }
});

test('an account without a phone number, or without a profile row, goes to the onboarding page', async (t) => {
  for (const profiles of [[{ phone: null }], []]) {
    const { open } = await start(t, profiles);
    assertGoesTo(await open('?code=right'), '/auth/onboarding', JSON.stringify(profiles));
  }
});

// The empty form there would replace what the driver has entered before.
test('when the profile cannot be loaded, it goes to the app and not to the onboarding page', async (t) => {
  const { open } = await start(t, 'broken');
  assertGoesTo(await open('?code=right'), '/app/rides');
});

test('without a code, or when the code is not accepted, it goes to the login', async (t) => {
  const { cookies, open } = await start(t, [{ phone: '+357 99 123456' }]);
  for (const query of ['', '?code=wrong']) assertGoesTo(await open(query), '/auth/login?error=auth', query);
  assert.ok(!cookies.has('sb-127-auth-token'), 'not signed in');
});
