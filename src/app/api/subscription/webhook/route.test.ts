// Tests for the messages of the payment service: a plan is written down, but it
// never touches the badge, because the badge stands for a checked licence.
//
// One small server plays the data interface and the payment service. The
// messages carry a real signature.

import assert from 'node:assert/strict';
import http from 'node:http';
import https from 'node:https';
import type { AddressInfo } from 'node:net';
import { after, before, beforeEach, mock, test } from 'node:test';
import Stripe from 'stripe';

const SECRET = 'whsec_only_for_this_test';
const USER = '11111111-1111-4111-8111-111111111111';

// The plan "pro", as the payment service describes it.
const PLAN = {
  id: 'sub_1',
  object: 'subscription',
  customer: 'cus_1',
  cancel_at_period_end: false,
  current_period_start: 1798243200, // 2026-12-26
  current_period_end: 1800921600, // 2027-01-26
  items: { data: [{ price: { id: 'price_pro_monthly' } }] },
};

interface Call { method: string; url: string; body: Record<string, unknown> | null }
let calls: Call[] = [];
let POST: (request: Request) => Promise<Response>;

const server = http.createServer(async (request, response) => {
  let body = '';
  for await (const part of request) body += part;
  calls.push({ method: request.method!, url: request.url!, body: body ? JSON.parse(body) : null });

  response.setHeader('content-type', 'application/json');
  if (request.url === '/v1/subscriptions/sub_1') response.end(JSON.stringify(PLAN));
  else if (request.method === 'GET') response.end(JSON.stringify({ user_id: USER }));
  else response.writeHead(204).end();
});

before(async () => {
  await new Promise<void>((ready) => server.listen(0, '127.0.0.1', ready));
  const { port } = server.address() as AddressInfo;

  // The payment library speaks https with api.stripe.com, the small server only http.
  mock.method(https, 'request', (options: https.RequestOptions) => {
    const request = http.request({ ...options, agent: undefined, host: '127.0.0.1', port });
    request.once('socket', (socket) => socket.once('connect', () => socket.emit('secureConnect')));
    return request;
  });

  Object.assign(process.env, {
    STRIPE_SECRET_KEY: 'sk_test_only_for_this_test',
    STRIPE_WEBHOOK_SECRET: SECRET,
    NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID: 'price_pro_monthly',
    NEXT_PUBLIC_SUPABASE_URL: `http://127.0.0.1:${port}`,
    SUPABASE_SERVICE_ROLE_KEY: 'only-for-this-test',
  });
  ({ POST } = await import('./route'));
});

after(() => {
  server.close();
  server.closeAllConnections();
});

beforeEach(() => { calls = []; });

function send(type: string, object: object, secret = SECRET): Promise<Response> {
  const payload = JSON.stringify({ id: 'evt_1', object: 'event', type, data: { object } });
  const signature = Stripe.webhooks.generateTestHeaderString({ payload, secret });
  return POST(new Request('http://localhost/api/subscription/webhook', {
    method: 'POST',
    headers: { 'stripe-signature': signature },
    body: payload,
  }));
}

function assertBadgeUntouched() {
  assert.deepEqual(calls.filter(({ url, body }) => url.includes('/profiles') || JSON.stringify(body).includes('is_verified')), []);
}

test('buying a "pro" plan writes the plan and leaves the badge alone', async () => {
  const response = await send('checkout.session.completed', {
    object: 'checkout.session',
    customer: 'cus_1',
    subscription: 'sub_1',
    metadata: { supabase_user_id: USER },
  });
  assert.equal(response.status, 200);
  assertBadgeUntouched();
  assert.deepEqual(calls, [
    { method: 'GET', url: '/v1/subscriptions/sub_1', body: null },
    {
      method: 'POST',
      url: '/rest/v1/subscriptions?on_conflict=user_id',
      body: {
        user_id: USER,
        tier: 'pro',
        stripe_customer_id: 'cus_1',
        stripe_subscription_id: 'sub_1',
        current_period_start: '2026-12-26T00:00:00.000Z',
        current_period_end: '2027-01-26T00:00:00.000Z',
        cancel_at_period_end: false,
      },
    },
  ]);
});

test('ending a "pro" plan writes the plan and leaves the badge alone', async () => {
  const response = await send('customer.subscription.deleted', PLAN);
  assert.equal(response.status, 200);
  assertBadgeUntouched();
  assert.deepEqual(calls, [
    { method: 'GET', url: '/rest/v1/subscriptions?select=user_id&stripe_customer_id=eq.cus_1', body: null },
    {
      method: 'PATCH',
      url: `/rest/v1/subscriptions?user_id=eq.${USER}`,
      body: {
        tier: 'free',
        stripe_subscription_id: null,
        current_period_start: null,
        current_period_end: null,
        cancel_at_period_end: false,
      },
    },
  ]);
});

test('a message with a wrong or missing signature is refused and writes nothing', async () => {
  const wrong = await send('customer.subscription.deleted', PLAN, 'whsec_another');
  assert.equal(wrong.status, 400);
  const missing = await POST(new Request('http://localhost/api/subscription/webhook', { method: 'POST', body: '{}' }));
  assert.equal(missing.status, 400);
  assert.deepEqual(calls, []);
});
