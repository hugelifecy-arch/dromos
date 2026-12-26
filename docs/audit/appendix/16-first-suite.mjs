// DROMOS, first test suite. Belongs to 16-TESTING-PLAN.md, chapter 8.2 (finding QA-01).
// What it is: a starting point for the developer. It holds the tests of chapter 8.2 except the three tests of the licence check, which are kept private.
// What it does: it creates invented people and listings in a LOCAL copy, walks the main path in the database, at the server and in a browser, and says
//   for each test whether the whole sentence of chapter 8.2 is true.
// WARNING: it deletes all listings, notices, chats and hand-over offers of that copy. So it refuses every address that is not on your own computer.
// State on 24 December 2026: run in this form in two local copies with invented data, one with the code of that day and one with the prepared repair.
//   Many tests are red in both, because this script asks for the whole sentence of chapter 8.2 and for functions that do not exist yet. The two numbers in
//   chapter 8.1 come from a shorter script, so do not compare them with the result of this one. To see that the tests of group A can become green, they
//   were also run with small stand-in functions for a job giver who confirms: 9 of 9.
// 25 December 2026: D2 now expects what the finished closing function does (09-SECURITY-PRIVACY.md, chapter 7.2). It passed twice in a copy with today's
//   table empty_legs and this function. It is red in today's app, because the function is missing there. For the new listing model first change the helpers
//   clean(), listings(), listing() and job() and the tests P4, D2 and B8 of this file: they still use the old table.
// NOT part of the product. The lasting tests are written new with the tools of chapter 7, then this file can go.
//
// Needs: the app and its local database are running (chapter 7.2), the program psql, the packages of the project, the file tsconfig.tests.json (see test O2),
//   and once "npm install --no-save playwright" with "npx playwright install chromium".
// Run it in the folder of the project:   node --test 16-first-suite.mjs       One test only:   node --test --test-name-pattern=A2 16-first-suite.mjs
// Settings, all as environment variables. The command "supabase status" shows the first four:
//   TEST_API_URL       address of the local database service
//   TEST_DATABASE_URL  address of the local database for psql
//   TEST_PUBLIC_KEY    the public key of the local copy
//   TEST_ADMIN_KEY     the secret key of the local copy. Never use a key of production here
//   TEST_APP_URL       address of the app, for example http://localhost:3000
//   TEST_FIRST_DRIVER_GETS_IT   "yes" for the prepared repair, where the first approved driver gets the job at once. Leave it out when the job giver confirms
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';

// ---------- 1. Settings, and the guard ----------
const settings = ['TEST_API_URL', 'TEST_APP_URL', 'TEST_DATABASE_URL', 'TEST_PUBLIC_KEY', 'TEST_ADMIN_KEY'].map((name) => [name, process.env[name]]);
const stop = (text) => { console.error(text); process.exit(1); };
for (const [name, value] of settings) if (!value) stop(`The setting ${name} is missing. See the top of this file.`);
for (const [name, value] of settings.slice(0, 3)) {
  if (!['127.0.0.1', 'localhost'].includes(new URL(value).hostname)) stop(`${name} is not on your own computer. This script deletes data, so it stops here.`);
}
const [API, APP, DB, PUBLIC_KEY, ADMIN_KEY] = settings.map(([, value]) => value);
const FIRST_DRIVER_GETS_IT = process.env.TEST_FIRST_DRIVER_GETS_IT === 'yes';

// ---------- 2. The names of the product. Change them HERE when tables, functions or pages get other names ----------
// A function may answer with a row { won, reason } or with an error text. Both are understood.
async function step(who, name, parameters) {
  const { data, error } = await who.db.rpc(name, parameters);
  const answer = Array.isArray(data) ? data[0] : data;
  return error ? { won: false, reason: error.message } : { won: answer?.won ?? true, reason: answer?.reason ?? '' };
}
const accept = (who, id) => step(who, 'accept_leg', { p_leg: id });
const confirm = (who, id) => step(who, 'confirm_leg', { p_leg: id });
const cancel = (who, id, reason) => step(who, 'cancel_leg', { p_leg: id, p_reason: reason });
const runExpiryTimer = () => sql('select public.expire_listings()');
const closeAccount = (who) => admin.rpc('close_account', { p_user: who.id }); // written and tested in the new model, missing in today's app
const waitingNotices = (who) => number(`select count(*) from public.message_outbox where recipient_id = '${who.id}'`);
const cancellation = (id) => { const j = job(id); return { at: j?.cancelled_at, by: j?.cancelled_by, reason: j?.cancel_reason }; };
const ACCEPTED = FIRST_DRIVER_GETS_IT ? 'confirmed' : 'claimed';
const SAYS = { taken: /already.taken|another driver/i, late: /departure.*passed/i };
const OWN_LIST = '/app/rides?view=mine';

