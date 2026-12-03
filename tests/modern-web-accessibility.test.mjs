// Source-level safeguards complement the existing rendered homepage QA.
// These checks do not establish WCAG conformance or browser execution.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('homepage and shared preview decoration do not loop indefinitely', () => {
  for (const path of ['app/cinematic-home.css','app/components/featured-systems-lab.css','app/globals.css']) {
    const source = read(path);
    assert.doesNotMatch(source, /animation:[^;{}]*(?:jrv2-pulse|jrv2-float|jrv2-flagship-travel|pa-preview-skeleton)[^;{}]*infinite/, path);
  }
  assert.match(read('app/cinematic-home.css'), /prefers-reduced-motion:no-preference/);
  assert.match(read('app/components/GsapHeroMotion.tsx'), /prefers-reduced-motion: no-preference/);
});

test('native navigation and keyboard skip remain available in server markup', () => {
  const page = read('app/page.tsx');
  const menu = read('app/components/MobileNavigation.tsx');
  assert.match(page, /href="#main-content"/);
  assert.match(page, /id="main-content" tabIndex=\{-1\}/);
  assert.match(page, /<nav aria-label="Mobile navigation">/);
  assert.match(menu, /<details ref=\{menu\}/);
  assert.match(menu, /<summary ref=\{summary\}/);
  assert.match(menu, /event\.key !== 'Escape'/);
  assert.match(menu, /summary\.current\?\.focus\(\)/);
  assert.match(menu, /event\.currentTarget\.contains\(event\.relatedTarget\)/);
});

test('gallery keyboard scope, group names and 44px selection areas', () => {
  const gallery = read('app/experience/StorefrontShowcase.tsx');
  const css = read('app/globals.css');
  assert.match(gallery, /event\.target !== event\.currentTarget/);
  assert.match(gallery, /role="group" aria-label="Choose a storefront by position"/);
  assert.match(css, /\.cinematic-showcase-progress\{[^}]*flex-wrap:wrap/);
  for (const selector of ['cinematic-showcase-progress','cinematic-showcase-index','cinematic-showcase-navigation']) {
    const rule = css.match(new RegExp('\\.'+selector+' button\\{([^}]+)\\}'))?.[1] || '';
    assert.match(rule, /min-width:44px/, selector);
    assert.match(rule, /min-height:44px/, selector);
  }
});
