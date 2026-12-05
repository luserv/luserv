import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localeFromPath, rootTarget, legacyTarget } from '../src/lib/i18n/routing.ts';

test('localeFromPath', () => {
  assert.equal(localeFromPath('/es'), 'es-ES');
  assert.equal(localeFromPath('/es/negocios'), 'es-ES');
  assert.equal(localeFromPath('/en'), 'en-US');
  assert.equal(localeFromPath('/estado'), null);
  assert.equal(localeFromPath('/'), null);
});

test('rootTarget', () => {
  assert.equal(rootTarget(null, null), '/es');
  assert.equal(rootTarget(null, 'en-US,en;q=0.9'), '/en');
  assert.equal(rootTarget(null, 'es-EC,es;q=0.9,en;q=0.8'), '/es');
  assert.equal(rootTarget(null, 'fr-FR,en;q=0.5'), '/en');
  assert.equal(rootTarget(null, 'en;q=0.3,es;q=0.9'), '/es');
  assert.equal(rootTarget(null, 'fr-FR'), '/es');
  assert.equal(rootTarget('a=1; locale=en-US', 'es'), '/en');
  assert.equal(rootTarget('locale=xx', 'en'), '/en');
});

test('legacyTarget', () => {
  assert.equal(legacyTarget('/es-ES'), '/es');
  assert.equal(legacyTarget('/en-US/algo'), '/en/algo');
  assert.equal(legacyTarget('/es'), null);
});
