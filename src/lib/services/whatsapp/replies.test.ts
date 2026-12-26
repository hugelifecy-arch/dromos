// Tests for the answer after a leg was published over WhatsApp: its link opens a page that is there.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isOn } from '../../config/features';
import { publishedReply } from './replies';

const LIST = 'https://dromos.example/app/rides';
const LEG = 'https://dromos.example/app/ride/leg-1';

function assertLink(expected: string, jobDetails?: boolean) {
  for (const locale of ['el', 'en'] as const) {
    const answer = publishedReply('leg-1', 55, 'https://dromos.example/', locale, jobDetails);
    assert.deepEqual(answer.match(/https?:\S*/g), [expected], locale);
  }
}

test('while the page of one leg is switched off, the link opens the list of legs', () => assertLink(LIST, false));

test('with the page of one leg switched on, the link opens the published leg', () => assertLink(LEG, true));

test('the answer that goes out follows the switch of the app', () => assertLink(isOn('jobDetails') ? LEG : LIST));
