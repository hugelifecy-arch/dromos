import Link from 'next/link';
import type { Operator } from '@/lib/config/operator';
import { APP_NAME } from '@/lib/constants';
import { CALLBACK_FORM_TEXTS } from '@/lib/content/callback-form';
import { START_PAGE_TEXTS } from '@/lib/content/start-page';
import type { Locale } from '@/lib/i18n';
import LazyCallbackForm from './LazyCallbackForm';

// 48 px high, so that a thumb hits them.
const HEADER_LINK = 'inline-block py-3 pl-4 text-surface-300 hover:text-white';
const TEXT_LINK = 'inline-block max-w-full py-3 text-brand-400 hover:text-brand-300 underline';
const BUTTON = 'flex flex-1 items-center justify-center text-white font-medium px-6 py-4 rounded-xl';
const CARD = 'bg-surface-900 border border-surface-800 rounded-2xl p-6';
const CARD_HEADING = 'text-lg font-semibold text-white mb-2';

interface StartPageProps {
  lang: Locale;
  operator: Operator | null;
  /** The two buttons lead to a form on this page and no longer to WhatsApp. */
  callbackForm: boolean;
}

/**
 * The start page in one language. Without operator data nobody can be reached:
 * the buttons, everything about the visitor's number and the foot are not there.
 */
export default function StartPage({ lang, operator, callbackForm }: StartPageProps) {
  const t = START_PAGE_TEXTS[lang];
  const digits = operator?.phone.replace(/\D/g, '');
  const phone = operator && <a href={`tel:+${digits}`} className={TEXT_LINK}>{operator.phone}</a>;

  return (
    <div lang={lang} className="min-h-screen bg-surface-950 text-surface-300 break-words">
      <header className="flex flex-wrap items-center justify-between max-w-5xl mx-auto px-4 py-1">
        <span className="text-xl font-bold text-white">{APP_NAME}</span>
        {/* No prefetch: the sign-in page would add 70 kB to every first visit. */}
        <div>
          <Link href={t.otherLanguage.href} lang={t.otherLanguage.lang} hrefLang={t.otherLanguage.lang} prefetch={false} className={HEADER_LINK}>
            {t.otherLanguage.name}
          </Link>{' '}
          <Link href="/auth/login" prefetch={false} className={HEADER_LINK}>{t.signIn}</Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4">
        <section className="max-w-2xl mx-auto pt-4 sm:pt-12 text-center">
          <p className="text-brand-400 mb-2">{t.forWhom}</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-3">{t.headline}</h1>
          <p className="text-base sm:text-lg mb-6">{t.intro}</p>

          {operator && (
            <>
              <div className={`flex flex-col sm:flex-row gap-3 ${callbackForm ? 'mb-6' : 'mb-3'}`}>
                {t.contact.buttons.map(({ label, message }, index) => {
                  const className = `${BUTTON} ${index === 0 ? 'bg-brand-600 hover:bg-brand-700' : 'bg-surface-800 hover:bg-surface-700'}`;
                  return callbackForm ? (
                    <button key={label} type="submit" form={`callback-choose-${index === 0 ? 'drive' : 'give'}`} className={className}>
                      {label}
                    </button>
                  ) : (
                    <a key={label} href={`https://wa.me/${digits}?text=${encodeURIComponent(message)}`} className={className}>
                      {label}
                    </a>
                  );
                })}
              </div>
              {!callbackForm && <p className="mb-6">{t.contact.hint} {phone}</p>}
            </>
          )}

          <p className="mb-3">{t.facts}</p>
          {operator && (
            <>
              <p className="mb-3">{t.contact.facts}</p>
              {callbackForm ? (
                <div className={`${CARD} text-left mt-6`}>
                  <LazyCallbackForm lang={lang} texts={CALLBACK_FORM_TEXTS[lang]} note={t.contact.note} phone={phone} />
                </div>
              ) : (
                <p>{t.contact.note}</p>
              )}
            </>
          )}
        </section>

        <section className="py-12">
          <h2 className="text-2xl font-bold text-white text-center mb-6">{t.howHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={CARD}>
              <h3 className={CARD_HEADING}>{t.what.heading}</h3>
              <p>{t.what.text}</p>
            </div>
            <div className={CARD}>
              <h3 className={CARD_HEADING}>{t.how.heading}</h3>
              <ol className="list-decimal pl-6 space-y-2">
                {t.how.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </div>
            <div className={CARD}>
              <h3 className={CARD_HEADING}>{t.who.heading}</h3>
              <p>{t.who.text}</p>
            </div>
          </div>
        </section>
      </main>

      {operator && (
        <footer className="border-t border-surface-800 px-4 py-8 text-center">
          <p>{t.contact.runBy} {operator.name}, {operator.address}.</p>
          {/* When a line breaks, the comma or the full stop stays beside the link and the hours stay together. */}
          <p>
            {t.contact.phone} <span className="inline-block max-w-full">{phone}{operator.hours ? ',' : '.'}</span>
            {operator.hours && <> <span className="inline-block max-w-full">{operator.hours}.</span></>}
          </p>
          <p>
            {t.contact.email} <span className="inline-block max-w-full"><a href={`mailto:${operator.email}`} className={TEXT_LINK}>{operator.email}</a>.</span>
          </p>
        </footer>
      )}
    </div>
  );
}
