// DROMOS, 25 tests for the time function. Belongs to 16-TESTING-PLAN.md, chapter 6 and test T1 (finding DB-14).
// State on 24 December 2026: run in a local copy, 25 of 25 pass on computers set to Cyprus, London, UTC and Dubai. NOT part of the product yet.
// Run it: TZ=Asia/Dubai npx tsx --test 16-cyprus-time.test.ts      Repeat with Europe/Nicosia, Europe/London and UTC.
import test from 'node:test';
import assert from 'node:assert/strict';
import { cyprusTime, wallTime, addDays } from './16-cyprus-time';

// 1 to 19: a time on a Cyprus clock must become this exact moment, and the way back must give the same time.
const ok: [date: string, time: string, exact: string][] = [
  ['2027-03-28', '00:30', '2027-03-27T22:30:00.000Z'], // the night in which one hour is missing
  ['2027-03-28', '01:00', '2027-03-27T23:00:00.000Z'],
  ['2027-03-28', '01:30', '2027-03-27T23:30:00.000Z'],
  ['2027-03-28', '02:00', '2027-03-28T00:00:00.000Z'],
  ['2027-03-28', '02:30', '2027-03-28T00:30:00.000Z'],
  ['2027-03-28', '04:30', '2027-03-28T01:30:00.000Z'],
  ['2027-03-28', '18:30', '2027-03-28T15:30:00.000Z'],
  ['2027-03-28', '23:45', '2027-03-28T20:45:00.000Z'],
  ['2027-10-31', '00:30', '2027-10-30T21:30:00.000Z'], // the night in which one hour comes twice
  ['2027-10-31', '01:00', '2027-10-30T22:00:00.000Z'],
  ['2027-10-31', '01:30', '2027-10-30T22:30:00.000Z'],
  ['2027-10-31', '02:00', '2027-10-30T23:00:00.000Z'],
  ['2027-10-31', '02:30', '2027-10-30T23:30:00.000Z'],
  ['2027-10-31', '04:30', '2027-10-31T02:30:00.000Z'],
  ['2027-10-31', '18:30', '2027-10-31T16:30:00.000Z'],
  ['2027-10-31', '23:45', '2027-10-31T21:45:00.000Z'],
  ['2027-06-20', '09:00', '2027-06-20T06:00:00.000Z'], // a normal summer day, New Year, a leap day
  ['2027-01-01', '00:30', '2026-12-31T22:30:00.000Z'],
  ['2028-02-29', '12:00', '2028-02-29T10:00:00.000Z'],
];
for (const [date, time, exact] of ok) {
  test(`${date} ${time}`, () => {
    const r = cyprusTime(date, time);
    assert.equal(r.kind, 'ok');
    if (r.kind !== 'ok') return;
    assert.equal(r.instant.toISOString(), exact);
    assert.equal(wallTime(r.instant), `${date}T${time}`);
  });
}

// 20 to 22
for (const time of ['03:00', '03:30', '03:59']) {
  test(`28 March 2027 ${time} does not exist`, () => assert.equal(cyprusTime('2027-03-28', time).kind, 'missing'));
}

// 23
test('31 October 2027 03:30 exists twice', () => {
  const r = cyprusTime('2027-10-31', '03:30');
  assert.equal(r.kind, 'twice');
  if (r.kind !== 'twice') return;
  assert.equal(r.first.toISOString(), '2027-10-31T00:30:00.000Z');
  assert.equal(r.second.toISOString(), '2027-10-31T01:30:00.000Z');
});

// 24
test('"tomorrow 18:30", written on the evening before a clock change, stays 18:30', () => {
  for (const [today, exact] of [['2027-03-27', '2027-03-28T15:30:00.000Z'], ['2027-10-30', '2027-10-31T16:30:00.000Z']]) {
    const r = cyprusTime(addDays(today, 1), '18:30');
    assert.equal(r.kind === 'ok' && r.instant.toISOString(), exact);
  }
});

// 25
test('every hour of 2027: from the exact moment to the clock and back', () => {
  let twice = 0;
  for (let t = Date.parse('2026-12-31T22:00:00Z'); t < Date.parse('2027-12-31T22:00:00Z'); t += 3_600_000) {
    const wall = wallTime(new Date(t));
    const r = cyprusTime(wall.slice(0, 10), wall.slice(11));
    if (r.kind === 'twice') {
      twice += 1;
      assert.ok([r.first.getTime(), r.second.getTime()].includes(t));
    } else {
      assert.ok(r.kind === 'ok' && r.instant.getTime() === t);
    }
  }
  assert.equal(twice, 2);
});
