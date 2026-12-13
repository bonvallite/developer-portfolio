// Public Spend & Save cinematic case-study browser QA.
// Uses fictional basket amounts, local React-only state and no merchant APIs,
// credentials, email delivery, Shopify checkout or Google Analytics events.
// Project and hiring contact paths are inspected but never activated; no
// synthetic enquiry is sent from the browser QA.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const baseURL = process.env.SPEND_SAVE_BASE_URL || 'http://127.0.0.1:3100';
const output = 'artifacts/spend-save-visual-browser-qa';
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
];

await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  for (const viewport of viewports) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      reducedMotion: viewport.name === 'mobile' ? 'reduce' : 'no-preference',
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));

    const response = await page.goto(baseURL + '/projects/spend-and-save', {
      waitUntil: 'domcontentloaded', timeout: 45000,
    });
    assert.equal(response?.status(), 200, viewport.name + ': portfolio route returns 200');
    // A fresh visitor receives a consent choice. Reject optional analytics
    // before visual QA: no tracking is needed and screenshots should show
    // the case-study design rather than the consent banner obscuring the hero.
    const consent = page.locator('.jrv-consent');
    await consent.waitFor({ state: 'visible' });
    await page.getByRole('button', { name: 'Reject optional' }).click();
    await consent.waitFor({ state: 'hidden' });
    await page.locator('.ss-system').waitFor({ state: 'visible' });
    assert.equal(await page.locator('h1').count(), 1, 'One clear case-study H1');
    await page.getByRole('heading', { name: 'One offer. Three perspectives.' }).waitFor();
    assert.equal(await page.locator('.ss-hero-journey li').count(), 4,
      viewport.name + ': four distinct stages in the visual hero');
    assert.equal(await page.locator('.ss-system-node').count(), 4,
      viewport.name + ': four selectable architecture stages');
    assert.equal(await page.locator('.ss-system-node[aria-pressed="true"]').count(), 1);

    const map = page.locator('.ss-system');
    await map.locator('.ss-system-node').first().click();
    await map.getByRole('heading', { name: 'One offer. Consistent rules.' }).waitFor();
    await map.getByText('Example thresholds: A$150 gift, A$200 shipping, A$300 final gift.').waitFor();

    await map.locator('.ss-system-node').nth(1).click();
    await map.getByRole('heading', { name: 'Show eligibility. Never insert gifts.' }).waitFor();
    await map.getByText('A$0 is below the first illustrative gift threshold. No gift qualifies yet.').waitFor();

    // The existing shopper continues to use shared, dependency-free public rules.
    const addWagyu = page.getByRole('button', {
      name: 'Add Wagyu Steak to demonstration basket',
    });
    await addWagyu.click();
    await addWagyu.click();
    // The original shopper uses en-AU Intl currency ($170); the explanatory
    // architecture labels amounts A$170. Both represent AUD and must agree.
    assert.match(await page.locator('.ss-cart-total strong').innerText(), /\$\s?170/,
      viewport.name + ': fictional shopper subtotal is AUD 170');
    await map.getByText('A$170 qualifies for the first illustrative gift. Gifts are still absent from the basket.').waitFor();
    assert.equal(await page.locator('.ss-order-row.ss-gift').count(), 0,
      viewport.name + ': the cart cannot directly add complimentary order lines');

    await map.locator('.ss-system-node').nth(2).click();
    await map.getByRole('heading', { name: 'Validate, edit, and commit.' }).waitFor();
    await map.getByText('Awaiting the fictional paid-order event. No gift lines have been added.').waitFor();
    await page.getByRole('button', { name: /Start Flow simulation/ }).click();
    await map.getByText('Simulated workflow step 1 is active. Gift lines are not committed yet.').waitFor();
    const handoff = page.locator('.ss-reward-handoff');
    const replayHandoff = handoff.getByRole('button', { name: 'Replay reward handoff' });
    const cartMarker = handoff.locator('[data-reward-cart-marker]');
    await cartMarker.getByText('2 × Wagyu Burger Patties').waitFor();
    for (let i = 0; i < 3; i++) await page.getByRole('button', { name: /Run next step/ }).click();
    assert.equal(await handoff.locator('[data-reward-order-line]').count(), 0,
      'Prepared gifts do not appear until the simulated edit is committed');
    assert.equal(await replayHandoff.isVisible(), false);
    await page.getByRole('button', { name: /Run next step/ }).click();
    const waitForHandoff = () => page.waitForFunction(() =>
      Boolean(document.querySelector('[data-reward-order-line]')?.style.transform));
    const waitForRest = () => page.waitForFunction(() =>
      [...document.querySelectorAll('[data-reward-order-line]')].every(el => !el.style.transform));
    if (viewport.name !== 'mobile') await waitForHandoff();
    await map.getByText('The simulated order edit is committed; its gift lines can now appear.').waitFor();
    assert.equal(await page.locator('.ss-order-row.ss-gift').count(), 1,
      viewport.name + ': only the first-tier fictional gift appears');
    assert.equal(await page.locator('.ss-email').count(), 0,
      viewport.name + ': no success email before the last step');
    assert.equal(await cartMarker.isVisible(), false);
    if (viewport.name === 'mobile') {
      assert.equal(await replayHandoff.isVisible(), false);
      await waitForRest();
    } else {
      await waitForRest();
      assert.ok((await replayHandoff.boundingBox()).height >= 44);
      await replayHandoff.press('Enter');
      await waitForHandoff();
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await replayHandoff.waitFor({ state: 'hidden' });
      await waitForRest();
      assert.equal(await handoff.locator('[data-reward-order-line]').count(), 1);
      assert.equal(await page.locator('.ss-email').count(), 0);
      assert.match(await page.locator('.ss-cart-total strong').innerText(), /\$\s?170/);
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await replayHandoff.waitFor({ state: 'visible' });
    }

    await map.locator('.ss-system-node').nth(3).click();
    await map.getByRole('heading', { name: 'Notify only when the edit succeeds.' }).waitFor();
    await map.getByText('The confirmation remains unavailable until the simulated gift order edit succeeds.').waitFor();
    await page.getByRole('button', { name: /Run next step/ }).click();
    await map.getByText('A confirmation preview is available. No real email has been sent.').waitFor();
    await page.locator('.ss-email').waitFor({ state: 'visible' });
    assert.match(await page.locator('.ss-email').innerText(), /No email was actually sent/);

    // Preserve a second visual proof with the completed simulated order edit
    // and customer notification preview, before testing merchant configuration.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.screenshot({
      path: output + '/' + viewport.name + '-flow.png',
      fullPage: true, animations: 'disabled',
    });

    // A fictional merchant rule edit changes the map's live values. It does
    // not publish anything to Shopify or update an actual store metaobject.
    await page.getByRole('tab', { name: /02 Merchant/ }).click();
    const firstThreshold = page.getByRole('spinbutton', { name: /First gift threshold/ });
    await firstThreshold.fill('160');
    assert.equal(await handoff.locator('[data-reward-order-line]').count(), 0);
    assert.equal(await replayHandoff.isVisible(), false);
    await map.locator('.ss-system-node').first().click();
    await map.getByText('Example thresholds: A$160 gift, A$200 shipping, A$300 final gift.').waitFor();

    // After the hypothetical AOV calculator, finish with a documented
    // engineering takeaway and two independent, public-safe next steps.
    const ending = page.locator('#reward-enquiry');
    await ending.getByRole('heading', { name: /The reward is visible/ }).waitFor();
    assert.equal(await ending.locator('ol li').count(), 3,
      viewport.name + ': three separated implementation boundaries');
    const projectLink = ending.getByRole('link', { name: /Discuss a rewards workflow/ });
    const experienceLink = ending.getByRole('link', { name: 'Explore Shopify experience', exact: true });
    assert.equal(await projectLink.getAttribute('href'),
      'mailto:hello@jrvallite.com?subject=Shopify%20rewards%20and%20Flow%20project%20%7C%20JRV',
      viewport.name + ': project email is a fixed, direct mailto');
    assert.equal(await experienceLink.getAttribute('href'), '/experience',
      viewport.name + ': secondary link leads to public Shopify experience');
    const targetBox = await projectLink.boundingBox();
    assert.ok(targetBox && targetBox.height >= 44,
      viewport.name + ': project enquiry has a usable touch target');
    assert.match(await ending.innerText(), /No enquiry is collected here/);
    assert.match(await ending.innerText(), /fictional, not proof of measured uplift/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 3),
      false, viewport.name + ': no horizontal overflow');
    assert.deepEqual(errors, [], viewport.name + ': no JavaScript errors');

    // Full-page capture after interaction, with the architecture insight
    // open and the viewport reset to the first screen.
    await page.evaluate(() => {
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    await page.screenshot({
      path: output + '/' + viewport.name + '.png',
      fullPage: true, animations: 'disabled',
    });
    console.log(viewport.name + ' ' + viewport.width + 'x' + viewport.height +
      ': basket, Flow gate, live map, responsiveness PASSED');
    await context.close();
  }
  console.log('Spend and Save architecture visual browser QA PASSED');
} finally {
  await browser.close();
}
