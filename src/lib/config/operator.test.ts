// Tests for the data of who runs Dromos: complete and usable, or nothing.

import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';

import { getOperator } from './operator';

// Invented data.
const COMPLETE = {
  OPERATOR_NAME: 'Example Board Ltd',
  OPERATOR_ADDRESS: '1 Example Street, Nicosia',
  OPERATOR_PHONE: '+357 99 123456',
  OPERATOR_EMAIL: 'office@example.test',
  OPERATOR_HOURS: '09:00-18:00',
};

// Reads the settings and collects the lines that go to the log.
function read(t: TestContext, settings: Record<string, string | undefined>) {
  const warn = t.mock.method(console, 'warn', () => {});
  const operator = getOperator(settings);
  const lines = warn.mock.calls.map((call) => call.arguments.join(' '));
  warn.mock.restore();
  return { operator, lines };
}

// Nothing is given back, and one line names exactly these settings and no value.
function assertRefused(t: TestContext, settings: Record<string, string | undefined>, named: string[]) {
  const { operator, lines } = read(t, settings);
  assert.equal(operator, null);
  assert.equal(lines.length, 1);
  assert.deepEqual(lines[0].match(/OPERATOR_[A-Z]+/g), named);
  for (const value of Object.values(settings)) {
    if (value?.trim()) assert.ok(!lines[0].includes(value.trim()), `the log line contains a value: ${lines[0]}`);
  }
}

test('operator: complete data are given back, nothing goes to the log', (t) => {
  assert.deepEqual(read(t, COMPLETE), {
    operator: {
      name: 'Example Board Ltd',
      address: '1 Example Street, Nicosia',
      phone: '+357 99 123456',
      email: 'office@example.test',
      hours: '09:00-18:00',
    },
    lines: [],
  });
});

test('operator: the hours may be missing', (t) => {
  const { operator, lines } = read(t, { ...COMPLETE, OPERATOR_HOURS: undefined });
  assert.equal(operator?.phone, '+357 99 123456');
  assert.equal(operator?.hours, null);
  assert.deepEqual(lines, []);
});

for (const setting of ['OPERATOR_NAME', 'OPERATOR_ADDRESS', 'OPERATOR_PHONE', 'OPERATOR_EMAIL']) {
  test(`operator: nothing without ${setting}, the log names it`, (t) => {
    assertRefused(t, { ...COMPLETE, [setting]: undefined }, [setting]);
    assertRefused(t, { ...COMPLETE, [setting]: '' }, [setting]);
    assertRefused(t, { ...COMPLETE, [setting]: '  ' }, [setting]);
  });
}

test('operator: one line names all missing settings', (t) => {
  assertRefused(t, { OPERATOR_NAME: 'Example Board Ltd', OPERATOR_PHONE: '+357 99 123456' }, ['OPERATOR_ADDRESS', 'OPERATOR_EMAIL']);
  assertRefused(t, { OPERATOR_HOURS: '09:00-18:00' }, ['OPERATOR_NAME', 'OPERATOR_ADDRESS', 'OPERATOR_PHONE', 'OPERATOR_EMAIL']);
});

test('operator: no setting at all is no fault', (t) => {
  assert.deepEqual(read(t, {}), { operator: null, lines: [] });
  // The empty lines of .env.example.
  assert.deepEqual(read(t, { OPERATOR_NAME: '', OPERATOR_ADDRESS: '', OPERATOR_PHONE: '', OPERATOR_EMAIL: '', OPERATOR_HOURS: '' }), {
    operator: null,
    lines: [],
  });
});

test('operator: a phone number needs + and 8 to 15 digits', (t) => {
  for (const phone of ['+12345678', '+123456789012345', '+357 99 12 34 56']) {
    assert.equal(read(t, { ...COMPLETE, OPERATOR_PHONE: phone }).operator?.phone, phone);
  }
  for (const phone of ['99 123456', '0035799123456', '+1234567', '+1234567890123456', '+357-99-123456', '+357 99 12345x', '++35799123456', '+']) {
    assertRefused(t, { ...COMPLETE, OPERATOR_PHONE: phone }, ['OPERATOR_PHONE']);
  }
});

test('operator: an e-mail address needs an @', (t) => {
  assertRefused(t, { ...COMPLETE, OPERATOR_EMAIL: 'office.example.test' }, ['OPERATOR_EMAIL']);
});

test('operator: spaces around a value do not matter', (t) => {
  const spaced = Object.fromEntries(Object.entries(COMPLETE).map(([setting, value]) => [setting, `  ${value} `]));
  assert.deepEqual(read(t, spaced), read(t, COMPLETE));
});

test('operator: invisible marks of a copied text do not matter', (t) => {
  // In front, between all letters and at the end.
  for (const mark of '\u200B\u200E\u200F\u202A\u202B\u202C\u202D\u202E\u2060\u2066\u2067\u2068\u2069\uFEFF') {
    const copied = Object.entries(COMPLETE).map(([setting, value]) => [setting, `${mark} ${[...value].join(mark)}${mark}`]);
    assert.deepEqual(read(t, Object.fromEntries(copied)), read(t, COMPLETE), `U+${mark.charCodeAt(0).toString(16).toUpperCase()}`);
  }
  // What can be seen stays, for example a long dash between the hours.
  assert.equal(read(t, { ...COMPLETE, OPERATOR_HOURS: '09:00\u201318:00' }).operator?.hours, '09:00\u201318:00');
});
