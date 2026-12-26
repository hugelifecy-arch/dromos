// Tests for the licence applications. A small server plays the sign-in service and the data interface.

import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test, type TestContext } from 'node:test';
import headers from 'next/headers';
import { GET, POST } from './route';

const USER = { id: '00000000-0000-4000-8000-000000000001', email: 'driver@example.test' };
const SESSION = {
  access_token: 'access',
  refresh_token: 'refresh',
  token_type: 'bearer',
  expires_in: 3600,
  expires_at: Math.round(Date.now() / 1000) + 3600,
  user: USER,
};
// Invented data, as the page sends them.
const APPLICATION = { licence_number: 'T1234', licence_district: 'larnaca', taxi_type: 'urban', vehicle_plate: 'ABC123', vehicle_seats: 4 };

// Starts the server and signs a driver in. The database takes one application for each driver, like the real one.
async function start(t: TestContext) {
  const cookies = new Map([['sb-127-auth-token', JSON.stringify(SESSION)]]);
  t.mock.method(headers, 'cookies', async () => ({
    get: (name: string) => (cookies.has(name) ? { name, value: cookies.get(name) } : undefined),
    set: ({ name, value }: { name: string; value: string }) => cookies.set(name, value),
  }));

  const database = { works: true };
  const saved: Record<string, unknown>[] = [];
  const server = createServer(async (request, response) => {
    let body = '';
    for await (const part of request) body += part;
    const answer = (status: number, content?: unknown) => {
      response.writeHead(status, { 'content-type': 'application/json' });
      response.end(content && JSON.stringify(content));
    };
    const { pathname } = new URL(request.url!, 'http://localhost');
    if (pathname === '/auth/v1/user') answer(200, USER);
    else if (pathname !== '/rest/v1/driver_verification' || !database.works) answer(500, { code: 'XX000', message: 'no database' });
    else if (request.method === 'GET') answer(200, saved);
    else if (saved.length) answer(409, { code: '23505', message: 'duplicate key value violates unique constraint' });
    else {
      saved.push(JSON.parse(body));
      answer(201);
    }
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  process.env.NEXT_PUBLIC_SUPABASE_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon';

  const send = () => POST(new Request('http://localhost/api/driver-verification', { method: 'POST', body: JSON.stringify(APPLICATION) }));
  return { database, saved, send };
}

test('the first application is saved, the second one gets a sentence that a driver can read', async (t) => {
  const { saved, send } = await start(t);
  assert.equal((await send()).status, 201);

  const second = await send();
  assert.equal(second.status, 409);
  assert.deepEqual(await second.json(), { error: 'You have already sent your licence details.' });
  assert.equal(saved.length, 1);
  assert.equal(saved[0].user_id, USER.id);
  assert.equal(saved[0].verification_status, 'pending');
});

test('no application is an answer, a database that fails is an error', async (t) => {
  const { database } = await start(t);
  const none = await GET();
  assert.equal(none.status, 200);
  assert.deepEqual(await none.json(), { verification: null });

  database.works = false;
  const failed = await GET();
  assert.equal(failed.status, 500);
  assert.ok(!('verification' in (await failed.json())));
});
