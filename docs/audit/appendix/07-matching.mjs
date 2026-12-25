// DROMOS, MATCHING: which open jobs fit the way home of a driver. Belongs to 07-BACKEND-AUDIT.md, chapter 9.
// What it is: a reference version of the rules and the formula. No dependencies, no network, no real data.
// State: tested only on a developer machine with invented data, on 24 December 2026. It is NOT part of the product yet.
// Test: put this file and 07-matching-cases.mjs into one folder and run: node 07-matching-cases.mjs
// Every value marked ASSUMPTION is a starting value. The founder and the drivers must correct it before the first real alert.
// The final version works with date and time. This one only knows the clock.

// ---------- 1. Starting values ----------
export const A = {
  // Road distances in km between zones, from the placeholder table of the project. Paphos to Famagusta is missing there: 175 = 135 + 40 (ASSUMPTION).
  km: {
    'larnaca|limassol': 70, 'larnaca|paphos': 135, 'larnaca|nicosia': 50, 'famagusta|larnaca': 40, 'limassol|paphos': 65,
    'nicosia|paphos': 145, 'limassol|nicosia': 85, 'famagusta|limassol': 120, 'famagusta|nicosia': 90, 'famagusta|paphos': 175,
  },
  zone: { LCA: 'larnaca', PFO: 'paphos', Larnaca: 'larnaca', Limassol: 'limassol', Paphos: 'paphos', Nicosia: 'nicosia', 'Ayia Napa': 'famagusta' },

  // Fixed airport fares in euros, see 10-COMPLIANCE.md: [1 to 4 passengers by day, by night, 5 to 6 passengers by day, by night].
  // Night is 20:30 to 06:00. Larnaca Airport to Paphos: 105 and 125 come from two private guides, the official list was not seen.
  // 135 and 160 for five to six passengers are taken over from the opposite direction (ASSUMPTION).
  // Still missing here: Larnaca Airport to Ayia Napa (50 and 60), to Protaras (55 and 65) and to Larnaca town (15 and 20), Paphos Airport to Nicosia (115 by day).
  // All fares: 03-COMPETITOR-ANALYSIS.md, chapter 2.4. Without them the function falls back to the meter, which is wrong for these trips.
  fixedFare: {
    'LCA|paphos': [105, 125, 135, 160], 'LCA|limassol': [55, 65, 70, 85], 'LCA|nicosia': [50, 55, 60, 70],
    'PFO|larnaca': [105, 125, 135, 160], 'PFO|limassol': [60, 70, 80, 90],
  },
  meter: { day: { start: 3.80, km: 0.95 }, night: { start: 4.80, km: 1.10 } },

  // Base area: 'strict' until the lawyer has answered question L1. Same words as in the table platform_rules (07-target-model.sql).
  // strict: the trip starts in the base area of the taxi, or it starts at an airport and ends in this base area.
  baseArea: 'strict',        // 'strict' | 'start_or_end' | 'off'

  sameZoneKm: 12,            // ASSUMPTION: a trip inside one zone, for example airport to town
  townAccessKm: 8,           // ASSUMPTION: leaving the motorway, dropping off and coming back
  motorwayKmh: 85,           // ASSUMPTION: average speed between zones on a winter day
  fixedMin: 8,               // ASSUMPTION: getting out of and into town, per drive
  boardingMin: 5, dropMin: 5, // ASSUMPTION: loading and unloading
  readyAfterDropMin: 15,     // ASSUMPTION: from dropping a passenger at the airport until ready for the next one
  safetyMin: 15,             // ASSUMPTION: minimum air between two jobs
  fuelPrice: { diesel: 1.847, petrol: 1.75, electric: 0.27 }, // diesel: price tracker, 17 December 2026 (Reported). Petrol and electricity: ASSUMPTION
  use100: { sedan: 6.2, van: 8.0, electric: 20 },             // litres or kWh per 100 km, ASSUMPTION
  wearPerKm: { sedan: 0.08, van: 0.10, electric: 0.08 },      // tyres, service, value loss in euros per km, ASSUMPTION
  hourValue: 10,             // ASSUMPTION: what one hour of the driver's time is worth to them, in euros. The driver can change it
  newGiverTrust: 0.7,        // a colleague without history starts in the middle, never at zero
  weights: { money: 50, time: 15, route: 15, trust: 15, certainty: 5 }, // together 100
  pushScore: 45, pushGain: 15, // a phone alert only when both limits are reached
  pushMinTrust: 0.4,         // below this no phone alert, the job is only in the list
  tolerance: 1.5,            // up to 1.5 times the driver's own limit a job is still listed, marked "over your limit", without a phone alert
};

