// DROMOS, FOUR SMALL HELPERS for the server code. Belongs to 07-BACKEND-AUDIT.md, chapters 4 and 6.
// What it is: examples a developer can copy to src/server/. writeOne and readList end the silent failures (chapter 4),
// answer gives every error the same form (6.6), callOutside puts a time limit on outside services (6.11).
// State: type check passed and every branch was run once with invented data, on 24 December 2026. It is NOT part of the product yet.

// ---------- 1. Writing: exactly one row must come back ----------
export class Failed extends Error {
  constructor(public code: string, public field: string | null = null) { super(code); }
}
type Result<T> = PromiseLike<{ data: T[] | null; error: { code?: string; message?: string } | null }>;

/** For every insert, update and delete. An access rule that refuses a change reports no error, it only changes 0 rows. So the rows are counted. */
export async function writeOne<T>(query: Result<T>): Promise<T> {
  const { data, error } = await query;
  if (error) throw new Failed(codeOf(error));
  if (!data || data.length !== 1) throw new Failed('nothing_changed');
  return data[0];
}
// use: await writeOne(supabase.from('vehicles').update({ colour }).eq('id', id).select('id'));
// Without .select('id') the database does not say how many rows were changed. A rule in the code check forbids writing without this helper.
// A database function answers with one row: won or done (yes or no) and a reason. So look at that row too:
// const row = await writeOne(supabase.rpc('accept_listing', { p_listing_id: listingId, p_request_id: requestId })); if (!row.won) throw new Failed(row.reason);

// ---------- 2. Reading: three different answers for the screen, never "nothing found" when the request failed ----------
export type List<T> = { state: 'ok'; rows: T[] } | { state: 'empty' } | { state: 'failed'; code: string };
export async function readList<T>(query: Result<T>): Promise<List<T>> {
  const { data, error } = await query;
  if (error || !data) return { state: 'failed', code: error ? codeOf(error) : 'try_again' };
  return data.length ? { state: 'ok', rows: data } : { state: 'empty' };
}

// ---------- 3. One form for all errors ----------
// All codes of the database functions in 07-target-model.sql and the four codes of the server (duplicate_listing, place_unknown, too_many_requests, try_again).
// The app turns a code into a sentence in the language of the driver. The people part of the security work brings a few more codes, add them here.
export const STATUS: Record<string, number> = {
  not_signed_in: 401,
  licence_not_approved: 403, document_missing_or_expired: 403, vehicle_papers_missing_or_expired: 403, account_suspended: 403, outside_base_area: 403,
  not_a_member_of_this_company: 403, company_not_approved: 403, not_your_job: 403, not_your_finished_job: 403, not_allowed: 403,
  not_found: 404, application_not_found: 404, person_not_found: 404,
  already_taken: 409, own_listing: 409, overlaps_your_other_job: 409, answer_with_a_job: 409, duplicate_listing: 409,
  not_waiting_for_your_answer: 409, offer_not_open: 409, job_no_longer_confirmed: 409, not_confirmed: 409, not_running: 409,
  already_started_or_closed: 409, no_open_problem: 409,
  giver_not_available: 409, driver_not_available: 409, turn_is_over: 409, request_id_used_before: 409, already_your_job: 409, ask_the_giver_first: 409,
  car_has_an_agreed_job: 409, finish_open_jobs_first: 409, name_is_checked: 409, document_not_pending: 409, application_changed_or_not_opened: 409,
  departure_passed: 422, no_vehicle_with_enough_seats: 422, no_suitable_vehicle: 422, no_accessible_car: 422, ask_your_customer_first: 422, place_unknown: 422,
  too_early: 422, too_early_use_cancel: 422, too_late: 422, reason_missing: 422, text_missing: 422, note_missing: 422,
  unknown_kind: 422, unknown_step: 422, unknown_result: 422,
  too_late_report_a_problem: 422, reason_required: 422, name_missing: 422, document_already_expired: 422, review_not_possible: 422, nothing_to_object_to: 422,
  too_many_requests: 429, too_many_open_requests: 429, too_many_new_jobs: 429, too_many_given_back: 429, too_many_cancelled: 429, too_many_answers: 429,
  try_again: 503,
};
/** Database errors that have a meaning for the driver. Everything else becomes "try_again", and the original text goes only to the error report. */
function codeOf(error: { code?: string; message?: string }): string {
  if (error.message && error.message in STATUS) return error.message; // raised by our own functions
  if (error.code === '23505' || error.code === '23P01') return 'duplicate_listing'; // a unique rule or an overlap rule refused the row
  return 'try_again';
}
export function answer(problem: unknown, requestId: string, report: (problem: unknown, requestId: string) => void): Response {
  const known = problem instanceof Failed && problem.code in STATUS;
  if (!known) report(problem, requestId);
  const code = known ? (problem as Failed).code : 'try_again', field = known ? (problem as Failed).field : null;
  return Response.json({ error: { code, field, request_id: requestId } }, { status: STATUS[code] });
}

// ---------- 4. Outside services: 8 seconds, two more tries for reading, a pause after five failures in a row ----------
const failures = new Map<string, { inARow: number; pausedUntil: number }>(); // per running server copy, that is enough for a pause
export async function callOutside(
  service: string, url: string, init: RequestInit & { mayRepeat?: boolean } = {},
  { limitMs = 8000, waits = [500, 2000], pauseMs = 300_000 } = {},
): Promise<Response> {
  const state = failures.get(service) ?? { inARow: 0, pausedUntil: 0 };
  if (state.pausedUntil > Date.now()) throw new Failed('try_again', service);
  const { mayRepeat = (init.method ?? 'GET') === 'GET', ...rest } = init; // writing: only true with a repeat key that the other side knows
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(url, { ...rest, signal: AbortSignal.timeout(limitMs) });
      if (response.status < 500 && response.status !== 429) { failures.delete(service); return response; }
      throw new Error(`${service} answered ${response.status}`);
    } catch (problem) {
      if (mayRepeat && attempt < waits.length) { await new Promise((done) => setTimeout(done, waits[attempt])); continue; }
      state.inARow++;
      if (state.inARow >= 5) { state.pausedUntil = Date.now() + pauseMs; state.inARow = 0; }
      failures.set(service, state);
      throw problem;
    }
  }
}
