// Tests for the input check of call-back requests. The ones at the end read the
// migration: app and database must accept exactly the same values.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { LICENCE_DISTRICTS } from '@/lib/constants/locations';
import {
  CALLBACK_LANGUAGES,
  CALLBACK_NAME_MAX,
  CALLBACK_NAME_MIN,
  CALLBACK_PHONE_REGEX,
  CALLBACK_SIDES,
  CALLBACK_SOURCES,
  checkRequest,
  normalisePhone,
} from './request';

// A form as a visitor fills it in, everything right.
const TYPED = {
  name: 'Μαρία',
  phone: '99 123456',
  district: 'larnaca',
  side: 'drive',
  language: 'el',
  source: 'rank',
};

// The wrong fields after some values of the right form were replaced.
function wrongWith(change: Record<string, unknown>): string[] {
  const result = checkRequest({ ...TYPED, ...change });
  return result.ok ? [] : result.wrong;
}

// The name that goes to the database, or null when the name is refused.
function finishedName(name: string): string | null {
  const result = checkRequest({ ...TYPED, name });
  return result.ok ? result.request.name : null;
}

// --------------------------------------------------------------------------
// Phone
// --------------------------------------------------------------------------

test('phone: every usual spelling becomes the international form', () => {
  const spellings: [string, string][] = [
    ['99123456', '+35799123456'],
    ['22123456', '+35722123456'],
    ['99 12 34 56', '+35799123456'],
    ['99.123.456', '+35799123456'],
    ['99-123-456', '+35799123456'],
    ['99/123456', '+35799123456'],
    ['(99) 123456', '+35799123456'],
    ['[99] 123456', '+35799123456'],
    // Copied from a web page: fixed spaces, a fixed hyphen, a line end.
    ['\u00a099\u00a0123\u2011456\n', '+35799123456'],
    // The hyphen of printed texts, not the one on the keyboard.
    ['99\u2010123456', '+35799123456'],
    ['35799123456', '+35799123456'],
    ['357 99 123456', '+35799123456'],
    ['0035799123456', '+35799123456'],
    ['(00 357) 99-123456', '+35799123456'],
    ['+35799123456', '+35799123456'],
    ['(+357) 99 123 456', '+35799123456'],
    ['+49 1512 3456789', '+4915123456789'],
    ['0049 1512 3456789', '+4915123456789'],
  ];
  for (const [typed, expected] of spellings) {
    assert.equal(normalisePhone(typed), expected, JSON.stringify(typed));
  }
});

test('phone: invisible marks of a copied number do not matter', () => {
  // In front, between all letters and at the end.
  for (const mark of '\u200B\u200E\u200F\u202A\u202B\u202C\u202D\u202E\u2060\u2066\u2067\u2068\u2069\uFEFF') {
    for (const number of ['99123456', '+357 99 123456', '0035799123456', '+357 (0)99 123456']) {
      const copied = `${mark}${[...number].join(mark)}${mark}`;
      assert.equal(normalisePhone(copied), '+35799123456', `${number} with U+${mark.charCodeAt(0).toString(16).toUpperCase()}`);
    }
    assert.equal(normalisePhone(mark), null);
  }
});

test('phone: a zero in brackets directly after the country code is dropped', () => {
  const spellings: [string, string][] = [
    ['+44 (0)20 7946 0958', '+442079460958'],
    ['+44(0)2079460958', '+442079460958'],
    ['+44 (0) 20 7946 0958', '+442079460958'],
    ['+44-(0)-20-7946-0958', '+442079460958'],
    ['0044 (0)20 7946 0958', '+442079460958'],
    ['(+44) (0)20 7946 0958', '+442079460958'],
    ['+(44) (0)20 7946 0958', '+442079460958'],
    ['00(44)(0)20 7946 0958', '+442079460958'],
    ['(00)44 (0)20 7946 0958', '+442079460958'],
    ['((+44)) (0)20 7946 0958', '+442079460958'],
    ['+357 (0)99 123456', '+35799123456'],
    ['+1 (0)202 555 0123', '+12025550123'],
  ];
  for (const [typed, expected] of spellings) {
    assert.equal(normalisePhone(typed), expected, typed);
  }
  // Anywhere else a zero belongs to the number.
  assert.equal(normalisePhone('+44 20 (0)946 0958'), '+442009460958');
  assert.equal(normalisePhone('+44 (01)79 460958'), '+440179460958');
  assert.equal(normalisePhone('+44 020 7946 0958'), '+4402079460958');
  assert.equal(normalisePhone('99 (0)12345'), '+35799012345');
  assert.equal(normalisePhone('(0)99 123456'), null);
});