// ---------- 2. Small helpers ----------
export const min = (clock) => { const [h, m] = clock.split(':').map(Number); return h * 60 + m; };
export const hhmm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(Math.round(m % 60)).padStart(2, '0')}`;
export const nextDay = (t, base) => (t < base - 720 ? t + 1440 : t); // 00:30 after 23:30 is one hour later, not 23 hours earlier
export const km = (a, b) => {
  if (a === b) return 0;
  const za = A.zone[a], zb = A.zone[b];
  return za === zb ? A.sameZoneKm : A.km[[za, zb].sort().join('|')];
};
export const drive = (d) => (d === 0 ? 0 : Math.round((d / A.motorwayKmh) * 60 + A.fixedMin));
export const fuelPerKm = (v) => (v.fuel === 'electric' ? A.use100.electric * A.fuelPrice.electric : A.use100[v.type] * A.fuelPrice[v.fuel]) / 100;
export const costPerKm = (v) => fuelPerKm(v) + A.wearPerKm[v.fuel === 'electric' ? 'electric' : v.type];
export const night = (m) => { const t = ((m % 1440) + 1440) % 1440; return t >= min('20:30') || t < min('06:00'); };

// ---------- 3. Money: two separate blocks ----------
// Block 1, what the passenger pays: looked up, or typed in as agreed. The app never suggests a discount.
// Block 2, the amount between the two drivers: free. It is never part of the passenger's fare.
export function officialFare(from, to, at, passengers = 2) {
  const airport = ['LCA', 'PFO'].includes(from) ? [from, to] : ['LCA', 'PFO'].includes(to) ? [to, from] : null;
  const fixed = airport && A.fixedFare[`${airport[0]}|${A.zone[airport[1]]}`];
  if (fixed) return { eur: fixed[(passengers > 4 ? 2 : 0) + (night(at) ? 1 : 0)], exact: true };
  const t = A.meter[night(at) ? 'night' : 'day'];
  return { eur: t.start + t.km * km(from, to), exact: false }; // meter: only an estimate, waiting time comes on top
}
// What stays with the driver who drives, before fuel.
export function driverKeeps(j) {
  const f = j.fare || { kind: 'already_paid', collectedBy: 'job_giver' }, b = j.between || { eur: 0 };
  let fare = 0, exact = true;
  if (f.collectedBy === 'driver') {
    if (f.eur !== undefined) fare = f.eur;
    else { const o = officialFare(j.from, j.to, min(j.pickup) + (j.flightDelayMin || 0), j.passengers); fare = o.eur; exact = o.exact; }
  }
  return { eur: fare + (b.payer === 'job_giver' ? b.eur : -b.eur), exact };
}
export const inBaseArea = (d, j) => {
  if (A.baseArea === 'off') return true;
  const from = A.zone[j.from], to = A.zone[j.to];
  if (A.baseArea === 'start_or_end') return [from, to].includes(d.base);
  return from === d.base || (['LCA', 'PFO'].includes(j.from) && to === d.base);
};

// ---------- 4. One driver, one job ----------
// d = the way home of the driver, j = the job. The answer is { ok: false, reason } or the full calculation.
export function evaluate(d, j) {
  const no = (reason) => ({ ok: false, reason });
  // Hard rules: one "no" is enough. Points cannot repair it.
  if (j.status !== 'published') return no('job is no longer open');
  if (j.giver === d.id) return no('own job');
  if (!d.licenceApproved) return no('licence not approved');
  if (d.documentsValidUntil < d.date) return no('a document has expired');
  if (d.suspended) return no('driver is suspended');
  if ((d.blocked || []).includes(j.giver) || (j.blocked || []).includes(d.id)) return no('one side has blocked the other');
  if (j.passengers > d.vehicle.seats) return no(`needs ${j.passengers} seats, car has ${d.vehicle.seats}`);
  if ((j.largeBags || 0) > d.vehicle.largeBags) return no(`needs room for ${j.largeBags} large bags, car takes ${d.vehicle.largeBags}`);
  if (j.vehicleType && j.vehicleType !== d.vehicle.type) return no(`giver asks for a ${j.vehicleType}`);
  if (j.accessible && !d.vehicle.accessible) return no('needs a car for a wheelchair');
  if (!inBaseArea(d, j)) return no(`outside the base area of this taxi (${d.base})`);
  const keeps = driverKeeps(j), price = keeps.eur;
  if (price < (d.prefs.minPrice || 0)) return no(`the driver keeps ${price.toFixed(0)}, less than their own minimum of ${d.prefs.minPrice || 0}`);

  const ready = min(d.freeAt) + (d.freeAfterDrop === false ? 0 : A.readyAfterDropMin);
  const toPickKm = km(d.from, j.from), loadedKm = km(j.from, j.to), homeKm = km(j.to, d.to), directKm = km(d.from, d.to);
  if ([toPickKm, loadedKm, homeKm, directKm].some((x) => x === undefined)) return no('distance unknown, ask the driver');
  const atPick = ready + drive(toPickKm);
  const pick = nextDay(min(j.pickup), min(d.freeAt)) + (j.flightDelayMin || 0);
  if (atPick > pick + (j.flexMin || 0)) return no(`cannot be there in time (earliest ${hhmm(atPick)}, pick-up ${hhmm(pick)})`);
  const start = Math.max(atPick, pick), waitMin = start - atPick, over = [];
  if (waitMin > d.prefs.maxWaitMin * A.tolerance) return no(`waiting ${waitMin} min is far more than the driver's limit of ${d.prefs.maxWaitMin}`);
  if (waitMin > d.prefs.maxWaitMin) over.push(`waiting ${waitMin} min, your limit is ${d.prefs.maxWaitMin}`);
  const dropAt = start + A.boardingMin + drive(loadedKm) + A.dropMin;
  const townKm = j.to === d.to ? 0 : A.townAccessKm;
  const homeAt = dropAt + drive(homeKm) + (homeKm > 0 ? Math.round((townKm / 50) * 60) : 0);
  const emptyKm = toPickKm + homeKm + townKm;
  const extraKm = Math.max(0, emptyKm + loadedKm - directKm);
  if (extraKm > d.prefs.maxDetourKm * A.tolerance) return no(`${Math.round(extraKm)} km more than the direct way, far over the limit of ${d.prefs.maxDetourKm}`);
  if (extraKm > d.prefs.maxDetourKm) over.push(`${Math.round(extraKm)} km more, your limit is ${d.prefs.maxDetourKm}`);
  for (const b of d.confirmed || []) { // agreed jobs of the driver: from, start, end
    const bs = nextDay(min(b.start), min(d.freeAt)), be = nextDay(min(b.end), bs), go = drive(km(j.to, b.from));
    if (start < be + A.safetyMin && bs < dropAt + go + A.safetyMin) return no(`clashes with the confirmed job at ${b.start} in ${b.from}`);
  }

  // Money: always compared with driving home empty.
  const directHome = min(d.freeAt) + drive(directKm);
  const extraMin = Math.max(0, homeAt - directHome);
  const gain = price - extraKm * costPerKm(d.vehicle) - (extraMin / 60) * (d.prefs.hourValue ?? A.hourValue);
  const emptyAvoided = Math.max(0, directKm - emptyKm);

  // Points, only to sort what is possible.
  const clamp = (x) => Math.max(0, Math.min(1, x)), W = A.weights, trust = j.giverTrust ?? A.newGiverTrust;
  const parts = {
    money: W.money * clamp(gain / officialFare(d.from, d.to, min(d.freeAt)).eur), // 1.0 = as good as a full official fare all the way home
    time: W.time * clamp(1 - extraMin / d.prefs.maxExtraMin),
    route: W.route * clamp(emptyAvoided / directKm), // share of the way home that is paid
    trust: W.trust * clamp(trust),
    certainty: W.certainty * ({ landed: 1, fixed: 1, scheduled: 0.7, estimated: 0.4 }[j.certainty || 'fixed']),
  };
  const score = Object.values(parts).reduce((a, b) => a + b, 0);
  return {
    ok: true, score, parts, gain, price, priceExact: keeps.exact, extraKm, extraMin, waitMin, pickAt: start, dropAt, homeAt, emptyAvoided,
    fuelCovered: emptyAvoided * fuelPerKm(d.vehicle), over,
    push: over.length === 0 && score >= A.pushScore && gain >= A.pushGain && trust >= A.pushMinTrust,
  };
}

