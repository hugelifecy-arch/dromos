// Tests for loading the code of the call-back form. It is a file of its own,
// and a phone can lose the request for it.

import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import React, { createElement } from 'react';
import { renderToReadableStream } from 'react-dom/server';

import { CALLBACK_FORM_TEXTS } from '@/lib/content/callback-form';

// The test runner turns JSX into React.createElement and leaves React to us.
Object.assign(globalThis, { React });

// So many of the next requests for the file get lost.
let lost = 0;
registerHooks({
  resolve(name, context, next) {
    if (name === './CallbackForm' && lost > 0) {
      lost--;
      throw new Error('The file did not arrive');
    }
    return next(name, context);
  },
});

// Each time with a new copy of the component, because one copy keeps the file or the error that it got.
async function htmlOfForm(): Promise<string> {
  delete require.cache[require.resolve('./LazyCallbackForm')];
  const { default: LazyCallbackForm } = require('./LazyCallbackForm');
  const form = createElement(LazyCallbackForm, { lang: 'en', texts: CALLBACK_FORM_TEXTS.en, note: 'Note', phone: 'Phone' });
  return new Response(await renderToReadableStream(form, { onError: () => {} })).text();
}

test('on the server no file gets lost: the error comes out and nothing waits', async () => {
  lost = 1;
  await assert.rejects(htmlOfForm(), /The file did not arrive/);
});

test('a browser asks for the file of the form again until it arrives', async () => {
  Object.assign(globalThis, { window: {} });
  lost = 2;
  assert.match(await htmlOfForm(), /id="callback-name"/);
  assert.equal(lost, 0);
});
