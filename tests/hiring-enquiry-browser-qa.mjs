// Browser QA for merchant enquiry and hiring handoff. Never sends real email
// or opens a third-party booking provider.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.HIRING_ENQUIRY_BASE_URL || 'http://127.0.0.1:3100';
const browser = await chromium.launch({ channel:'chrome', headless:true });
try {
  for (const width of [320, 390, 768, 1366]) {
    const page = await browser.newPage({ viewport:{width,height:844}, reducedMotion:'reduce' });
    try {
      for (const route of ['/', '/shopify-developer', '/ecommerce-management', '/shopify-cro', '/shopify-app-development']) {
        await page.goto(base + route, { waitUntil:'domcontentloaded' });
        const form = page.getByRole('form', { name:'Shopify project enquiry' });
        const booking = page.getByRole(await page.getByRole('link', { name:'Book a free 15-minute call' }).count() ? 'link' : 'button',
          { name:/Book a free 15-minute call/ });
        assert.equal(await booking.count(),1);
        if (await booking.getAttribute('href')) assert.match(await booking.getAttribute('href'), /^https:\/\//);
        else assert.ok(await booking.isDisabled());
        assert.equal(await page.locator('#contact').count(),1);
        assert.equal(await form.getByLabel('Name', { exact:true }).getAttribute('required'),'');
        assert.equal(await form.getByLabel('Email', { exact:true }).getAttribute('type'),'email');
        assert.ok((await form.getByRole('button', { name:'Send project enquiry' }).boundingBox()).height >= 44);
        assert.match(await form.getByRole('link', { name:'Open email draft' }).getAttribute('href'),/^mailto:hello@jrvallite\.com/);
        assert.equal(await page.locator('a[data-jrv-intent="hiring"]').count(),0);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1), route+' overflows at '+width);

        if (route === '/' && await form.getByText(/Preview mode/).count()) {
          await form.getByLabel('Name', { exact:true }).fill('Fictional browser QA');
          await form.getByLabel('Email', { exact:true }).fill('test@example.invalid');
          await form.getByLabel('What do you need help with?').fill('Fictional storefront test details only.');
          await form.getByRole('button', { name:'Send project enquiry' }).click();
          await form.getByText('Preview complete. No enquiry was sent.', { exact:true }).waitFor();
          assert.ok((await form.getByLabel('What do you need help with?').inputValue()).includes('Fictional'));
        }
      }
      await page.goto(base + '/?intent=hiring#contact', { waitUntil:'domcontentloaded' });
      assert.equal(new URL(page.url()).pathname, '/experience');
      assert.equal(new URL(page.url()).hash, '#hiring-contact');
      const hiring = page.getByRole('link', { name:'Email about a hiring role' });
      assert.match(await hiring.getAttribute('href'), /^mailto:hello@jrvallite\.com/);
      assert.equal(await page.locator('.project-enquiry').count(),0);
      await page.goto(base + '/resume', { waitUntil:'domcontentloaded' });
      assert.equal(await hiring.getAttribute('data-jrv-intent'),'hiring');
      assert.equal(await page.locator('.project-enquiry').count(),0);
      console.log(width+'px: five enquiry pages, booking control and separate hiring routes passed');
    } finally { await page.close(); }
  }
} finally { await browser.close(); }
