// Sends the call-back form of the start page to the database. Runs on the
// server only, action.ts is the way in.

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Operator } from '@/lib/config/operator';
import { checkRequest, type CallbackField } from './request';

const FIELDS: CallbackField[] = ['name', 'phone', 'district', 'side', 'language', 'source'];
// The form has a text for these three. The others always come with a right value.
const CAN_BE_WRONG = ['name', 'phone', 'district'] as const;

export interface CallbackAnswer {
  /** chosen: one of the two buttons at the top of the page was pressed. */
  step: 'open' | 'chosen' | 'wrong' | 'failed' | 'sent';
  /** The form shows it again when the page was loaded anew. */
  typed: Partial<Record<CallbackField, string>>;
  wrong: typeof CAN_BE_WRONG[number][];
}

/**
 * Checks the form and stores the request. `shown` says whether the page shows
 * the form at all, otherwise nothing is sent.
 */
export async function sendCallback(
  form: FormData,
  shown: { callbackForm: boolean; operator: Operator | null },
): Promise<CallbackAnswer> {
  const typed: CallbackAnswer['typed'] = {};
  for (const field of FIELDS) {
    const value = form.get(field);
    if (typeof value === 'string') typed[field] = value;
  }

  // The log gets the kind of failure and nothing of what the visitor typed.
  const failed = (kind: string): CallbackAnswer => {
    console.error(`Call-back request not sent: ${kind}`);
    return { step: 'failed', typed, wrong: [] };
  };

  if (!shown.callbackForm || !shown.operator) return failed('the form is switched off or the operator data are missing');
  // Nobody sees this field, so only a machine fills it in.
  if (form.get('website')) return { step: 'sent', typed: {}, wrong: [] };
  if (form.has('choose')) return { step: 'chosen', typed: { side: String(form.get('choose')) }, wrong: [] };

  const check = checkRequest(typed);
  if (!check.ok) {
    const wrong = CAN_BE_WRONG.filter((field) => check.wrong.includes(field));
    return wrong.length > 0 ? { step: 'wrong', typed, wrong } : failed('a value that the form does not have');
  }

  // The public key and no session: only visitors may call this function, and an administrator can try the form too.
  let supabase: SupabaseClient;
  try {
    supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  } catch {
    return failed('the address or the public key of the database is missing or wrong');
  }
  const { name, phone, district, side, language, source } = check.request;
  const { data, error, status } = await supabase
    .rpc('request_callback', {
      p_name: name,
      p_phone: phone,
      p_district: district,
      p_side: side,
      p_language: language,
      p_source: source,
    })
    .abortSignal(AbortSignal.timeout(8000));

  if (data === 'ok') return { step: 'sent', typed: {}, wrong: [] };
  if (data === 'busy') return failed('busy, too many requests came in');
  // Without a usable answer the status is 0, and the message begins with the name of the error.
  if (status === 0) return failed(`no usable answer, ${error?.message.split(':')[0]}`);
  return failed(`answer ${status}, code ${error?.code ?? 'none'}`);
}
