import test from 'node:test';
import assert from 'node:assert/strict';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import RidesPage from './page';

// tsx turns the JSX of the page into calls of a global React
Object.assign(globalThis, { React });

test('the status line is in the page from the start: a screen reader only says changes of a line that was there before', () => {
  const html = renderToStaticMarkup(React.createElement(RidesPage));
  const lines = [...html.matchAll(/<(\w+) role="status"[^>]*>(.*?)<\/\1>/g)].map((match) => match[2]);
  assert.deepEqual(lines, ['Loading available legs...']);
});
