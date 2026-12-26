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
const FORM = {
  full_name: 'Test Example',
  phone: '+357 99 123456',
  bio: 'Larnaca',
  is_driver: true,
  car_make: 'Toyota',
  car_model: 'Yaris',
  car_color: 'White',
  car_plate: 'ABC123',
};
type Answer = readonly [status: number, content?: object];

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
  // Status and content of every answer. The data interface has one for an update and one for an insert.
  let signInService: Answer;
  let dataInterface: Record<string, Answer | null>;
  let asked: { method: string; address: string; body: unknown }[];
  const server = createServer(async (request, response) => {
    let body = '';
    for await (const part of request) body += part;
    const forSignIn = request.url!.startsWith('/auth/v1/');
    if (!forSignIn) asked.push({ method: request.method!, address: request.url!, body: JSON.parse(body) });
    const [status, content] = (forSignIn ? signInService : dataInterface[request.method!]) ?? [500];
    response.writeHead(status, { 'content-type': 'application/json' });
    response.end(content && JSON.stringify(content));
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

  for (const [what, minutesLeft, signIn, update, insert, address] of [
    ['saves and opens the list', 60, [200, USER], [200, [{ id: USER.id }]], null, '/app/rides'],
    ['adds the profile when there is none yet', 60, [200, USER], [200, []], [201], '/app/rides'],
    ['asks for a second try when the profile cannot be changed', 60, [200, USER], [500, { message: 'no database' }], null, null],
    ['asks for a second try when the profile cannot be added', 60, [200, USER], [200, []], [409, { message: 'duplicate key' }], null],
    ['leads to the login when the session was ended', 60, [403, { error_code: 'session_not_found' }], null, null, '/auth/login'],
    ['leads to the login when the session has run out and is not renewed', -1, [400, { error_code: 'refresh_token_not_found' }], null, null, '/auth/login'],
    ['asks for a second try when too many requests came in', 60, [429, { error_code: 'over_request_rate_limit' }], null, null, null],
    ['asks for a second try when the sign-in service fails', 60, [500, { error_code: 'unexpected_failure' }], null, null, null],
  ] as const) {
    await t.test(what, async () => {
      signInService = signIn;
      dataInterface = { PATCH: update, POST: insert };
      [state, goesTo, asked] = [[], [], []];
      const session = { access_token: 'access', refresh_token: 'refresh', token_type: 'bearer', user: USER };
      const expires_at = Math.round(Date.now() / 1000) + minutesLeft * 60;
      document.cookie = `sb-127-auth-token=${encodeURIComponent(JSON.stringify({ ...session, expires_in: 3600, expires_at }))}`;
      show();
      // What the driver types
      state[state.findIndex((value) => typeof value === 'object')] = FORM;
      show();
      await submit({ preventDefault() {} });

      const page = show();
      assert.deepEqual(goesTo, address ? [address] : []);
      const change = { method: 'PATCH', address: `/rest/v1/profiles?id=eq.${USER.id}&select=id`, body: FORM };
      const added = { method: 'POST', address: '/rest/v1/profiles', body: { id: USER.id, email: USER.email, ...FORM } };
      assert.deepEqual(asked, [update && change, insert && added].filter(Boolean));
      assert.equal(page.includes('That did not work. Please try again.'), !address);
      // The button works again, or stays locked while the next page opens
      assert.equal(page.includes('>Get Started</button>'), !address);
    });
  }
});
