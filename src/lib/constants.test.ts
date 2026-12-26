import test from 'node:test';
import assert from 'node:assert/strict';
import manifest from '../../public/manifest.json';
import { AFTER_LOGIN } from './constants';

test('the app on the home screen of a phone starts with the first page after the login', () => {
  assert.equal(manifest.start_url, AFTER_LOGIN);
});
