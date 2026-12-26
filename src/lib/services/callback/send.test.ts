// Tests for sending the call-back form. A small server plays the data interface.

import assert from 'node:assert/strict';
import { createServer, type IncomingHttpHeaders, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test, type TestContext } from 'node:test';

import { isOn } from '@/lib/config/features';
import { callbackAction } from './action';
import { sendCallback, type CallbackAnswer } from './send';

// Invented data.
const OPERATOR = {
  name: 'Example Board Ltd',
  address: '1 Example Street, Nicosia',
  phone: '+357 22 123456',
  email: 'office@example.test',
  hours: null,
};
const SHOWN = { callbackForm: true, operator: OPERATOR };
const TYPED = { name: ' Μαρία Ελένη ', phone: '99 654321', district: 'larnaca', side: 'give', language: 'el', source: 'rank' };
const SENT = { step: 'sent', typed: {}, wrong: [] };
const FAILED = { step: 'failed', typed: TYPED, wrong: [] };

// The form as the browser sends it. The field "website" is the invisible one.
function form(change: Record<string, string> = {}): FormData {
  const data = new FormData();
  for (const [name, value] of Object.entries({ website: '', ...TYPED, ...change })) data.set(name, value);
  return data;
}

type Answer = (response: ServerResponse) => void;

const json = (status: number, body: unknown): Answer => (response) => {
  response.writeHead(status, { 'content-type': 'application/json' });
  response.end(JSON.stringify(body));
};