// All jobs for one driver: possible and useful ones sorted, the others with the reason.
export function rank(d, jobs) {
  const all = jobs.map((j) => ({ job: j, r: evaluate(d, j) }));
  const useful = (x) => x.r.ok && x.r.gain > 0;
  return {
    shown: all.filter(useful).sort((a, b) => (a.r.over.length > 0) - (b.r.over.length > 0) || b.r.score - a.r.score),
    hidden: all.filter((x) => !useful(x)),
  };
}

// The sentence under a job. It says money first, then time, then km, then every limit that is exceeded.
export function explain(d, x) {
  const { r, job: j } = x;
  const bits = [`${r.gain.toFixed(0)} euro more in your pocket than driving home empty`];
  bits.push(r.extraMin === 0 ? 'no later at home' : `home ${r.extraMin} min later (${hhmm(r.homeAt)})`);
  bits.push(r.extraKm > 0 ? `${Math.round(r.extraKm)} km more` : 'no extra km');
  if (r.waitMin >= 10) bits.push(`${r.waitMin} min waiting`);
  if (r.over.length) bits.push('OVER YOUR LIMIT: ' + r.over.join(' and '));
  return `${j.from} to ${j.to} ${hhmm(r.pickAt)}, you keep ${r.priceExact ? '' : 'about '}${r.price.toFixed(0)} euro: ` + bits.join(', ') + '.';
}

