// Test for the login page: it offers a new account only while the registration is on.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import React, { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { isOn } from '@/lib/config/features';
import LoginPage from './page';

// The test runner turns JSX into React.createElement and leaves React to us.
Object.assign(globalThis, { React });

test('Sign Up and Google are there only while the registration is on, otherwise the page says so', () => {
  const html = renderToStaticMarkup(createElement(LoginPage));
  const open = isOn('registration');
  assert.equal(html.includes('Sign Up'), open);
  assert.equal(html.includes('Google'), open);
  assert.equal(html.includes('New accounts are not open yet.'), !open);
  assert.equal(/<a [^>]*href="\/en"[^>]*>About Dromos<\/a>/.test(html), !open);

  // Everybody who has an account signs in with e-mail and password.
  assert.match(html, /<input type="email"/);
  assert.match(html, /<input type="password"/);
  assert.match(html, /<button type="submit"[^>]*>Sign In<\/button>/);
});
