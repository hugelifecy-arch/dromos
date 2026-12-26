// Tests for the pages of one's own account: profile, settings, licence and the first-time form.
// A small server plays the sign-in service and the data interface.

import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test, type TestContext } from 'node:test';
import { AppRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import React, { createElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import OnboardingPage from '../auth/onboarding/page';
import ProfilePage from './profile/page';
import LicencePage from './profile/verification/page';
import SettingsPage from './settings/page';

// The test runner turns JSX into React.createElement and leaves React to us.
Object.assign(globalThis, { React });

const USER = { id: '00000000-0000-4000-8000-000000000001' };
const PROFILE = { ...USER, full_name: 'Test Example', created_at: '2026-12-26T10:00:00Z' };

// Only a running Next knows the cookies of the browser. These belong to somebody who is signed in.
const SESSION = JSON.stringify({
  access_token: 'access',
  refresh_token: 'refresh',
  token_type: 'bearer',
  expires_in: 3600,
  expires_at: Math.round(Date.now() / 1000) + 3600,
  user: USER,
});
require('next/headers').cookies = async () => ({
  get: (name: string) => (name === 'sb-127-auth-token' ? { value: SESSION } : undefined),
});

// The rows of each table. A table that is not named here answers with an error.
async function startSupabase(t: TestContext, tables: Record<string, object[]>) {
  const server = createServer((req, res) => {
    const answer = (status: number, body: object) =>
      res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body));
    const name = new URL(req.url!, 'http://localhost').pathname.split('/').pop()!;
    if (name === 'user') return answer(200, USER);
    const rows = tables[name];
    if (!rows) return answer(500, { message: 'broken' });
    // The page asks for a list, or for exactly one row
    if (!req.headers.accept?.includes('pgrst.object')) return answer(200, rows);
    return rows.length ? answer(200, rows[0]) : answer(406, { code: 'PGRST116', message: 'no rows' });
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  process.env.NEXT_PUBLIC_SUPABASE_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon';
}

// The page as the browser gets it. Two of the pages ask for the router, which only a running Next has.
const htmlOf = (page: ReactNode) =>
  renderToStaticMarkup(createElement(AppRouterContext.Provider, { value: {} as never }, page));

test('an account without a profile row goes to the first-time form', async (t) => {
  await startSupabase(t, { profiles: [], driver_verification: [] });
  await assert.rejects(ProfilePage(), { digest: 'NEXT_REDIRECT;replace;/auth/onboarding;307;' });
});

test('a failed request ends on the failure page, not in the first-time form', async (t) => {
  await startSupabase(t, {});
  await assert.rejects(ProfilePage(), { message: 'broken' });
  await assert.rejects(SettingsPage(), { message: 'broken' });
});

// A link or a button without a word inside and without an aria-label.
const NAMELESS = /<(a|button)\b(?![^>]* aria-label="[^"])[^>]*>(<[^>]*>)*<\/\1>/g;

test('every link and button that shows only a picture has a name', async (t) => {
  await startSupabase(t, { profiles: [PROFILE], driver_verification: [] });
  const pages = { profile: await ProfilePage(), settings: await SettingsPage(), licence: createElement(LicencePage) };
  for (const [name, page] of Object.entries(pages)) assert.equal(htmlOf(page).match(NAMELESS), null, name);
});

test('the text fields of the first-time form belong to their labels', () => {
  const html = htmlOf(createElement(OnboardingPage));
  for (const label of ['Full Name', 'Phone Number', 'Short Bio']) {
    const id = html.match(new RegExp(`<label for="([^"]+)"[^>]*>${label}<`))?.[1];
    assert.ok(id && new RegExp(`<(input|textarea)[^>]* id="${id}"`).test(html), label);
  }
});