// Two jobs in a row (much later, BE-43): the second is judged from where and when the first ends, both against "driving home empty".
export function chains(d, jobs) {
  const out = [];
  for (const a of jobs) {
    const ra = evaluate({ ...d, prefs: { ...d.prefs, maxExtraMin: 600, maxWaitMin: 240 } }, a);
    if (!ra.ok) continue;
    for (const b of jobs) {
      if (a === b) continue;
      const rb = evaluate({ ...d, from: a.to, freeAt: hhmm(ra.dropAt), freeAfterDrop: false }, b);
      if (!rb.ok) continue;
      const homeAt = rb.homeAt + 1440 * Math.floor(ra.dropAt / 1440), directKm = km(d.from, d.to);
      const total = km(d.from, a.from) + km(a.from, a.to) + km(a.to, b.from) + km(b.from, b.to) + km(b.to, d.to);
      const extraKm = Math.max(0, total - directKm), extraMin = Math.max(0, homeAt - min(d.freeAt) - drive(directKm));
      const price = driverKeeps(a).eur + driverKeeps(b).eur;
      out.push({ a, b, price, extraKm, extraMin, homeAt, gain: price - extraKm * costPerKm(d.vehicle) - (extraMin / 60) * (d.prefs.hourValue ?? A.hourValue) });
    }
  }
  return out.sort((x, y) => y.gain - x.gain);
}
