// 21 November 2026 regression for a public-safe Shopify–CartonCloud story.
// The event studio is an explanatory React simulation. Source tests guard the
// failure-state gates and evidence language; browser tests cover interactions.
// 26 Nov GSAP extension: manual selections still announce politely, but
// autoplay disables repetitive live-region announcements while it progresses.
// Closing project/hiring links are static; no lead API or form is introduced.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const page = read('app/carrier-system-integration/page.tsx');
const studio = read('app/carrier-system-integration/IntegrationLab.tsx');
const studioCss = read('app/carrier-system-integration/integration-lab.css');
const routeCss = read('app/carrier-system-integration/carrier-system-showcase.css');

test('CartonCloud case study separates application and integration evidence', () => {
  assert.match(page, /cc-contributions/);
  assert.match(page, /I built the application layer\./);
  assert.match(page, /I built the integration paths\./);
  assert.match(page, /Successful API reads do not establish successful consignment creation/);
  assert.match(page, /not proof of universal tracking or delivery-date synchronisation/);
  assert.match(page, /CaseStudyContext/);
  assert.match(page, /carrier-system-showcase\.css/);
  assert.match(page, /<IntegrationLab\s*\/>/);
  assert.match(page, /id="event-studio"|href="#event-studio"/);
  assert.match(page, /\/#work/);
  assert.match(page, /CARRIER_SYSTEM_INTEGRATION\.md/);
});

test('CartonCloud story offers safe and relevant project and hiring follow-up', () => {
  assert.ok(page.includes('id="integration-contact"'));
  assert.ok(page.includes('aria-labelledby="cc-engage-title"'));
  assert.ok(page.includes('mailto:hello@jrvallite.com?subject=Shopify%20integration%20project%20%7C%20JRV'));
  assert.ok(page.includes('Explore Shopify experience'));
  assert.ok(page.includes('href="/experience"'));
  assert.ok(page.includes('Read technical documentation'));
  assert.ok(page.includes('Explore other projects'));
  assert.ok(page.includes('not guaranteed operational results'));
  assert.ok(routeCss.includes('.cc-page .cc-engage-actions'));
  assert.ok(routeCss.includes('.cc-page .cc-engage{grid-template-columns:1fr}'));
  assert.ok(routeCss.includes('.cc-page .cc-evidence-accent.is-open'));
  for (const disallowed of ['text-[#d8b27c]', 'text-[#d9b47c]', '<form', 'onSubmit=', 'sendBeacon(', 'XMLHttpRequest']) {
    assert.ok(!page.includes(disallowed), 'Outdated styling or lead collection pattern: ' + disallowed);
  }
});

test('event studio stops at invalid sender or failed Shopify write', () => {
  assert.match(studio, /type Scenario = 'normal' \| 'invalid' \| 'writeFailed'/);
  assert.match(studio, /scenario === 'invalid' \? 1 : scenario === 'writeFailed' \? 4 : null/);
  assert.match(studio, /const blocked = stopAt !== null && step === stopAt/);
  assert.match(studio, /disabled=\{futureBlocked\}/);
  assert.match(studio, /const canAdvance = !blocked && step < stages\.length - 1/);
  assert.match(studio, /setMode\(option\.key\)/);
  assert.match(studio, /setStep\(stopAt === null \? index : Math\.min\(index, stopAt\)\)/);
  assert.match(studio, /Inspect safe recovery/);
  assert.match(studio, /No downstream write or success notification is represented/);
  assert.match(studio, /not deployed Worker source or a live API trace/i);
  assert.match(studio, /aria-pressed=\{scenario === option\.key\}/);
  assert.match(studio, /aria-live=\{playing \? 'off' : 'polite'\} aria-atomic="true"/);
  assert.match(studio, /const last = stopAt \?\? stages\.length - 1/);
});

test('public illustrations do not connect to merchant systems or introduce media dependencies', () => {
  assert.doesNotMatch(studio, /fetch\(|navigator\.sendBeacon|XMLHttpRequest|gtag\(|localStorage|sessionStorage/);
  assert.doesNotMatch(studio, /api\.shopify\.com|cartoncloud\.com\/api|authorization:\s*['"]/i);
  assert.match(studio, /No credentials, shop names, order identifiers/);
  assert.match(studioCss, /#38c7bc/i);
  assert.match(studioCss, /#f28c52/i);
  assert.match(routeCss, /--cc-ink:#0b1419/);
  assert.match(studioCss, /prefers-reduced-motion:reduce/);
  assert.match(routeCss, /max-width:490px/);
  assert.doesNotMatch(studioCss + routeCss, /https?:\/\/|url\(/);
});


// 11 Dec: independently authored local-delivery architecture, no live requests.
test('local delivery chapter preserves Shopify constraints, evidence and separate responsibilities', () => {
  const architecture = read('app/carrier-system-integration/LocalDeliveryArchitecture.tsx');
  const chapter = page.split('id="local-delivery-engineering"')[1].split('<span className="overline">05 / EVIDENCE & QA')[0];
  assert.match(page, /href="#local-delivery-engineering"/);
  assert.match(chapter, /native Local Delivery cannot be edited/);
  assert.match(chapter, /Add order line item action/);
  assert.match(chapter, /standard shipping/);
  assert.match(chapter, /neither converts the order nor depends on gift automation completion/);
  assert.match(chapter, /still require end-to-end validation/);
  assert.match(chapter, /<LocalDeliveryArchitecture\/>/);
  assert.match(architecture, /Choose one path based on the current destination/);
  assert.match(architecture, /Exclude from carrier routing/);
  assert.match(architecture, /Carrier system consignment/);
  assert.match(architecture, /Acceptance into the queue is not proof of a completed write/);
  assert.match(architecture, /At-least-once delivery is not exactly-once/);
  assert.match(architecture, /Customer notification receipt is a separate acceptance check/);
  assert.match(architecture, /<ol className="cc-local-state-flow" role="list"/);
  assert.match(architecture, /<ol className="cc-local-stages" role="list"/);
  assert.doesNotMatch(architecture, /['"]use client['"]|fetch\(|XMLHttpRequest|sendBeacon|localStorage|https?:\/\//);
  assert.doesNotMatch(chapter + architecture, /\.workers\.dev|\.myshopify\.com|gid:\/\/shopify\/[A-Za-z]+\/\d+|PA_REQUEST_/i);
  const localCss = routeCss.slice(routeCss.indexOf('/* 11 Dec 2026: local-delivery'));
  assert.doesNotMatch(localCss, /#[0-9a-f]{3,8}\b|transition:\s*all|@keyframes/i);
  assert.match(localCss, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(localCss, /max-width:760px/);
  assert.match(localCss, /cc-local-branches::before\{display:none\}/);
  assert.match(localCss, /cc-local-jump:focus-visible/);
});


test('local delivery walkthrough uses scoped GSAP without hiding the underlying server diagram', () => {
  const architecture = read('app/carrier-system-integration/LocalDeliveryArchitecture.tsx');
  const motion = read('app/carrier-system-integration/LocalDeliveryMotion.tsx');
  assert.match(architecture, /<LocalDeliveryMotion mode="routing">/);
  assert.match(architecture, /<LocalDeliveryMotion mode="milestones">/);
  assert.match(motion, /^'use client';/);
  assert.match(motion, /gsap\.registerPlugin\(useGSAP\)/);
  assert.match(motion, /gsap\.timeline/);
  assert.match(motion, /gsap\.matchMedia\(\)/);
  assert.match(motion, /prefers-reduced-motion: no-preference/);
  assert.match(motion, /prefers-reduced-motion: reduce/);
  assert.match(motion, /revertOnUpdate: true/);
  assert.match(motion, /media\.revert\(\)/);
  assert.match(motion, /window\.clearTimeout\(timer\)/);
  assert.match(motion, /preference\.removeEventListener\('change', sync\)/);
  assert.match(motion, /Math\.min\(index \+ 1, last\)/);
  assert.match(motion, /if \(step >= last\)/);
  assert.match(motion, /aria-live=\{playing \? 'off' : 'polite'\}/);
  assert.match(motion, /disabled=\{!ready \|\| reduced\}/);
  assert.match(motion, /Address cannot be verified/);
  assert.match(motion, /Neither delivery path is claimed/);
  assert.match(motion, /No new delivery event is represented/);
  assert.match(motion, /No successful write is represented/);
  assert.doesNotMatch(motion, /fetch\(|XMLHttpRequest|sendBeacon|localStorage|ScrollTrigger|ScrollSmoother|opacity:\s*0|visibility:\s*'hidden'|https?:\/\//);
  const targets = new Set([...architecture.matchAll(/data-local-stage="([^"]+)"/g)].map(match => match[1]));
  for (const [prefix, count] of [['local', 4], ['carrier', 4], ['milestone', 5]]) {
    for (let index = 0; index < count; index++) targets.add(prefix + '-' + index);
  }
  for (const match of motion.matchAll(/\['([a-z-]+\d*)', '/g)) {
    assert.ok(targets.has(match[1]), 'Walkthrough stage has a server-rendered node: ' + match[1]);
  }
});
