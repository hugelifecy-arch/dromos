// The texts of the start page: `/` in Greek, `/en` in English. Plain data
// without JSX, so that a test can read them. Every sentence must be true on
// the day it goes online.

import type { Metadata } from 'next';
import { APP_NAME, SITE_URL } from '@/lib/constants';
import type { Locale } from '@/lib/i18n';

interface StartPageTexts {
  /** For search engines and shared links. */
  title: string;
  description: string;
  otherLanguage: { lang: Locale; name: string; href: '/' | '/en' };
  signIn: string;
  forWhom: string;
  headline: string;
  intro: string;
  facts: string;
  howHeading: string;
  what: { heading: string; text: string };
  how: { heading: string; steps: string[] };
  who: { heading: string; text: string };
  /** Shown only when the page can name a person to reach (lib/config/operator.ts). */
  contact: {
    /** The message is what WhatsApp has already typed when it opens. */
    buttons: { label: string; message: string }[];
    /** The phone number follows. */
    hint: string;
    facts: string;
    note: string;
    /** Name and address follow. */
    runBy: string;
    /** Number and hours follow. */
    phone: string;
    /** The e-mail address follows. */
    email: string;
  };
}

/**
 * Day of the last change of these texts, for the site map. Write it by hand
 * whenever a text changes.
 */
export const START_PAGE_CHANGED = '2026-12-25';

export const START_PAGE_TEXTS: Record<Locale, StartPageTexts> = {
  el: {
    title: 'Dromos: δουλειά για τον γυρισμό, για οδηγούς ταξί',
    description: 'Γυρίζεις με άδειο ταξί; Ετοιμάζουμε έναν πίνακα με δουλειές, μόνο για αδειούχους οδηγούς ταξί στην Κύπρο.',
    otherLanguage: { lang: 'en', name: 'English', href: '/en' },
    signIn: 'Σύνδεση',
    forWhom: 'Για αδειούχους οδηγούς ταξί στην Κύπρο',
    headline: 'Γυρίζεις με άδειο ταξί; Θέλουμε να το αλλάξουμε.',
    intro: 'Ετοιμάζουμε έναν πίνακα όπου οι οδηγοί ταξί δίνουν κλεισμένες δουλειές ο ένας στον άλλο.',
    facts: 'Το Dromos δεν έχει ανοίξει ακόμα. Θα ανοίξουμε όταν έχουμε γραπτή απάντηση από δικηγόρο και αρκετές δουλειές.',
    howHeading: 'Έτσι θα δουλεύει',
    what: {
      heading: 'Τι είναι;',
      text: 'Ένας συνάδελφος έχει κλεισμένο πελάτη και δεν έχει ελεύθερο αυτοκίνητο. Εσύ γυρίζεις χωρίς πελάτη στον ίδιο δρόμο. Παίρνεις εσύ τη δουλειά. Ο πελάτης πληρώνει το κανονικό κόμιστρο. Τι παίρνει ο συνάδελφος, το συμφωνείτε μεταξύ σας.',
    },
    how: {
      heading: 'Πώς δουλεύει;',
      steps: [
        'Πες από πού και πότε γυρίζεις χωρίς πελάτη.',
        'Δες τις δουλειές στον δρόμο σου.',
        'Πάρε μία, μίλα με τον συνάδελφο, ξεκίνα.',
      ],
    },
    who: {
      heading: 'Για ποιους είναι;',
      text: 'Για οδηγούς με επαγγελματική άδεια και αδειούχο ταξί. Για εταιρείες ταξί με πιο πολλές δουλειές από αυτοκίνητα. Όχι για επιβάτες.',
    },
    contact: {
      buttons: [
        { label: 'Πείτε μου όταν ανοίξει', message: 'Πείτε μου όταν ανοίξει το Dromos. Οδηγώ ταξί.' },
        { label: 'Έχω δουλειές να δώσω', message: 'Έχω δουλειές να δώσω. Πάρτε με τηλέφωνο για το Dromos.' },
      ],
      hint: 'Τα δύο κουμπιά ανοίγουν το WhatsApp. Μπορείς και να τηλεφωνήσεις:',
      facts: 'Δεν κοστίζει τίποτα να αφήσεις τον αριθμό σου. Δεν ζητάμε κάρτα ούτε φωτογραφία της άδειας.',
      note: 'Κρατάμε τον αριθμό σου μόνο για να σε πάρουμε τηλέφωνο για το Dromos. Τον σβήνουμε όποτε το ζητήσεις, το αργότερο σε 6 μήνες.',
      runBy: 'Το Dromos το λειτουργεί',
      phone: 'Τηλέφωνο και WhatsApp:',
      email: 'E-mail:',
    },
  },
  en: {
    title: 'Dromos: jobs for the way home, for taxi drivers',
    description: 'Driving back with an empty taxi? We are preparing a closed board of booked jobs for licensed taxi drivers in Cyprus.',
    otherLanguage: { lang: 'el', name: 'Ελληνικά', href: '/' },
    signIn: 'Sign in',
    forWhom: 'For licensed taxi drivers in Cyprus',
    headline: 'Driving back with an empty taxi? We want to change that.',
    intro: 'We are preparing a closed board where taxi drivers pass booked jobs to each other.',
    facts: 'Dromos is not open yet. We open when the legal questions are answered in writing and there are enough jobs.',
    howHeading: 'This is how it will work',
    what: {
      heading: 'What is it?',
      text: 'A colleague has a booked customer and no free car. You are going home empty on the same road. You take the job. The customer pays the normal fare. What the colleague gets, you two agree.',
    },
    how: {
      heading: 'How does it work?',
      steps: [
        'Say where and when you drive home empty.',
        'See the jobs on your road.',
        'Take one, call your colleague, drive.',
      ],
    },
    who: {
      heading: 'Who is it for?',
      text: 'Taxi drivers with a professional licence and a licensed taxi. Taxi companies with more jobs than cars. Not for passengers.',
    },
    contact: {
      buttons: [
        { label: 'Tell me when it opens', message: 'Tell me when Dromos opens. I drive a taxi.' },
        { label: 'I have jobs to give', message: 'I have jobs to give. Please call me about Dromos.' },
      ],
      hint: 'Both buttons open WhatsApp. You can also call:',
      facts: 'Leaving your number costs nothing. We ask for no card and no photo of your licence.',
      note: 'We use your number only to call you about Dromos. We delete it when you ask, at the latest after 6 months.',
      runBy: 'Dromos is run by',
      phone: 'Phone and WhatsApp:',
      email: 'E-mail:',
    },
  },
};

/** Who reads neither Greek nor English gets the Greek page. */
export const START_PAGE_ADDRESSES = { el: SITE_URL, en: `${SITE_URL}/en`, 'x-default': SITE_URL };

/** Title, description and address of the start page for search engines and shared links. */
export function startPageMetadata(lang: Locale): Metadata {
  const { title, description } = START_PAGE_TEXTS[lang];
  const url = START_PAGE_ADDRESSES[lang];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: START_PAGE_ADDRESSES },
    openGraph: { type: 'website', siteName: APP_NAME, url, locale: lang === 'el' ? 'el_GR' : 'en_GB', title, description },
  };
}
