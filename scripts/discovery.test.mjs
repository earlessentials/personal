import test from 'node:test';
import assert from 'node:assert/strict';
import { validatePages, pages, xml } from './discovery.mjs';
test('public registry rejects paid endpoints, queries, signed URLs and duplicates', () => {
  const entry = { title: 'Public', description: 'Public description', source: 'app/page.tsx' };
  for (const path of ['/privatematter/read/', '/api/', '/studio/', '/thanks/', '/stalk/?token=secret', '/../private/']) assert.throws(() => validatePages([{ ...entry, path }]));
  assert.throws(() => validatePages([pages[0], pages[0]]));
  assert.doesNotThrow(() => validatePages(pages));
});
test('RSS escapes authored metadata', () => assert.equal(xml('A & B < C "test"'), 'A &amp; B &lt; C &quot;test&quot;'));
