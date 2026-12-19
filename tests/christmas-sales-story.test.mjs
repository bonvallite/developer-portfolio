import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const story = read('app/components/ChristmasSalesStory.tsx');
const reviews = read('app/components/HomeClientReviews.tsx');
const css = read('app/components/christmas-sales-story.css');
const home = read('app/page.tsx');

test('Christmas section is additive and relative-only, linked to the team testimonial', () => {
  assert.ok(home.indexOf('<ChristmasSalesStory />') > home.indexOf('id="black-friday-result"'));
  assert.ok(home.indexOf('<ChristmasSalesStory />') < home.indexOf('id="work"'));
  assert.match(story, /\+145\.71%/);
  assert.match(story, /\+88\.81%/);
  assert.match(story, /\+27\.42%/);
  assert.match(story, /\+105\.77% Online Store sales/);
  assert.match(story, /16\.54% of combined sales from telesales/);
  assert.match(story, /14 December was the strongest combined sales day/);
  assert.match(story, /unconverted drafts are excluded/);
  assert.match(story, /prior: 130, current: 499, dod: 132\.2, wow: 283\.3/);
  assert.match(story, /const chartMax = 500/);
  assert.match(story, /\+155\.76% across all Shopify channels/);
  assert.match(story, /\+186\.14%/);
  assert.match(story, /\+251\.39%/);
  assert.match(story, /−16\.91%/);
  assert.match(story, /\+186\.86% year on year/);
  assert.match(story, /prior: 100, current: 286, max: 300/);
  assert.match(story, /calendar date, not matched weekday/);
  assert.match(story, /not incremental campaign attribution or sole individual impact/);
  assert.equal((story.match(/day: '(?:Sat|Sun|Mon|Tue|Wed|Thu|Fri)'/g) || []).length, 7);
  assert.match(story, /previous week daily average = 100/);
  assert.match(story, /href="#christmas-client-feedback"/);
  assert.match(reviews, /id="christmas-client-feedback"/);
  assert.match(reviews, /href="#christmas-sales"/);
  assert.match(reviews, /Shared with the team during the Christmas campaign/);
  assert.match(reviews, /absolutely sensational job/);
  assert.match(reviews, /jrv2-reviews-layout/);
  assert.doesNotMatch(story, /A\$|AUD\s*\d|fetch\(|localStorage/);
});

test('Christmas visual evidence uses existing tokens, native responsive layout and focus', () => {
  for (const token of ['--jrv-teal', '--jrv-muted', '--jrv-ember', '--jrv-focus']) assert.ok(css.includes('var(' + token + ')'));
  assert.match(css, /min-block-size: 44px/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /max-width: 480px/);
  assert.match(story, /Current week index:/);
  assert.match(story, /Previous week index:/);
});
