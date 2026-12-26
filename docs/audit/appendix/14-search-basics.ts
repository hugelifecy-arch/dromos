// DROMOS, SEARCH BASICS: one address, own titles, language versions, a true site map, private pages kept out of search.
// Belongs to 14-GROWTH-STRATEGY.md, chapter 13 (findings GRO-05 and GRO-06).
// State on 24 December 2026: built and tried in a small separate Next.js 15.5 project with empty stand-in pages.
//   Not tried on Vercel and not inside Dromos. It is NOT part of the product yet.
// How to use it: copy this file to src/lib/seo.ts. The seven places that use it stand as comments at the end.
// The texts are proposals. A native speaker must read the Greek and Russian ones first (14-WEBSITE-TEXTS.md, chapter 7).
import type { Metadata, MetadataRoute } from 'next';

/** The one address of the site, without a slash at the end. Set NEXT_PUBLIC_APP_URL to the own domain (OPS-12). */
export const SITE = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

export const LANGS = ['el', 'en', 'ru'] as const;
export type Lang = (typeof LANGS)[number];
const OG_LOCALE: Record<Lang, string> = { el: 'el_GR', en: 'en_GB', ru: 'ru_RU' };

/** False until the app opens for all members. Then the home page says "Find a job" instead of "We are preparing". */
const OPEN_FOR_ALL = false;

type Text = { title: string; description: string };
type Page = {
  /** Only languages in which this page is complete. A language that is missing here answers "not found". */
  langs: Lang[];
  /** Day of the last real change of the text, written by hand. Never "now". */
  changed: string;
  texts: Record<Lang, Text>;
};

/** Every public page stands here. Take a page out as long as it is not online. Help, company, privacy and terms follow when their texts exist. */
const PAGES: Record<string, Page> = {
  '': {
    langs: ['el', 'en', 'ru'],
    changed: '2027-01-10',
    texts: {
      el: {
        title: 'Dromos: δουλειά για τον γυρισμό, για οδηγούς ταξί',
        description: OPEN_FOR_ALL
          ? 'Γυρίζεις με άδειο ταξί; Βρες έτοιμη δουλειά στον δρόμο σου. Για αδειούχους οδηγούς ταξί στην Κύπρο. Χωρίς προμήθεια.'
          : 'Γυρίζεις με άδειο ταξί; Ετοιμάζουμε έναν πίνακα με δουλειές, μόνο για αδειούχους οδηγούς ταξί στην Κύπρο. Άφησε τον αριθμό σου.',
      },
      en: {
        title: 'Dromos: jobs for the way home, for taxi drivers',
        description: OPEN_FOR_ALL
          ? 'Driving back with an empty taxi? Find a booked job on your road. For licensed taxi drivers in Cyprus. No commission.'
          : 'Driving back with an empty taxi? We are preparing a closed board of booked jobs for licensed taxi drivers in Cyprus. Leave your number.',
      },
      ru: {
        title: 'Dromos: заказы по дороге домой, для таксистов',
        description: OPEN_FOR_ALL
          ? 'Едете обратно без пассажира? Найдите заказ по дороге домой. Для лицензированных таксистов Кипра. Без комиссии.'
          : 'Едете обратно без пассажира? Мы готовим закрытую площадку с заказами для лицензированных таксистов Кипра. Оставьте номер.',
      },
    },
  },
  '/pricing': {
    langs: ['el', 'en'],
    changed: '2027-01-10',
    texts: {
      el: {
        title: 'Τι κοστίζει το Dromos για οδηγούς ταξί',
        description: 'Δωρεάν σήμερα, χωρίς κάρτα. Σου λέμε την τιμή 30 ημέρες πριν ισχύσει. Προμήθεια δεν υπάρχει.',
      },
      en: {
        title: 'What Dromos costs taxi drivers',
        description: 'Free today, no card needed. We tell you the price 30 days before it starts. There is no commission.',
      },
      ru: {
        title: 'Сколько стоит Dromos для таксистов',
        description: 'Сегодня бесплатно, банковская карта не нужна. О цене сообщим за 30 дней до её введения. Комиссии нет.',
      },
    },
  },
  '/give-jobs': {
    langs: ['el', 'en'],
    changed: '2027-01-10',
    texts: {
      el: {
        title: 'Δώσε δουλειά σε συνάδελφο με ελεγμένα χαρτιά: Dromos',
        description: 'Πιο πολλές δουλειές από αυτοκίνητα; Δώσε μία σε αδειούχο οδηγό ταξί με ελεγμένα χαρτιά. Ο πελάτης μένει δικός σου. Τον πρώτο χρόνο δεν πληρώνεις τίποτα.',
      },
      en: {
        title: 'Give a job to a colleague with checked papers: Dromos',
        description: 'More jobs than cars? Give one to a licensed taxi driver with checked papers. The customer stays yours. You pay nothing in the first year.',
      },
      ru: {
        title: 'Передайте заказ коллеге с проверенными документами: Dromos',
        description: 'Заказов больше, чем машин? Передайте один таксисту с проверенными документами. Клиент остаётся вашим. Первый год вы ничего не платите.',
      },
    },
  },
};

