// End-to-end browser QA for the JRV cinematic Ember & Teal homepage rebuild.
// Runs against a locally built Next.js app; no live client APIs or credentials.
// Screenshots are review artefacts, not evidence of real performance metrics.
// The project studio must genuinely respond to visitor actions at every size.
// Restored website previews are selected without triggering live-site navigation
// or making third-party screenshot requests.
// The privacy preferences control must have a 44px touch target and report its
// expanded state; reopening/rejecting must not enable analytics.
// Check the project-first hero across the maintained viewport matrix. Never submit user information.
// 5 Dec: focused fresh-visit Hallmark geometry checks at 1024/1280/1920px;
// the normal interaction matrix also checks field contrast and button labels.
// 22 Nov latest-main showcase integration: keep the 11-site gallery and four
// original projects while adding a distinct, separately linked systems lab.
// This check reads a local Next.js server and uses no external provider data.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const baseURL = process.env.HOMEPAGE_BASE_URL || 'http://127.0.0.1:3100';
const output = 'artifacts/homepage-browser-qa';
const viewports = [
  { name: 'wide', width: 1600, height: 960 },
  { name: 'desktop', width: 1366, height: 768 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'narrow', width: 320, height: 568 },
];

await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const summary = [];

try {
  // Official Hallmark render sampled these widths, which the earlier full
  // interaction matrix missed. Retain the fresh consent notice during checks.
  for (const size of [
    {width:1024,height:768}, {width:1280,height:800}, {width:1920,height:1080},
  ]) {
    const context = await browser.newContext({ viewport:size, reducedMotion:'reduce' });
    try {
      const page = await context.newPage();
      await page.goto(baseURL + '/', {waitUntil:'domcontentloaded',timeout:45000});
      await page.locator('.jrv-consent').waitFor({state:'visible'});
      await page.evaluate(()=>document.fonts.ready);
      const result = await page.evaluate(()=>{
        const header = document.querySelector('.jrv2-header-inner').getBoundingClientRect();
        const nav = document.querySelector('.jrv2-main-nav');
        const menu = document.querySelector('.jrv2-mobile-menu');
        const cta = document.querySelector('.jrv2-hero-actions .jrv2-cta-primary').getBoundingClientRect();
        const hero = document.querySelector('.jrv2-hero').getBoundingClientRect();
        return { width:innerWidth, height:innerHeight, scrollWidth:document.documentElement.scrollWidth,
          headerLeft:header.left, headerRight:header.right,
          menuVisible:getComputedStyle(menu).display!=='none',
          navVisible:getComputedStyle(nav).display!=='none',
          ctaBottom:cta.bottom, heroBottom:hero.bottom };
      });
      assert.ok(result.scrollWidth <= size.width+1, size.width + ': no first-visit horizontal overflow');
      assert.ok(result.headerLeft >= -1 && result.headerRight <= size.width+1, size.width + ': header fits');
      assert.equal(result.menuVisible,size.width<=1340);
      assert.equal(result.navVisible,size.width>1340);
      if(size.width>=1280) assert.ok(result.ctaBottom <= size.height+1, size.width + ': primary CTA fits initial viewport');
      if(size.width===1920) assert.ok(result.heroBottom <= size.height+1, '1920: initial hero fits viewport');
      console.log('Hallmark fresh-visit geometry',JSON.stringify(result));
      await page.screenshot({path:output+'/hallmark-'+size.width+'.png',animations:'disabled'});
    } finally { await context.close(); }
  }
  for (const size of viewports) {
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      reducedMotion: size.width <= 390 ? 'reduce' : 'no-preference',
      acceptDownloads: true,
    });
    const page = await context.newPage();
    const failures = [];
    const trackingRequests = [];
    const screenshotServiceRequests = [];
    page.on('pageerror', err => failures.push(err.message));
    page.on('request', req => {
      if (/googletagmanager\.com|clarity\.ms\/tag|vercel-insights\.com|\/_vercel\/insights/.test(req.url())) {
        trackingRequests.push(req.url());
      }
      if (/s\.wordpress\.com\/mshots|mshots\/v1/i.test(req.url())) screenshotServiceRequests.push(req.url());
    });

    const response = await page.goto(baseURL + '/', { waitUntil: 'domcontentloaded', timeout: 45000 });
    assert.equal(response?.status(), 200, size.name + ': homepage HTTP 200');
    await page.getByRole('heading', { name: /I build Shopify stores/ }).waitFor();
    await page.locator('.jrv2-journey-tab').first().waitFor({ state: 'visible' });
    assert.equal(await page.locator('h1').count(), 1, 'One homepage H1');
    assert.equal(await page.locator('.jrv2-case').count(), 4, 'Four case-study stories');

    // Validate the additive commercial section at all maintained widths.
    const campaign = page.locator('#black-friday-case-study');
    assert.equal(await campaign.count(), 1, size.name + ': commercial case study once');
    const fullCase = campaign.locator('header.jrv2-campaign-intro').getByRole('link',{name:'View case study',exact:true});
    assert.equal(await fullCase.getAttribute('href'),'/projects/black-friday-case-study');
    assert.equal(await campaign.getByRole('navigation',{name:'Black Friday case study chapters'}).locator('a').count(),5);
    assert.equal(await campaign.locator('figure').count(),10,size.name + ': all ten figures');
    assert.equal(await campaign.locator('[data-campaign-column]').count(),30,size.name + ': indexed days');
    assert.equal(await campaign.locator('[data-campaign-motion-group="form-rates"] [data-campaign-bar]').count(),3);
    assert.equal(await campaign.locator('[data-campaign-demo]').count(),2);
    assert.equal(await campaign.locator('.jrv2-campaign-daily-data tbody tr').count(),30);
    const lead=campaign.locator('.jrv2-campaign-result');
    assert.equal(await lead.count(),1);
    if(size.width<=390) {
      const [resultBox,actionsBox]=await Promise.all([lead.boundingBox(),fullCase.boundingBox()]);
      assert.ok(resultBox && actionsBox && resultBox.y+resultBox.height<=actionsBox.y,size.name + ': primary result precedes actions on mobile');
    }
    const ctaLines=await fullCase.evaluate(el=>{const r=document.createRange();r.selectNodeContents(el);return r.getClientRects().length;});
    assert.equal(ctaLines,1,size.name+': case study CTA fits one line');
    assert.equal(await campaign.locator('[data-campaign-motion-group="periods"] [data-campaign-arc]').count(),3);
    assert.equal(await campaign.locator('[data-campaign-motion-group="factors"] [data-campaign-bar]').count(),5);
    assert.equal(await campaign.locator('.jrv2-campaign-context > .jrv2-campaign-context-metrics > div').count(),4);
    assert.equal(await campaign.locator('.jrv2-campaign-email-evidence .jrv2-campaign-context-metrics > div').count(),2);
    assert.ok(await campaign.locator('.jrv2-campaign-methodology-lead').isVisible());
    assert.equal(await campaign.locator('.jrv2-campaign-methodology-detail:not([open])').count(),2);
    assert.equal(await campaign.locator('header.jrv2-campaign-intro').count(),1);
    assert.equal(await campaign.locator('section.jrv2-campaign-chapter').count(),5);
    assert.equal(await campaign.locator('[data-campaign-connector]').count(),2);
    assert.equal(await campaign.locator('header.jrv2-campaign-intro img').count(),0);
    assert.equal(await campaign.getByRole('heading', {name:'Black Friday: one range, a record month'}).count(), 1);
    assert.equal(await campaign.locator('[data-campaign-motion-group="journey"] ol > li').count(), 4, size.name + ': campaign stages');
    const phases = campaign.locator('[data-campaign-motion-group="phases"]');
    assert.equal(await phases.locator('ol > li').count(), 3, size.name + ': scheduled hero states');
    assert.equal(await campaign.getByRole('heading', {name:'Curated campaign templates'}).count(),1);
    assert.ok((await phases.textContent()).includes('Brisbane time'));
    assert.ok((await phases.textContent()).includes('Cyber Monday'));
    if (size.width > 390) {
      const phaseReplay = phases.getByRole('button',{name:'Replay hero phases'});
      await phaseReplay.waitFor({state:'visible'});
      const phaseTarget = await phaseReplay.boundingBox();
      assert.ok(phaseTarget && phaseTarget.height >= 44 && phaseTarget.width >= 44, size.name + ': phase replay target');
    }
    const access = campaign.locator('[data-campaign-motion-group="access"]');
    const rollout = campaign.locator('[data-campaign-motion-group="rollout"]');
    assert.equal(await access.locator('ul > li').count(), 2, size.name + ': both access paths');
    assert.equal(await rollout.locator('ul > li').count(), 3, size.name + ': three rollout inputs');
    assert.ok((await access.textContent()).includes('Email registration was optional'));
    assert.ok((await rollout.textContent()).includes('Code-free public campaign pricing'));
    assert.equal(await campaign.locator('form,input').count(),0, size.name + ': no live sign-up controls');
    for (const panel of [access,rollout]) {
      if (size.width > 390) {
        const control = panel.getByRole('button',{name:/Replay/});
        await control.waitFor({state:'visible'});
        const target = await control.boundingBox();
        assert.ok(target && target.height >= 44 && target.width >= 44, size.name + ': architecture replay target');
      } else {
        assert.equal(await panel.locator('[data-campaign-replay]').isVisible(),false);
      }
    }
    assert.equal(await campaign.locator('.jrv2-campaign-kpis > div').count(), 5, size.name + ': comparison metrics');
    assert.equal(await campaign.locator('[data-campaign-bar]').count(), 22, size.name + ': horizontal chart bars');
    for (const value of ['+227.4%', '+149.2%', '+29.4%', '69.1%', '64.5%']) {
      assert.ok((await campaign.textContent()).includes(value), size.name + ': visible evidence ' + value);
    }
    for (const panel of await campaign.locator('figure').all()) {
      assert.ok(await panel.evaluate(el => el.scrollWidth <= el.clientWidth + 1), size.name + ': campaign figure fits viewport');
    }
    assert.ok((await campaign.textContent()).includes('Store-wide result, not campaign-attributed revenue'));
    const campaignLink = campaign.getByRole('link', {name:'Ecommerce management', exact:true});
    assert.equal(await campaignLink.getAttribute('href'), '/ecommerce-management');
    const campaignRect = await campaignLink.boundingBox();
    assert.ok(campaignRect && campaignRect.height >= 44, size.name + ': campaign target');
    // Measure the actual text range, not the padded link box, for wrapping.
    const campaignLinkLines = await campaignLink.evaluate(el => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return range.getClientRects().length;
    });
    assert.equal(campaignLinkLines, 1, size.name + ': campaign link remains on one line');
    assert.ok(await campaign.evaluate(el => el.scrollWidth <= el.clientWidth + 1), size.name + ': campaign fits viewport');

    // Seasonal evidence is static, independently labelled and safe at every
    // existing viewport; the original five reviews remain alongside one team excerpt.
    const christmas = page.locator('#christmas-sales');
    assert.equal(await christmas.count(), 1, size.name + ': Christmas section present once');
    assert.equal(await christmas.locator('.jrv2-christmas-daily li').count(), 7);
    assert.equal(await christmas.locator('figure .jrv2-christmas-bar').count(), 14);
    assert.equal(await christmas.locator('#christmas-yoy-title').count(), 1);
    assert.equal(await christmas.locator('.jrv2-christmas-year-bars .jrv2-christmas-bar').count(), 2);
    assert.ok(await christmas.locator('.jrv2-christmas-yoy').evaluate(el => el.scrollWidth <= el.clientWidth + 1));
    const christmasText = await christmas.textContent();
    for (const metric of ['+155.76%', '+96.32%', '+27.92%', '+186.86%', '+237.97%', '−13.22%']) assert.ok(christmasText.includes(metric));
    assert.ok(christmasText.includes('14 December was the strongest sales day'));
    assert.doesNotMatch(christmasText, /telesales|telephone|draft orders|online store|combined sales|all shopify channels/i);
    const barWidths = await christmas.locator('.jrv2-christmas-track > span').evaluateAll(bars => bars.map(bar => parseFloat(bar.style.inlineSize)));
    assert.ok(barWidths.every(width => width >= 0 && width <= 100), size.name + ': chart bars share bounded scale');
    assert.ok(await christmas.evaluate(el => el.scrollWidth <= el.clientWidth + 1), size.name + ': Christmas section fits viewport');
    assert.ok(await christmas.locator('figure').evaluate(el => el.scrollWidth <= el.clientWidth + 1));
    const christmasLink = christmas.getByRole('link', { name: "Read the client team's feedback" });
    assert.equal(await christmasLink.getAttribute('href'), '#christmas-client-feedback');
    assert.ok((await christmasLink.boundingBox())?.height >= 44);
    const teamQuote = page.locator('#christmas-client-feedback');
    assert.equal(await teamQuote.count(), 1);
    assert.ok((await teamQuote.textContent()).includes('Shared with the team'));
    assert.equal(await teamQuote.getByRole('link').getAttribute('href'), '#christmas-sales');
    assert.equal(await page.locator('#testimonials .jrv2-reviews-layout figure').count(), 5);
    assert.ok(await teamQuote.evaluate(el => el.scrollWidth <= el.clientWidth + 1));


    // Separate flagship: don't replace the original CartonCloud case study
    // or the newer published storefront gallery to add the app-development lab.
    const systems = page.locator('#systems-lab');
    assert.equal(await systems.count(), 1, size.name + ': systems section present once');
    assert.equal(await systems.locator('h2').count(), 1, size.name + ': section title');
    assert.equal(await systems.locator('.jrv2-flagship-node').count(), 3,
      size.name + ': Shopify / Worker / CartonCloud conceptual diagram');
    assert.equal(await systems.getByRole('link', { name: /Explore the interactive case study/ }).getAttribute('href'),
      '/projects/commerce-integration-engineering', 'Published lab CTA points to engineering route');
    assert.equal(await systems.getByRole('link', { name: /Earlier Carrier System case study/ }).getAttribute('href'),
      '/carrier-system-integration', 'Legacy case study remains directly accessible');
    assert.equal(await page.locator('.jrv2-case a[href="/carrier-system-integration"]').count(), 1,
      size.name + ': original CartonCloud Selected Work card retained');
    assert.equal(await page.locator('nav[aria-label="Primary navigation"] a[href="#systems-lab"]').count(), 1,
      size.name + ': desktop navigation reaches systems section');
    assert.equal(await page.locator('nav[aria-label="Mobile navigation"] a[href="#systems-lab"]').count(), 1,
      size.name + ': mobile navigation reaches systems section');
    const newRouteResponse = await page.request.get(baseURL + '/projects/commerce-integration-engineering');
    assert.equal(newRouteResponse.status(), 200, size.name + ': engineering route returns HTTP 200');

    // Featured lab illustrations remain readable native lists with responsive
    // compositions, accessible links and unchanged interactive destinations.
    const journeyFigure = page.locator('.jrv2-lab-journey');
    const themeFigure = page.locator('.jrv2-theme-map');
    assert.equal(await journeyFigure.locator('ol > li').count(), 4, size.name + ': four journey stages');
    assert.equal(await themeFigure.locator('ul > li').count(), 3, size.name + ': three architecture roles');
    assert.equal(await page.locator('.jrv2-lab-preview').count(), 0, size.name + ': no repeated preview shell');
    assert.equal(await page.locator('.jrv2-lab-feature-storefront .jrv2-lab-cta').getAttribute('href'), '/projects/storefront-engineering#technical-lab');
    assert.equal(await page.locator('#theme-engineering-feature .jrv2-lab-cta').getAttribute('href'), '/theme-engineering');
    for (const link of await page.locator('.jrv2-lab-cta').all()) {
      const rect = await link.boundingBox();
      assert.ok(rect && rect.height >= 44, size.name + ': lab CTA target height');
    }
    for (const figure of [journeyFigure, themeFigure]) {
      assert.ok(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1),
        size.name + ': lab figure fits its own width');
    }
    const columns = await themeFigure.locator('ul').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(/\s+/).length);
    assert.equal(columns, size.width <= 620 ? 1 : 3, size.name + ': architecture layout adapts to viewport');

    // Website references are present without waiting on remote image delivery.
    const showcase = page.locator('#websites .cinematic-showcase');
    const liveSites = page.locator('#websites .jrv2-websites-links a');
    assert.equal(await liveSites.count(), 11, size.name + ': eleven published homepage links');
    assert.equal(await showcase.count(), 1, size.name + ': restored desktop/mobile preview gallery');
    for (const frame of await showcase.locator('.storefront-screen').all()) {
      assert.equal(await frame.evaluate(el => getComputedStyle(el).animationName), 'none',
        size.name + ': no repeating image placeholder animation');
    }
    assert.equal(await page.locator('.jrv-quick-dock').count(), 0, 'Homepage has no secondary contact dock');
    const choices = showcase.locator('.cinematic-showcase-index button');
    assert.equal(await choices.count(), 11, size.name + ': all approved sites selectable');
    // One named selection control per store, with no duplicate progress tab stops.
    assert.equal(await showcase.locator('.cinematic-showcase-progress button').count(), 0);
    assert.equal(await showcase.locator('.cinematic-showcase-progress span').count(), 11);
    for (const control of await showcase.locator('.cinematic-showcase-navigation button, .cinematic-showcase-index button').all()) {
      const height = await control.evaluate(el => el.offsetHeight);
      assert.ok(height >= 44, size.name + ': gallery control target');
    }
    await showcase.focus();
    await page.keyboard.press('End');
    assert.equal(await choices.last().getAttribute('aria-pressed'), 'true');
    await page.keyboard.press('Home');
    assert.equal(await choices.first().getAttribute('aria-pressed'), 'true');
    await choices.first().focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await choices.first().getAttribute('aria-pressed'), 'true',
      size.name + ': descendant arrow keys do not switch gallery');
    await choices.filter({ hasText: 'Eve Curls' }).click();
    assert.equal((await showcase.locator('.cinematic-showcase-current').innerText()).trim(), 'Eve Curls');
    assert.equal(await showcase.locator('.storefront-device').count(), 2,
      size.name + ': one desktop/mobile device pair per selected storefront');
    await choices.filter({ hasText: 'Peter Augustus' }).click();
    assert.equal((await showcase.locator('.cinematic-showcase-current').innerText()).trim(), 'Peter Augustus');
    const siteTarget = await liveSites.first().boundingBox();
    assert.ok(siteTarget && siteTarget.height >= 44,
      size.name + ': published website CTA provides an accessible touch target');
    assert.ok((await liveSites.first().getAttribute('href'))?.startsWith('https://www.peteraugustus.com.au/'));
    await choices.filter({ hasText: 'Axlrodd' }).click();
    assert.equal(await showcase.locator('.storefront-device.desktop .storefront-shot-unavailable').count(), 1,
      size.name + ': excluded desktop capture shows an honest fallback');
    assert.equal(await showcase.locator('.storefront-device.mobile img').count(), 1,
      size.name + ': mobile preview remains a local WebP');
    assert.equal(await showcase.locator('.storefront-device.desktop .storefront-shot-unavailable a').getAttribute('href'),
      'https://axlrodd.com/', size.name + ': fallback links to the original site');
    await choices.filter({ hasText: 'Peter Augustus' }).click();
    assert.deepEqual(screenshotServiceRequests, [], size.name + ': no third-party screenshot requests');

    const serviceGroups = await page.locator('.jrv2-service').all();
    assert.equal(serviceGroups.length, 4, 'Four linked service groups');
    assert.deepEqual(await Promise.all(serviceGroups.map(group => group.getByRole('listitem').count())), [4, 6, 3, 4]);
    const serviceColumns = await page.locator('.jrv2-services-grid').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(/\s+/).length);
    assert.equal(serviceColumns, size.width <= 720 ? 1 : 2, size.name + ': service lists stack responsively');
    // Editorial index replaces duplicate decorative visuals, not case evidence.
    assert.equal(await page.locator('.jrv2-case-visual,.jrv2-service-top').count(), 0);
    assert.equal(await page.locator('.jrv2-case-story dt').count(), 8);
    assert.equal(await page.locator('.jrv2-case-link[data-jrv-track="case"]').count(), 4);
    for (const item of await page.locator('.jrv2-case,.jrv2-service').all()) {
      assert.ok(await item.evaluate(el => el.scrollWidth <= el.clientWidth + 1),
        size.name + ': editorial summary fits');
    }
    for (const link of await page.locator('.jrv2-case-link,.jrv2-service a,.jrv2-service-bridge a').all()) {
      const rect = await link.boundingBox();
      assert.ok(rect && rect.height >= 44, size.name + ': editorial summary CTA target');
    }
    const caseColumns = await page.locator('.jrv2-case').first().evaluate(el => getComputedStyle(el).gridTemplateColumns.split(/\s+/).length);
    assert.equal(caseColumns, size.width <= 850 ? 1 : 2, size.name + ': case rows stack responsively');
    assert.ok(await page.locator('.jrv2-hero-actions a').count() >= 2, 'Prominent hero actions');
    const heroActions = page.locator('.jrv2-hero-actions');
    const clientRoute = heroActions.getByRole('link', { name:'Discuss a Shopify project' });
    const projectRoute = heroActions.getByRole('link', { name:'Explore my work' });
    assert.equal(await clientRoute.getAttribute('href'), '#contact');
    assert.equal(await projectRoute.getAttribute('href'), '#work');
    for (const link of [clientRoute, projectRoute]) {
      const target = await link.boundingBox();
      assert.ok(target && target.height >= 44, size.name + ': hero link must be touch accessible');
    }
    assert.equal(await page.locator('.jrv2-hero-copy a[href="/experience"]').count(), 0);
    assert.equal(await page.getByRole('heading', { name:'Performance review feedback' }).count(), 0);
    assert.equal(await page.locator('.jrv2-console').count(), 1, 'Visual commerce engine');
    // The decorative status dot is removed. The interactive console stays
    // stationary; the separate finite GSAP entrance remains intentional.
    assert.equal(await page.locator('.jrv2-pulse').count(), 0, size.name + ': no decorative status dot');
    assert.equal(await page.locator('.jrv2-console').evaluate(el => getComputedStyle(el).animationName),
      'none', size.name + ': no continuous decorative console animation');
    assert.equal(await page.locator('.jrv2-hero-copy > p').count(), 1, size.name + ': concise hero introduction');
    assert.equal(await page.getByRole('heading', { name: 'Selected engineering projects', exact: true }).count(), 1);
    assert.equal(await page.getByRole('heading', { name: 'Pricing and enquiries', exact: true }).count(), 1);
    assert.match(await page.locator('#contact').innerText(), /All rates and terms are negotiable based on the scope of work, the services you need/);

    const consent = page.locator('.jrv-consent');
    await consent.waitFor({ state: 'visible' });
    // No optional third-party tracking may start in a fresh browser before consent.
    assert.deepEqual(trackingRequests, [], size.name + ': optional tracking requested before consent');
    await page.getByRole('button', { name: 'Reject optional' }).click();
    await consent.waitFor({ state: 'hidden' });
    assert.deepEqual(trackingRequests, [], size.name + ': tracking requested after rejection');
    // The quiet footer control retains a readable target but never floats
    // over hero copy or contacts. Scroll to it deliberately for geometry.
    const settings = page.locator('.jrv-consent-settings');
    assert.equal(await settings.getAttribute('aria-label'), 'Change analytics privacy choices');
    await settings.scrollIntoViewIfNeeded();
    const settingsMetrics = await settings.evaluate(el => {
      const rect = el.getBoundingClientRect();
      return { width: rect.width, height: rect.height,
        font: Number.parseFloat(window.getComputedStyle(el).fontSize),
        position: getComputedStyle(el).position,
        visible: rect.left >= 0 && rect.top >= 0 &&
          rect.right <= window.innerWidth && rect.bottom <= window.innerHeight };
    });
    assert.ok(settingsMetrics.width >= 44 && settingsMetrics.height >= 44,
      size.name + ': settings must provide a minimum 44px target');
    assert.ok(settingsMetrics.font >= 12 && settingsMetrics.visible,
      size.name + ': settings label must remain legible and on-screen');
    assert.equal(settingsMetrics.position, 'static');
    assert.equal(await settings.getAttribute('aria-expanded'), 'false');
    await settings.focus();
    await page.keyboard.press('Enter');
    await consent.waitFor({ state: 'visible' });
    assert.equal(await settings.getAttribute('aria-expanded'), 'true');
    await page.getByRole('button', { name: 'Reject optional' }).click();
    await consent.waitFor({ state: 'hidden' });
    assert.equal(await settings.getAttribute('aria-expanded'), 'false');
    assert.deepEqual(trackingRequests, [], size.name + ': re-rejection never requests analytics');

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));

    // Native skip navigation bypasses the repeated header, retains the
    // seniority label before the H1, and does not add a sequential tab stop.
    assert.equal(await page.locator('main').count(), 1, size.name + ': single main landmark');
    assert.equal(await page.locator('main header.jrv2-header, main footer.jrv2-footer').count(), 0);
    const skip = page.getByRole('link', { name: 'Skip to main content' });
    await skip.focus();
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => document.activeElement?.id === 'jrv2-intro');
    assert.equal(await page.locator('#jrv2-intro').getAttribute('tabindex'), '-1');
    await page.keyboard.press('Tab');
    assert.ok(await page.evaluate(() => document.querySelector('main')?.contains(document.activeElement)),
      size.name + ': subsequent Tab remains inside main content');
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));

    // Interactive project studio is real local UI, not four decorative cards.
    // Verify every mode, keyboard selection, and a deterministic fictional
    // result without contacting Shopify, warehouse systems, or analytics.
    const studio = page.locator('.jrv2-workbench');
    assert.equal(await studio.count(), 1, size.name + ': interactive studio present');
    assert.equal(await page.locator('.jrv2-console-dots,.jrv2-mini-window-head,.jrv2-console-bottom').count(), 0);
    assert.ok(await studio.getByText('Local logic, fictional data', {exact:true}).isVisible());
    assert.ok(await studio.getByText('Interactive concept, not a live store', {exact:true}).isVisible());
    assert.equal(await page.locator('.jrv2-journey-visual li').count(), 3);
    for (const tab of await studio.locator('.jrv2-workbench-tab').all()) {
      const rect = await tab.boundingBox();
      assert.ok(rect && rect.height >= 44, size.name + ': studio tab target height');
      assert.equal(await tab.evaluate(el=>getComputedStyle(el).letterSpacing), 'normal' === await tab.evaluate(el=>getComputedStyle(el).letterSpacing) ? 'normal' : '0px');
    }
    assert.equal(await studio.locator('.jrv2-workbench-tab').count(), 4,
      size.name + ': four visible project modes');
    // A previous narrow-screen screenshot showed mode labels extending beyond
    // their buttons despite the page having no horizontal scrollbar.
    const tabBounds = await studio.locator('.jrv2-workbench-tab').evaluateAll(buttons =>
      buttons.map(button => {
        const box = button.getBoundingClientRect();
        const label = button.querySelector('span')?.getBoundingClientRect();
        return { left: box.left, right: box.right, labelLeft: label?.left,
          labelRight: label?.right };
      })
    );
    for (const bounds of tabBounds) {
      assert.ok(bounds.labelLeft !== undefined && bounds.labelRight !== undefined &&
        bounds.labelLeft >= bounds.left - 1 && bounds.labelRight <= bounds.right + 1,
        size.name + ': project mode label escapes its own button');
    }
    // Check real text geometry, not merely document overflow (hero artwork clips).
    const heroText = await page.locator('#jrv2-title').evaluate(el => {
      const range = document.createRange();
      range.selectNodeContents(el);
      const bounds = el.getBoundingClientRect();
      return { fits: [...range.getClientRects()].every(rect =>
        rect.left >= bounds.left - 2 && rect.right <= bounds.right + 2),
        font: parseFloat(getComputedStyle(el).fontSize) };
    });
    assert.ok(heroText.fits, size.name + ': hero headline must fit its column');
    assert.ok(heroText.font >= 38, size.name + ': readable hero heading');
    // Consolidation must preserve the effective scale previously supplied by
    // workbench overrides, not resurrect the older oversized hero rules.
    const expectedHeroFont = size.width <= 490 ? 40 :
      Math.min(61, Math.max(43, size.width * (size.width <= 970 ? 0.056 : 0.0385)));
    assert.ok(Math.abs(heroText.font - expectedHeroFont) <= 0.1,
      size.name + ': consolidated hero scale remains unchanged');
    const homepageTokens = await page.locator('.jrv2-page').evaluate(el => {
      const styles = getComputedStyle(el);
      return ['--jrv-bg', '--jrv-teal', '--jrv-ember', '--jrv-fg', '--jrv-home-ember-hover', '--jrv-home-ghost-hover']
        .map(name => styles.getPropertyValue(name).trim().toLowerCase());
    });
    assert.deepEqual(homepageTokens, ['#0b1419', '#38c7bc', '#f28c52', '#eaf4f3', '#ffab79', '#91e2d9'],
      size.name + ': canonical palette and approved hover shades');
    for (const cta of await page.locator('.jrv2-hero-actions a').all()) {
      const rect = await cta.boundingBox();
      assert.ok(rect && rect.height >= 44, size.name + ': hero CTA touch target');
    }
    // The redesigned headline should not dominate the entire first screen.
    if (size.width >= 970) {
      const headlineLines = await page.locator('#jrv2-title').evaluate(heading => {
        const styles = window.getComputedStyle(heading);
        return heading.getBoundingClientRect().height / parseFloat(styles.lineHeight);
      });
      assert.ok(headlineLines <= 3.2, size.name + ': desktop headline is excessively tall');
    }

    assert.equal(await studio.locator('.jrv2-workbench-copy h2[aria-live="polite"]').count(), 1,
      size.name + ': focused screen reader announcement');
    assert.equal(await studio.getByRole('button', { name: 'Rewards' }).getAttribute('aria-pressed'),
      'true', size.name + ': reward preview starts selected');
    assert.equal(await studio.getByRole('progressbar').getAttribute('aria-valuenow'), '175');
    await studio.getByRole('button', { name: 'Add $50' }).click();
    assert.equal(await studio.getByRole('progressbar').getAttribute('aria-valuenow'), '225');
    await studio.getByText('Add $75 to reach additional gift.').waitFor();
    await studio.getByRole('button', { name: 'Reset' }).click();
    assert.equal(await studio.getByRole('progressbar').getAttribute('aria-valuenow'), '175');

    await studio.getByRole('button', { name: 'Data lab' }).click();
    await studio.getByRole('button', { name: 'GA4' }).click();
    await studio.getByText('Sessions / sample week').waitFor();
    assert.equal(await studio.getByRole('button', { name: 'GA4' }).getAttribute('aria-pressed'),
      'true');
    assert.match(await studio.getByRole('img').getAttribute('aria-label') || '',
      /Fictional sessions over seven periods/);

    await studio.getByRole('button', { name: 'Webhooks' }).click();
    await studio.getByRole('button', { name: 'Advance event' }).click();
    await studio.getByRole('button', { name: 'Advance event' }).click();
    await studio.getByText('Simulated step 3 of 4: Tracking event mapped.').waitFor();
    await studio.getByRole('button', { name: 'Reset' }).click();
    await studio.getByText('Simulated step 1 of 4: Order event prepared.').waitFor();

    const wholesale = studio.getByRole('button', { name: 'Wholesale' });
    await wholesale.focus();
    await page.keyboard.press('Enter');
    assert.equal(await wholesale.getAttribute('aria-pressed'), 'true',
      size.name + ': keyboard activates wholesale preview');
    await studio.getByText('5.40 kg', { exact: true }).waitFor();
    await studio.getByText('$163.40', { exact: true }).waitFor();
    await studio.getByRole('button', { name: 'Add one Demo Cut A' }).click();
    await studio.getByText('6.15 kg', { exact: true }).waitFor();
    await studio.getByText('$190.00', { exact: true }).waitFor();
    assert.equal(await studio.locator('.jrv2-workbench-footer a').getAttribute('href'),
      '/b2b-modernisation');

    await studio.getByRole('button', { name: 'Rewards' }).click();
    assert.equal(await studio.getByRole('progressbar').getAttribute('aria-valuenow'), '175');

    // Only the selected heading is a live announcement. Keyboard activation
    // remains available on every viewport without reading the whole diagram.
    const journeyTabs = page.locator('.jrv2-journey-tab');
    const journeyLiveRegions = page.locator('.jrv2-journey [aria-live]');
    assert.equal(await journeyLiveRegions.count(), 1, size.name + ': one journey live region');
    assert.equal(await journeyLiveRegions.first().evaluate(element => element.tagName), 'H3',
      size.name + ': selected step heading owns the live announcement');
    assert.equal(await journeyLiveRegions.first().getAttribute('aria-live'), 'polite');
    assert.equal(await journeyLiveRegions.first().getAttribute('aria-atomic'), 'true');

    await journeyTabs.nth(1).focus();
    await page.keyboard.press('Enter');
    await page.getByRole('heading', { name: 'Make complex feel clear.' }).waitFor();
    assert.equal(await journeyTabs.nth(1).getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.jrv2-journey-tab.is-active').count(), 1);
    await journeyTabs.nth(2).focus();
    await page.keyboard.press('Space');
    await page.getByRole('heading', { name: 'Build for the real world.' }).waitFor();
    assert.equal(await journeyTabs.nth(2).getAttribute('aria-pressed'), 'true');
    assert.equal(await journeyLiveRegions.first().textContent(), 'Build for the real world.');

    const enquiry = page.getByRole('form', { name: 'Shopify project enquiry' });
    const emailHref = await enquiry.getByRole('link', { name: 'Open email draft' }).getAttribute('href');
    assert.equal(emailHref, 'mailto:hello@jrvallite.com?subject=Shopify%20project%20enquiry');
    assert.equal(await enquiry.locator('textarea[required]').count(), 1);
    assert.equal(await enquiry.getByRole('button', { name: 'Send project enquiry' }).count(), 1);

    if (size.width <= 1340) {
      const menu = page.locator('.jrv2-mobile-menu');
      const trigger = menu.locator('summary');
      await trigger.focus();
      await page.keyboard.press('Enter');
      assert.equal(await menu.getAttribute('open'), '', 'Mobile navigation opens by keyboard');
      const rect = await trigger.boundingBox();
      assert.ok(rect && rect.height >= 44 && rect.width >= 44, 'Mobile menu target');
      const geometry = await menu.locator('nav').evaluate(el => {
        const r = el.getBoundingClientRect();
        return { left: r.left, right: r.right, width: innerWidth,
          height: r.height, viewportHeight: innerHeight, scroll: getComputedStyle(el).overflowY };
      });
      assert.ok(geometry.left >= -1 && geometry.right <= geometry.width + 1, 'Menu fits viewport');
      assert.ok(geometry.height <= geometry.viewportHeight && geometry.scroll === 'auto', 'Menu scrolls within short viewport');
      await trigger.press('Enter');
      assert.equal(await menu.getAttribute('open'), null, 'Mobile navigation closes by keyboard');
    }

    // Measure the actual field border against its adjacent surface, not
    // just the palette values in source. Retain text/keyboard accessibility.
    const fieldContrast = await page.locator('#enquiry-message').evaluate(el => {
      const luminance = value => {
        const channels = value.match(/[\d.]+/g).slice(0,3).map(Number).map(x => {
          const n=x/255; return n<=0.04045?n/12.92:((n+0.055)/1.055)**2.4;
        });
        return channels[0]*0.2126+channels[1]*0.7152+channels[2]*0.0722;
      };
      const border=luminance(getComputedStyle(el).borderTopColor);
      const surface=luminance(getComputedStyle(el.closest('.project-enquiry')).backgroundColor);
      return (Math.max(border,surface)+0.05)/(Math.min(border,surface)+0.05);
    });
    assert.ok(fieldContrast>=3,size.name+': contact field border is at least 3:1 against surrounding surface');
    for (const control of await page.locator('.jrv2-lab-cta,.project-enquiry-submit').all()) {
      const geometry=await control.evaluate(el=>{
        const rects=[];
        for(const node of el.childNodes) {
          if(node.nodeType!==Node.TEXT_NODE||!node.textContent.trim())continue;
          const range=document.createRange();range.selectNodeContents(node);
          for(const rect of range.getClientRects())if(rect.width>0)rects.push(rect.top);
        }
        return { lines:rects.length?Math.max(...rects)-Math.min(...rects)<3: true,
          height:el.getBoundingClientRect().height,label:el.textContent.trim() };
      });
      assert.ok(geometry.lines && geometry.height>=44,size.name+': control label fits on one line: '+geometry.label);
    }
    const horizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 3);
    assert.equal(horizontalOverflow, false, size.name + ': horizontal overflow');

    // Keep user-facing screenshots at their initial interactive state.
    await page.locator('.jrv2-journey-tab').first().click();
    // The prior interaction checks scroll to the contact section. Reset the
    // viewport before a full-page capture so sticky navigation is rendered at
    // the page top, not superimposed over contact content in the artefact.
    await page.evaluate(() => {
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    await page.waitForTimeout(120);
    await page.screenshot({ path: output + '/' + size.name + '.png', fullPage: true, animations: 'disabled' });
    assert.deepEqual(failures, [], size.name + ': JavaScript exceptions');
    // The four SEO landing pages share a newly styled server component.
    // Audit their actual routes rather than treating homepage links as proof.
    if (size.name === 'wide' || size.name === 'mobile') {
      const routes = [
        '/shopify-developer', '/ecommerce-management',
        '/shopify-cro', '/shopify-app-development',
      ];
      for (const route of routes) {
        const serviceResponse = await page.goto(baseURL + route, { waitUntil: 'domcontentloaded', timeout: 45000 });
        assert.equal(serviceResponse?.status(), 200, route + ': HTTP 200');
        await page.locator('.jrv-svc-hero-art').waitFor({ state: 'visible' });
        assert.equal(await page.locator('.service-hero h1').count(), 1, route + ': H1');
        assert.equal(await page.locator('.jrv-quick-dock').count(), 0, route + ': no competing floating CTA');
        const serviceHref = await page.locator('.service-hero .button.primary').getAttribute('href');
        assert.equal(serviceHref, '#contact', route + ': local enquiry form');
        assert.ok(await page.locator('#examples .service-card-grid a').count() >= 1, route + ': project evidence');
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 3), false, route + ': horizontal overflow');
        assert.deepEqual(trackingRequests, [], route + ': no requests after rejection');
        if (route === '/shopify-developer') {
          await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
          await page.screenshot({ path: output + '/service-' + size.name + '.png', fullPage: true, animations: 'disabled' });
        }
      }
    }
    summary.push(size.name + ' ' + size.width + 'x' + size.height + ': passed');

    await context.close();
  }
  console.log('Cinematic homepage browser QA PASSED:\n' + summary.join('\n'));
} finally {
  await browser.close();
}
