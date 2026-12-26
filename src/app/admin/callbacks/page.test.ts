// Tests for the list of numbers in the office, used as in a browser. A small server plays the data interface, and
// FakeNode plays the few parts of a browser page that React needs.

import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, test, type TestContext } from 'node:test';
import { setTimeout as wait } from 'node:timers/promises';
import { AppRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import React, { createElement } from 'react';
import { createRoot } from 'react-dom/client';

import CallbacksPage from './page';

const ELEMENT = 1;
const TEXT = 3;
const DOCUMENT = 9;

class FakeNode extends EventTarget {
  parentNode: FakeNode | null = null;
  childNodes: FakeNode[] = [];
  attributes: Record<string, string> = {};

  constructor(readonly nodeType: number, readonly tagName: string, public nodeValue = '') {
    super();
  }

  get ownerDocument() { return fakeDocument; }
  get firstChild() { return this.childNodes[0] ?? null; }
  get lastChild() { return this.childNodes.at(-1) ?? null; }
  get textContent(): string { return this.nodeValue + this.childNodes.map((child) => child.textContent).join(''); }
  set textContent(text: string) {
    this.childNodes = [];
    if (text) this.appendChild(fakeDocument.createTextNode(text));
  }

  setAttribute(name: string, value: string) { this.attributes[name] = value; }
  appendChild(child: FakeNode) { this.insertBefore(child, null); }
  insertBefore(child: FakeNode, next: FakeNode | null) {
    this.childNodes.splice(next ? this.placeOf(next) : this.childNodes.length, 0, child);
    child.parentNode = this;
  }
  removeChild(child: FakeNode) {
    this.childNodes.splice(this.placeOf(child), 1);
    child.parentNode = null;
  }

  // A browser stops with an error as well when the child is somewhere else.
  private placeOf(child: FakeNode): number {
    const place = this.childNodes.indexOf(child);
    if (place === -1) throw new Error(`"${child.textContent}" is not a child of this ${this.tagName}`);
    return place;
  }
}

const fakeDocument = Object.assign(new FakeNode(DOCUMENT, 'document'), {
  cookie: '',
  createElement: (name: string) => new FakeNode(ELEMENT, name),
  createElementNS: (_: string, name: string) => new FakeNode(ELEMENT, name),
  createTextNode: (text: string) => new FakeNode(TEXT, 'text', text),
});

Object.assign(globalThis, {
  // The test runner turns JSX into React.createElement and leaves React to us.
  React,
  document: fakeDocument,
  window: { document: fakeDocument, location: { href: 'http://localhost/admin/callbacks' }, HTMLIFrameElement: class {} },
  confirm: () => true,
  // The sign-in library would open one, and the test would never end.
  BroadcastChannel: undefined,
});

// The one number in the database, and whether the database answers with an error.
const entry = {
  id: '1', name: 'Μαρία', phone: '+35799654321', district: 'larnaca', side: 'drive', language: 'el', source: null,
  created_at: '2026-12-26T10:00:00+00:00', called_at: null as string | null,
};
let broken = false;

const server = createServer(async (request, response) => {
  let body = '';
  for await (const part of request) body += part;
  if (body && !broken) entry.called_at = JSON.parse(body).called_at;
  response.writeHead(broken ? 500 : 200, { 'content-type': 'application/json' });
  response.end(JSON.stringify(broken ? { message: 'broken' } : [entry]));
});
before(async () => {
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  process.env.NEXT_PUBLIC_SUPABASE_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon';
});
after(() => {
  server.closeAllConnections();
  server.close();
});

function openList(t: TestContext) {
  t.mock.method(console, 'error', () => {});
  const refresh = t.mock.fn();
  const page = fakeDocument.createElement('main');
  const root = createRoot(page as never);
  root.render(createElement(AppRouterContext.Provider, { value: { refresh } as never }, createElement(CallbacksPage)));
  t.after(() => {
    root.unmount();
    entry.called_at = null;
    broken = false;
  });

  const nodes = (from = page): FakeNode[] => [from, ...from.childNodes.flatMap((child) => nodes(child))];
  const button = (text: string) => nodes().find((node) => node.tagName === 'button' && node.textContent === text);
  return {
    // Waits two seconds at most, so that a failing test comes to its end.
    async shows(text: string, called?: boolean) {
      const there = () => page.textContent.includes(text)
        && (called === undefined || button('Called')?.attributes['aria-pressed'] === String(called));
      for (let i = 0; i < 200 && !there(); i++) await wait(10);
      assert.ok(there(), `"${text}" is not on the page: "${page.textContent}"`);
    },
    // React listens at the outermost element.
    press(text: string) {
      page.dispatchEvent(Object.defineProperty(new Event('click'), 'target', { value: button(text) }));
    },
    // As a browser does it: every text leaves its place, and an element with the new words comes there.
    translate() {
      for (const text of nodes().filter(({ nodeType }) => nodeType === TEXT)) {
        const translated = fakeDocument.createElement('font');
        translated.textContent = text.nodeValue;
        text.parentNode?.insertBefore(translated, text);
        text.parentNode?.removeChild(text);
      }
    },
    leave: () => root.unmount(),
    refreshed: () => refresh.mock.callCount(),
  };
}

test('translated by the browser: called, taken back, a failed click and delete', async (t) => {
  const { shows, press, translate } = openList(t);
  await shows('Μαρία', false);
  translate();
  press('Called');
  await shows('Μαρία', true);
  press('Called');
  await shows('Μαρία', false);
  broken = true;
  press('Called');
  await shows('That did not work. Try again.', false);
  broken = false;
  translate();
  press('Called');
  await shows('Μαρία', true);
  press('Delete');
  await shows('No numbers yet.');
});

test('translated by the browser: a list that could not be loaded', async (t) => {
  broken = true;
  const { shows, press, translate } = openList(t);
  await shows('The list could not be loaded.');
  translate();
  broken = false;
  press('Try again.');
  await shows('Μαρία', false);
});

test('the dashboard counts again after every change and when the list is left', async (t) => {
  const { shows, press, leave, refreshed } = openList(t);
  await shows('Μαρία', false);
  press('Called');
  await shows('Μαρία', true);
  assert.equal(refreshed(), 1);
  broken = true;
  press('Called');
  await shows('That did not work. Try again.', true);
  assert.equal(refreshed(), 1);
  broken = false;
  press('Delete');
  await shows('No numbers yet.');
  assert.equal(refreshed(), 2);
  leave();
  assert.equal(refreshed(), 3);
});