test('phone: 8 to 15 digits, a number with +357 has exactly 8 more', () => {
  assert.equal(normalisePhone('+1234567'), null);
  assert.equal(normalisePhone('+12345678'), '+12345678');
  assert.equal(normalisePhone('+123456789012345'), '+123456789012345');
  assert.equal(normalisePhone('+1234567890123456'), null);

  assert.equal(normalisePhone('+3579912345'), null);
  assert.equal(normalisePhone('+357991234567'), null);
  assert.equal(normalisePhone('003579912345'), null);
});

test('phone: everything else gives nothing', () => {
  const refused = [
    '',
    '   ',
    '+',
    '00',
    '9912345',
    '991234567',
    // 8 digits, but neither 2 nor 9 in front.
    '12345678',
    '77123456',
    '3579912345',
    '357991234567',
    // A foreign number needs + or 00.
    '4915123456789',
    // No country code starts with 0.
    '+0123456789',
    '000123456789',
    'call me',
    '99123456a',
    '99O23456',
    '99123456 ext. 5',
    '99,123456',
    // Greek number letters, Arabic, Persian and full-width digits.
    'θθαβγδεϛ',
    '٩٩١٢٣٤٥٦',
    '۹۹۱۲۳۴۵۶',
    '９９１２３４５６',
    // A second number behind the first.
    '99123456 99654321',
    '99123456/22654321',
    '99123456, 99654321',
    '+35799123456 99654321',
    '+35799123456 +35799654321',
    '99123456+',
    '++35799123456',
    '9'.repeat(100_000),
    `+${'1'.repeat(100_000)}`,
  ];
  for (const typed of refused) {
    assert.equal(normalisePhone(typed), null, JSON.stringify(typed.slice(0, 40)));
  }
});

// --------------------------------------------------------------------------
// The whole form
// --------------------------------------------------------------------------

test('a right form gives the finished request', () => {
  assert.deepEqual(checkRequest({ ...TYPED, name: '  Μαρία \u00a0 Ελένη ' }), {
    ok: true,
    request: {
      name: 'Μαρία Ελένη',
      phone: '+35799123456',
      district: 'larnaca',
      side: 'drive',
      language: 'el',
      source: 'rank',
    },
  });
});

test('name: 2 to 80 letters, spaces around do not count', () => {
  assert.equal(finishedName(''), null);
  assert.equal(finishedName('   '), null);
  assert.equal(finishedName(' Α '), null);
  assert.equal(finishedName(' Αλ '), 'Αλ');
  assert.equal(finishedName(` ${'α'.repeat(80)} `), 'α'.repeat(80));
  assert.equal(finishedName('α'.repeat(81)), null);
  assert.equal(finishedName('α'.repeat(100_000)), null);
  // JavaScript counts such a letter as two, the database as one.
  assert.equal(finishedName('\u{10330}'), null);
  assert.equal(finishedName('\u{10330}'.repeat(80)), '\u{10330}'.repeat(80));
  assert.equal(finishedName('\u{10330}'.repeat(81)), null);
});

test('name: letters of every alphabet stay as they are', () => {
  for (const name of ['Ανδρέας', 'გიორგი', 'Андрей', 'Çiğdem', "O'Neil-Smith", 'محمد']) {
    assert.equal(finishedName(name), name);
  }
});

test('name: line breaks and other control characters are refused', () => {
  const marks = ['\n', '\r\n', '\t', '\u0000', '\u001b', '\u007f', '\u0085', '\u2028', '\u202e'];
  for (const mark of marks) {
    assert.equal(finishedName(`Μαρία${mark}Ελένη`), null, JSON.stringify(mark));
    assert.equal(finishedName(`Μαρία${mark}`), null, `${JSON.stringify(mark)} at the end`);
  }
});

test('district, side and language: only the values of the lists', () => {
  const lists = {
    district: LICENCE_DISTRICTS,
    side: CALLBACK_SIDES,
    language: CALLBACK_LANGUAGES,
  };
  for (const [field, allowed] of Object.entries(lists)) {
    assert.ok(allowed.length > 0, field);
    for (const value of allowed) {
      assert.deepEqual(wrongWith({ [field]: value }), [], `${field}: ${value}`);
    }
    const refused = [undefined, null, '', 'unknown', ` ${allowed[0]} `, allowed[0].toUpperCase()];
    for (const value of refused) {
      assert.deepEqual(wrongWith({ [field]: value }), [field], `${field}: ${value}`);
    }
  }
});

