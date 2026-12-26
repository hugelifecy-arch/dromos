// Tests for the onboarding page: what a driver sees after the tap on "Get Started". A small server plays the sign-in
// service and the data interface.

import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test } from 'node:test';
import { AppRouterContext, type AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import React, { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import OnboardingPage from './page';

const USER = { id: '00000000-0000-4000-8000-000000000001', email: 'driver@example.test' };

// What the sign-in library expects of a browser. A channel to other tabs would keep the test running.
Object.assign(globalThis, {
  window: globalThis,
  document: {},
  location: new URL('http://localhost/auth/onboarding'),
  BroadcastChannel: undefined,
});

// The test runner turns JSX into React.createElement and leaves React to us, so here the test gets hold of the form.
let submit: (event: { preventDefault(): void }) => Promise<void>;
const keepSubmit = (type: string, props: { onSubmit?: typeof submit } | null, ...children: React.ReactNode[]) => {
  if (props?.onSubmit) submit = props.onSubmit;
  return createElement(type, props as object, ...children);
};
Object.assign(globalThis, { React: { ...React, createElement: keepSubmit } });

test('the tap on "Get Started"', async (t) => {
  let signInService: { status: number; content: object };
  let saved = 0;
  const server = createServer((request, response) => {
    const { status, content } = request.url!.startsWith('/auth/v1/') ? signInService : { status: 200, content: [{ id: USER.id }] };
    if (request.method === 'PATCH') saved++;
    response.writeHead(status, { 'content-type': 'application/json' });
    response.end(JSON.stringify(content));
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  process.env.NEXT_PUBLIC_SUPABASE_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon';
  t.mock.method(console, 'error', () => {});

  // Outside a browser React forgets the state of a page. Here the test keeps it, so that it sees the page after the tap.
  let state: unknown[];
  let count: number;
  t.mock.method(React, 'useState', (start: unknown) => {
    const place = count++;
    if (place === state.length) state.push(start);
    return [state[place], (value: unknown) => (state[place] = value)];
  });
  let goesTo: string[];
  const router = { push: (address: string) => goesTo.push(address) } as unknown as AppRouterInstance;
  const show = () => {
    count = 0;
    return renderToStaticMarkup(createElement(AppRouterContext.Provider, { value: router }, createElement(OnboardingPage)));
  };

  for (const [what, minutesLeft, status, content, address] of [
    ['saves and opens the list', 60, 200, USER, '/app/rides'],
    ['leads to the login when the session was ended', 60, 403, { error_code: 'session_not_found' }, '/auth/login'],
    ['leads to the login when the session has run out and is not renewed', -1, 400, { error_code: 'refresh_token_not_found' }, '/auth/login'],
    ['asks for a second try when too many requests came in', 60, 429, { error_code: 'over_request_rate_limit' }, null],
    ['asks for a second try when the sign-in service fails', 60, 500, { error_code: 'unexpected_failure' }, null],
  ] as const) {
    await t.test(what, async () => {
      signInService = { status, content };
      [state, goesTo, saved] = [[], [], 0];
      const session = { access_token: 'access', refresh_token: 'refresh', token_type: 'bearer', user: USER };
      const expires_at = Math.round(Date.now() / 1000) + minutesLeft * 60;
      document.cookie = `sb-127-auth-token=${encodeURIComponent(JSON.stringify({ ...session, expires_in: 3600, expires_at }))}`;
      show();
      await submit({ preventDefault() {} });

      const page = show();
      assert.deepEqual(goesTo, address ? [address] : []);
      assert.equal(saved, status === 200 ? 1 : 0);
      assert.equal(page.includes('That did not work. Please try again.'), !address);
      // The button works again, or stays locked while the next page opens
      assert.equal(page.includes('>Get Started</button>'), !address);
    });
  }
});
