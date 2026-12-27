// Test the exact owner-approved route in real Chromium at mobile/desktop
// sizes; synthetic digits only, external WhatsApp requests intercepted.
// Clipboard is read back, not inferred from the success state.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const fixture = '09' + '0'.repeat(9);
const origin = 'http://127.0.0.1:3102';
const output = 'artifacts/case-study-browser-qa/fengshui';
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '3102'], {
  env: { ...process.env, READING_CONTACT_NUMBER: fixture },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let log = '';
server.stdout.on('data', chunk => { log += chunk; });
server.stderr.on('data', chunk => { log += chunk; });
let browser;
try {
  await mkdir(output, { recursive: true });
  let ready = false;
  for (let attempt = 0; attempt < 40; attempt++) {
    try {
      if ((await fetch(origin + '/FengShui')).ok) { ready = true; break; }
    } catch {}
    if (server.exitCode !== null) break;
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  assert.ok(ready, 'FengShui QA server ready: ' + log);
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  for (const width of [320, 390, 768, 840, 1366]) {
    const mobile = width < 600;
    const context = await browser.newContext({
      viewport: { width, height: mobile ? 844 : 900 },
      isMobile: mobile,
      hasTouch: mobile,
      permissions: ['clipboard-read', 'clipboard-write'],
      reducedMotion: 'reduce',
    });
    // Do not send messages, visit analytics vendors, or transmit any number
    // to WhatsApp. Intercept the click-to-chat navigation locally.
    const outbound = [];
    await context.route('https://api.whatsapp.com/**', route => {
      outbound.push(route.request().url());
      return route.fulfill({ status: 200, contentType: 'text/html', body: '<p>Intercepted click-to-chat test</p>' });
    });
    const analytics = [];
    await context.route(/googletagmanager\.com|clarity\.ms|vercel-insights\.com|\/_vercel\/insights/, route => {
      analytics.push(route.request().url());
      return route.abort();
    });
    // At one mobile viewport and desktop, simulate an opt-in made on the
    // portfolio previously; it must not enable tracking on this page.
    if (width !== 320) await context.addInitScript(() => {
      localStorage.setItem('jrv-optional-analytics-consent-v1', 'accepted');
    });
    try {
      const page = await context.newPage();
      const errors = [];
      const fontRequests = [];
      page.on('request', request => { if (request.resourceType() === 'font') fontRequests.push(request.url()); });
      page.on('pageerror', err => errors.push(err.message));
      const response = await page.goto(origin + '/FengShui', { waitUntil: 'domcontentloaded' });
      assert.equal(response.status(), 200);
      assert.match(response.headers()['x-robots-tag'], /noindex/i);
      await page.evaluate(async () => { await document.fonts.ready; });
      assert.equal(await page.locator('#jrv-consent-panel, .jrv-consent-settings, .jrv-consent-bootstrap').count(), 0);
      const contact = page.getByRole('region', { name: 'Contact at payment' });
      const menu = page.getByRole('region', { name: 'Piliin ang reading mo' });
      const input = contact.getByRole('textbox', { name: 'GCash number' });
      const copy = contact.getByRole('button', { name: 'Copy GCash number' });
      assert.equal(await input.inputValue(), fixture);
      assert.equal(await input.getAttribute('readonly'), '');
      assert.equal(await copy.innerText(), '', 'icon only, no text');
      const bounds = await copy.boundingBox();
      assert.ok(bounds.width >= 48 && bounds.height >= 48, '48px mobile hit target');
      assert.ok((await contact.boundingBox()).y < (await menu.boundingBox()).y, 'contact before menu');
      // Compare the layout to the requested viewport, not innerWidth alone:
      // mobile Chromium can silently expand innerWidth for overflowing text.
      const dimensions = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, inner: innerWidth }));
      assert.ok(dimensions.scroll <= width + 1 && dimensions.inner <= width + 1, `${width}px: no viewport expansion or horizontal overflow: ${JSON.stringify(dimensions)}`);
      // Premium editorial layout must remain readable rather than merely
      // shrink to fit. Inspect actual computed type, colour and number width.
      const visual = await page.evaluate(() => {
        const main = document.querySelector('main');
        const title = document.querySelector('main h1');
        const card = document.querySelector('main article');
        const feature = card.querySelector('li');
        const number = document.querySelector('input[aria-label="GCash number"]');
        const numberStyle = getComputedStyle(number);
        // Measure actual laid-out text with the same variable font, tabular
        // number and letter-spacing settings as the field, not canvas defaults.
        const sample = document.createElement('span');
        Object.assign(sample.style, {
          position: 'absolute', visibility: 'hidden', whiteSpace: 'pre',
          display: 'inline-block', width: 'max-content', maxWidth: 'none',
          margin: '0', padding: '0', border: '0',
          fontFamily: numberStyle.fontFamily, fontSize: numberStyle.fontSize,
          fontWeight: numberStyle.fontWeight, fontVariantNumeric: numberStyle.fontVariantNumeric,
          fontOpticalSizing: numberStyle.fontOpticalSizing, letterSpacing: numberStyle.letterSpacing,
        });
        sample.style.left = '0'; sample.style.top = '0';
        document.body.append(sample);
        const usable = number.clientWidth - parseFloat(numberStyle.paddingLeft) - parseFloat(numberStyle.paddingRight);
        const textWidth = Math.max(...[number.value, '88888888888', '01234567890'].map(value => {
          sample.textContent = value; return sample.getBoundingClientRect().width;
        }));
        sample.remove();
        const firstFamily = value => value.split(',')[0].replace(/["']/g, '').trim();
        const titleFamily = firstFamily(getComputedStyle(title).fontFamily);
        const bodyFamily = firstFamily(getComputedStyle(feature).fontFamily);
        const loadedFamily = family => Array.from(document.fonts).some(face => face.status === 'loaded' && firstFamily(face.family) === family);
        const mainStyle = getComputedStyle(main);
        const linkStyle = getComputedStyle(main.querySelector('a'));
        const priceStyle = getComputedStyle(card.querySelector('p'));
        const lum = value => {
          const rgb = value.match(/[\d.]+/g).slice(0, 3).map(Number).map(v => v / 255);
          return rgb.reduce((sum, v, i) => sum + (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4) * [.2126, .7152, .0722][i], 0);
        };
        const contrast = (fg, bg) => {
          const a = lum(fg), z = lum(bg);
          return (Math.max(a, z) + .05) / (Math.min(a, z) + .05);
        };
        const cardStyle = getComputedStyle(card);
        return {
          scheme: getComputedStyle(main).colorScheme,
          font: titleFamily,
          bodyFont: bodyFamily,
          displayLoaded: loadedFamily(titleFamily) && titleFamily === firstFamily(mainStyle.getPropertyValue('--font-display')),
          bodyLoaded: loadedFamily(bodyFamily) && bodyFamily === firstFamily(mainStyle.getPropertyValue('--font-body')),
          paper: mainStyle.backgroundColor,
          surface: cardStyle.backgroundColor,
          linkUnderline: linkStyle.textDecorationLine.includes('underline'),
          linkTransparent: linkStyle.backgroundColor === 'rgba(0, 0, 0, 0)',
          numberSize: parseFloat(numberStyle.fontSize),
          priceFamily: firstFamily(priceStyle.fontFamily),
          priceContrast: contrast(priceStyle.color, cardStyle.backgroundColor),
          linkContrast: contrast(linkStyle.color, cardStyle.backgroundColor),
          titleSize: parseFloat(getComputedStyle(title).fontSize),
          featureSize: parseFloat(getComputedStyle(feature).fontSize),
          featureContrast: contrast(getComputedStyle(feature).color, cardStyle.backgroundColor),
          introductionContrast: contrast(getComputedStyle(card.querySelector('p[class*="introduction"]')).color, cardStyle.backgroundColor),
          fullNumberFits: textWidth <= usable + 1,
          numberTextWidth: textWidth,
          numberUsableWidth: usable,
          packageColumns: getComputedStyle(card.querySelector('[class*="packageBody"]')).gridTemplateColumns.split(' ').length,
          contactColumns: getComputedStyle(main.querySelector('[class*="contactGrid"]')).gridTemplateColumns.split(' ').length,
        };
      });
      assert.equal(visual.scheme, 'light');
      assert.ok(visual.displayLoaded && visual.bodyLoaded && visual.font !== visual.bodyFont, 'both distinct self-hosted font faces actually loaded');
      assert.equal(visual.priceFamily, visual.font, 'prices use the display font');
      assert.equal(visual.paper, 'rgb(250, 246, 238)');
      assert.equal(visual.surface, 'rgb(255, 253, 248)');
      assert.ok(visual.linkUnderline && visual.linkTransparent, 'WhatsApp stays an unfilled underlined text link');
      assert.ok(visual.linkContrast >= 4.5 && visual.priceContrast >= 4.5, 'link and standard price contrast');
      assert.ok(visual.numberSize >= 18, 'readable phone digits');
      assert.ok(fontRequests.length >= 2 && fontRequests.every(url => new URL(url).origin === origin && /\.woff2(?:\?|$)/.test(url)), 'only first-party WOFF2 font requests');
      assert.ok(visual.titleSize >= (width <= 360 ? 36 : 42) && visual.featureSize >= 16, 'readable responsive typography');
      assert.ok(visual.featureContrast >= 4.5 && visual.introductionContrast >= 4.5, 'body text contrast');
      assert.ok(visual.fullNumberFits, `all 11 GCash digits fit without clipping at ${width}px (text ${visual.numberTextWidth}px, usable ${visual.numberUsableWidth}px)`);
      assert.equal(await page.locator('main article').count(), 5);
      assert.equal(visual.packageColumns, width >= 840 ? 2 : 1, 'long package layout reflows');
      assert.equal(visual.contactColumns, width >= 840 ? 2 : 1, 'contact cards reflow to keep all digits visible');
      const cards = await page.locator('main article').all();
      for (const [index, card] of cards.entries()) {
        assert.equal(await card.getByRole('heading', { name: 'Why choose this?', exact: true }).count(), 1);
        assert.equal(await card.getByRole('heading', { name: 'Features and Benefits', exact: true }).count(), 1);
        assert.equal(await card.getByRole('heading', { name: "What's Included", exact: true }).count(), 1);
        assert.equal(await card.locator('ol li').count(), [5, 8, 8, 8, 6][index]);
      }
      assert.equal(await page.getByRole('region', { name: 'Paano umorder?' }).locator('ol li').count(), 4);
      assert.equal(await page.locator('.jrv-quick-dock').count(), 0);
      assert.ok(await contact.getByText('J***R RY V******', { exact: true }).isVisible());
      // Test real clipboard after a trusted touch/click at each viewport.
      if (mobile) await copy.tap(); else await copy.click();
      await page.getByRole('status').filter({ hasText: 'Nakopya na ang GCash number.' }).waitFor();
      assert.equal(await page.evaluate(() => navigator.clipboard.readText()), fixture, 'copied exact local digits');
      // Count document-wide actions, including any unexpected shared chrome.
      assert.equal(await page.locator('a[href], [role="link"]').count(), 1);
      assert.equal(await page.locator('button, [role="button"]').count(), 1);
      assert.equal(await menu.locator('a, button, [role="link"], [role="button"]').count(), 0);
      const links = page.locator('main a[href^="https://api.whatsapp.com/send"]');
      assert.equal(await links.count(), 1);
      for (const link of await links.all()) {
        const url = new URL(await link.getAttribute('href'));
        assert.equal(url.protocol, 'https:');
        assert.equal(url.hostname, 'api.whatsapp.com');
        assert.equal(url.pathname, '/send');
        assert.equal(url.searchParams.get('phone'), '63' + fixture.slice(1));
        assert.ok(url.searchParams.get('text').includes('Hi JR!'));
        assert.equal(await link.getAttribute('target'), '_blank');
        assert.equal(await link.getAttribute('rel'), 'noopener noreferrer');
      }
      const topLink = contact.getByRole('link', { name: '+63 ' + fixture.slice(1, 4) + ' ' + fixture.slice(4, 7) + ' ' + fixture.slice(7), exact: true });
      assert.ok((await topLink.boundingBox()).height >= 48, '48px WhatsApp text-link target');
      // Popup opens the official click-to-chat destination, intercepted by
      // context routing before it can transmit externally.
      const [popup] = await Promise.all([
        context.waitForEvent('page'),
        mobile ? topLink.tap() : topLink.click(),
      ]);
      await popup.waitForLoadState('domcontentloaded');
      assert.equal(outbound.length, 1);
      assert.equal(new URL(outbound[0]).searchParams.get('phone'), '63' + fixture.slice(1));
      await popup.close();
      await page.screenshot({ path: output + '/' + width + '-full.png', fullPage: true, animations: 'disabled' });
      assert.deepEqual(errors, [], width + ': no page errors');
      assert.deepEqual(analytics, [], width + ': no optional analytics requests');
      assert.equal(await page.locator('script[data-jrv-analytics], script[src*="/_vercel/insights/script"]').count(), 0);
      assert.equal(await page.evaluate(() => localStorage.getItem('jrv-optional-analytics-consent-v1')), width === 320 ? null : 'accepted', 'existing preference is not changed');
      console.log('FengShui ' + width + 'px: exactly one WhatsApp link and one copy icon, exact clipboard digits, no optional analytics, no overflow passed.');
    } finally { await context.close(); }
  }

  // A constrained in-app browser may not expose the modern clipboard API
  // and may also reject the legacy copy command. Prove manual selection.
  const fallback = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  try {
    await fallback.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
      Object.defineProperty(document, 'execCommand', { value: () => false, configurable: true });
    });
    const page = await fallback.newPage();
    await page.goto(origin + '/FengShui');
    assert.equal(await page.locator('#jrv-consent-panel, .jrv-consent-settings').count(), 0);
    await page.getByRole('button', { name: 'Copy GCash number' }).tap();
    await page.getByRole('status').filter({ hasText: 'Pindutin nang matagal ang number at piliin ang Copy.' }).waitFor();
    assert.equal(await page.getByRole('textbox', { name: 'GCash number' }).evaluate(el => el.value.slice(el.selectionStart, el.selectionEnd)), fixture);
    console.log('FengShui mobile blocked-clipboard manual selection passed.');
  } finally { await fallback.close(); }
} finally {
  await browser?.close();
  server.kill();
}
