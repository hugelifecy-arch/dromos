// Tests for the start page: its texts, and the finished page in both languages
// and both states (with and without the data of who runs Dromos).

import assert from 'node:assert/strict';
import { test } from 'node:test';
import React, { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import EnglishStartPage from '@/app/en/page';
import GreekStartPage from '@/app/page';
import { START_PAGE_TEXTS } from '@/lib/content/start-page';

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

// The real page of this language, with these settings and no others.
function page(lang: 'el' | 'en', settings: typeof OPERATOR | null): string {
  for (const setting of Object.keys(OPERATOR)) delete process.env[setting];
  Object.assign(process.env, settings);
  return renderToStaticMarkup(createElement(PAGES[lang]));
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
});

test('texts: none is empty, none has a gap', () => {
  for (const text of allTexts(START_PAGE_TEXTS)) {
    assert.notEqual(text, '');
    assert.equal(text, text.replace(/\s+/g, ' ').trim());
    assert.doesNotMatch(text, /[[\](){}<>]/);
  }
});

test('page: no word promises what does not exist today', () => {
  // The check itself must know the promises, with and without accents.
  for (const promise of ['No Commission', 'verified', 'Airport Queue', 'the price', 'View Pricing', 'Free Account', 'Χωρίς προμήθεια',
    'Δωρεάν', 'η τιμή', 'ΤΙΜΕΣ', 'επιβεβαιωμένος', 'Επαληθευμένοι οδηγοί', 'η ουρά', 'ελεύθερη εγγραφή']) {
    assert.equal(promisesIn(promise).length, 1, promise);
  }

  const read = allTexts(START_PAGE_TEXTS);
  for (const lang of LANGUAGES) read.push(visibleText(page(lang, OPERATOR)), visibleText(page(lang, null)));
  for (const text of read) assert.deepEqual(promisesIn(text), [], text);
});

for (const lang of LANGUAGES) {
  const t = START_PAGE_TEXTS[lang];
  const always = [t.forWhom, t.headline, t.intro, t.facts, t.howHeading, t.what.heading, t.what.text, t.how.heading, ...t.how.steps, t.who.heading, t.who.text];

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
}