/** The same list of language versions on every version of a page. A phone in another language gets Greek. */
const versions = (path: string): Record<string, string> => ({
  ...Object.fromEntries(PAGES[path].langs.map((l) => [l, `/${l}${path}`])),
  'x-default': `/el${path}`,
});

/** For generateStaticParams() of a page: together with dynamicParams = false every other language answers "not found". */
export const pageParams = (path: string) => PAGES[path].langs.map((locale) => ({ locale }));

/** For generateMetadata() of every public page: title, description, true address, language versions, share picture. */
export function pageMetadata(lang: Lang, path: string): Metadata {
  const { title, description } = PAGES[path].texts[lang];
  const picture = `/og-${lang}.png`; // 1200 x 630 pixels, one for each language, in the folder public/
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/${lang}${path}`, languages: versions(path) },
    openGraph: {
      type: 'website', siteName: 'Dromos', url: `/${lang}${path}`, title, description, locale: OG_LOCALE[lang],
      images: [{ url: picture, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [picture] },
    robots: { index: true, follow: true },
  };
}

/** Public pages only. No login page, no "changed now". */
export const siteMap = (): MetadataRoute.Sitemap =>
  Object.entries(PAGES).flatMap(([path, { langs, changed }]) => langs.map((lang) => ({
    url: `${SITE}/${lang}${path}`,
    lastModified: changed,
    alternates: { languages: Object.fromEntries(Object.entries(versions(path)).map(([l, p]) => [l, SITE + p])) },
  })));

/**
 * /app, /admin, /auth, /concierge and /j are NOT named here on purpose: a search engine that may not open a page
 * cannot read "noindex" on it. The header in next.config.js keeps them out. /api/ is no page, so it is blocked.
 */
export const robotsFile = (): MetadataRoute.Robots => ({
  rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
  sitemap: `${SITE}/sitemap.xml`,
});

/** First visit: a choice made before (cookie) wins, then the language of the phone, otherwise Greek (06, chapter 12.4). */
export function chooseLang(cookie: string | undefined, acceptLanguage: string | null): Lang {
  const phone = (acceptLanguage ?? '').toLowerCase().split(',')[0].slice(0, 2);
  return LANGS.find((l) => l === cookie) ?? LANGS.find((l) => l === phone) ?? 'el';
}

/** Company and website for machines, invisible to people. No TaxiService, no LocalBusiness, no ratings: Dromos is none of it. */
export function companyJson(c: { legalName: string; email: string; street: string; town: string; postalCode: string }): string {
  const graph = [
    {
      '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Dromos', legalName: c.legalName, url: SITE,
      logo: `${SITE}/icon-512.png`, email: c.email,
      address: { '@type': 'PostalAddress', streetAddress: c.street, addressLocality: c.town, postalCode: c.postalCode, addressCountry: 'CY' },
    },
    { '@type': 'WebSite', '@id': `${SITE}/#site`, name: 'Dromos', url: SITE, inLanguage: PAGES[''].langs, publisher: { '@id': `${SITE}/#org` } },
  ];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

