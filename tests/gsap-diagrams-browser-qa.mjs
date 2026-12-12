// Real-Chrome project diagram QA for explicit playback, failure stops,
// responsive rendering, and motion preferences. All events remain fictional.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const base = process.env.DIAGRAM_BASE_URL || 'http://127.0.0.1:3100';
const output = 'artifacts/gsap-diagram-qa';
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  for (const sample of [
    { name: 'desktop', width: 1366, height: 768, motion: 'no-preference' },
    { name: 'mobile-reduced', width: 390, height: 844, motion: 'reduce' },
  ]) {
    const context = await browser.newContext({
      viewport: { width: sample.width, height: sample.height },
      reducedMotion: sample.motion,
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    async function visit(path) {
      const response = await page.goto(base + path, {
        waitUntil: 'domcontentloaded', timeout: 45000,
      });
      assert.equal(response?.status(), 200, path + ' responds HTTP 200');
      assert.equal(await page.locator('h1').count(), 1, 'One case-study H1');
    }

    // Shipping is a static SSR diagram with a visible optional replay.
    await visit('/shipping-integration');
    const shipping = page.locator('.shipping-story-architecture');
    assert.equal(await shipping.locator('.shipping-story-system').count(), 3);
    assert.equal(await shipping.locator('.shipping-story-result').count(), 1);
    assert.match(await shipping.innerText(), /Conceptual responsibility map/);
    const replay = shipping.getByRole('button', { name: 'Replay the rate decision' });
    await shipping.locator('.shipping-story-replay').waitFor({
      state: sample.motion === 'no-preference' ? 'visible' : 'hidden',
    });
    if (sample.motion === 'no-preference') {
      await replay.click();
      // This verifies actual transform activity, not just an installed npm package.
      await page.waitForFunction(() => {
        const card = document.querySelector('.shipping-story-system');
        return !!card && getComputedStyle(card).transform !== 'none';
      }, null, { timeout: 1800 });
    }
    await shipping.screenshot({ path: output + '/' + sample.name + '-shipping.png', animations: 'disabled' });

    const rateDemo = page.locator('#shipping-rate-demo');
    const sampleCart = rateDemo.getByRole('combobox', { name: 'Sample cart' });
    const trace = rateDemo.locator('#project-story-shipping-cart-trace');
    const traceReplay = trace.getByRole('button', { name: 'Replay sample cart trace' });
    const traceState = state => trace.and(page.locator('[data-project-story-state="' + state + '"]'));
    const decisive = trace.locator('[data-story-emphasis] h4');
    const rate = trace.locator('.shipping-rate-outcome');
    await sampleCart.waitFor();
    await sampleCart.scrollIntoViewIfNeeded();
    if (sample.motion === 'no-preference') {
      await traceState('settled').waitFor();
      assert.ok((await traceReplay.boundingBox()).height >= 44);
    } else {
      assert.equal(await traceReplay.isVisible(), false);
      assert.equal(await trace.getAttribute('data-project-story-state'), null);
    }
    for (const [label, expectedRule, expectedRate] of [
      ['One-time cart below threshold', 'Below the free-delivery threshold', '$12.00'],
      ['One-time cart at threshold', 'Free-delivery threshold met', '$0.00'],
      ['First subscription order', 'First-cycle shipping discount', '$0.00'],
      ['Recurring subscription order', 'Recurring subscription rate', '$8.00'],
      ['Mixed cart', 'Free-delivery threshold met', '$0.00'],
      ['Cart outside the delivery zone', 'Delivery zone blocks the rate', 'No rate available'],
    ]) {
      await sampleCart.selectOption({ label });
      await decisive.filter({ hasText: expectedRule }).waitFor();
      assert.equal(await decisive.innerText(), expectedRule);
      assert.equal(await rate.locator('strong').innerText(), expectedRate);
      if (expectedRate === '$0.00') {
        assert.equal(await rate.getByText('−$12.00', { exact: true }).count(), 1);
      }
    }
    assert.equal(await trace.getByRole('list', { name: 'Eligibility checks' }).getByRole('listitem').count(), 1);
    assert.equal(await rate.getByText('Original rate', { exact: true }).count(), 0);
    if (sample.motion === 'no-preference') {
      await traceState('settled').waitFor();
      await traceReplay.press('Enter');
      await traceState('playing').waitFor();
      await page.waitForFunction(() => {
        const cue = document.querySelector('#project-story-shipping-cart-trace [data-project-story-cue]');
        const progress = Number(cue?.style.getPropertyValue('--jrv-story-progress'));
        return progress > 0 && progress < 1;
      });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await traceReplay.waitFor({ state: 'hidden' });
      assert.equal(await trace.getAttribute('data-project-story-state'), null);
      assert.ok(await trace.locator('[data-project-story-cue]').evaluateAll(cues =>
        cues.every(cue => !cue.style.getPropertyValue('--jrv-story-progress'))));
      assert.equal(await rate.locator('strong').innerText(), 'No rate available');
      await page.emulateMedia({ reducedMotion: 'no-preference' });
    }
    assert.equal(await sampleCart.inputValue(), '5');
    await sampleCart.selectOption({ label: 'Mixed cart' });
    await rate.getByText('−$12.00', { exact: true }).waitFor();
    await rateDemo.screenshot({ path: output + '/' + sample.name + '-sample-cart.png', animations: 'disabled' });

    // The Shopify systems architecture highlights its selected event on Next
    // or on an explicitly started/pauseable fictional walkthrough.
    await visit('/projects/commerce-integration-engineering');
    const engineering = page.locator('.cie-arch-lab');
    const playFlow = engineering.locator('.cie-play-button');
    assert.equal(await playFlow.isVisible(), sample.motion === 'no-preference');
    if (sample.motion === 'no-preference') {
      await playFlow.click();
      await page.waitForFunction(() =>
        document.querySelectorAll('.cie-event-track-item')[1]?.getAttribute('aria-pressed') === 'true',
      null, { timeout: 3500 });
      // Changing the preference while playing must stop progression,
      // not just hide the playback button. Manual next remains available.
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.waitForFunction(() =>
        document.querySelector('.cie-play-button')?.getAttribute('aria-pressed') === 'false');
      const selected = await engineering.locator('.cie-event-track-item[aria-pressed="true"]').innerText();
      await page.waitForTimeout(1300);
      assert.equal(await engineering.locator('.cie-event-track-item[aria-pressed="true"]').innerText(), selected);
      assert.equal(await playFlow.isVisible(), false);
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      assert.equal(await playFlow.getAttribute('aria-pressed'), 'false');
    } else {
      await engineering.locator('.cie-event-track-item').nth(1).click();
    }
    assert.equal(await engineering.locator('.cie-event-track-item[aria-pressed="true"]').count(), 1);
    await engineering.screenshot({ path: output + '/' + sample.name + '-engineering.png', animations: 'disabled' });

    // A rejected webhook must STOP at signature verification. Auto-play must
    // not traverse the four disabled downstream nodes or claim a write.
    await visit('/carrier-system-integration');
    const studio = page.locator('.jrv-integration-lab');
    await studio.getByRole('button', { name: 'Invalid webhook' }).click();
    const playTrace = studio.locator('button.is-play');
    assert.equal(await playTrace.isVisible(), sample.motion === 'no-preference');
    if (sample.motion === 'no-preference') {
      await playTrace.click();
      await page.waitForFunction(() =>
        document.querySelectorAll('.jrv-integration-lab__timeline button')[1]?.getAttribute('aria-pressed') === 'true',
      null, { timeout: 3500 });
      await page.waitForFunction(() =>
        document.querySelector('.jrv-integration-lab__actions button.is-play')?.getAttribute('aria-pressed') === 'false',
      null, { timeout: 3500 });
    } else {
      await studio.getByRole('button', { name: /Next stage/ }).click();
    }
    assert.equal(await studio.locator('.jrv-integration-lab__timeline button.is-stopped').count(), 1);
    assert.equal(await studio.locator('.jrv-integration-lab__timeline button:disabled').count(), 4);
    assert.match(await studio.locator('.jrv-integration-lab__detail').innerText(), /No real API write or notification occurred/);
    if (sample.motion === 'no-preference') {
      // Test a second walkthrough interrupted by a live preference change,
      // separately from the invalid-signature stop tested above.
      await playTrace.click();
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.waitForFunction(() =>
        document.querySelector('.jrv-integration-lab__actions button.is-play')?.getAttribute('aria-pressed') === 'false');
      const activeStep = await studio.locator('.jrv-integration-lab__timeline button[aria-pressed="true"]').innerText();
      await page.waitForTimeout(1300);
      assert.equal(await studio.locator('.jrv-integration-lab__timeline button[aria-pressed="true"]').innerText(), activeStep);
      assert.equal(await playTrace.isVisible(), false);
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      assert.equal(await playTrace.getAttribute('aria-pressed'), 'false');
    }
    await studio.screenshot({ path: output + '/' + sample.name + '-cartoncloud.png', animations: 'disabled' });

    // Spend & Save remains an interactive but fictional state inspector.
    await visit('/projects/spend-and-save');
    const spend = page.locator('.ss-system');
    await spend.locator('.ss-system-node').first().click();
    assert.equal(await spend.locator('.ss-system-node[aria-pressed="true"]').count(), 1);
    assert.match(await spend.locator('.ss-system-explainer').innerText(), /One offer. Consistent rules/);
    await spend.screenshot({ path: output + '/' + sample.name + '-spend-save.png', animations: 'disabled' });

    assert.ok(await page.evaluate(() =>
      document.documentElement.scrollWidth <= window.innerWidth + 3), 'No mobile overflow');
    assert.deepEqual(errors, [], 'No client JS exceptions');
    await context.close();
    console.log(sample.name + ': project diagram playback/keyboard QA passed');
  }
  const staticContext = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 720 } });
  try {
    const page = await staticContext.newPage();
    await page.goto(base + '/shipping-integration#shipping-rate-demo', { waitUntil: 'load' });
    const demo = page.locator('#shipping-rate-demo');
    assert.ok(await demo.getByRole('combobox', { name: 'Sample cart' }).isDisabled());
    assert.ok(await demo.getByRole('heading', { name: 'Below the free-delivery threshold' }).isVisible());
    assert.equal(await demo.locator('.shipping-rate-outcome strong').innerText(), '$12.00');
    assert.equal(await demo.locator('.jrv-story-replay').isVisible(), false);
    assert.ok(await demo.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
  } finally { await staticContext.close(); }
  console.log('GSAP PROJECT DIAGRAM BROWSER QA PASSED');
} finally {
  await browser.close();
}
