export const APP_NAME = 'Dromos';
// public/manifest.json has the same text. A test compares the two.
export const APP_DESCRIPTION = 'A board where licensed taxi drivers in Cyprus pass booked jobs to each other. Not open yet.';
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
// The public address for search engines and shared links. Fixed, so that a
// preview or a local copy names the real site and never itself.
export const SITE_URL = 'https://dromos-ten.vercel.app';

export const COMMISSION_RATES = {
  free: 0.15,
  plus: 0.08,
  pro: 0.03,
} as const;

export const SUBSCRIPTION_PRICES = {
  plus: { monthly: 4.99, yearly: 39.99 },
  pro: { monthly: 14.99, yearly: 119.99 },
} as const;

export const STRIPE_PRICE_IDS = {
  plus_monthly: process.env.NEXT_PUBLIC_STRIPE_PLUS_MONTHLY_PRICE_ID || '',
  plus_yearly: process.env.NEXT_PUBLIC_STRIPE_PLUS_YEARLY_PRICE_ID || '',
  pro_monthly: process.env.NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID || '',
  pro_yearly: process.env.NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID || '',
} as const;

export const MAX_SEATS = 8;
export const MIN_RIDE_PRICE = 1.0;
export const DEFAULT_CURRENCY = 'EUR';

export const LUGGAGE_OPTIONS = [
  { value: 'small', label: { en: 'Small bag', el: 'Μικρή τσάντα' } },
  { value: 'medium', label: { en: 'Medium luggage', el: 'Μεσαία αποσκευή' } },
  { value: 'large', label: { en: 'Large suitcase', el: 'Μεγάλη βαλίτσα' } },
] as const;

export const ROUTES = {
  home: '/',
  login: '/auth/login',
  register: '/auth/register',
  onboarding: '/auth/onboarding',
  pricing: '/pricing',
  feed: '/app/feed',
  rides: '/app/rides',
  post: '/app/post',
  messages: '/app/messages',
  profile: '/app/profile',
  earnings: '/app/earnings',
  upgrade: '/app/upgrade',
  airport: '/app/airport',
  flights: '/app/flights',
  fleet: '/app/fleet',
  corporate: '/app/corporate',
  notifications: '/app/notifications',
  notificationPreferences: '/app/notifications/preferences',
  drivers: '/app/drivers',
  admin: '/admin',
} as const;

// First page after the login. `start_url` in public/manifest.json must say the same.
export const AFTER_LOGIN = ROUTES.rides;

export const AVATAR_PLACEHOLDER = 'https://api.dicebear.com/7.x/initials/svg?seed=';

// Marks that phones and address books add to a copied number, most of them for
// the writing direction. Nobody can see them, so they are dropped.
export const INVISIBLE_MARKS = /[\u200B\u200E\u200F\u202A-\u202E\u2060\u2066-\u2069\uFEFF]/g;
