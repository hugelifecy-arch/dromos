// The texts of the call-back form on the start page. Plain data without JSX, so
// that a test can read them. The list in the office takes the English names of
// the choices from here.

import type { Locale } from '@/lib/i18n';
import type { CallbackRequest } from '@/lib/services/callback/request';

type Choices<Field extends keyof CallbackRequest> = Record<NonNullable<CallbackRequest[Field]>, string>;

export interface CallbackFormTexts {
  name: string;
  phone: string;
  district: string;
  districts: Choices<'district'>;
  sides: Choices<'side'>;
  language: string;
  languages: Choices<'language'>;
  source: string;
  sources: Choices<'source'>;
  send: string;
  /** Under the wrong field. */
  wrong: { name: string; phone: string; district: string };
  /** The phone number follows. */
  failed: string;
  /** Instead of the form. */
  sent: string;
}

export const CALLBACK_FORM_TEXTS: Record<Locale, CallbackFormTexts> = {
  el: {
    name: 'Όνομα',
    phone: 'Τηλέφωνο',
    district: 'Επαρχία',
    districts: { nicosia: 'Λευκωσία', limassol: 'Λεμεσός', larnaca: 'Λάρνακα', paphos: 'Πάφος', famagusta: 'Αμμόχωστος' },
    sides: { drive: 'Οδηγώ ταξί', give: 'Έχω δουλειές να δώσω' },
    language: 'Γλώσσα που προτιμώ',
    languages: { el: 'Ελληνικά', en: 'English', ru: 'Русский', ka: 'ქართული', tr: 'Türkçe', other: 'Άλλη' },
    source: 'Πού άκουσες για το Dromos;',
    sources: {
      colleague: 'Από συνάδελφο',
      group: 'Σε ομάδα WhatsApp ή Viber',
      facebook: 'Facebook',
      rank: 'Στην πιάτσα',
      google: 'Google',
      other: 'Αλλού',
    },
    send: 'Αποστολή',
    wrong: {
      name: 'Γράψε το όνομά σου.',
      phone: 'Έλεγξε τον αριθμό τηλεφώνου.',
      district: 'Διάλεξε επαρχία.',
    },
    failed: 'Δεν πέτυχε. Δοκίμασε ξανά ή πάρε μας τηλέφωνο:',
    sent: 'Ευχαριστούμε. Θα σε πάρει τηλέφωνο άνθρωπος, όχι μηχάνημα.',
  },
  en: {
    name: 'Name',
    phone: 'Phone',
    district: 'District',
    districts: { nicosia: 'Nicosia', limassol: 'Limassol', larnaca: 'Larnaca', paphos: 'Paphos', famagusta: 'Famagusta' },
    sides: { drive: 'I drive a taxi', give: 'I have jobs to give' },
    language: 'Language I prefer',
    languages: { el: 'Ελληνικά', en: 'English', ru: 'Русский', ka: 'ქართული', tr: 'Türkçe', other: 'Other' },
    source: 'Where did you hear of Dromos?',
    sources: {
      colleague: 'From a colleague',
      group: 'In a WhatsApp or Viber group',
      facebook: 'Facebook',
      rank: 'At the taxi rank',
      google: 'Google',
      other: 'Elsewhere',
    },
    send: 'Send',
    wrong: {
      name: 'Please write your name.',
      phone: 'Please check the phone number.',
      district: 'Please choose a district.',
    },
    failed: 'That did not work. Try again or call us:',
    sent: 'Thank you. A person will call you, not a machine.',
  },
};
