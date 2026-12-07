// Regression contract for the four expanded service routes.
// Source checks run in the existing Node test suite; browser keyboard QA remains separate.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const routes = ['shopify-developer', 'shopify-app-development', 'ecommerce-management', 'shopify-cro'];
test('service routes supply their expected challenges, four deliverables and five FAQs', () => {
  for (const route of routes) {
    const source = read('app/' + route + '/page.tsx');
    const section = (start, end) => source.split(start)[1]?.split(end)[0] ?? '';
    const expectedChallenges = route === 'shopify-developer' ? 5 : 4;
    assert.equal((section('challenges: [', 'deliverables: [').match(/title:/g) ?? []).length, expectedChallenges, route + ' challenges');
    assert.equal((section('deliverables: [', 'questions: [').match(/title:/g) ?? []).length, 4, route + ' deliverables');
    assert.equal((section('questions: [', '"areas": [').match(/question:/g) ?? []).length, 5, route + ' FAQs');
    assert.match(source, /alternates:\s*\{ canonical:/, route + ' canonical');
    assert.match(source, /<ServicePage content=\{content\}/, route + ' shared renderer');
  }
});
test('shared renderer keeps native keyboard-accessible FAQ and scoped headings', () => {
  const source = read('app/components/ServicePage.tsx');
  for (const id of ['service-challenges', 'service-deliverables', 'service-questions']) {
    assert.ok(source.includes('aria-labelledby="' + id + '"'), id + ' section');
    assert.ok(source.includes('id="' + id + '"'), id + ' heading');
  }
  assert.match(source, /<details key=\{item\.question\}><summary>\{item\.question\}<\/summary>/);
  assert.match(source, /content\.questions\?\.length/);
  assert.match(source, /data-jrv-intent="hiring"/);
  assert.match(source, /data-jrv-intent="project"/);
  assert.match(source, /application\/ld\+json/);
});
test('FAQ has visible keyboard focus and canonical palette tokens', () => {
  const css = read('app/components/cinematic-service.css');
  assert.match(css, /\.jrv-svc-faq summary:focus-visible/);
  assert.match(css, /\.jrv-svc-faq summary\{min-height:44px/);
  assert.match(css, /\.jrv-svc-faq details\{background:var\(--jrv-surface\)/);
});
