'use client';

import { useActionState, useState, useTransition, type FormEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import type { CallbackFormTexts } from '@/lib/content/callback-form';
import type { Locale } from '@/lib/i18n';
import { callbackAction } from '@/lib/services/callback/action';
import { CALLBACK_NAME_MAX } from '@/lib/services/callback/request';
import type { CallbackAnswer } from '@/lib/services/callback/send';

const LABEL = 'block text-sm text-surface-400 mb-1';
const FIELD =
  'w-full bg-surface-800 border border-surface-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-500';

const START: CallbackAnswer = { step: 'open', typed: {}, wrong: [] };

// Where the visitor goes on: at the first wrong field, or at the text that says how it went.
const nextId = ({ step, wrong }: CallbackAnswer) =>
  `callback-${step === 'chosen' ? 'name' : step === 'wrong' ? wrong[0] : 'message'}`;

export interface CallbackFormProps {
  lang: Locale;
  texts: CallbackFormTexts;
  /** What happens with the number. Stands directly under "Send". */
  note: string;
  /** The number of the office as a link. */
  phone: ReactNode;
}

export default function CallbackForm({ lang, texts: t, note, phone }: CallbackFormProps) {
  // Without JavaScript the browser posts the form itself and gets this page again, with the answer in it.
  const [fromServer, post] = useActionState(callbackAction, START);
  const [answer, setAnswer] = useState(fromServer);
  const [sending, startSending] = useTransition();
  const { step, typed, wrong } = answer;

  function show(next: CallbackAnswer) {
    flushSync(() => setAnswer(next));
    const place = document.getElementById(nextId(next));
    place?.focus();
    place?.scrollIntoView({ block: 'center' });
  }

  function choose(event: FormEvent, side: 'drive' | 'give') {
    event.preventDefault();
    // An open form keeps what was typed. After the thank-you text a new one opens.
    show({ step: 'chosen', typed, wrong: [] });
    (document.getElementById(`callback-${side}`) as HTMLInputElement).checked = true;
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = new FormData(event.currentTarget);
    startSending(async () => {
      // The connection of the visitor can break too
      show(await callbackAction(START, form).catch((): CallbackAnswer => ({ step: 'failed', typed, wrong: [] })));
    });
  }

  const required = (name: 'name' | 'phone' | 'district') => ({
    id: `callback-${name}`,
    name,
    required: true,
    defaultValue: typed[name],
    autoFocus: nextId(answer) === `callback-${name}`,
    // Keeps the text below a wrong field on the screen when the page was loaded again
    style: { scrollMargin: '30vh 0' },
    'aria-invalid': wrong.includes(name),
    'aria-describedby': wrong.includes(name) ? `callback-${name}-wrong` : undefined,
    className: FIELD,
  });
  const wrongText = (name: 'name' | 'phone' | 'district') =>
    wrong.includes(name) && <p id={`callback-${name}-wrong`} className="text-red-400 text-sm mt-1">{t.wrong[name]}</p>;
  const options = (choices: Record<string, string>) =>
    Object.entries(choices).map(([value, text]) => <option key={value} value={value}>{text}</option>);

  return (
    <>
      {/* The two buttons at the top of the page belong to these */}
      {(['drive', 'give'] as const).map((side) => (
        <form key={side} id={`callback-choose-${side}`} action={post} onSubmit={(event) => choose(event, side)}>
          <input type="hidden" name="choose" value={side} />
        </form>
      ))}

      {step === 'sent' ? (
        <p id="callback-message" tabIndex={-1} autoFocus className="text-lg text-white">{t.sent}</p>
      ) : (
        <form action={post} onSubmit={send} noValidate className="flex flex-col gap-4">
          {/* Only a machine fills this in */}
          <div hidden><input name="website" tabIndex={-1} autoComplete="off" /></div>

          <div>
            <label htmlFor="callback-name" className={LABEL}>{t.name}</label>
            <input {...required('name')} type="text" autoComplete="name" maxLength={CALLBACK_NAME_MAX} />
            {wrongText('name')}
          </div>
          <div>
            <label htmlFor="callback-phone" className={LABEL}>{t.phone}</label>
            <input {...required('phone')} type="tel" autoComplete="tel" />
            {wrongText('phone')}
          </div>
          <div>
            <label htmlFor="callback-district" className={LABEL}>{t.district}</label>
            <select {...required('district')}>
              <option value="" />
              {options(t.districts)}
            </select>
            {wrongText('district')}
          </div>
          <div>
            {(['drive', 'give'] as const).map((side) => (
              <label key={side} className="flex items-center gap-3 py-3 text-white">
                <input
                  type="radio"
                  id={`callback-${side}`}
                  name="side"
                  value={side}
                  defaultChecked={(typed.side === 'give') === (side === 'give')}
                  className="w-5 h-5 flex-shrink-0 accent-brand-500"
                />
                {t.sides[side]}
              </label>
            ))}
          </div>
          <div>
            <label htmlFor="callback-language" className={LABEL}>{t.language}</label>
            <select id="callback-language" name="language" defaultValue={typed.language ?? lang} className={FIELD}>
              {options(t.languages)}
            </select>
          </div>
          <div>
            <label htmlFor="callback-source" className={LABEL}>{t.source}</label>
            <select id="callback-source" name="source" defaultValue={typed.source} className={FIELD}>
              <option value="" />
              {options(t.sources)}
            </select>
          </div>

          {step === 'failed' && (
            <p id="callback-message" tabIndex={-1} autoFocus className="text-red-400">
              {t.failed} <span className="inline-block max-w-full">{phone}.</span>
            </p>
          )}
          <button
            type="submit"
            aria-disabled={sending}
            className={`w-full bg-brand-600 hover:bg-brand-700 text-white font-medium px-6 py-4 rounded-xl ${sending ? 'opacity-50' : ''}`}
          >
            {t.send}
          </button>
          <p>{note}</p>
        </form>
      )}
    </>
  );
}
