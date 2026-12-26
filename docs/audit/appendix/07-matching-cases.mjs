// DROMOS, MATCHING: 17 numbered test cases and one check of the assumptions. Belongs to 07-BACKEND-AUDIT.md, sections 9.5 and 9.6.
// Run: node 07-matching-cases.mjs   (needs 07-matching.mjs in the same folder, prints every calculation and compares it with the expected values)
// Invented drivers and jobs. In every job the passenger pays the official fare to the driver, and the driver passes an agreed amount
// to the colleague who had the customer, or the job giver has the money and pays the driver.
import { A, rank, chains, explain, evaluate, hhmm, costPerKm, fuelPerKm, km, drive } from './07-matching.mjs';

const sedan = { type: 'sedan', fuel: 'diesel', seats: 4, largeBags: 3 }, van = { type: 'van', fuel: 'diesel', seats: 6, largeBags: 6 };
const ev = { type: 'sedan', fuel: 'electric', seats: 4, largeBags: 3 };
const driver = ({ prefs = {}, ...o } = {}) => ({
  id: 'driver-1', date: '2027-02-10', from: 'LCA', to: 'Paphos', freeAt: '14:00', licenceApproved: true, documentsValidUntil: '2027-12-31',
  suspended: false, vehicle: sedan, base: 'paphos', confirmed: [], ...o, prefs: { maxDetourKm: 25, maxWaitMin: 90, maxExtraMin: 120, minPrice: 0, ...prefs },
});
const job = (name, o) => ({ name, status: 'published', giver: 'giver-' + name, passengers: 2, largeBags: 2, giverTrust: 0.9, certainty: 'fixed', ...o });
const FIX = { kind: 'airport_fixed', collectedBy: 'driver' };
const gives = (eur) => ({ eur, payer: 'driver' });
const gets = (eur) => ({ fare: { kind: 'already_paid', collectedBy: 'job_giver' }, between: { eur, payer: 'job_giver' } });
const LIM = (o = {}) => job('A', { from: 'LCA', to: 'Limassol', pickup: '14:30', fare: FIX, between: gives(10), ...o });
const PAF = (o = {}) => job('B', { from: 'LCA', to: 'Paphos', pickup: '15:00', fare: FIX, between: gives(20), ...o });
const E = () => job('E', { from: 'Limassol', to: 'PFO', pickup: '16:00', fare: FIX, between: gives(15) });

// expected = what must be shown, best first, as "name gain" or "name gain alert"; everything else must be hidden
let good = 0, wrong = 0;
const compare = (title, got, want) => { const ok = got === want; ok ? good++ : wrong++; console.log(`   ${ok ? 'as expected' : `WRONG, expected ${want}`}: ${got}`); };
const show = (title, d, jobs, expected) => {
  const { shown, hidden } = rank(d, jobs);
  console.log(`\n### ${title}`);
  for (const x of shown) {
    const r = x.r, p = r.parts;
    console.log(`${x.job.name}: ${x.job.from} > ${x.job.to} ${hhmm(r.pickAt)} | keeps ${r.price.toFixed(2)} | gain ${r.gain.toFixed(2)} | extra ${r.extraKm.toFixed(0)} km, ${r.extraMin} min | home ${hhmm(r.homeAt)} | empty km avoided ${r.emptyAvoided}, fuel covered ${r.fuelCovered.toFixed(2)}`);
    console.log(`   points ${r.score.toFixed(1)} = money ${p.money.toFixed(1)} + time ${p.time.toFixed(1)} + route ${p.route.toFixed(1)} + trust ${p.trust.toFixed(1)} + certainty ${p.certainty.toFixed(1)}. Says: ${explain(d, x)}`);
  }
  for (const x of hidden) console.log(`${x.job.name}: not shown, ${x.r.ok ? `it would cost more than it brings (${x.r.gain.toFixed(2)})` : x.r.reason}`);
  compare(title, shown.map((x) => `${x.job.name} ${x.r.gain.toFixed(2)}${x.r.push ? ' alert' : ''}`).join(', ') || 'nothing', expected);
  return shown;
};

