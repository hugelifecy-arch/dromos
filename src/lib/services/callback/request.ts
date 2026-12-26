// Input check for call-back requests: a visitor leaves a number, the office
// calls back. Pure code without a database, so that it is easy to test.
//
// The table and the function in database/proposed/callback_requests.sql
// accept exactly what checkRequest gives back. A change here needs a change
// there, request.test.ts compares the two.

import { INVISIBLE_MARKS } from '@/lib/constants';
import { LICENCE_DISTRICTS, type LicenceDistrict } from '@/lib/constants/locations';

// drive: drives a taxi, give: has jobs to give.
export const CALLBACK_SIDES = ['drive', 'give'] as const;
export const CALLBACK_LANGUAGES = ['el', 'en', 'ru', 'ka', 'tr', 'other'] as const;
export const CALLBACK_SOURCES = ['colleague', 'group', 'facebook', 'rank', 'google', 'other'] as const;

export const CALLBACK_NAME_MIN = 2;
export const CALLBACK_NAME_MAX = 80;

// International form. A number in Cyprus has exactly 8 digits after +357.
export const CALLBACK_PHONE_REGEX = /^\+(357[0-9]{8}|(?!357)[1-9][0-9]{7,14})$/;

export interface CallbackRequest {
  name: string;
  phone: string;
  district: LicenceDistrict;
  side: typeof CALLBACK_SIDES[number];
  language: typeof CALLBACK_LANGUAGES[number];
  source: typeof CALLBACK_SOURCES[number] | null;
}

export type CallbackField = keyof CallbackRequest;

export type CallbackCheck =
  | { ok: true; request: CallbackRequest }
  | { ok: false; wrong: CallbackField[] };

/** Gives the number in international form, or null when it cannot be one. */
export function normalisePhone(raw: string): string | null {
  const phone = raw
    .replace(INVISIBLE_MARKS, '')
    // Spaces, dots, hyphens, slashes and brackets do not matter.
    .replace(/[\s.\-\u2010\u2011/[\]]/g, '')
    // "+44 (0)20 ...": this zero is only for calls inside the country.
    .replace(/^([()]*(?:\+|00)[()]*[0-9]{1,3}[()]*)\(0\)/, '$1')
    .replace(/[()]/g, '')
    .replace(/^00/, '+')
    // A number in Cyprus without and with its country code.
    .replace(/^[29][0-9]{7}$/, '+357$&')
    .replace(/^357[0-9]{8}$/, '+$&');
  return CALLBACK_PHONE_REGEX.test(phone) ? phone : null;
}

// Line breaks, other control characters and marks that turn the direction of
// writing.
const NOT_IN_A_NAME = /[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u2028-\u202e\u2066-\u2069]/;

function normaliseName(raw: string): string | null {
  if (NOT_IN_A_NAME.test(raw)) return null;
  const name = raw.replace(/\s+/g, ' ').trim();
  // Whole characters, as the database counts them. name.length counts halves.
  const letters = Array.from(name);
  // Half of a character, for example of a cut emoji, cannot be stored.
  if (letters.some((letter) => /^[\ud800-\udfff]$/.test(letter))) return null;
  return letters.length >= CALLBACK_NAME_MIN && letters.length <= CALLBACK_NAME_MAX ? name : null;
}

function oneOf<T extends string>(allowed: readonly T[], raw: string): T | null {
  return allowed.find((value) => value === raw) ?? null;
}

/**
 * Checks the raw texts of the form. Gives back the finished request, or the
 * wrong fields in the order of the form.
 */
export function checkRequest(input: Partial<Record<CallbackField, unknown>>): CallbackCheck {
  // Something that is not a text counts as missing.
  const text = (field: CallbackField): string => {
    const value = input[field];
    return typeof value === 'string' ? value : '';
  };

  const request = {
    name: normaliseName(text('name')),
    phone: normalisePhone(text('phone')),
    district: oneOf(LICENCE_DISTRICTS, text('district')),
    side: oneOf(CALLBACK_SIDES, text('side')),
    language: oneOf(CALLBACK_LANGUAGES, text('language')),
    source: oneOf(CALLBACK_SOURCES, text('source')),
  };

  // Only the source may be empty.
  const wrong = (Object.keys(request) as CallbackField[]).filter(
    (field) => request[field] === null && !(field === 'source' && text(field) === ''),
  );
  return wrong.length > 0 ? { ok: false, wrong } : { ok: true, request: request as CallbackRequest };
}
