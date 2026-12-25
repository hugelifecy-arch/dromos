// DROMOS, DAY, TIME AND MONEY IN THREE LANGUAGES. Belongs to 06-FRONTEND-AUDIT.md, chapter 12.6 (finding FE-13).
// What it does: writes a day, a time, a distance in time and an amount in Greek, English or Russian, always in Cyprus time,
//   no matter which time zone the phone or the server is set to.
// State on 24 December 2026: tested with Node 22.24 and in the engine of Chrome, with devices set to Cyprus, London and New York.
//   All results were equal. Midnight is 00:00, and both nights of the clock change in 2027 are right.
// It is a proposal and NOT part of the product yet. Suggested place: src/lib/format.ts. It needs no package.
//   A person who grew up with Greek or Russian must read the forms once.
//
//                          Greek                  English               Russian
// day(d) + ', ' + time(d)  Πέμ 3 Ιουν, 09:00      Thu 3 June, 09:00     чт, 3 июня, 09:00
// money(45), money(45.5)   45 €, 45,50 €          €45, €45.50           45 €, 45,50 €
// away(1, 'day')           αύριο                  tomorrow              завтра
// away(40, 'minute')       σε 40 λεπτά            in 40 minutes         через 40 минут
// away(-3, 'hour')         πριν από 3 ώρες        3 hours ago           3 часа назад
//
// Three rules for the use:
// 1. Join day and time with a comma yourself. In one call English and Russian add "at" and "в".
// 2. A distance in time changes every minute. Write it in the phone, not on the server. Otherwise both versions differ and React reports an error.
// 3. This file only shows a moment. A typed day and hour become a moment on the server, with 16-cyprus-time.ts.

export type Lang = 'el' | 'en' | 'ru';
const TZ = 'Europe/Nicosia';
const tag = { el: 'el', en: 'en-GB', ru: 'ru' } as const;

export const time = (d: Date, l: Lang) =>
  new Intl.DateTimeFormat(tag[l], { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: TZ }).format(d);

export const day = (d: Date, l: Lang) =>
  new Intl.DateTimeFormat(tag[l], { weekday: 'short', day: 'numeric', month: l === 'el' ? 'short' : 'long', timeZone: TZ }).format(d);

export const away = (amount: number, unit: 'minute' | 'hour' | 'day', l: Lang) =>
  new Intl.RelativeTimeFormat(tag[l], { numeric: 'auto' }).format(amount, unit);

export const money = (euro: number, l: Lang) =>
  new Intl.NumberFormat(tag[l], { style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(euro) ? 0 : 2 }).format(euro);