// ---------- 3. Small helpers ----------
const sql = (text) => execFileSync('psql', [DB, '-X', '-qAt', '-v', 'ON_ERROR_STOP=1', '-c', text], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const number = (text) => Number(sql(text));
const admin = createClient(API, ADMIN_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
const day = (n) => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10); // a date n days from now
const exact = (date, time) => new Date(sql(`select '${date} ${time} Europe/Nicosia'::timestamptz at time zone 'UTC'`).replace(' ', 'T') + 'Z').toISOString();

const clean = () => sql('delete from public.handoff_proposals; delete from public.conversations; delete from public.empty_legs; delete from public.notifications');
const noNotices = () => sql('delete from public.notifications');
const notices = (who) => number(`select count(*) from public.notifications where user_id = '${who.id}'`);
const listings = () => number('select count(*) from public.empty_legs');
const job = (id) => JSON.parse(sql(`select row_to_json(e) from public.empty_legs e where e.id = '${id}'`) || 'null');

/** Puts a listing directly into the database: only to set the scene, never to test a step. */
function listing(o = {}) {
  const l = { giver: people.giver, driver: null, from: 'Paphos', to: 'Larnaca Airport', date: day(30), time: '09:00', price: 55, status: 'open', ...o };
  return sql(`insert into public.empty_legs (seller_id, buyer_id, origin, destination, departure_datetime, passenger_capacity, asking_price, status)
    values ('${l.giver.id}', ${l.driver ? `'${l.driver.id}'` : 'null'}, '${l.from}', '${l.to}', '${l.date} ${l.time} Europe/Nicosia', 4, ${l.price}, '${l.status}') returning id`).split('\n')[0];
}

/** One request to a server address of the app, with the session of this person or without one. */
async function request(who, method, path, body, headers = {}) {
  const answer = await fetch(APP + path, {
    method, redirect: 'manual', headers: { ...(who ? { cookie: who.cookie } : {}), ...(body ? { 'content-type': 'application/json' } : {}), ...headers },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await answer.text();
  let content = null; try { content = JSON.parse(text); } catch { /* not JSON */ }
  return { status: answer.status, text, content };
}
const trip = () => ({
  origin: 'Paphos', destination: 'Larnaca Airport', leg_type: 'airport_outbound', departure_datetime: exact(day(30), '09:00'),
  passenger_capacity: 4, luggage_capacity: 'medium', asking_price: 55,
});
async function post(who, changes = {}, headers = {}) {
  const earlier = listings();
  const answer = await request(who, 'POST', '/api/empty-legs', { ...trip(), ...changes }, headers);
  return { ...answer, added: listings() - earlier };
}

// ---------- 4. Invented people ----------
const people = {};
async function addPerson(name) {
  const email = `suite-${name}@example.test`, password = `Invented-${randomUUID()}`, noSession = { persistSession: false, autoRefreshToken: false };
  const made = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { full_name: `Suite ${name}` } });
  if (made.error) throw made.error;
  const jar = new Map(); // the cookies the app would find in the browser
  const web = createServerClient(API, PUBLIC_KEY, {
    cookies: {
      getAll: () => [...jar].map(([n, value]) => ({ name: n, value })),
      setAll: (list) => list.forEach(({ name: n, value }) => (value ? jar.set(n, value) : jar.delete(n))),
    },
  });
  const { data, error } = await web.auth.signInWithPassword({ email, password });
  if (error) throw error;
  await new Promise((r) => setTimeout(r, 50));
  const db = createClient(API, PUBLIC_KEY, { auth: noSession, global: { headers: { Authorization: `Bearer ${data.session.access_token}` } } });
  people[name] = { name, email, password, id: data.user.id, db, cookie: [...jar].map(([n, value]) => `${n}=${value}`).join('; ') };
  return people[name];
}
const licence = (who, n, district, status) => sql(`insert into public.driver_verification
  (user_id, licence_number, licence_district, taxi_type, vehicle_plate, verification_status, verified_at)
  values ('${who.id}', 'SUITE-${n}', '${district}', 'urban', 'SUITE ${n}', '${status}', ${status === 'approved' ? 'now()' : 'null'})`);
async function removePeople() {
  const { data, error } = await admin.auth.admin.listUsers({ perPage: 1000 });
  if (error) throw error;
  for (const u of data?.users ?? []) if (/^suite-.*@example\.test$/.test(u.email ?? '')) await admin.auth.admin.deleteUser(u.id);
}

let browser = null;
before(async () => {
  clean(); await removePeople();
  for (const name of ['giver', 'driver', 'second', 'waiting', 'office']) await addPerson(name);
  licence(people.giver, 1, 'paphos', 'approved'); licence(people.driver, 2, 'larnaca', 'approved');
  licence(people.second, 3, 'paphos', 'approved'); licence(people.waiting, 4, 'limassol', 'pending');
  sql(`update public.profiles set is_driver = true, is_verified = true where id in ('${people.giver.id}', '${people.driver.id}', '${people.second.id}')`);
  sql(`insert into public.admin_users (user_id, role) values ('${people.office.id}', 'super_admin')`);
});
after(async () => { await browser?.close(); clean(); await removePeople(); });

// ---------- A. Accepting and finishing ----------
test('A1 an approved driver accepts an open job', async () => {
  const id = listing(), answer = await accept(people.driver, id);
  assert.ok(answer.won, `told "no": ${answer.reason}`);
  assert.equal(job(id).status, ACCEPTED);
  assert.equal(job(id).buyer_id, people.driver.id);
});

test('A2 two drivers accept at the same moment, 25 rounds', async () => {
  for (let round = 1; round <= 25; round++) {
    const id = listing(), two = [people.driver, people.second];
    const answers = await Promise.all(two.map((who) => accept(who, id)));
    assert.equal(answers.filter((a) => a.won).length, 1, `round ${round}: ${JSON.stringify(answers)}`);
    const winner = answers[0].won ? 0 : 1;
    assert.match(answers[1 - winner].reason, SAYS.taken, `round ${round}`);
    assert.equal(job(id).buyer_id, two[winner].id, `round ${round}`);
  }
});

test('A3 the same driver taps twice', async () => {
  const id = listing(); noNotices();
  const answers = await Promise.all([accept(people.driver, id), accept(people.driver, id)]);
  assert.ok(answers.every((a) => a.won), JSON.stringify(answers));
  assert.equal(job(id).buyer_id, people.driver.id);
  assert.equal(notices(people.giver), 1, 'notices for the job giver');
  assert.equal(number(`select count(*) from public.conversations where empty_leg_id = '${id}'`), 1, 'conversations');
});

test('A4 a driver comes too late', async () => {
  const id = listing({ driver: people.driver, status: ACCEPTED }), earlier = job(id);
  const answer = await accept(people.second, id);
  assert.equal(answer.won, false);
  assert.match(answer.reason, SAYS.taken);
  assert.deepEqual(job(id), earlier);
});

test('A5 the departure has passed', async () => {
  const id = listing({ date: day(-1) }), earlier = job(id);
  const answer = await accept(people.driver, id);
  assert.equal(answer.won, false);
  assert.match(answer.reason, SAYS.late);
  assert.deepEqual(job(id), earlier);
});

/** The step that makes the job final: the confirmation of the job giver, or the acceptance itself. Says who must get the notice. */
async function makeFinal() {
  const id = listing(FIRST_DRIVER_GETS_IT ? {} : { driver: people.driver, status: 'claimed' });
  const answer = FIRST_DRIVER_GETS_IT ? await accept(people.driver, id) : await confirm(people.giver, id);
  return { id, answer };
}
const toldAtTheEnd = () => (FIRST_DRIVER_GETS_IT ? people.giver : people.driver);

test('A6 the job giver confirms', async () => {
  noNotices();
  const { id, answer } = await makeFinal();
  assert.ok(answer.won, answer.reason);
  assert.equal(job(id).status, 'confirmed');
  assert.equal(notices(toldAtTheEnd()), 1, `notices for the ${toldAtTheEnd().name}`);
});

test('A7 either side cancels a confirmed job', async () => {
  for (const [who, other] of [[people.giver, people.driver], [people.driver, people.giver]]) {
    const id = listing({ driver: people.driver, status: 'confirmed' }); noNotices();
    const answer = await cancel(who, id, 'Flight cancelled');
    assert.ok(answer.won, `${who.name}: ${answer.reason}`);
    const stored = cancellation(id);
    assert.ok(stored.at, `${who.name}: no time stored`);
    assert.equal(stored.by, who.id, `${who.name}: person`);
    assert.equal(stored.reason, 'Flight cancelled', `${who.name}: reason`);
    assert.equal(notices(other), 1, `notices for the ${other.name}`);
    assert.equal(notices(who), 0, `notices for the ${who.name}, who cancelled`);
  }
});

test('A8 a fault while storing a notice does not stop the job', async () => {
  noNotices();
  sql('alter table public.notifications add constraint suite_fault check (false) not valid'); // now no notice can be stored
  try {
    const { id, answer } = await makeFinal();
    assert.ok(answer.won, answer.reason);
    assert.equal(job(id).status, 'confirmed');
  } finally { sql('alter table public.notifications drop constraint suite_fault'); }
  assert.equal(waitingNotices(toldAtTheEnd()), 1, 'the notice must wait in the list');
});

test('A9 the expiry timer runs twice', () => {
  clean();
  const past = listing({ date: day(-1) }), future = listing();
  runExpiryTimer();
  assert.equal(job(past).status, 'expired');
  assert.equal(job(future).status, 'open');
  const earlier = [job(past), job(future)];
  runExpiryTimer();
  assert.deepEqual([job(past), job(future)], earlier);
});

// ---------- P. Posting ----------
test('P1 not signed in', async () => {
  const answer = await post(null);
  assert.equal(answer.status, 401); assert.equal(answer.added, 0);
});

test('P4 an approved driver posts a valid listing', async () => {
  clean();
  const answer = await post(people.giver);
  assert.equal(answer.status, 201, answer.text); assert.equal(answer.added, 1);
  assert.equal(sql(`select to_char(departure_datetime at time zone 'Europe/Nicosia', 'YYYY-MM-DD HH24:MI') from public.empty_legs`), `${day(30)} 09:00`);
});

test('P5 the same request three times at once', async () => {
  clean();
  const key = randomUUID();
  const answers = await Promise.all([1, 2, 3].map(() => request(people.giver, 'POST', '/api/empty-legs', { ...trip(), request_id: key }, { 'idempotency-key': key })));
  assert.equal(listings(), 1, 'stored rows');
  const ids = answers.map((a) => a.content?.leg?.id ?? a.content?.id);
  assert.ok(ids[0] && ids.every((id) => id === ids[0]), `answers: ${JSON.stringify(ids)}`);
});

test('P6 departure in the past', async () => {
  const answer = await post(people.giver, { departure_datetime: exact(day(-2), '10:00') });
  assert.equal(answer.status, 422, answer.text); assert.equal(answer.added, 0);
  assert.match(answer.text, /departure/i, 'the answer names the field');
});

test('P7 empty place names, and the same start and destination', async () => {
  for (const wrong of [{ origin: '', destination: '' }, { destination: 'Paphos' }]) {
    const answer = await post(people.giver, wrong);
    assert.equal(answer.status, 422, JSON.stringify(wrong)); assert.equal(answer.added, 0);
  }
});

// This condition changes when the price limit is removed (finding LEG-02), see chapter 8.2. Then: the same trip in Greek and in English leads to the
// same two places, and a job with the official fare can be saved in both languages.
test('P8 500 euros for Paphos to Larnaca Airport, in English and in Greek', async () => {
  const english = await post(people.giver, { asking_price: 500 });
  const greek = await post(people.giver, { asking_price: 500, origin: 'Πάφος', destination: 'Αεροδρόμιο Λάρνακας' });
  assert.deepEqual([english.status, greek.status], [422, 422]);
  assert.equal(greek.content?.message, english.content?.message);
});

// ---------- D. People ----------
test('D2 an account with a confirmed job is closed', async () => {
  const leaving = await addPerson('leaving');
  const id = listing({ giver: leaving, driver: people.driver, status: 'confirmed' }); noNotices();
  const early = await closeAccount(leaving);
  assert.match(early.error?.message ?? 'closed', /finish_open_jobs_first/, 'closing is refused while a job is agreed');
  assert.equal(job(id)?.status, 'confirmed', 'the agreed job is untouched');
  sql(`update public.empty_legs set status = 'completed' where id = '${id}'`); noNotices();
  assert.equal((await closeAccount(leaving)).error, null, 'after the job the account can be closed');
  const seen = await people.driver.db.from('empty_legs').select('status').eq('id', id);
  assert.equal(seen.data?.[0]?.status, 'completed', 'the other driver still sees the job');
  assert.equal(sql(`select full_name from public.profiles where id = '${leaving.id}'`), 'Former member');
  assert.equal(notices(people.driver), 0, 'nobody is told that the job was cancelled');
});

test('D3 two drivers of one job write to each other', async () => {
  const id = listing({ driver: people.driver, status: 'confirmed' });
  const chat = sql(`insert into public.conversations (empty_leg_id) values ('${id}') returning id`).split('\n')[0];
  sql(`insert into public.conversation_participants (conversation_id, user_id) values ('${chat}', '${people.giver.id}'), ('${chat}', '${people.driver.id}')`);
  for (const who of [people.giver, people.driver]) {
    const { error } = await who.db.from('messages').insert({ conversation_id: chat, sender_id: who.id, body: `From the ${who.name}`, message_type: 'text' });
    assert.equal(error, null, `${who.name} writes`);
  }
  const read = async (who) => (await who.db.from('messages').select('id').eq('conversation_id', chat)).data?.length ?? 0;
  assert.deepEqual([await read(people.giver), await read(people.driver), await read(people.second)], [2, 2, 0]);
});

// ---------- B. In a browser, phone size ----------
async function phone(who, timezoneId = 'Europe/Nicosia') {
  browser ??= await (await import('playwright')).chromium.launch();
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, timezoneId, locale: 'en-GB' });
  await context.route((url) => !['127.0.0.1', 'localhost'].includes(url.hostname), (route) => route.abort()); // no request leaves your computer
  const page = await context.newPage(); page.setDefaultTimeout(12_000);
  await page.goto(`${APP}/auth/login`);
  await page.fill('input[type=email]', who.email); await page.fill('input[type=password]', who.password);
  await Promise.all([page.waitForURL('**/app/**'), page.click('button[type=submit]')]);
  return { context, page };
}
const appears = (thing, ms = 5000) => thing.first().waitFor({ timeout: ms }).then(() => true, () => false);
const card = (page, id = '') => page.locator(`a[href^="/app/ride/${id}"]`);
async function onPhone(who, work, zone) { const { context, page } = await phone(who, zone); try { await work(page, context); } finally { await context.close(); } }
async function fillForm(page, date) {
  await page.goto(`${APP}/app/post`);
  await page.getByText('Post a Leg', { exact: true }).click();
  const texts = page.locator('form input[type=text]');
  await texts.nth(0).fill('Paphos'); await texts.nth(1).fill('Larnaca Airport');
  await page.fill('input[type=datetime-local]', `${date}T09:00`);
  await page.locator('form input[type=number]').first().fill('55');
}