test('source: a value of the list or nothing', () => {
  for (const value of [...CALLBACK_SOURCES, null]) {
    const result = checkRequest({ ...TYPED, source: value });
    assert.ok(result.ok);
    assert.equal(result.request.source, value);
  }
  for (const empty of [undefined, '']) {
    const result = checkRequest({ ...TYPED, source: empty });
    assert.ok(result.ok);
    assert.equal(result.request.source, null);
  }
  for (const value of ['unknown', ' ', ' rank ', 'RANK']) {
    assert.deepEqual(wrongWith({ source: value }), ['source'], value);
  }
});

test('wrong fields are listed in the order of the form', () => {
  assert.deepEqual(checkRequest({ source: 'unknown' }), {
    ok: false,
    wrong: ['name', 'phone', 'district', 'side', 'language', 'source'],
  });
  assert.deepEqual(wrongWith({ language: '', phone: '1', name: '' }), ['name', 'phone', 'language']);
  // Something that is not a text counts as missing.
  assert.deepEqual(wrongWith({ side: ['drive'], name: 12345 }), ['name', 'side']);
});

// --------------------------------------------------------------------------
// App and database
// --------------------------------------------------------------------------

function migration(): string {
  const file = '../../../../database/proposed/callback_requests.sql';
  return readFileSync(join(__dirname, file), 'utf8');
}

// The conditions of the named checks in the table, in the order of the file.
function tableChecks(): string[] {
  const checks = migration().matchAll(/^ *constraint \w+\s+check \((.+)\),?$/gm);
  return Array.from(checks, (match) => match[1]);
}

function oneOf(column: string, values: readonly string[]): string {
  return `${column} in (${values.map((value) => `'${value}'`).join(', ')})`;
}

test('app and database: same lists, same limits', () => {
  const checks = tableChecks().filter((check) => !check.startsWith('name !~'));
  assert.deepEqual(checks, [
    `char_length(name) between ${CALLBACK_NAME_MIN} and ${CALLBACK_NAME_MAX}`,
    `phone ~ '${CALLBACK_PHONE_REGEX.source}'`,
    oneOf('district', LICENCE_DISTRICTS),
    oneOf('side', CALLBACK_SIDES),
    oneOf('language', CALLBACK_LANGUAGES),
    oneOf('source', CALLBACK_SOURCES),
  ]);
});

test('app and database: the table takes a name exactly when the app sends it like that', () => {
  const refused = tableChecks()
    .filter((check) => check.startsWith('name !~'))
    .map((check) => new RegExp(check.slice("name !~ '".length, -1)));
  assert.ok(refused.length > 0);
  const tableTakes = (name: string) => refused.every((pattern) => !pattern.test(name));

  for (let code = 0; code <= 0xffff; code++) {
    // Half of a character, for example of a cut emoji. A database cannot store it.
    const half = code >= 0xd800 && code <= 0xdfff;
    const letter = String.fromCharCode(code);
    for (const name of [`Α${letter}λ`, `${letter}Αλ`, `Αλ${letter}`, `Α ${letter}λ`]) {
      const sent = finishedName(name);
      const taken = !half && tableTakes(name);
      const same = taken === (sent === name) && (sent === null || tableTakes(sent));
      assert.ok(same, `character ${code.toString(16)} in ${JSON.stringify(name)}`);
    }
  }
});

test('app and database: the function checks the same as the table', () => {
  const checks = Array.from(
    migration().matchAll(/^ *when \((.+)\) is (not true|false) then '(\w+)'$/gm),
    ([, check, refused, field]) => ({ field, refused, check: check.replace(/pg_catalog\.|\bp_/g, '') }),
  );
  assert.deepEqual(checks.map(({ check }) => check), tableChecks());
  for (const { field, refused, check } of checks) {
    assert.match(check, new RegExp(`^(char_length\\()?${field}\\b`));
    // "not true" also refuses a missing value. Only the source may be missing.
    assert.equal(refused, field === 'source' ? 'false' : 'not true', field);
  }
});

// Only the type needs a test: without its schema PostgreSQL may take another
// type of the same name, and nobody would notice. Any other name without its
// schema changes nothing or makes the first call fail.
test('database: the function writes the type of a variable with its schema', () => {
  const variables = migration().split('\ndeclare\n')[1].split('\nbegin\n')[0];
  for (const line of variables.split('\n')) {
    // A comment or a variable.
    assert.match(line, /^ +(--|\w+ pg_catalog\.\w+)/);
  }
});
