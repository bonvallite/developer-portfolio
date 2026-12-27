import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('reading menu is unlisted and contains all five prices', () => {
  const page = read('app/reading/page.tsx');
  for (const price of ['₱300', '₱500', '₱1,000', '₱1,500', '₱2,000']) assert.ok(page.includes(price));
  assert.match(page, /index: false, follow: false/);
  assert.match(read('next.config.ts'), /source: '\/reading\/:path\*'/);
  assert.doesNotMatch(read('app/sitemap.ts'), /['"]\/reading['"]/);
  assert.match(read('app/components/QuickContactDock.tsx'), /'\/reading'/);
});

test('contact is configuration-backed and safe to copy or open', () => {
  const page = read('app/reading/page.tsx');
  assert.match(page, /process\.env\.READING_CONTACT_NUMBER/);
  assert.doesNotMatch(page, /\b09\d{9}\b/);
  assert.match(page, /https:\/\/api\.whatsapp\.com\/send/);
  assert.match(page, /rel="noopener noreferrer"/);
  assert.match(page, /referrerPolicy="no-referrer"/);
  assert.match(page, /if \(!\/\^09/);
  const copy = read('app/reading/CopyNumber.tsx');
  assert.match(copy, /navigator\.clipboard\.writeText\(number\)/);
  assert.match(copy, /readOnly/);
  assert.match(copy, /current\?\.select\(\)/);
  assert.match(copy, /role="status"/);
  assert.match(read('app/reading/reading.module.css'), /min-height: 48px/);
});
