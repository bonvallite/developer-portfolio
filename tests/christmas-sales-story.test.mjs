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
  assert.match(story, /\+155\.76%/);
  assert.match(story, /\+96\.32%/);
  assert.match(story, /\+27\.92%/);
  assert.match(story, /14 December was the strongest sales day/);
  assert.match(story, /prior: 129, current: 520, dod: 138\.6, wow: 303\.3/);
  assert.match(story, /const chartMax = 550/);
  assert.match(story, /\+186\.86%/);
  assert.match(story, /\+237\.97%/);
  assert.match(story, /−13\.22%/);
  assert.match(story, /prior: 100, current: 287, max: 300/);
  assert.doesNotMatch(story, /telesales|telephone|draft orders|online store|combined sales|all shopify channels/i);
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
