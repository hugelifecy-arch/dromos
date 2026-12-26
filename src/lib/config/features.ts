// One switch for each function of the app.
//
// Off means: no menu shows the function, and its addresses, with everything below them, answer "not found".
// The menus ask isOn(), src/middleware.ts asks isSwitchedOff().
//
// To bring a function back, make it work first. Then set `on: true` here and add its addresses to the open
// list in features.test.ts. Its menu entries come back by themselves. More in docs/runbook.md, §9.

export const FEATURES = {
  // Also "Sign Up" and Google on the login page. The sign-in service has a setting of its own: docs/runbook.md, §10.
  registration: { on: false, paths: ['/auth/register'] },
  airportQueue: { on: false, paths: ['/app/airport'] },
  demandMap: { on: false, paths: ['/app/heatmap', '/api/heatmap'] },
  flights: { on: false, paths: ['/app/flights', '/api/flights', '/api/flight-matches'] },
  earnings: { on: false, paths: ['/app/earnings', '/api/tax'] },
  hotels: { on: false, paths: ['/concierge', '/api/concierge', '/admin/tenants', '/api/admin/tenants'] },
  companyAccounts: { on: false, paths: ['/app/corporate'] },
  fleet: { on: false, paths: ['/app/fleet'] },
  handoff: {
    on: false,
    paths: ['/app/handoff', '/app/profile/trusted-drivers', '/api/handoff', '/api/trusted-drivers'],
  },
  paidPlans: {
    on: false,
    paths: ['/pricing', '/app/upgrade', '/admin/subscriptions', '/api/subscription', '/api/payments'],
  },
  // The page of one driver, /app/driver/<id>, is open.
  driverDirectory: { on: false, paths: ['/app/drivers'] },
  // The list of legs, /app/rides, is open.
  jobDetails: { on: false, paths: ['/app/ride'] },
  chat: { on: false, paths: ['/app/messages'] },
  // A part of the chat without an address of its own.
  priceOffers: { on: false, paths: [] },
  noticeSettings: { on: false, paths: ['/app/notifications/preferences'] },
  licenceApproval: { on: false, paths: ['/admin/verifications'] },
  reports: { on: false, paths: ['/admin/reports'] },
  // These two read tables that the product no longer fills.
  oldTrips: { on: false, paths: ['/admin/rides', '/admin/analytics'] },
  // The form on the start page and the list of numbers in the office. Before switching it on, apply
  // database/proposed/callback_requests.sql and fill in the operator data. The steps: docs/runbook.md, §11.
  callbackForm: { on: false, paths: ['/admin/callbacks'] },
} satisfies Record<string, { on: boolean; paths: string[] }>;

export type FeatureKey = keyof typeof FEATURES;

export function isOn(key: FeatureKey): boolean {
  return FEATURES[key].on;
}

/** True for every address of a function that is off, and for every address below it. */
export function isSwitchedOff(pathname: string): boolean {
  let address = pathname;
  try {
    address = decodeURIComponent(pathname);
  } catch {
    // A broken percent sign: compare the address as it came.
  }
  return Object.values(FEATURES).some(
    ({ on, paths }) => !on && paths.some((path) => `${address}/`.startsWith(`${path}/`)),
  );
}
