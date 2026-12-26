import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { FEATURES, isOn, isSwitchedOff, type FeatureKey } from './features';

// Everything that is open. A new page or server address goes into this list or to a switch in features.ts.
const OPEN = [
  '/',
  '/en',
  '/pricing',
  '/auth/register',
  '/auth/login',
  '/auth/callback',
  '/auth/logout',
  '/auth/onboarding',
  '/app/rides',
  '/app/post',
  '/app/feed',
  '/app/notifications',
  '/app/profile',
  '/app/profile/verification',
  '/app/settings',
  '/app/driver/[id]',
  '/admin',
  '/admin/users',
  '/api/empty-legs',
  '/api/driver-verification',
  '/api/whatsapp/webhook',
];

const KEYS = Object.keys(FEATURES) as FeatureKey[];
const OFF = KEYS.filter((key) => !isOn(key)).flatMap((key) => [...FEATURES[key].paths]);

// The address of every page and route file, as its folders say. Folders in round brackets are no part of it.
function addressesInApp(): string[] {
  return readdirSync(path.join(__dirname, '../../app'), { recursive: true, encoding: 'utf8' })
    .map((file) => file.split(path.sep))
    .filter((parts) => /^(page|route)\.[jt]sx?$/.test(parts[parts.length - 1]))
    .map((parts) => '/' + parts.slice(0, -1).filter((part) => !part.startsWith('(')).join('/'));
}

// The same address with percent signs for its last letter.
const withPercentSign = (address: string) =>
  address.slice(0, -1) + '%' + address.charCodeAt(address.length - 1).toString(16);

test('every page and server address is either in the open list or switched off', () => {
  const open = addressesInApp().filter((address) => !isSwitchedOff(address));
  assert.deepEqual(open.sort(), [...OPEN].sort());
});

test('a function is on exactly when its addresses are not switched off', () => {
  for (const key of KEYS) {
    for (const address of FEATURES[key].paths) assert.equal(isSwitchedOff(address), !isOn(key), address);
  }
});

test('every address below a switched-off address is off too, a longer word is not', () => {
  for (const address of OFF) {
    assert.equal(isSwitchedOff(`${address}/123/new`), true, address);
    assert.equal(isSwitchedOff(`${address}s`), false, address);
  }
});

test('a slash at the end and percent signs for normal letters change nothing', () => {
  for (const [addresses, off] of [[OFF, true], [OPEN, false]] as const) {
    for (const address of addresses) {
      assert.equal(isSwitchedOff(`${address}/`), off, address);
      assert.equal(isSwitchedOff(withPercentSign(address)), off, address);
      assert.equal(isSwitchedOff(`${address}/%`), off, address);
    }
  }
});
