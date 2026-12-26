import test from 'node:test';
import assert from 'node:assert/strict';
import { dynamic } from './layout';

test('the server makes the post page for every request, so that its HTML has the form that the address asks for', () => {
  assert.equal(dynamic, 'force-dynamic');
});
