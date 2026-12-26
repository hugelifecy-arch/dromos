import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { FEATURES, isSwitchedOff, type FeatureKey } from './features';
import { ROUTES } from '../constants';

const SRC = path.join(__dirname, '../..');

// All open page files with their layouts, and the shared components.
function openFiles(): string[] {
  return ['app', 'components'].flatMap((folder) =>
    readdirSync(path.join(SRC, folder), { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.tsx'))
      .filter((file) => folder === 'components' || !isSwitchedOff('/' + path.dirname(file).split(path.sep).join('/')))
      .map((file) => path.join(folder, file)),
  );
}

// The page addresses in one line of code, written out or as ROUTES.name.
function pageAddresses(line: string): string[] {
  const written = line.match(/\/(app|admin|concierge)\b[\w/-]*/g) ?? [];
  const named = [...line.matchAll(/ROUTES\.(\w+)/g)].map((match) => ROUTES[match[1] as keyof typeof ROUTES]);
  return [...written, ...named];
}

const switchOf = (address: string) =>
  (Object.keys(FEATURES) as FeatureKey[]).find((key) => FEATURES[key].paths.some((p) => `${address}/`.startsWith(`${p}/`)));

test('a link to a switched-off page stands behind its switch, in the same line or up to four lines below it', () => {
  const unguarded: string[] = [];
  for (const file of openFiles()) {
    const lines = readFileSync(path.join(SRC, file), 'utf8').split('\n');
    lines.forEach((line, i) => {
      const above = lines.slice(Math.max(0, i - 4), i + 1).join('\n');
      for (const address of pageAddresses(line).filter(isSwitchedOff)) {
        if (!above.includes(`isOn('${switchOf(address)}')`)) unguarded.push(`${file}:${i + 1} ${address}`);
      }
    });
  }
  assert.deepEqual(unguarded, []);
});
