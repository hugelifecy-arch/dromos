// Tests for the list of numbers in the office. A small server plays the data interface.

import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test, type TestContext } from 'node:test';
import { createClient } from '@supabase/supabase-js';

import { deleteCallback, isLate, listCallbacks, setCalled } from './office';

const row = (id: string, created_at: string, called_at: string | null = null) => ({
  id,
  name: 'Μαρία',
  phone: '+35799654321',
  district: 'larnaca',
  side: 'drive',
  language: 'el',
  source: null,
  created_at,
  called_at,
});

// Gives every request the same answer and writes the requests down.
async function startDatabase(t: TestContext, status: number, answer: unknown) {
  const requests: { method?: string; table: string; query: Record<string, string>; body: unknown }[] = [];
  const server = createServer(async (request, response) => {
    let body = '';
    for await (const part of request) body += part;
    const { pathname, searchParams } = new URL(request.url ?? '', 'http://localhost');
    requests.push({
      method: request.method,
      table: pathname.replace('/rest/v1/', ''),
      query: Object.fromEntries(searchParams),
      body: body && JSON.parse(body),
    });
    response.writeHead(status, { 'content-type': 'application/json' });
    response.end(JSON.stringify(answer));
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const supabase = createClient(`http://127.0.0.1:${(server.address() as AddressInfo).port}`, 'anon', {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return { requests, supabase };
}

const COLUMNS = 'id,name,phone,district,side,language,source,created_at,called_at';

test('list: who waits for a call comes first, then the newest', async (t) => {
  // The database orders the called ones by the time of the call.
  const { requests, supabase } = await startDatabase(t, 200, [
    row('new', '2026-12-26T10:00:00.5+00:00'),
    row('old', '2026-12-20T10:00:00+00:00'),
    row('called last', '2026-12-01T10:00:00+00:00', '2026-12-25T10:00:00+00:00'),
    row('called first', '2026-12-10T10:00:00+00:00', '2026-12-11T10:00:00+00:00'),
  ]);
  const list = await listCallbacks(supabase);
  assert.deepEqual(list.map(({ id }) => id), ['new', 'old', 'called first', 'called last']);
  assert.deepEqual(list[1], row('old', '2026-12-20T10:00:00+00:00'));
  // The order matters to the database too: it may cut a very long list, and only at the end.
  assert.deepEqual(requests, [
    {
      method: 'GET',
      table: 'callback_requests',
      query: { select: COLUMNS, order: 'called_at.desc.nullsfirst,created_at.desc' },
      body: '',
    },
  ]);
});

test('list: it throws when the numbers cannot be loaded', async (t) => {
  const { supabase } = await startDatabase(t, 500, { message: 'broken' });
  await assert.rejects(listCallbacks(supabase), { message: 'broken' });
});

test('called: the time is stored and taken back, only in this row', async (t) => {
  const answer = row('1', '2026-12-20T10:00:00+00:00', '2026-12-26T10:00:00+00:00');
  const { requests, supabase } = await startDatabase(t, 200, [answer]);
  t.mock.timers.enable({ apis: ['Date'], now: Date.UTC(2026, 11, 26, 10) });
  // The answer is the row as the database has it now.
  assert.deepEqual(await setCalled(supabase, '1', true), answer);
  await setCalled(supabase, '1', false);
  assert.deepEqual(requests, [
    { method: 'PATCH', table: 'callback_requests', query: { id: 'eq.1', select: COLUMNS }, body: { called_at: '2026-12-26T10:00:00.000Z' } },
    { method: 'PATCH', table: 'callback_requests', query: { id: 'eq.1', select: COLUMNS }, body: { called_at: null } },
  ]);
});

test('delete: only this row', async (t) => {
  const { requests, supabase } = await startDatabase(t, 200, [{ id: '1' }]);
  await deleteCallback(supabase, '1');
  assert.deepEqual(requests, [{ method: 'DELETE', table: 'callback_requests', query: { id: 'eq.1', select: 'id' }, body: '' }]);
});

test('called and delete: no changed row is a failure, an error too', async (t) => {
  const nothing = await startDatabase(t, 200, []);
  await assert.rejects(setCalled(nothing.supabase, '1', true), { message: 'No row was changed' });
  await assert.rejects(deleteCallback(nothing.supabase, '1'), { message: 'No row was changed' });
  const broken = await startDatabase(t, 500, { message: 'broken' });
  await assert.rejects(setCalled(broken.supabase, '1', true), { message: 'broken' });
  await assert.rejects(deleteCallback(broken.supabase, '1'), { message: 'broken' });
});

test('late: older than two days and not called yet', () => {
  const now = new Date('2026-12-26T10:00:00Z');
  assert.equal(isLate({ created_at: '2026-12-24T09:59:59+00:00', called_at: null }, now), true);
  assert.equal(isLate({ created_at: '2026-12-24T10:00:00+00:00', called_at: null }, now), false);
  assert.equal(isLate({ created_at: '2026-12-01T10:00:00+00:00', called_at: '2026-12-26T09:00:00+00:00' }, now), false);
});