console.log(`Cost per km in euros: diesel sedan ${costPerKm(sedan).toFixed(3)} (fuel ${fuelPerKm(sedan).toFixed(3)}), diesel van ${costPerKm(van).toFixed(3)}, electric ${costPerKm(ev).toFixed(3)}`);
console.log(`Drives: LCA to Paphos ${km('LCA', 'Paphos')} km ${drive(135)} min, LCA to Limassol 70 km ${drive(70)} min, Limassol to Paphos 65 km ${drive(65)} min. Home without a job: ${hhmm(14 * 60 + drive(135))}`);
console.log('Cases 1 to 13 and 15 to 17 run without the base area rule, as the example of the brief describes it. Case 14 has the rule.');
A.baseArea = 'off';

show('Case 1, the example of the brief: free at Larnaca Airport 14:00, home is Paphos', driver(), [LIM(), PAF()], 'B 73.33 alert, A 33.78 alert');
show('Case 2, the flight behind job B is 90 minutes late', driver(), [LIM(), PAF({ flightDelayMin: 90, certainty: 'scheduled' })], 'A 33.78 alert, B 58.33');
show('Case 3, the driver must be home early: at most 30 minutes waiting', driver({ prefs: { maxWaitMin: 30 } }), [LIM(), PAF()], 'A 33.78 alert, B 73.33');
show('Case 4, an agreed job in Paphos at 17:00', driver({ confirmed: [{ from: 'Paphos', start: '17:00', end: '17:30' }] }), [LIM(), PAF()], 'A 33.78 alert');
show('Case 5, six passengers, the driver has a sedan', driver(), [PAF({ passengers: 6, largeBags: 5 })], 'nothing');
show('Case 5b, the same job, the driver has a van', driver({ vehicle: van }), [PAF({ passengers: 6, largeBags: 5 })], 'B 103.33 alert');
{
  const wrongWay = [job('C', { from: 'LCA', to: 'Nicosia', pickup: '14:30', fare: FIX, between: gives(10) }), job('D', { from: 'LCA', to: 'Ayia Napa', pickup: '14:30', ...gets(45) })];
  show('Case 6, tempting jobs in the wrong direction', driver(), wrongWay, 'nothing');
  show('Case 6b, the same jobs, the driver accepts 100 km more', driver({ prefs: { maxDetourKm: 100, maxExtraMin: 240 } }), wrongWay, 'C 10.11, D 8.72');
}
show('Case 7, the same trip from three colleagues: reliable, new, unreliable', driver(), [PAF({ name: 'reliable', giverTrust: 0.95 }), PAF({ name: 'new', giverTrust: undefined }), PAF({ name: 'unreliable', giverTrust: 0.3 })], 'reliable 73.33 alert, new 73.33 alert, unreliable 73.33');
show('Case 8, a document has expired', driver({ documentsValidUntil: '2027-02-01' }), [PAF()], 'nothing');
show('Case 8b, the licence is not approved', driver({ licenceApproved: false }), [PAF()], 'nothing');
show('Case 9, own minimum of 40 euros, the job giver wants to keep 75 of 105. And a job that is already taken', driver({ prefs: { minPrice: 40 } }), [PAF({ name: 'cheap', between: gives(75) }), PAF({ name: 'taken', status: 'reserved' })], 'nothing');
show('Case 10, a pick-up on the way: Limassol to Paphos Airport at 16:00', driver(), [E(), LIM(), PAF()], 'B 73.33 alert, A 33.78 alert, E 23.28');
show('Case 11, electric car, one hour is worth 25 euros to the driver', driver({ vehicle: ev, prefs: { hourValue: 25 } }), [LIM(), PAF()], 'B 55.83 alert, A 19.76');
show('Case 12, the other direction: free at Paphos Airport 09:00, home is Larnaca', driver({ base: 'larnaca', from: 'PFO', to: 'Larnaca', freeAt: '09:00' }),
  [job('F', { from: 'Paphos', to: 'LCA', pickup: '09:45', fare: FIX, between: gives(25), largeBags: 3 }), job('G', { from: 'PFO', to: 'Limassol', pickup: '09:30', fare: FIX, between: gives(20) })], 'G 28.78 alert, F 60.28');
{
  console.log('\n### Case 13, two jobs in a row (much later)');
  const best = chains(driver(), [LIM(), PAF(), job('H', { from: 'Limassol', to: 'Paphos', pickup: '16:00', ...gets(42) })])[0];
  compare('Case 13', `${best.a.name}+${best.b.name} keeps ${best.price.toFixed(2)}, gain ${best.gain.toFixed(2)}, home ${hhmm(best.homeAt)}. B alone: gain ${evaluate(driver(), PAF()).gain.toFixed(2)}`, 'A+H keeps 87.00, gain 73.50, home 17:04. B alone: gain 73.33');
}
A.baseArea = 'strict';
show('Case 14, base area strict, taxi of Paphos', driver(), [LIM(), PAF(), E()], 'B 73.33 alert');
show('Case 14b, base area strict, taxi of Limassol, also free at Larnaca Airport at 14:00', driver({ id: 'driver-2', base: 'limassol', to: 'Limassol' }), [LIM(), PAF()], 'A 38.33 alert');
A.baseArea = 'start_or_end';
show('Case 14c, softer rule, only after a yes to question L1 (b): one end of the trip in the base area is enough', driver(), [LIM(), PAF(), E()], 'B 73.33 alert, E 23.28');
A.baseArea = 'off';
show('Case 15, at night: free at 22:00, pick-ups 22:30 and 23:00, night fares 65 and 125', driver({ freeAt: '22:00' }), [LIM({ pickup: '22:30' }), PAF({ pickup: '23:00' })], 'B 93.33 alert, A 43.78 alert');
show('Case 16, fare by the meter, only an estimate: free in Limassol 10:00, home is Nicosia', driver({ base: 'nicosia', from: 'Limassol', to: 'Nicosia', freeAt: '10:00' }), [job('M', { from: 'Limassol', to: 'Nicosia', pickup: '10:30', fare: { kind: 'meter', collectedBy: 'driver' }, between: { eur: 0 } })], 'M 77.88 alert');
show('Case 17, after midnight: free at 23:30, pick-ups at 00:15 and 00:30', driver({ freeAt: '23:30' }), [LIM({ pickup: '00:15' }), PAF({ pickup: '00:30' })], 'B 93.33 alert, A 41.28 alert');
show('Case 17b, the same night, an agreed job in Paphos at 02:30', driver({ freeAt: '23:30', confirmed: [{ from: 'Paphos', start: '02:30', end: '03:00' }] }), [LIM({ pickup: '00:15' }), PAF({ pickup: '00:30' })], 'nothing');