test('B1 the list shows the open listings', () => onPhone(people.driver, async (page) => {
  clean(); for (let n = 0; n < 4; n++) listing({ date: day(20 + n) });
  await page.goto(`${APP}/app/rides`); await appears(card(page));
  assert.equal(await card(page).count(), 4);
}));

test('B2 a listing opens', () => onPhone(people.driver, async (page) => {
  const id = listing(), button = page.getByRole('button', { name: /accept/i });
  await page.goto(`${APP}/app/ride/${id}`); await appears(button);
  const text = await page.locator('body').innerText();
  for (const part of ['Paphos', 'Larnaca Airport', '09:00', '55']) assert.ok(text.includes(part), `"${part}" is not on the page`);
  assert.equal(await button.count(), 1, 'buttons "Accept"');
}));

test('B3 no sideways scrolling on the five main pages', () => onPhone(people.driver, async (page) => {
  const wide = [];
  for (const path of ['/app/feed', '/app/rides', '/app/post', '/app/messages', '/app/profile']) {
    await page.goto(APP + path);
    const more = (await page.evaluate(() => document.documentElement.scrollWidth)) - 360;
    if (more > 0) wide.push(`${path}: ${more} pixels too wide`);
  }
  assert.deepEqual(wide, []);
}));

test('B4 the date filter shows exactly one Cyprus day', () => onPhone(people.driver, async (page) => {
  clean();
  const wanted = ['00:30', '02:59', '09:00'].map((time) => listing({ date: day(40), time }));
  listing({ date: day(41), time: '01:00' });
  await page.goto(`${APP}/app/rides?date=${day(40)}`); await appears(card(page));
  const shown = await card(page).evaluateAll((links) => links.map((a) => a.getAttribute('href').split('/').pop()));
  assert.deepEqual([...new Set(shown)].sort(), [...wanted].sort());
}));

