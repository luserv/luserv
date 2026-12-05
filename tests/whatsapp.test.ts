import { test } from 'node:test';
import assert from 'node:assert/strict';
import { whatsappUrl } from '../src/lib/whatsapp.ts';

test('whatsappUrl', () => {
  assert.equal(whatsappUrl('Hola, ¿qué tal? & más'),
    'https://wa.me/593963299948?text=' + encodeURIComponent('Hola, ¿qué tal? & más'));
});
