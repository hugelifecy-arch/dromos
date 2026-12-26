// Tests for what search engines and shared links see: robots.txt, the site
// map, the manifest, titles and descriptions. And that they leave the private
// areas alone.

import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { unstable_getResponseFromNextConfig } from 'next/experimental/testing/server';

import nextConfig from '../../next.config';
import { APP_DESCRIPTION, SITE_URL } from '@/lib/constants';
import { START_PAGE_TEXTS } from '@/lib/content/start-page';
import { metadata as englishPage } from './en/page';
import { metadata as greekPage } from './page';
import robots from './robots';
import sitemap from './sitemap';

const PUBLIC = join(__dirname, '../../public');
const manifest = JSON.parse(readFileSync(join(PUBLIC, 'manifest.json'), 'utf8'));

const LANGUAGES = { el: SITE_URL, en: `${SITE_URL}/en`, 'x-default': SITE_URL };

test('public address: https, without a slash at the end', () => {
  assert.match(SITE_URL, /^https:\/\/[^/]+$/);
});

test('robots.txt: everything may be opened except /api/', () => {
  assert.deepEqual(robots(), {
    rules: [{ userAgent: '*', allow: '/', disallow: '/api/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  });
});

test('site map: only the two start pages, each with both languages', () => {
  assert.deepEqual(
    sitemap().map(({ lastModified, ...entry }) => entry),
    [
      { url: SITE_URL, alternates: { languages: LANGUAGES } },
      { url: `${SITE_URL}/en`, alternates: { languages: LANGUAGES } },
    ],
  );
});

test('site map: the date is written by hand and does not move with the clock', (t) => {
  const today = sitemap();
  for (const { lastModified } of today) assert.match(String(lastModified), /^\d{4}-\d{2}-\d{2}$/);
  t.mock.timers.enable({ apis: ['Date'], now: Date.UTC(2040, 0, 1) });
  assert.deepEqual(sitemap(), today);
});

for (const [lang, metadata, locale] of [['el', greekPage, 'el_GR'], ['en', englishPage, 'en_GB']] as const) {
  test(`start page (${lang}): own title, description, true address, both languages, no picture`, () => {
    const { title, description } = START_PAGE_TEXTS[lang];
    assert.deepEqual(metadata, {
      // Without the " | Dromos" that the root layout adds.
      title: { absolute: title },
      description,
      alternates: { canonical: LANGUAGES[lang], languages: LANGUAGES },
      openGraph: { type: 'website', siteName: 'Dromos', url: LANGUAGES[lang], locale, title, description },
    });
  });
}

test('root layout: true title and description, nothing about robots, key words or pictures', async () => {
  // Only the build knows fonts and style files, so two empty ones stand in.
  require('next/font/google').Inter = () => ({ className: '' });
  require.extensions['.css'] = () => {};
  const { metadata } = await import('./layout');

  // The pages of the app put their own title in front, for example "Feed | Dromos".
  assert.deepEqual(metadata.title, { default: 'Dromos', template: '%s | Dromos' });
  assert.equal(metadata.description, APP_DESCRIPTION);
  assert.equal(metadata.openGraph?.title, 'Dromos');
  assert.equal(metadata.openGraph?.description, APP_DESCRIPTION);
  assert.equal(String(metadata.metadataBase), `${SITE_URL}/`);
  for (const name of ['robots', 'keywords', 'icons', 'twitter']) assert.ok(!(name in metadata), name);
});

test('private areas: every answer says noindex, also a redirect or "not found", the start pages do not', async () => {
  const robotsTag = async (address: string) =>
    (await unstable_getResponseFromNextConfig({ url: `${SITE_URL}${address}`, nextConfig })).headers.get('x-robots-tag');

  for (const address of [
    // Pages, and addresses that lead a visitor to the login
    '/app', '/app/rides', '/app/driver/1', '/admin', '/admin/users', '/auth/login', '/auth/callback', '/auth/logout',
    // Switched off or never there
    '/app/airport', '/auth/register', '/concierge', '/concierge/embed/hotel', '/j/abc', '/app/nothing/here',
    '/api/empty-legs', '/api/nothing',
  ]) {
    assert.equal(await robotsTag(address), 'noindex, nofollow', address);
  }
  for (const address of ['/', '/en', '/robots.txt', '/sitemap.xml', '/apple']) assert.equal(await robotsTag(address), null, address);
});

test('private areas: their layouts say the same in the page itself', async () => {
  for (const area of ['app', 'admin', 'auth', 'concierge/(portal)']) {
    const { metadata } = await import(`./${area}/layout`);
    assert.deepEqual(metadata?.robots, { index: false, follow: false }, area);
  }
});

test('manifest: the same name and description as the root layout', () => {
  assert.equal(manifest.name, 'Dromos');
  assert.equal(manifest.description, APP_DESCRIPTION);
});

test('manifest and root layout name no file that does not exist', () => {
  for (const source of [join(PUBLIC, 'manifest.json'), join(__dirname, 'layout.tsx')]) {
    for (const [file] of readFileSync(source, 'utf8').matchAll(/[\w./-]+\.(?:png|ico|svg|jpe?g|webp|json)\b/g)) {
      assert.ok(existsSync(join(PUBLIC, file)), `${file} does not exist`);
    }
  }
});