test('B5 sign out', () => onPhone(people.driver, async (page) => {
  await page.goto(`${APP}/app/settings`); await page.getByText('Sign Out').click(); await page.waitForTimeout(1200);
  await page.goto(`${APP}/app/feed`);
  assert.ok(page.url().includes('/auth/login'), 'still signed in');
}));

test('B6 the author finds the own listing', () => onPhone(people.giver, async (page) => {
  const id = listing();
  await page.goto(APP + OWN_LIST);
  assert.ok(await appears(card(page, id)), 'the listing is not in an own list');
  await page.goto(`${APP}/app/ride/${id}`);
  for (const word of [/edit/i, /withdraw/i]) assert.ok(await appears(page.getByRole('button', { name: word }).or(page.getByRole('link', { name: word })), 3000), `no ${word}`);
}));

test('B7 the connection is lost while posting', () => onPhone(people.giver, async (page, context) => {
  clean(); await fillForm(page, day(31));
  const button = page.locator('form button[type=submit]');
  await context.setOffline(true); await button.click();
  const message = page.locator('[role=alert]:visible, .text-red-400:visible').filter({ hasText: /\w{4}/ });
  assert.ok(await appears(message, 10_000), 'no message within 10 seconds');
  assert.ok(await button.isEnabled(), 'the button stays blocked');
  assert.equal(await page.locator('form input[type=text]').first().inputValue(), 'Paphos', 'the form lost its content');
  await context.setOffline(false); await button.click(); await page.waitForTimeout(4000);
  assert.equal(listings(), 1, 'stored rows after one press');
}));

