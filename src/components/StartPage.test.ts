// Tests for the start page: its texts, and the finished page in both languages
// and all states (with and without the data of who runs Dromos, with and
// without the call-back form).

import assert from 'node:assert/strict';
import { test } from 'node:test';
import React, { createElement } from 'react';
import { renderToReadableStream, renderToStaticMarkup } from 'react-dom/server';

import EnglishStartPage from '@/app/en/page';
import GreekStartPage from '@/app/page';
import { isOn } from '@/lib/config/features';
import { getOperator } from '@/lib/config/operator';
import { LICENCE_DISTRICTS } from '@/lib/constants/locations';
import { CALLBACK_FORM_TEXTS } from '@/lib/content/callback-form';
import { START_PAGE_TEXTS } from '@/lib/content/start-page';
import { CALLBACK_LANGUAGES, CALLBACK_SIDES, CALLBACK_SOURCES } from '@/lib/services/callback/request';
import StartPage from './StartPage';

// The test runner turns JSX into React.createElement and leaves React to us.
Object.assign(globalThis, { React });

const LANGUAGES = ['el', 'en'] as const;
const ADDRESS = { el: '/', en: '/en' };
const PAGES = { el: GreekStartPage, en: EnglishStartPage };

// Invented data, written as settings on the server.
const OPERATOR = {
  OPERATOR_NAME: 'Example Board Ltd',
  OPERATOR_ADDRESS: '1 Example Street, Nicosia',
  OPERATOR_PHONE: '+357 99 123456',
  OPERATOR_EMAIL: 'office@example.test',
  OPERATOR_HOURS: '09:00-18:00',
};

// The page of this language, with these settings and no others. The test says
// whether the form is switched on, not the app.
function pageElement(lang: 'el' | 'en', settings: typeof OPERATOR | null, callbackForm: boolean) {
  for (const setting of Object.keys(OPERATOR)) delete process.env[setting];
  Object.assign(process.env, settings);
  return createElement(StartPage, { lang, operator: getOperator(), callbackForm });
}

function page(lang: 'el' | 'en', settings: typeof OPERATOR | null, callbackForm = false): string {
  return renderToStaticMarkup(pageElement(lang, settings, callbackForm));
}

// The code of the form is loaded on its own, so this page needs a moment.
async function pageWithForm(lang: 'el' | 'en'): Promise<string> {
  const stream = await renderToReadableStream(pageElement(lang, OPERATOR, true));
  await stream.allReady;
  const html = await new Response(stream).text();
  return html.replace(/<!-- -->|<script\b[^]*?<\/script>/g, '');
}

