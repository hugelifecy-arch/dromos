// The numbers that visitors left, for the list in the office. The database
// shows them to administrators only.

import type { SupabaseClient } from '@supabase/supabase-js';
import type { CallbackRequest } from './request';

export interface CallbackEntry extends CallbackRequest {
  id: string;
  created_at: string;
  /** Null until somebody has called. */
  called_at: string | null;
}

const TABLE = 'callback_requests';
const COLUMNS = 'id, name, phone, district, side, language, source, created_at, called_at';
const TWO_DAYS = 2 * 24 * 60 * 60 * 1000;

/** Who waits for a call comes first, then the newest. Throws when the list cannot be loaded. */
export async function listCallbacks(supabase: SupabaseClient): Promise<CallbackEntry[]> {
  const { data } = await supabase
    .from(TABLE)
    .select(COLUMNS)
    .order('called_at', { ascending: false, nullsFirst: true })
    .order('created_at', { ascending: false })
    .throwOnError();
  // The database has ordered the called ones by the time of the call
  return data.sort(
    (a, b) => Number(a.called_at !== null) - Number(b.called_at !== null) || b.created_at.localeCompare(a.created_at),
  );
}

// The database changes no row, and says nothing, when the row is gone or the rights are missing.
function changedRow<Row>(rows: Row[]): Row {
  if (rows.length === 0) throw new Error('No row was changed');
  return rows[0];
}

/** Stores that somebody has called, or takes it back. Gives back the row as it is now. */
export async function setCalled(supabase: SupabaseClient, id: string, called: boolean): Promise<CallbackEntry> {
  const { data } = await supabase
    .from(TABLE)
    .update({ called_at: called ? new Date().toISOString() : null })
    .eq('id', id)
    .select(COLUMNS)
    .throwOnError();
  return changedRow(data);
}

export async function deleteCallback(supabase: SupabaseClient, id: string): Promise<void> {
  const { data } = await supabase.from(TABLE).delete().eq('id', id).select('id').throwOnError();
  changedRow(data);
}

/** True when the visitor waits longer than two days for the call. */
export function isLate({ created_at, called_at }: Pick<CallbackEntry, 'created_at' | 'called_at'>, now: Date): boolean {
  return called_at === null && now.getTime() - new Date(created_at).getTime() > TWO_DAYS;
}
