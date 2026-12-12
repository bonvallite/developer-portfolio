// Contract checks for separate merchant and hiring contact journeys.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const service = read('app/components/ServicePage.tsx');
const form = read('app/components/ProjectEnquiryForm.tsx');
const submit = read('app/actions/project-enquiry.ts');

test('all four service routes retain their canonicals and use the shared project form', () => {
  for (const route of ['shopify-developer','ecommerce-management','shopify-cro','shopify-app-development']) {
    const source = read('app/' + route + '/page.tsx');
    assert.ok(source.includes("canonical: '/" + route + "'"), route + ': canonical missing');
    assert.match(source, /<ServicePage content=\{content\} \/>/);
  }
  assert.match(service, /<ProjectEnquiryForm/);
  assert.match(service, /<BookCall/);
  assert.match(service, /href="#contact"/);
  assert.doesNotMatch(service, /mailto:|hiringEnquiry/);
});

test('hiring is reachable from Experience and Résumé without submitting a merchant enquiry', () => {
  for(const route of ['experience','resume']) {
    const source = read('app/' + route + '/page.tsx');
    assert.match(source, /href=\{hiringEmail\}/);
    assert.match(source, /data-jrv-intent="hiring"/);
    assert.doesNotMatch(source, /<ProjectEnquiryForm/);
  }
  assert.match(read('lib/hiring-contact.ts'), /mailto:hello@jrvallite\.com/);
  assert.match(read('next.config.ts'), /destination: '\/experience#hiring-contact'/);
});

test('project submission uses server validation and keeps preview traffic away from the provider', () => {
  assert.match(form, /useActionState\(submitProjectEnquiry.bind/);
  assert.match(form, /data-clarity-mask="true"/);
  assert.doesNotMatch(form, /gtag\(|dataLayer|localStorage|sendBeacon\(/);
  const providerCall = submit.indexOf("await fetch('https://api.web3forms.com/submit'");
  assert.ok(providerCall > submit.indexOf('if (preview)'));
  assert.match(submit, /response\.ok && \(await response\.json\(\)\)\.success === true/);
  assert.match(submit, /JSON\.stringify\(\{ access_key: delivery, subject:[^,]+, name, email, store, message, source \}\)/);
  const css = read('app/components/project-enquiry.css');
  assert.match(css, /min-block-size:44px/);
  assert.match(css, /var\(--jrv-surface\)/);
});