const JOB: Record<Lang, { title: (from: string, to: string, day: string) => string; description: string }> = {
  el: {
    title: (from, to, day) => `Δουλειά: ${from} προς ${to}, ${day}`,
    description: 'Άνοιξε τον σύνδεσμο να δεις αν είναι ακόμα ελεύθερη. Για αδειούχους οδηγούς ταξί.',
  },
  en: {
    title: (from, to, day) => `Job: ${from} to ${to}, ${day}`,
    description: 'Open the link to see if it is still free. For licensed taxi drivers.',
  },
  ru: {
    title: (from, to, day) => `Заказ: ${from}, ${to}, ${day}`,
    description: 'Откройте ссылку и посмотрите, свободен ли он ещё. Для лицензированных таксистов.',
  },
};

/**
 * Preview of a shared link to one job. The chat keeps this text, so it never says "free" and has no amount, name or number.
 * Only direction and day come in. The function that reads the job must return nothing else to the page (08, 09).
 */
export function jobMetadata(lang: Lang, job: { from: string; to: string; day: string } | null): Metadata {
  const robots = { index: false, follow: false };
  if (!job) return { title: 'Dromos', robots };
  const title = JOB[lang].title(job.from, job.to, job.day);
  const description = JOB[lang].description;
  return { title, description, robots, openGraph: { siteName: 'Dromos', title, description, images: ['/og-job.png'] } };
}

/* THE SEVEN PLACES THAT USE IT. This is the code that was tried. "@/lib/seo" is this file.

1. src/app/[locale]/layout.tsx
   import { SITE } from '@/lib/seo';
   export const metadata = { metadataBase: new URL(SITE) };
   export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
     return <html lang={(await params).locale}><body>{children}</body></html>;
   }

2. src/app/[locale]/page.tsx, and the same in every other public page with its own path
   import { companyJson, pageMetadata, pageParams, type Lang } from '@/lib/seo';
   type Props = { params: Promise<{ locale: string }> };
   export const dynamicParams = false;
   export const generateStaticParams = () => pageParams('');
   export const generateMetadata = async ({ params }: Props) => pageMetadata((await params).locale as Lang, '');
   In the home page only, with the data of the register:
   <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: companyJson(COMPANY) }} />

3. src/app/sitemap.ts
   export { siteMap as default } from '@/lib/seo';

4. src/app/robots.ts
   export { robotsFile as default } from '@/lib/seo';

5. next.config.js: add these lines to the list that headers() returns today
   ...['/app/:path*', '/admin/:path*', '/auth/:path*', '/concierge/:path*', '/api/:path*', '/j/:path*'].map((source) => ({
     source, headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
   })),
   And as a second safety in the layout of these pages:
   export const metadata = { robots: { index: false, follow: false } };

6. src/middleware.ts: only for the address "/"
   if (request.nextUrl.pathname === '/') {
     const lang = chooseLang(request.cookies.get('lang')?.value, request.headers.get('accept-language'));
     return NextResponse.redirect(new URL(`/${lang}`, request.url));
   }

7. src/app/j/[code]/page.tsx, the page behind a shared link. publicJob() returns only from, to, day and "still free or taken"
   export const generateMetadata = async ({ params }: { params: Promise<{ code: string }> }) =>
     jobMetadata('el', await publicJob((await params).code));


HOW TO SEE THAT IT WORKS, after each release. Points 1 to 5 passed in the small test project, 6 and 7 are not tried yet.

1. Open "/" on a phone set to Russian: you land on /ru. On a phone set to German: on /el. A language chosen before wins.
2. Ask for the headers (curl -I) of /app/rides, /admin, /auth/login, /concierge, any address under /api and any under /j:
   each answer has "x-robots-tag: noindex, nofollow", also when the page does not exist. The older header rules still work.
3. Every public page has one title (at most 60 letters), one description (at most 160), one canonical address with the own
   domain, one hreflang line for each language that is online and one "x-default", the right <html lang>, and no "noindex".
4. /sitemap.xml lists only the public pages, with the day of the last real change. /robots.txt blocks only /api/.
5. The page behind a shared link shows direction and day in its preview data, and no amount.
6. Send one shared link in WhatsApp and in Viber, and look at the preview.
7. Four weeks after the own domain is connected, Google Search Console lists only public pages, and the rich results test
   shows no error.
*/