// Does the example of the brief change when the assumptions are wrong?
{
  console.log('\n### The example with 240 other sets of assumptions');
  const keep = { v: A.motorwayKmh, f: A.fuelPrice.diesel, w: A.wearPerKm.sedan };
  let n = 0, points = 0, money = 0, lo = Infinity, hi = -Infinity;
  for (const hourValue of [5, 10, 15, 20, 30]) for (const f of [1.3, 1.6, 1.847, 2.2]) for (const w of [0.05, 0.08, 0.15, 0.2]) for (const v of [70, 85, 100]) {
    A.fuelPrice.diesel = f; A.wearPerKm.sedan = w; A.motorwayKmh = v;
    const a = evaluate(driver({ prefs: { hourValue } }), LIM()), b = evaluate(driver({ prefs: { hourValue } }), PAF());
    if (!a.ok || !b.ok) continue;
    n++; if (b.score > a.score) points++; if (b.gain > a.gain) money++;
    lo = Math.min(lo, b.gain - a.gain); hi = Math.max(hi, b.gain - a.gain);
  }
  A.motorwayKmh = keep.v; A.fuelPrice.diesel = keep.f; A.wearPerKm.sedan = keep.w;
  compare('variations', `${n} sets, B has more points in ${points}, brings more money in ${money}, its lead is ${lo.toFixed(2)} to ${hi.toFixed(2)} euros`, '240 sets, B has more points in 240, brings more money in 240, its lead is 35.04 to 41.69 euros');
}
// Is it cheap enough to run for every new job?
{
  const zones = Object.keys(A.zone); let s = 7;
  const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647), place = () => zones[Math.floor(rnd() * zones.length)], clock = () => hhmm(Math.floor(rnd() * 1300));
  const drivers = Array.from({ length: 1000 }, (_, i) => driver({ id: 'd' + i, from: place(), to: place(), freeAt: clock() }));
  const jobs = Array.from({ length: 300 }, (_, i) => job('j' + i, { from: place(), to: place(), pickup: clock(), ...gets(30 + Math.round(rnd() * 60)) }));
  const t0 = performance.now(); for (const d of drivers) for (const j of jobs) evaluate(d, j);
  console.log(`\nSpeed: one new job against 1,000 drivers in ${((performance.now() - t0) / 300).toFixed(2)} ms on one processor core`);
}
console.log(`\n${good} checks as expected, ${wrong} wrong`);
process.exitCode = wrong ? 1 : 0;