// Starts the server, tells the app its address, writes down the requests and catches the lines for the log.
async function start(t: TestContext, answer: Answer = json(200, 'ok')) {
  const requests: { address: string; headers: IncomingHttpHeaders; body: unknown }[] = [];
  const server = createServer(async (request, response) => {
    let body = '';
    for await (const part of request) body += part;
    requests.push({ address: `${request.method} ${request.url}`, headers: request.headers, body: JSON.parse(body) });
    answer(response);
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const stop = () => {
    server.closeAllConnections();
    server.close();
  };
  t.after(stop);
  process.env.NEXT_PUBLIC_SUPABASE_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'public-key';
  const { mock } = t.mock.method(console, 'error', () => {});
  return { requests, stop, log: () => mock.calls.map((call) => call.arguments.join(' ')) };
}

// One line that names the kind of failure and nothing of what the visitor typed.
function assertLogged(lines: string[], kind: RegExp) {
  assert.equal(lines.length, 1);
  assert.match(lines[0], kind);
  assert.doesNotMatch(lines[0], /Μαρία|Ελένη|654321|larnaca|rank/);
}

test('a right form goes to the database with the public key and without a session', async (t) => {
  const { requests, log } = await start(t);
  assert.deepEqual(await sendCallback(form(), SHOWN), SENT);
  assert.equal(requests.length, 1);
  const [{ address, headers, body }] = requests;
  assert.equal(address, 'POST /rest/v1/rpc/request_callback');
  assert.deepEqual(body, {
    p_name: 'Μαρία Ελένη',
    p_phone: '+35799654321',
    p_district: 'larnaca',
    p_side: 'give',
    p_language: 'el',
    p_source: 'rank',
  });
  assert.equal(headers.apikey, 'public-key');
  assert.equal(headers.authorization, 'Bearer public-key');
  assert.equal(headers.cookie, undefined);
  assert.deepEqual(log(), []);
});

test('the source may stay empty', async (t) => {
  const { requests } = await start(t);
  assert.deepEqual(await sendCallback(form({ source: '' }), SHOWN), SENT);
  assert.equal((requests[0].body as { p_source: unknown }).p_source, null);
});

test('the invisible field is filled: the visitor sees the thank-you text, nothing is sent', async (t) => {
  const { requests, log } = await start(t);
  assert.deepEqual(await sendCallback(form({ website: 'https://example.test' }), SHOWN), SENT);
  assert.deepEqual(await sendCallback(form({ website: 'x', name: '', phone: '' }), SHOWN), SENT);
  assert.deepEqual(requests, []);
  assert.deepEqual(log(), []);
});

test('wrong input comes back with the names of the fields, nothing is sent', async (t) => {
  const { requests, log } = await start(t);
  const typed = { ...TYPED, name: ' ', phone: '99 65432', district: '' };
  assert.deepEqual(await sendCallback(form(typed), SHOWN), { step: 'wrong', typed, wrong: ['name', 'phone', 'district'] });
  assert.deepEqual((await sendCallback(form({ phone: '12' }), SHOWN)).wrong, ['phone']);
  assert.deepEqual(requests, []);
  assert.deepEqual(log(), []);
});

test('a value that the form does not have is a failure, nothing is sent', async (t) => {
  const { requests, log } = await start(t);
  assert.deepEqual(await sendCallback(form({ side: 'both' }), SHOWN), { ...FAILED, typed: { ...TYPED, side: 'both' } });
  assert.deepEqual(requests, []);
  assertLogged(log(), /value/);
});

test('a button at the top of the page only chooses the side', async (t) => {
  const { requests, log } = await start(t);
  const pressed = new FormData();
  pressed.set('choose', 'give');
  assert.deepEqual(await sendCallback(pressed, SHOWN), { step: 'chosen', typed: { side: 'give' }, wrong: [] });
  assert.deepEqual(requests, []);
  assert.deepEqual(log(), []);
});

// Some answers repeat what was sent. It must not reach the log.
const REPEATED = 'Μαρία Ελένη +35799654321 larnaca rank';
const failures: [string, Answer, RegExp][] = [
  ['the database is busy', json(200, 'busy'), /busy/],
  ['error 500', json(500, { code: 'XX000', message: REPEATED, details: REPEATED, hint: REPEATED }), /500.*XX000/],
  ['error 502 with a page instead of data', (response) => response.writeHead(502).end(`<p>${REPEATED}</p>`), /502/],
  ['the function does not exist', json(404, { code: 'PGRST202', message: REPEATED, details: REPEATED, hint: null }), /404.*PGRST202/],
  ['the database refuses a value', json(400, { code: '22023', message: 'wrong value: name', details: REPEATED, hint: null }), /400.*22023/],
  ['a page instead of data', (response) => response.end(`<p>${REPEATED}</p>`), /no .*answer/],
  ['an answer that nobody knows', json(200, null), /200/],
  ['the connection breaks', (response) => response.destroy(), /no .*answer.*TypeError/],
];
for (const [name, answer, kind] of failures) {
  test(`failure: ${name}`, async (t) => {
    const { requests, log } = await start(t, answer);
    assert.deepEqual(await sendCallback(form(), SHOWN), FAILED);
    assert.equal(requests.length, 1);
    assertLogged(log(), kind);
  });
}

test('failure: no connection', async (t) => {
  const { stop, log } = await start(t);
  stop();
  assert.deepEqual(await sendCallback(form(), SHOWN), FAILED);
  assertLogged(log(), /no .*answer.*TypeError/);
});

test('failure: the address or the public key of the database is missing or wrong', async (t) => {
  const wrongSettings = [
    { NEXT_PUBLIC_SUPABASE_URL: '' },
    { NEXT_PUBLIC_SUPABASE_URL: 'database.example.test' },
    { NEXT_PUBLIC_SUPABASE_ANON_KEY: '' },
  ];
  for (const settings of wrongSettings) {
    const { requests, log } = await start(t);
    Object.assign(process.env, settings);
    assert.deepEqual(await sendCallback(form(), SHOWN), FAILED);
    assert.deepEqual(requests, []);
    assertLogged(log(), /address.*key/);
  }
});

test('failure: no answer, or only the beginning of one, within eight seconds', { timeout: 10_000 }, async (t) => {
  // The test does not wait that long: it notes the limit and makes it short. Without a limit it fails after ten seconds.
  const limits: number[] = [];
  const timeout = AbortSignal.timeout.bind(AbortSignal);
  t.mock.method(AbortSignal, 'timeout', (limit: number) => {
    limits.push(limit);
    return timeout(50);
  });
  for (const answer of [() => {}, (response: ServerResponse) => response.writeHead(200).write('"o')]) {
    const { requests, log } = await start(t, answer);
    assert.deepEqual(await sendCallback(form(), SHOWN), FAILED);
    assert.equal(requests.length, 1);
    assertLogged(log(), /no .*answer.*Timeout/);
  }
  assert.deepEqual(limits, [8000, 8000]);
});

test('switched off, or without operator data: nothing is sent', async (t) => {
  const { requests, log } = await start(t);
  assert.deepEqual(await sendCallback(form(), { callbackForm: false, operator: OPERATOR }), FAILED);
  assert.deepEqual(await sendCallback(form(), { callbackForm: true, operator: null }), FAILED);
  assert.deepEqual(requests, []);
  assert.equal(log().length, 2);
});

test('the action of the page follows the switch and the operator data of the app', async (t) => {
  const { requests } = await start(t);
  const settings = { OPERATOR_NAME: OPERATOR.name, OPERATOR_ADDRESS: OPERATOR.address, OPERATOR_PHONE: OPERATOR.phone, OPERATOR_EMAIL: OPERATOR.email };
  const before: CallbackAnswer = { step: 'open', typed: {}, wrong: [] };

  Object.assign(process.env, settings);
  assert.equal((await callbackAction(before, form())).step, isOn('callbackForm') ? 'sent' : 'failed');
  assert.equal(requests.length, isOn('callbackForm') ? 1 : 0);

  for (const name of Object.keys(settings)) delete process.env[name];
  assert.equal((await callbackAction(before, form())).step, 'failed');
  assert.equal(requests.length, isOn('callbackForm') ? 1 : 0);
});
