import test, { type TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { createClient } from '@supabase/supabase-js';
import { listOpenLegs, NO_FILTERS, type LegFilters } from './list';

// The phone of the driver shows the time of Cyprus: UTC+2 in winter, UTC+3 in summer.
process.env.TZ = 'Asia/Nicosia';

const NOW = new Date('2027-03-01T10:00:00Z');
const MARIA = '00000000-0000-4000-8000-00000000000a';
const NIKOS = '00000000-0000-4000-8000-00000000000b';

const leg = (id: string, seller_id: string) => ({
  id,
  seller_id,
  origin: 'Paphos',
  destination: 'Larnaca Airport',
  departure_datetime: '2027-03-02T08:00:00+00:00',
  is_time_flexible: false,
  leg_type: 'airport_outbound',
  passenger_capacity: 4,
  luggage_capacity: 'medium',
  asking_price: 55,
  has_passenger: false,
});

interface Answer {
  status?: number;
  body: unknown;
}

// Plays the data interface: one answer for each table, or none at all. Writes down table and query of every request.
async function startDatabase(t: TestContext, answers: { empty_legs?: Answer; profiles?: Answer | 'silence' }) {
  const requests: Record<string, string | string[]>[] = [];
  const server = createServer((req, res) => {
    const url = new URL(req.url ?? '', 'http://localhost');
    const table = url.pathname.replace('/rest/v1/', '');
    const query: Record<string, string | string[]> = { table };
    for (const name of new Set(url.searchParams.keys())) {
      const values = url.searchParams.getAll(name);
      query[name] = values.length === 1 ? values[0] : values;
    }
    requests.push(query);
    const answer = answers[table as keyof typeof answers] ?? { body: [] };
    if (answer === 'silence') return;
    const { status = 200, body } = answer;
    res.writeHead(status, { 'content-type': 'application/json' });
    res.end(JSON.stringify(body));
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  const supabase = createClient(`http://127.0.0.1:${(server.address() as AddressInfo).port}`, 'anon', {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return { requests, list: (filters: Partial<LegFilters> = {}) => listOpenLegs(supabase, { ...NO_FILTERS, ...filters }, NOW) };
}

test('without a filter it asks for the open legs ahead, with the columns of the card, the soonest first', async (t) => {
  const { requests, list } = await startDatabase(t, {});
  assert.deepEqual(await list(), []);
  // No legs, so there is no second request for names
  assert.deepEqual(requests, [
    {
      table: 'empty_legs',
      select:
        'id,seller_id,origin,destination,departure_datetime,is_time_flexible,leg_type,passenger_capacity,luggage_capacity,asking_price,has_passenger',
      status: 'eq.open',
      departure_datetime: 'gt.2027-03-01T10:00:00.000Z',
      order: 'departure_datetime.asc',
    },
  ]);
});

test('the names of the sellers come with a second request and are put in place', async (t) => {
  const maria = { full_name: 'Maria', avatar_url: null, is_verified: true, rating_avg: 4.5 };
  const { requests, list } = await startDatabase(t, {
    empty_legs: { body: [leg('1', NIKOS), leg('2', MARIA), leg('3', NIKOS)] },
    profiles: { body: [{ id: MARIA, ...maria }] },
  });
  const legs = await list();
  assert.deepEqual(requests[1], {
    table: 'profiles',
    select: 'id,full_name,avatar_url,is_verified,rating_avg',
    id: `in.(${NIKOS},${MARIA})`,
  });
  assert.equal(requests.length, 2);
  const { seller_id, ...rest } = leg('2', MARIA);
  assert.deepEqual(legs[1], { ...rest, seller: maria });
  assert.deepEqual(legs.map(({ id, seller }) => [id, seller.full_name]), [['1', 'Driver'], ['2', 'Maria'], ['3', 'Driver']]);
});

test('it throws when the legs cannot be loaded', async (t) => {
  const { list } = await startDatabase(t, { empty_legs: { status: 500, body: { message: 'broken' } } });
  await assert.rejects(list(), { message: 'broken' });
});

test('it gives back the list with "Driver" as name when only the names cannot be loaded, without a second try', async (t) => {
  t.mock.method(console, 'error', () => {});
  const { requests, list } = await startDatabase(t, {
    empty_legs: { body: [leg('1', MARIA)] },
    // The data library repeats a request by itself after this status
    profiles: { status: 503, body: { message: 'broken' } },
  });
  assert.deepEqual((await list()).map(({ id, seller }) => [id, seller.full_name]), [['1', 'Driver']]);
  assert.deepEqual(requests.map(({ table }) => table), ['empty_legs', 'profiles']);
});

test('it does not wait for names that never come', { timeout: 10_000 }, async (t) => {
  t.mock.method(console, 'error', () => {});
  const { list } = await startDatabase(t, { empty_legs: { body: [leg('1', MARIA)] }, profiles: 'silence' });
  assert.deepEqual((await list()).map(({ id, seller }) => [id, seller.full_name]), [['1', 'Driver']]);
});

test('text is searched as it is written, without the spaces around it', async (t) => {
  const { requests, list } = await startDatabase(t, {});
  const text = '100%_*.(St. George) \\ [a]';
  const asWritten = 'imatch.100%_\\*\\.\\(St\\. George\\) \\\\ \\[a\\]';
  await list({ from: 'Paphos ', to: ' ' });
  await list({ from: text, to: text });
  assert.equal(requests[0].origin, 'imatch.Paphos');
  assert.equal(requests[0].destination, undefined);
  assert.equal(requests[1].origin, asWritten);
  assert.equal(requests[1].destination, asWritten);
});

test('a day goes from midnight to midnight on the clock of the phone, also when the clock changes', async (t) => {
  const { requests, list } = await startDatabase(t, {});
  const days = {
    '2027-06-03': ['2027-06-02T21:00:00.000Z', '2027-06-03T21:00:00.000Z'],
    '2027-03-28': ['2027-03-27T22:00:00.000Z', '2027-03-28T21:00:00.000Z'],
    '2027-10-31': ['2027-10-30T21:00:00.000Z', '2027-10-31T22:00:00.000Z'],
  };
  for (const [date, [start, end]] of Object.entries(days)) {
    await list({ date });
    assert.deepEqual(requests.pop()?.departure_datetime, [`gt.${NOW.toISOString()}`, `gte.${start}`, `lt.${end}`], date);
  }
});

test('the kind of leg and the order are asked for as chosen', async (t) => {
  const { requests, list } = await startDatabase(t, {});
  await list({ legType: 'airport', sort: 'latest' });
  await list({ legType: 'long_distance', sort: 'lowest-price' });
  await list({ sort: 'highest-price' });
  assert.deepEqual(requests.map(({ leg_type, order }) => [leg_type, order]), [
    ['in.(airport_inbound,airport_outbound)', 'created_at.desc'],
    ['eq.long_distance', 'asking_price.asc'],
    [undefined, 'asking_price.desc'],
  ]);
});

test('it never asks for data about passengers or for notes', async (t) => {
  const { requests, list } = await startDatabase(t, { empty_legs: { body: [leg('1', MARIA)] } });
  await list({ from: 'a', to: 'b', date: '2027-06-03', legType: 'standard' });
  const columns = requests.flatMap(({ select }) => String(select).split(','));
  assert.deepEqual(columns.filter((name) => /^passenger_(?!capacity)|special|notes|phone|email|\*/.test(name)), []);
});
