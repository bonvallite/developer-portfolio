// Visual, keyboard and state-machine regression for the public CartonCloud
// showcase. Only fictional examples are interacted with. Never submit
// merchant webhooks, call Shopify/CartonCloud, or send tracking data.
// Final enquiry tests only inspect href, accessible labels and layout;
// they never open a mail client or send test submissions.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const baseURL = process.env.INTEGRATION_BASE_URL || 'http://127.0.0.1:3100';
const output = 'artifacts/cartoncloud-event-studio-qa';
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
      deviceScaleFactor: 1,
      reducedMotion: viewport.name === 'mobile' ? 'reduce' : 'no-preference',
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const response = await page.goto(baseURL + '/carrier-system-integration', {
      waitUntil: 'domcontentloaded', timeout: 45000,
    });
    assert.equal(response?.status(), 200, viewport.name + ': case study must return HTTP 200');
    const studio = page.locator('.jrv-integration-lab');
    await studio.waitFor({ state: 'visible' });
    assert.equal(await page.locator('h1').count(), 1, 'A single case-study heading');
    assert.equal(await page.locator('.cc-page .header nav').getByRole('link', { name: 'Experience', exact: true }).isVisible(), true,
      viewport.name + ': professional experience navigation must remain visible');
    assert.equal(await page.locator('.cc-contributions article').count(), 2,
      'Separate, clearly described app and API integration contributions');
    assert.equal(await studio.locator('.jrv-integration-lab__systems li').count(), 4,
      'Four conceptual system boundaries');
    assert.equal(await studio.locator('.jrv-integration-lab__timeline button').count(), 6,
      'Six processing stages');
    assert.equal(await studio.getByRole('button', { name: 'Normal path' }).getAttribute('aria-pressed'), 'true');
    await studio.getByRole('heading', { name: 'Shopify event received' }).waitFor();

    // Keyboard entry must activate the alternate path, not just mouse clicks.
    const invalid = studio.getByRole('button', { name: 'Invalid webhook' });
    await invalid.focus();
    await page.keyboard.press('Enter');
    assert.equal(await invalid.getAttribute('aria-pressed'), 'true',
      viewport.name + ': keyboard scenario selection works');
    await studio.getByRole('button', { name: 'Next stage' }).click();
    await studio.getByRole('heading', { name: 'Verification rejected the event' }).waitFor();
    assert.equal(await studio.locator('.jrv-integration-lab__timeline button:disabled').count(), 4,
      viewport.name + ': invalid sender blocks downstream processing');
    await studio.getByRole('button', { name: 'Inspect safe recovery' }).click();
    await studio.getByText('Do not replay an unverified payload', { exact: false }).waitFor();
    assert.equal(await studio.getByText('No downstream write or success notification is represented.').count(), 1);

    // Failed Shopify writes are not allowed to advance into false success.
    await studio.getByRole('button', { name: 'Write rejected' }).click();
    for (let i = 0; i < 4; i++) await studio.getByRole('button', { name: 'Next stage' }).click();
    await studio.getByRole('heading', { name: 'Shopify write did not succeed' }).waitFor();
    assert.equal(await studio.locator('.jrv-integration-lab__timeline button:disabled').count(), 1,
      viewport.name + ': failed write blocks diagnostics-as-success');
    await studio.getByRole('button', { name: 'Inspect safe recovery' }).click();
    await studio.getByText('Use bounded, authorised retry only when safe', { exact: false }).waitFor();

    // Return to normal and navigate the diagram directly to its final step.
    await studio.getByRole('button', { name: 'Normal path' }).click();
    const last = studio.locator('.jrv-integration-lab__timeline button').last();
    await last.click();
    await studio.getByRole('heading', { name: 'Observe and recover' }).waitFor();
    await studio.getByText('ILLUSTRATIVE PATH COMPLETE').waitFor();
    await studio.getByRole('button', { name: 'Reset trace' }).click();
    await studio.getByRole('heading', { name: 'Shopify event received' }).waitFor();

    // Local delivery is an explanatory server-rendered chapter, not a live
    // simulator. Check that the jump link, both lanes and the milestone order
    // are accessible and stay inside their layout at every sampled width.
    const jump = page.getByRole('link', { name: 'Local delivery case study', exact: true });
    assert.equal(await jump.getAttribute('href'), '#local-delivery-engineering');
    // Programmatic focus after a pointer click does not establish keyboard
    // modality. Tab away and back before checking the actual focus-visible ring.
    async function focusWithKeyboard(control) {
      await control.focus();
      await page.keyboard.press('Shift+Tab');
      await page.keyboard.press('Tab');
      assert.ok(await control.evaluate(el => document.activeElement === el &&
        el.matches(':focus-visible') && getComputedStyle(el).outlineStyle !== 'none'),
        'Keyboard focus must remain visible on the intended control');
    }
    await focusWithKeyboard(jump);
    await page.keyboard.press('Enter');
    await page.waitForURL(url => url.hash === '#local-delivery-engineering');
    const local = page.locator('#local-delivery-engineering');
    await local.getByRole('heading', { name: 'Local delivery without sacrificing order flexibility' }).waitFor();
    assert.equal(await local.locator('figure').count(), 2);
    assert.equal(await local.locator('.cc-local-lane').count(), 2);
    assert.equal(await local.locator('.cc-local-lane .cc-local-stages li').count(), 8);
    assert.equal(await local.locator('.cc-local-milestones .cc-local-stages li').count(), 5);
    assert.equal(await local.locator('.cc-local-state-flow li').count(), 3);
    assert.equal(await local.locator('.cc-local-technique').count(), 6);
    assert.equal(await local.locator('button').count(), 8);
    assert.equal(await local.locator('select').count(), 2);
    assert.equal(await local.locator('form, input').count(), 0);
    assert.ok(await local.getByText('Acceptance into the queue is not proof of a completed write.').isVisible());
    const layout = await local.locator('.cc-local-branches').evaluate(el => {
      const lanes = [...el.querySelectorAll('.cc-local-lane')].map(lane => lane.getBoundingClientRect());
      return { columns: getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length,
        overflow: el.scrollWidth > el.clientWidth + 2,
        stacked: lanes[1].top > lanes[0].bottom - 1 };
    });
    assert.equal(layout.columns, viewport.width <= 760 ? 1 : 2);
    assert.equal(layout.stacked, viewport.width <= 760);
    assert.equal(layout.overflow, false);
    assert.equal(await local.evaluate(el => el.scrollWidth > el.clientWidth + 2), false);
    const routing = local.locator('[data-trace-mode="routing"]');
    const milestone = local.locator('[data-trace-mode="milestones"]');
    const play = routing.getByRole('button', { name: 'Play', exact: true });
    await routing.getByRole('combobox').waitFor();
    // Hydration enables manual controls; wait for real interactive readiness.
    await page.waitForFunction(() => !document.querySelector('[data-trace-mode="routing"] select')?.disabled);
    assert.equal(await play.isDisabled(), viewport.name === 'mobile');
    const next = routing.getByRole('button', { name: 'Next', exact: true });
    await focusWithKeyboard(next);
    await page.keyboard.press('Enter');
    await routing.locator('[data-local-stage="route-gate"][data-local-active="true"]').waitFor();
    if (viewport.name !== 'mobile') {
      // Check real GSAP transform activity, then cancellation on preference change.
      await routing.getByRole('button', { name: 'Reset' }).click();
      await play.click();
      await page.waitForFunction(() => {
        const signal = document.querySelector('[data-trace-mode="routing"] .cc-local-trace-signal');
        return signal && getComputedStyle(signal).transform !== 'none';
      }, null, { timeout: 1800 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.waitForFunction(() => document.querySelector('[data-trace-mode="routing"] button[aria-pressed]')?.getAttribute('aria-pressed') === 'false');
      const stopped = await routing.locator('.cc-local-trace-status').innerText();
      await page.waitForTimeout(1800);
      assert.equal(await routing.locator('.cc-local-trace-status').innerText(), stopped);
      assert.equal(await routing.locator('.cc-local-trace-signal').evaluate(el => getComputedStyle(el).transform), 'none', 'Reduced motion clears transient GSAP transforms');
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.waitForFunction(() => !document.querySelector('[data-trace-mode="routing"] button[aria-pressed]')?.disabled);
      assert.equal(await play.getAttribute('aria-pressed'), 'false');
    }
    // Branch isolation: carrier route highlights carrier only.
    await routing.getByRole('combobox').selectOption({ label: 'Carrier shipping' });
    await next.click();
    await next.click();
    await routing.locator('[data-local-stage="carrier-0"][data-local-active="true"]').waitFor();
    assert.equal(await routing.locator('.cc-local-lane-primary [data-local-active="true"]').count(), 0);
    await routing.getByRole('combobox').selectOption({ label: 'Address cannot be verified' });
    await next.click();
    await next.click();
    await routing.locator('[data-local-stage="route-review"][data-local-active="true"]').waitFor();
    assert.equal(await next.isDisabled(), true);
    assert.equal(await routing.locator('.cc-local-lane [data-local-active="true"]').count(), 0);
    assert.match(await routing.locator('.cc-local-trace-status').innerText(), /Neither delivery path is claimed/);
    await milestone.getByRole('combobox').selectOption({ label: 'Conflicting or invalid request' });
    const nextMilestone = milestone.getByRole('button', { name: 'Next', exact: true });
    for (let index = 0; index < 3; index++) await nextMilestone.click();
    await milestone.locator('[data-local-stage="recovery"][data-local-active="true"]').waitFor();
    assert.equal(await nextMilestone.isDisabled(), true);
    assert.equal(await milestone.locator('.cc-local-state-flow [data-local-active="true"]').count(), 0);
    assert.match(await milestone.locator('.cc-local-trace-status').innerText(), /No new delivery event is represented/);
    await milestone.getByRole('combobox').selectOption({ label: 'Confirmed delivery request' });
    for (let index = 0; index < 5; index++) await nextMilestone.click();
    await milestone.locator('[data-local-stage="state-delivered"][data-local-active="true"]').waitFor();
    assert.equal(await nextMilestone.isDisabled(), true);
    assert.match(await milestone.locator('.cc-local-trace-status').innerText(), /Email receipt is a separate check/);
    await routing.getByRole('button', { name: 'Reset' }).click();
    await milestone.getByRole('button', { name: 'Reset' }).click();
    assert.equal(await local.locator('[data-local-active="true"]').count(), 0);
    for (const button of await local.locator('.cc-local-trace-actions button').all()) {
      assert.ok(await button.evaluate(el => el.getBoundingClientRect().height >= 44), '44px motion control');
    }
    // Hallmark detected insufficient native-select boundary contrast and
    // wrapped controls at 320px. Check the real computed colours and text
    // bounds rather than assuming token use alone establishes readability.
    const contrast = await local.locator('select').first().evaluate(el => {
      const lum = color => {
        const channels = color.match(/\d+(?:\.\d+)?/g).slice(0, 3).map(v => Number(v) / 255);
        const linear = channels.map(v => v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
        return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
      };
      const style = getComputedStyle(el);
      const edge = lum(style.borderTopColor);
      const fill = lum(style.backgroundColor);
      let parent = el.parentElement;
      while (parent && ['rgba(0, 0, 0, 0)', 'transparent'].includes(getComputedStyle(parent).backgroundColor)) parent = parent.parentElement;
      const surround = lum(getComputedStyle(parent || document.body).backgroundColor);
      const ratio = (a, b) => (Math.max(a,b) + 0.05) / (Math.min(a,b) + 0.05);
      return Math.min(ratio(edge, fill), ratio(edge, surround));
    });
    assert.ok(contrast >= 3, 'Select edge contrast ' + contrast);
    if (viewport.name === 'mobile') {
      await page.setViewportSize({ width: 320, height: viewport.height });
      for (const button of await local.locator('.cc-local-trace-actions button').all()) {
        assert.ok(await button.evaluate(el => el.scrollWidth <= el.clientWidth + 1 &&
          getComputedStyle(el).whiteSpace === 'nowrap' && el.getBoundingClientRect().height >= 44),
          '320px: controls must fit without wrapping or clipping');
      }
      assert.equal(await local.evaluate(el => el.scrollWidth > el.clientWidth + 2), false, '320px: local chapter stays inside its container');
      await local.screenshot({ path: output + '/local-delivery-320.png', animations: 'disabled' });
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
    }
    // Save the actual local chapter, separately from the existing whole-page capture.
    await local.screenshot({ path: output + '/local-delivery-' + viewport.name + '.png', animations: 'disabled' });

    // The CTA remains accessible, private and responsive without sending email.
    const contact = page.locator('#integration-contact');
    await contact.getByRole('heading', { name: /Build the bridge/ }).waitFor();
    const contactAction = contact.getByRole('link', { name: 'Discuss a Shopify integration' });
    assert.equal(await contactAction.getAttribute('href'),
      'mailto:hello@jrvallite.com?subject=Shopify%20integration%20project%20%7C%20JRV',
      viewport.name + ': fixed email destination without user-submitted form data');
    assert.ok(await contactAction.evaluate(el => el.getBoundingClientRect().height) >= 44,
      viewport.name + ': integration CTA is a usable touch target');
    assert.equal(await contact.getByRole('link', { name: 'Explore Shopify experience' }).getAttribute('href'),
      '/experience', viewport.name + ': hiring destination remains internal');
    assert.equal(await contact.getByRole('link', { name: 'Read technical documentation' }).getAttribute('rel'),
      'noopener noreferrer', viewport.name + ': technical docs link stays safe');
    if (viewport.width <= 1080) {
      const columns = await contact.evaluate(el =>
        window.getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length);
      assert.equal(columns, 1, viewport.name + ': integration CTA stacks on tablet/phone');
    }
    assert.equal(await page.getByRole('link', { name: 'Explore other projects' }).count(), 1,
      viewport.name + ': retained other-projects pathway');

    // Keep the privacy opt-out; the screenshots should showcase the actual
    // page instead of a cookie panel obscuring the integration diagram.
    const consent = page.locator('.jrv-consent');
    await consent.waitFor({ state: 'visible' });
    await page.getByRole('button', { name: 'Reject optional' }).click();
    await consent.waitFor({ state: 'hidden' });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 3),
      false, viewport.name + ': no horizontal overflow');
    assert.deepEqual(errors, [], viewport.name + ': no client JavaScript errors');
    await page.evaluate(() => {
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    await page.screenshot({
      path: output + '/' + viewport.name + '.png',
      fullPage: true,
      animations: 'disabled',
    });
    console.log(viewport.name + ' ' + viewport.width + 'x' + viewport.height +
      ': normal event, blocked failures, recovery and responsive layout PASSED');
    await context.close();
  }
  console.log('CartonCloud event studio browser QA PASSED');
} finally {
  await browser.close();
}