// All elements of one kind: their attributes and the text that follows the tag.
function elements(html: string, tag: string): Record<string, string>[] {
  return [...html.matchAll(new RegExp(`<${tag}\\b([^>]*)>([^<]*)`, 'g'))].map(([, attributes, text]) => ({
    text,
    ...Object.fromEntries([...attributes.matchAll(/ ([\w-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value])),
  }));
}

// What a visitor reads, one line for each block or link. Only a link inside a
// sentence stays in its line.
function visibleText(html: string): string {
  return html
    .replace(/<\/a><a /g, '</a>\n<a ')
    .replace(/<\/?(?:a|span)\b[^>]*>/g, '')
    .replace(/<[^>]*>/g, '\n')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&');
}

function linksOf(html: string): string[] {
  return [...html.matchAll(/ href="([^"]*)"/g)].map((match) => match[1].replace(/&amp;/g, '&'));
}

function allTexts(value: unknown): string[] {
  return typeof value === 'string' ? [value] : Object.values(value as object).flatMap(allTexts);
}

// The structure without the words.
function parts(value: unknown): unknown {
  if (typeof value === 'string') return 'text';
  if (Array.isArray(value)) return value.map(parts);
  return Object.fromEntries(Object.entries(value as object).map(([name, part]) => [name, parts(part)]));
}

// Words for things that do not exist or are not decided today.
const NOT_TODAY =
  /commission|verif|queue|pric(?:e|ing)|free|προμηθ|επαληθευ|επιβεβαιω|πιστοποι|(?<!\p{L})(?:ουρ(?:α|ας|ες)|τιμ(?:η|ης|ες|ων))(?!\p{L})|δωρεαν|ελευθερ/gu;

function promisesIn(text: string): string[] {
  const plain = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    // These two speak about a car, not about money.
    .replaceAll('no free car', '')
    .replaceAll('δεν εχει ελευθερο αυτοκινητο', '');
  return plain.match(NOT_TODAY) ?? [];
}

test('texts: both languages have the same parts', () => {
  assert.deepEqual(parts(START_PAGE_TEXTS.el), parts(START_PAGE_TEXTS.en));
  assert.deepEqual(parts(CALLBACK_FORM_TEXTS.el), parts(CALLBACK_FORM_TEXTS.en));
});

test('texts: the form has one for every allowed value, in the order of the lists', () => {
  for (const lang of LANGUAGES) {
    const { districts, sides, languages, sources } = CALLBACK_FORM_TEXTS[lang];
    assert.deepEqual(Object.keys(districts), [...LICENCE_DISTRICTS]);
    assert.deepEqual(Object.keys(sides), [...CALLBACK_SIDES]);
    assert.deepEqual(Object.keys(languages), [...CALLBACK_LANGUAGES]);
    assert.deepEqual(Object.keys(sources), [...CALLBACK_SOURCES]);
    // No text stands for two values.
    for (const choices of [districts, sides, languages, sources]) {
      assert.equal(new Set(Object.values(choices)).size, Object.keys(choices).length);
    }
  }
});

test('texts: none is empty, none has a gap', () => {
  for (const text of [...allTexts(START_PAGE_TEXTS), ...allTexts(CALLBACK_FORM_TEXTS)]) {
    assert.notEqual(text, '');
    assert.equal(text, text.replace(/\s+/g, ' ').trim());
    assert.doesNotMatch(text, /[[\](){}<>]/);
  }
});

test('page: no word promises what does not exist today', async () => {
  // The check itself must know the promises, with and without accents.
  for (const promise of ['No Commission', 'verified', 'Airport Queue', 'the price', 'View Pricing', 'Free Account', 'Χωρίς προμήθεια',
    'Δωρεάν', 'η τιμή', 'ΤΙΜΕΣ', 'επιβεβαιωμένος', 'Επαληθευμένοι οδηγοί', 'η ουρά', 'ελεύθερη εγγραφή']) {
    assert.equal(promisesIn(promise).length, 1, promise);
  }

  const read = [...allTexts(START_PAGE_TEXTS), ...allTexts(CALLBACK_FORM_TEXTS)];
  for (const lang of LANGUAGES) {
    read.push(visibleText(page(lang, OPERATOR)), visibleText(page(lang, null)), visibleText(await pageWithForm(lang)));
  }
  for (const text of read) assert.deepEqual(promisesIn(text), [], text);
});

for (const lang of LANGUAGES) {
  const t = START_PAGE_TEXTS[lang];
  const form = CALLBACK_FORM_TEXTS[lang];
  const always = [t.forWhom, t.headline, t.intro, t.facts, t.howHeading, t.what.heading, t.what.text, t.how.heading, ...t.how.steps, t.who.heading, t.who.text];

  test(`page (${lang}): the address shows this language and follows the switch of the form`, () => {
    pageElement(lang, OPERATOR, false);
    const { type, props } = PAGES[lang]();
    assert.equal(type, StartPage);
    assert.deepEqual(props, { lang, operator: getOperator(), callbackForm: isOn('callbackForm') });
  });

  test(`page (${lang}): language, headings and the way to the other language`, () => {
    for (const operator of [OPERATOR, null]) {
      const html = page(lang, operator);
      assert.match(html, new RegExp(`^<div lang="${lang}"`));
      assert.deepEqual(html.match(/<h[1-6]/g), ['<h1', '<h2', '<h3', '<h3', '<h3']);
      const other = t.otherLanguage;
      assert.notEqual(other.lang, lang);
      assert.equal(other.href, ADDRESS[other.lang]);
      const link = html.match(new RegExp(`<a[^>]*>${other.name}</a>`))?.[0];
      for (const part of [` href="${other.href}"`, ` lang="${other.lang}"`, ` hrefLang="${other.lang}"`]) assert.ok(link?.includes(part), part);
    }
  });

  test(`page (${lang}): with operator data everything is there and works`, () => {
    const html = page(lang, OPERATOR);
    const lines = visibleText(html).split('\n').filter(Boolean);
    const { buttons, hint, facts, note, runBy, phone, email } = t.contact;
    for (const text of [...always, ...buttons.map((button) => button.label), facts, note]) assert.ok(lines.includes(text), text);
    assert.ok(lines.includes(`${hint} +357 99 123456`));
    assert.ok(lines.includes(`${runBy} Example Board Ltd, 1 Example Street, Nicosia.`));
    assert.ok(lines.includes(`${phone} +357 99 123456, 09:00-18:00.`));
    assert.ok(lines.includes(`${email} office@example.test.`));

    const links = linksOf(html);
    const chats = links.filter((link) => link.startsWith('https://wa.me/')).map((link) => new URL(link));
    assert.deepEqual(chats.map((chat) => chat.pathname), ['/35799123456', '/35799123456']);
    assert.deepEqual(chats.map((chat) => chat.searchParams.get('text')), buttons.map((button) => button.message));
    assert.deepEqual(links.filter((link) => !link.startsWith('https://wa.me/')), [
      t.otherLanguage.href, '/auth/login', 'tel:+35799123456', 'tel:+35799123456', 'mailto:office@example.test',
    ]);
  });

  test(`page (${lang}): without hours the sentence ends after the number`, () => {
    const lines = visibleText(page(lang, { ...OPERATOR, OPERATOR_HOURS: '' })).split('\n');
    assert.ok(lines.includes(`${t.contact.phone} +357 99 123456.`));
  });

  test(`page (${lang}): without operator data nothing leads nowhere and nothing is half finished`, () => {
    const html = page(lang, null);
    const text = visibleText(html);
    const lines = text.split('\n');
    for (const expected of always) assert.ok(lines.includes(expected), expected);
    for (const missing of allTexts(t.contact)) assert.ok(!text.includes(missing), missing);
    assert.deepEqual(linksOf(html), [t.otherLanguage.href, '/auth/login']);
    assert.doesNotMatch(html, /<footer|<button/);
    assert.doesNotMatch(text, /[[\](){}]|null|undefined/);
  });

  test(`page (${lang}): the form is there only with its switch and with operator data`, async () => {
    assert.doesNotMatch(page(lang, OPERATOR), /<form|<button/);
    assert.equal(page(lang, null, true), page(lang, null));
    assert.match(await pageWithForm(lang), /<form/);
  });

  test(`page (${lang}): with the form the two buttons lead to it, not to WhatsApp`, async () => {
    const html = await pageWithForm(lang);
    const { buttons, hint, facts, note, runBy, phone, email } = t.contact;
    const forms = elements(html, 'form').map(({ id }) => id);
    const choices = elements(html, 'input').filter(({ name }) => name === 'choose').map(({ value }) => value);
    assert.deepEqual(choices, ['drive', 'give']);
    assert.deepEqual(elements(html, 'button').map(({ text, form: leadsTo }) => [text, leadsTo]), [
      [buttons[0].label, forms[0]],
      [buttons[1].label, forms[1]],
      [form.send, undefined],
    ]);
    assert.deepEqual(linksOf(html), [t.otherLanguage.href, '/auth/login', 'tel:+35799123456', 'mailto:office@example.test']);

    // The line about WhatsApp goes, everything else stays in its order. The note stands directly under "Send".
    const lines = visibleText(html).split('\n').filter(Boolean);
    assert.ok(!lines.some((line) => line.startsWith(hint)));
    const order = [
      t.forWhom, t.headline, t.intro, ...buttons.map(({ label }) => label), t.facts, facts, form.send, note, t.howHeading,
      `${runBy} Example Board Ltd, 1 Example Street, Nicosia.`, `${phone} +357 99 123456, 09:00-18:00.`, `${email} office@example.test.`,
    ].map((text) => lines.indexOf(text));
    assert.ok(!order.includes(-1), order.join(' '));
    assert.deepEqual(order, [...order].sort((a, b) => a - b));
    assert.equal(lines.indexOf(note), lines.indexOf(form.send) + 1);
    for (const text of always) assert.ok(lines.includes(text), text);
  });

  test(`form (${lang}): labels, choices and what is chosen at first`, async () => {
    const html = await pageWithForm(lang);
    const labelOf = (name: string) => elements(html, 'label').find((label) => label.for === `callback-${name}`)?.text;
    for (const name of ['name', 'phone', 'district', 'language', 'source'] as const) assert.equal(labelOf(name), form[name]);

    const inputs = elements(html, 'input');
    const input = (name: string) => inputs.find(({ id }) => id === `callback-${name}`)!;
    assert.equal(input('name').autoComplete, 'name');
    assert.equal(input('phone').autoComplete, 'tel');
    assert.equal(input('phone').type, 'tel');
    // The text of a radio button stands behind it, in the same label.
    assert.deepEqual(inputs.filter(({ type }) => type === 'radio').map((radio) => [radio.name, radio.value, 'checked' in radio, radio.text]), [
      ['side', 'drive', true, form.sides.drive],
      ['side', 'give', false, form.sides.give],
    ]);

    const choicesOf = (name: string) =>
      elements(html.split(`<select id="callback-${name}"`)[1].split('</select>')[0], 'option').map(({ value, text }) => [value, text]);
    // District and source start with their empty first line, the language with the one of the page.
    assert.deepEqual(choicesOf('district'), [['', ''], ...Object.entries(form.districts)]);
    assert.deepEqual(choicesOf('source'), [['', ''], ...Object.entries(form.sources)]);
    assert.deepEqual(choicesOf('language'), Object.entries(form.languages));
    assert.deepEqual(elements(html, 'option').filter((option) => 'selected' in option).map(({ value }) => value), [lang]);
  });

  test(`form (${lang}): the field against machines is out of reach for people`, async () => {
    const hidden = (await pageWithForm(lang)).match(/<div hidden="">(.*?)<\/div>/)?.[1] ?? '';
    const inputs = elements(hidden, 'input').map(({ name, tabindex, autoComplete }) => [name, tabindex, autoComplete]);
    assert.deepEqual(inputs, [['website', '-1', 'off']]);
  });
}
