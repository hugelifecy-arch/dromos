'use server';

import { isOn } from '@/lib/config/features';
import { getOperator } from '@/lib/config/operator';
import { sendCallback, type CallbackAnswer } from './send';

/** The form on the start page calls this. The answer before comes from the browser and is not used. */
export async function callbackAction(_before: CallbackAnswer, form: FormData): Promise<CallbackAnswer> {
  return sendCallback(form, { callbackForm: isOn('callbackForm'), operator: getOperator() });
}