test('B8 09:00 typed on a phone set to London time', () => onPhone(people.giver, async (page) => {
  clean(); await fillForm(page, day(32));
  await Promise.all([page.waitForURL(/\/app\/(feed|rides)/), page.locator('form button[type=submit]').click()]);
  assert.equal(sql(`select to_char(departure_datetime at time zone 'Europe/Nicosia', 'HH24:MI') from public.empty_legs`), '09:00');
}, 'Europe/London'));

test('B9 the administrator opens the applications', () => onPhone(people.office, async (page) => {
  await page.goto(`${APP}/admin/verifications`);
  assert.ok(await appears(page.getByText('Suite waiting')), 'the waiting driver is not listed');
}));

// ---------- O. Operation ----------
test('O1 the health address', async () => {
  const answer = await request(null, 'GET', '/api/health');
  assert.equal(answer.status, 200);
  assert.equal(answer.content?.database, 'ok', 'state of the database');
  assert.ok(answer.content?.commit && answer.content.commit !== 'unknown', 'the published commit');
});

// tsconfig.tests.json: { "extends": "./tsconfig.json", "compilerOptions": { "incremental": false }, "include": ["next-env.d.ts", "src/**/*.test.ts"], "exclude": ["node_modules"] }
test('O2 type check of all test files', () => {
  let found = '';
  try { execFileSync('npx', ['tsc', '--noEmit', '-p', 'tsconfig.tests.json'], { encoding: 'utf8' }); } catch (e) { found = e.stdout || e.message; }
  assert.equal(found, '');
});
