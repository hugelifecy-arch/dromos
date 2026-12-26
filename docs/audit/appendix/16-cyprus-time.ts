// DROMOS, one function for every time in the product. Belongs to 16-TESTING-PLAN.md, chapter 6 (finding DB-14).
// What it does: turns the time on a clock in Cyprus into the exact moment, and back. It tells the caller when a time does not exist
// (last Sunday of March, 03:00 to 03:59) or exists twice (last Sunday of October, 03:00 to 03:59). Then the app asks the driver.
// State on 24 December 2026: tested in a local copy with 16-cyprus-time.test.ts, 25 of 25 in four time zones. NOT part of the product yet.
// Suggested place: src/lib/cyprus-time.ts. It needs no package.
const zone = 'Europe/Nicosia';
const parts = new Intl.DateTimeFormat('en-CA', {
  timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
});

/** Exact moment -> date and time on a clock in Cyprus, for example "2027-06-20T09:00". */
export function wallTime(instant: Date): string {
  const p = Object.fromEntries(parts.formatToParts(instant).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

export type CyprusTime = { kind: 'ok'; instant: Date } | { kind: 'missing' } | { kind: 'twice'; first: Date; second: Date };

/** Date and time on a clock in Cyprus -> exact moment. Cyprus is 3 hours ahead of UTC in summer and 2 hours in winter: try both. */
export function cyprusTime(date: string, time: string): CyprusTime {
  const wanted = `${date}T${time}`;
  const asUtc = Date.parse(`${wanted}:00Z`);
  if (Number.isNaN(asUtc)) throw new Error(`not a date and time: ${wanted}`);
  const hits = [3, 2].map((h) => new Date(asUtc - h * 3_600_000)).filter((d) => wallTime(d) === wanted);
  if (hits.length === 0) return { kind: 'missing' };
  return hits.length === 1 ? { kind: 'ok', instant: hits[0] } : { kind: 'twice', first: hits[0], second: hits[1] };
}

/** Next calendar day, right also on the days with 23 or 25 hours. Use it for "tomorrow", never "24 hours later". */
export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
