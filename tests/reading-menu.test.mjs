import { readFileSync, existsSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('FengShui is unlisted, contact-first and contains all five prices', () => {
  const page = read('app/FengShui/page.tsx');
  for (const price of ['₱300', '₱500', '₱1,000', '₱1,500', '₱2,000']) assert.ok(page.includes(price));
  assert.match(page, /index: false, follow: false/);
  assert.match(read('next.config.ts'), /source: '\/FengShui\/:path\*'/);
  assert.doesNotMatch(read('app/sitemap.ts'), /['"]\/FengShui['"]/);
  assert.match(read('app/components/QuickContactDock.tsx'), /'\/FengShui'/);
  assert.ok(!existsSync(new URL('../app/reading/page.tsx', import.meta.url)), 'superseded preview route removed');
  assert.ok(page.indexOf('aria-label="Contact at payment"') < page.indexOf('aria-labelledby="packages-title"'));
  assert.match(page, /J\*{3}R RY V\*{6}/);
});

test('configuration-backed contact and accessible icon-only copy', () => {
  const page = read('app/FengShui/page.tsx');
  assert.match(page, /process\.env\.READING_CONTACT_NUMBER/);
  assert.doesNotMatch(page, /\b09\d{9}\b/);
  assert.match(page, /https:\/\/api\.whatsapp\.com\/send/);
  assert.match(page, /rel="noopener noreferrer"/);
  assert.match(page, /referrerPolicy="no-referrer"/);
  assert.match(page, /if \(!\/\^09/);
  const copy = read('app/FengShui/CopyNumber.tsx');
  assert.match(copy, /navigator\.clipboard\.writeText\(number\)/);
  assert.match(copy, /document\.execCommand\('copy'\)/);
  assert.match(copy, /readOnly value=\{number\}/);
  assert.match(copy, /aria-label="Copy GCash number"/);
  assert.match(copy, /field\.select\(\)/);
  assert.match(copy, /role="status"/);
  assert.doesNotMatch(copy, /\{status === 'copied' \? 'Copied' : 'Copy'\}/);
  assert.match(read('app/FengShui/reading.module.css'), /width: 52px;\s*min-height: 52px/);
});

test('FengShui exposes one WhatsApp text link and no package actions or optional analytics UI', () => {
  const page = read('app/FengShui/page.tsx');
  assert.equal((page.match(/<a\s/g) ?? []).length, 1);
  assert.match(page, /className=\{styles\.whatsappLink\}/);
  assert.match(page, /\{contact\.whatsappDisplay\}/);
  assert.doesNotMatch(page, /packageAction|Piliin ito|<button\b/);
  const css = read('app/FengShui/reading.module.css');
  assert.doesNotMatch(css, /\.packageAction|\.whatsappAction/);
  const consent = read('app/components/ConsentManager.tsx');
  assert.match(consent, /pathname === '\/FengShui'/);
  assert.match(consent, /return informationOnly \? null : <PortfolioConsentManager \/>/);
  assert.match(consent, /choice === 'accepted' && <Analytics \/>/);
});

test('FengShui uses the approved warm editorial palette and route-local licensed fonts', () => {
  const page = read('app/FengShui/page.tsx');
  const css = read('app/FengShui/reading.module.css');
  assert.match(page, /import localFont from 'next\/font\/local'/);
  assert.match(page, /displayFont\.variable.*bodyFont\.variable/);
  assert.match(page, /CormorantGaramond\.woff2/);
  assert.match(page, /DMSans\.woff2/);
  assert.doesNotMatch(page, /next\/font\/google/);
  for (const font of ['CormorantGaramond', 'DMSans']) {
    const binary = readFileSync(new URL('../app/FengShui/fonts/' + font + '.woff2', import.meta.url));
    assert.equal(binary.subarray(0, 4).toString(), 'wOF2');
    assert.ok(binary.length > 10000 && binary.length < 160000);
    assert.match(read('app/FengShui/fonts/' + font + '-OFL.txt'), /SIL OPEN FONT LICENSE/);
  }
  for (const [token, value] of Object.entries({
    paper: '#faf6ee', surface: '#fffdf8', ink: '#1f2a24', secondary: '#66665a',
    gold: '#b08d57', 'gold-text': '#8a6a35', line: '#e8dfcc',
    whatsapp: '#1f7a4c', accent: '#9e3b2c',
  })) assert.ok(css.includes('--reading-' + token + ': ' + value));
  assert.match(css, /color-scheme: light/);
  assert.match(css, /text-wrap: balance/);
  assert.match(css, /text-wrap: pretty/);
  assert.match(css, /@media \(max-width: 360px\)\s*{\s*\.hero h1 { font-size: 2\.25rem; }/);
  assert.match(css, /\.copyRow button { width: 48px; min-height: 52px; }/);
  assert.match(css, /max-width: min\(17ch, 100%\)/);
  assert.match(css, /list-style: decimal/);
  assert.match(css, /@media \(forced-colors: active\)/);
  assert.doesNotMatch(css, /@font-face|@import|url\(|@keyframes/);
  const linkRule = css.match(/\.whatsappLink\s*{[^}]+}/)?.[0] ?? '';
  assert.match(linkRule, /text-decoration: underline/);
  assert.doesNotMatch(linkRule, /background:|border-radius:/);
});


test('expanded menu renders all five explanatory sections and numbered inclusions without additional actions', () => {
  const page = read('app/FengShui/page.tsx');
  const data = page.match(/const packages = (\[[\s\S]*?\]) as const;/);
  assert.ok(data);
  const offers = JSON.parse(data[1]);
  assert.deepEqual(offers.map(offer => offer.features.length), [5, 8, 8, 8, 6]);
  assert.ok(offers.every(offer => offer.why && offer.description));
  for (const text of ['Why choose this?', 'Features and Benefits', "What's Included", 'Paano umorder?', 'Paalala:', 'exact time of birth', 'OTP, PIN, o password']) assert.ok(page.includes(text));
  assert.match(page, /<ol className=\{styles\.features\}>/);
  assert.doesNotMatch(page, /Button label|Piliin ang ₱/);
});
