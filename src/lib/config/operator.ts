// Who runs Dromos: name, address, phone and e-mail for the public pages. They
// come from settings on the server, so that no private address gets into the
// repository. The start page is prepared at build time: a change needs a new
// build.

export interface Operator {
  name: string;
  address: string;
  /** International number as it was typed, with or without spaces. */
  phone: string;
  email: string;
  /** When somebody answers the phone, null when the setting is empty. */
  hours: string | null;
}

/** Gives the data back, or null as long as they are not complete and usable. */
export function getOperator(settings: Record<string, string | undefined> = process.env): Operator | null {
  // Phones and address books add invisible marks to a copied number, most of
  // them for the writing direction. Nobody can see them, so they are dropped.
  const read = (setting: string) =>
    settings[setting]?.replace(/[\u200B\u200E\u200F\u202A-\u202E\u2060\u2066-\u2069\uFEFF]/g, '').trim() ?? '';
  const name = read('OPERATOR_NAME');
  const address = read('OPERATOR_ADDRESS');
  const phone = read('OPERATOR_PHONE');
  const email = read('OPERATOR_EMAIL');
  const hours = read('OPERATOR_HOURS');

  const wrong = [
    !name && 'OPERATOR_NAME',
    !address && 'OPERATOR_ADDRESS',
    !/^\+[0-9]{8,15}$/.test(phone.replace(/\s/g, '')) && 'OPERATOR_PHONE',
    !email.includes('@') && 'OPERATOR_EMAIL',
  ].filter(Boolean);
  if (wrong.length === 0) return { name, address, phone, email, hours: hours || null };

  // Nothing set at all is no mistake, only a half-finished setup is one.
  if (name || address || phone || email || hours) {
    console.warn(`Contact data are not shown. Missing or not valid: ${wrong.join(', ')}`);
  }
  return null;
}
