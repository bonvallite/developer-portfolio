// First GSAP integration: real client hydration at mobile/desktop widths.
// This QA never accepts analytics, clicks contact links or sends an email.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const base = process.env.HOMEPAGE_BASE_URL || 'http://127.0.0.1:3100';
const dir = 'artifacts/gsap-hero-qa';
await mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  for (const preset of [
    { name: 'mobile-reduced', width: 390, height: 844, motion: 'reduce' },
    { name: 'desktop-animated', width: 1366, height: 768, motion: 'no-preference' },
  ]) {
    const context = await browser.newContext({
      viewport: { width: preset.width, height: preset.height },
      reducedMotion: preset.motion,
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      // Record the entrance even when hydration completes before the assertions run.
      new MutationObserver(records => {
        for (const { target } of records) {
          if (target.matches('[data-hero-phrase]') && target.style.transform) {
            target.dataset.heroMoved = '';
          }
        }
      }).observe(document, { subtree: true, attributes: true, attributeFilter: ['style'] });
    });
    const response = await page.goto(base + '/', { waitUntil: 'domcontentloaded', timeout: 45000 });
    assert.equal(response?.status(), 200, preset.name + ': homepage returns 200');
    const hero = page.locator('.jrv2-hero-copy');
    const heading = hero.locator('#jrv2-title');
    await heading.waitFor({ state: 'visible' });
    assert.equal(await heading.count(), 1, 'one visible H1');
    assert.equal(await hero.getByRole('heading', {
      name: 'I build Shopify stores. And the systems behind them.', exact: true,
    }).count(), 1);
    const heroReplay = hero.getByRole('button', { name: 'Replay hero introduction' });
    if (preset.motion === 'no-preference') {
      await hero.locator('[data-hero-phrase][data-hero-moved]').nth(2).waitFor();
      await page.waitForFunction(() => [...document.querySelectorAll('[data-hero-phrase]')]
        .every(phrase => !phrase.style.transform));
      const replayBounds = await heroReplay.boundingBox();
      assert.ok(replayBounds?.width >= 44 && replayBounds?.height >= 44);
      await heroReplay.focus();
      await page.keyboard.press('Enter');
      await page.waitForFunction(() => !!document.querySelector('[data-hero-phrase]').style.transform);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await heroReplay.waitFor({ state: 'hidden' });
      assert.ok(await hero.locator('[data-hero-phrase]').evaluateAll(phrases =>
        phrases.every(phrase => !phrase.style.transform)));
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await heroReplay.waitFor({ state: 'visible' });
    } else {
      assert.equal(await heroReplay.isVisible(), false);
      assert.equal(await hero.locator('[data-hero-moved]').count(), 0);
    }
    const actions = hero.locator('.jrv2-hero-actions');
    for (const [name, href] of [
      ['Discuss a Shopify project', '#contact'],
      ['Explore my work', '#work'],
    ]) {
      const link = actions.getByRole('link', { name, exact: true });
      assert.equal(await link.count(), 1, preset.name + ': unique hero action ' + name);
      assert.equal(await link.getAttribute('href'), href, preset.name + ': correct destination ' + name);
      assert.ok(await link.isVisible(), preset.name + ': visible hero action ' + name);
    }
    assert.equal(await hero.locator('a[href="#contact"]').count(), 1);
    assert.equal(await hero.locator('a[href="/experience"]').count(), 0);
    assert.equal(await page.locator('#contact').count(), 1, 'unique contact destination');
    assert.equal(await page.locator('#work').count(), 1, 'unique project destination');

    // The heading and keyboard skip containers remain stationary throughout.
    await page.waitForFunction(() => !document.querySelector('.jrv2-hero-lead').style.transform);
    const state = await page.evaluate(() => {
      const heading = document.querySelector('#jrv2-title');
      const scope = document.querySelector('.jrv2-hero-copy');
      return {
        hidden: getComputedStyle(heading).visibility === 'hidden',
        opacity: getComputedStyle(heading).opacity,
        transformInline: heading.style.transform,
        leadTransform: scope?.querySelector('.jrv2-hero-lead')?.style.transform,
        skipTransform: scope?.querySelector('#jrv2-intro')?.style.transform,
        scrollWidth: document.documentElement.scrollWidth,
        width: window.innerWidth,
        rootTag: scope?.tagName,
      };
    });
    assert.equal(state.rootTag, 'DIV');
    assert.equal(state.hidden, false, 'hero never hidden');
    assert.equal(Number(state.opacity), 1, 'heading remains opaque');
    assert.ok(!state.transformInline || state.transformInline === 'none',
      'GSAP clears temporary transform after animation or never adds it for reduced motion');
    assert.ok(!state.leadTransform || state.leadTransform === 'none', 'lead transform clears');
    assert.ok(!state.skipTransform || state.skipTransform === 'none', 'skip target remains stationary');
    // Each chart and diagram animates only decorative marks; verify replay,
    // settling, reduced-motion cancellation and complete static evidence.
    const campaign = page.locator('#black-friday-case-study');
    const sales = campaign.locator('[data-campaign-motion-group="sales"]');
    const replay = sales.getByRole('button', {name:'Replay sales chart'});
    const phases = campaign.locator('[data-campaign-motion-group="phases"]');
    const phaseReplay = phases.getByRole('button',{name:'Replay hero phases'});
    const access = campaign.locator('[data-campaign-motion-group="access"]');
    const rollout = campaign.locator('[data-campaign-motion-group="rollout"]');
    const accessReplay = access.getByRole('button',{name:'Replay customer access paths'});
    const rolloutReplay = rollout.getByRole('button',{name:'Replay pricing rollout'});
    await sales.scrollIntoViewIfNeeded();
    if (preset.motion === 'no-preference') {
      await replay.waitFor({state:'visible'});
      await page.waitForFunction(() => document.querySelector('[data-campaign-motion-group="sales"]')?.getAttribute('data-campaign-motion-state') === 'settled');
      await replay.click();
      await page.waitForFunction(() => document.querySelector('[data-campaign-motion-group="sales"]')?.getAttribute('data-campaign-motion-state') === 'playing');
      await phases.scrollIntoViewIfNeeded();
      await phaseReplay.waitFor({state:'visible'});
      await page.waitForFunction(() => document.querySelector('[data-campaign-motion-group="phases"]')?.getAttribute('data-campaign-motion-state') === 'settled');
      await phaseReplay.click();
      await page.waitForFunction(() => document.querySelector('[data-campaign-motion-group="phases"]')?.getAttribute('data-campaign-motion-state') === 'playing');
      for (const [panel,control,group] of [[access,accessReplay,'access'],[rollout,rolloutReplay,'rollout']]) {
        await panel.scrollIntoViewIfNeeded();
        await control.waitFor({state:'visible'});
        await page.waitForFunction(key => document.querySelector('[data-campaign-motion-group="' + key + '"]')?.getAttribute('data-campaign-motion-state') === 'settled',group);
        await control.click();
        await page.waitForFunction(key => document.querySelector('[data-campaign-motion-group="' + key + '"]')?.getAttribute('data-campaign-motion-state') === 'playing',group);
      }
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await accessReplay.waitFor({state:'hidden'});
      await rolloutReplay.waitFor({state:'hidden'});
      await replay.waitFor({state:'hidden'});
      await phaseReplay.waitFor({state:'hidden'});
    } else {
      assert.equal(await sales.locator('[data-campaign-replay]').isVisible(), false);
      assert.equal(await phases.locator('[data-campaign-replay]').isVisible(), false);
      assert.equal(await access.locator('[data-campaign-replay]').isVisible(), false);
      assert.equal(await rollout.locator('[data-campaign-replay]').isVisible(), false);
    }
    await page.waitForFunction(() => Array.from(document.querySelectorAll('#black-friday-case-study [data-campaign-bar], #black-friday-case-study [data-campaign-node]')).every(el => getComputedStyle(el).transform === 'none'));
    assert.ok((await campaign.textContent()).includes('+227.4%'));
    assert.ok((await campaign.textContent()).includes('327.4'));
    assert.equal(await campaign.locator('[data-campaign-motion-group="journey"] ol > li').count(), 4);
    assert.equal(await phases.locator('ol > li').count(), 3);
    assert.equal(await access.locator('ul > li').count(),2);
    assert.equal(await rollout.locator('ul > li').count(),3);
    await access.screenshot({path:dir + '/' + preset.name + '-campaign-access.png',animations:'disabled'});
    await rollout.screenshot({path:dir + '/' + preset.name + '-campaign-rollout.png',animations:'disabled'});
    await phases.screenshot({path:dir + '/' + preset.name + '-campaign-phases.png',animations:'disabled'});
    await sales.screenshot({path:dir + '/' + preset.name + '-campaign-sales.png',animations:'disabled'});
    // Runtime preference changes must leave the hero readable and stationary.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForFunction(() =>
      [...document.querySelectorAll('[data-hero-phrase], #jrv2-title, #jrv2-intro, .jrv2-hero-lead')]
        .every(el => getComputedStyle(el).transform === 'none'));
    assert.ok(state.scrollWidth <= state.width + 2, preset.name + ': no horizontal overflow');
    assert.deepEqual(errors, [], preset.name + ': no browser exceptions');
    await hero.screenshot({ path: dir + '/' + preset.name + '-hero.png', animations: 'disabled' });
    await context.close();
    console.log(preset.name + ': GSAP hero progressive enhancement passed');
  }
  // Dedicated route reuses the complete server story; exercise its own GSAP
  // mount and native chapter navigation, rather than infer from homepage QA.
  for (const width of [320,390,1366]) {
    const context = await browser.newContext({viewport:{width,height:844},reducedMotion:width === 1366 ? 'no-preference' : 'reduce'});
    try {
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror',e=>errors.push(e.message));
      assert.equal((await page.goto(base + '/projects/black-friday-case-study',{waitUntil:'domcontentloaded'}))?.status(),200);
      assert.equal(await page.locator('h1').count(),1);
      assert.equal(await page.locator('main').count(),1);
      assert.equal(await page.getByRole('heading',{level:1,name:'Black Friday: one range, a record month'}).count(),1);
      const campaign = page.locator('#black-friday-case-study');
      assert.equal(await campaign.locator('figure').count(),10);
      assert.equal(await campaign.locator('[data-campaign-column]').count(),30);
      const template=campaign.locator('[data-campaign-demo="template"]');
      await template.locator('summary').click();
      const cyber=template.getByRole('button',{name:'Cyber Monday',exact:true});
      await cyber.waitFor({state:'visible'});
      await cyber.focus();
      await page.keyboard.press('Enter');
      assert.equal(await cyber.getAttribute('aria-pressed'),'true');
      assert.equal(await template.locator('[data-campaign-phase-title]').textContent(),'Cyber Monday');
      await template.getByRole('button',{name:'Mobile',exact:true}).click();
      assert.equal(await template.locator('.jrv2-campaign-demo-device').getAttribute('data-viewport'),'mobile');
      assert.ok(await template.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
      await template.locator('summary').click();
      const rolloutDemo=campaign.locator('[data-campaign-demo="rollout"]');
      await rolloutDemo.locator('summary').click();
      const publicStage=rolloutDemo.getByRole('button',{name:'Public storefront',exact:true});
      await publicStage.waitFor({state:'visible'});
      await publicStage.click();
      assert.equal(await rolloutDemo.locator('[data-campaign-rollout-stage]').textContent(),'Public storefront');
      await rolloutDemo.locator('summary').click();
      assert.equal(await page.getByRole('link',{name:'JRV Developer portfolio',exact:true}).count(),1);
      assert.equal(await campaign.locator('.jrv2-campaign-context > .jrv2-campaign-context-metrics > div').count(),4);
      assert.equal(await campaign.locator('.jrv2-campaign-email-evidence .jrv2-campaign-context-metrics > div').count(),2);
      const methodology=campaign.locator('.jrv2-campaign-methodology-detail').first();
      await methodology.locator('summary').click();
      assert.ok(await methodology.getByText(/First-time purchasers are not new email subscribers/).isVisible());
      await methodology.locator('summary').click();
      assert.ok(await campaign.locator('.jrv2-campaign-methodology-lead').isVisible());
      const period=campaign.locator('[data-campaign-motion-group="periods"]');
      assert.equal(await period.locator('[data-campaign-arc]').count(),3);
      assert.equal(await campaign.locator('[data-campaign-motion-group="factors"] [data-campaign-bar]').count(),5);
      assert.equal(await campaign.locator('section.jrv2-campaign-chapter').count(),5);
      assert.equal(await campaign.locator('header.jrv2-campaign-intro').count(),1);
      assert.equal(await campaign.locator('[data-campaign-connector]').count(),2);
      assert.equal(await campaign.locator('header.jrv2-campaign-intro img').count(),0);
      const headerHeight=await campaign.locator('header.jrv2-campaign-intro').evaluate(el=>el.getBoundingClientRect().height);
      if(width===1366) assert.ok(headerHeight<650,'Compact standalone introductory header');
      assert.equal(await campaign.locator('[data-campaign-bar]').count(),22);
      assert.equal(await campaign.locator('[data-campaign-motion-group="journey"] ol > li').count(),4);
      assert.equal(await campaign.locator('[data-campaign-motion-group="phases"] ol > li').count(),3);
      assert.equal(await campaign.locator('[data-campaign-motion-group="access"] ul > li').count(),2);
      assert.equal(await campaign.locator('[data-campaign-motion-group="rollout"] ul > li').count(),3);
      for (const value of ['+227.4%','+149.2%','+29.4%','69.1%','64.5%']) assert.ok((await campaign.textContent()).includes(value));
      const nav = campaign.getByRole('navigation',{name:'Black Friday case study chapters'});
      assert.equal(await nav.locator('a').count(),5);
      for (const id of ['campaign-strategy','campaign-templates','campaign-acquisition','campaign-results','campaign-methodology']) {
        assert.equal(await nav.locator('a[href="#'+id+'"]').count(),1);
        assert.equal(await campaign.locator('#'+id).count(),1);
      }
      await nav.getByRole('link',{name:'Commercial results',exact:true}).click();
      assert.equal(new URL(page.url()).hash,'#campaign-results');
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),width+': dedicated route fits viewport');
      const sales=campaign.locator('[data-campaign-motion-group="sales"]');
      await sales.scrollIntoViewIfNeeded();
      if(width===1366){
        const replay=sales.getByRole('button',{name:'Replay sales chart'});
        await replay.waitFor({state:'visible'});
        await page.waitForFunction(()=>document.querySelector('[data-campaign-motion-group="sales"]')?.getAttribute('data-campaign-motion-state')==='settled');
        await replay.click();
        await page.waitForFunction(()=>document.querySelector('[data-campaign-motion-group="sales"]')?.getAttribute('data-campaign-motion-state')==='playing');
        await period.scrollIntoViewIfNeeded();
        const periodReplay=period.getByRole('button',{name:'Replay campaign period chart'});
        await periodReplay.waitFor({state:'visible'});
        await page.waitForFunction(()=>document.querySelector('[data-campaign-motion-group="periods"]')?.getAttribute('data-campaign-motion-state')==='settled');
        await periodReplay.click();
        await page.waitForFunction(()=>document.querySelector('[data-campaign-motion-group="periods"]')?.getAttribute('data-campaign-motion-state')==='playing');
        await page.emulateMedia({reducedMotion:'reduce'});
        await periodReplay.waitFor({state:'hidden'});
        await replay.waitFor({state:'hidden'});
        const daily=campaign.locator('[data-campaign-motion-group="daily"]');
        await page.emulateMedia({reducedMotion:'no-preference'});
        const dailyReplay=daily.getByRole('button',{name:'Replay daily sales chart'});
        await dailyReplay.waitFor({state:'visible'});
        await dailyReplay.click();
        await page.waitForFunction(()=>document.querySelector('[data-campaign-motion-group="daily"]')?.getAttribute('data-campaign-motion-state')==='playing');
        await page.emulateMedia({reducedMotion:'reduce'});
        await dailyReplay.waitFor({state:'hidden'});
        await page.waitForFunction(()=>Array.from(document.querySelectorAll('[data-campaign-column]')).every(el=>getComputedStyle(el).transform==='none'));
      }else assert.equal(await sales.locator('[data-campaign-replay]').isVisible(),false);
      assert.deepEqual(errors,[]);
      await campaign.screenshot({path:dir + '/standalone-' + width + '.png',animations:'disabled'});
    }finally{await context.close();}
  }
  // Exercise the new marks in motion on both placements, including real
  // keyboard replay, exact settled geometry and mid-flight preference changes.
  for (const [path, width] of [['/', 390], ['/projects/black-friday-case-study', 1366]]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: 'no-preference' });
    try {
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(base + path, { waitUntil: 'domcontentloaded' });
      const campaign = page.locator('#black-friday-case-study');
      const group = key => campaign.locator('[data-campaign-motion-group="' + key + '"]');
      const awaitState = (key, state) => group(key).locator('xpath=self::*[@data-campaign-motion-state="' + state + '"]').waitFor();
      const lead = group('lead');
      const number = lead.locator('[data-campaign-number]');
      const final = '+227.4%';
      const expectedColour = 'rgb(242, 140, 82)';
      const replay = lead.getByRole('button', { name: 'Replay headline sales growth' });
      await lead.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await awaitState('lead', 'settled');
      await replay.focus();
      await page.keyboard.press('Tab');
      await page.keyboard.press('Shift+Tab');
      assert.ok(await replay.evaluate(button => button.matches(':focus-visible')));
      await page.keyboard.press('Enter');
      await page.waitForFunction(() => {
        const number = document.querySelector('[data-campaign-motion-group="lead"] [data-campaign-number]');
        const value = Number.parseFloat(number.textContent);
        return value >= 0 && value < 227.4 && number.style.color !== '';
      });
      assert.match(await lead.ariaSnapshot(), /\+227\.4%/);
      await awaitState('lead', 'settled');
      assert.equal(await number.textContent(), final);
      assert.equal(await number.evaluate(el => getComputedStyle(el).color), expectedColour);
      // Restoring the viewport does not repeat an already played group.
      await page.evaluate(() => window.scrollTo(0, 0));
      await replay.scrollIntoViewIfNeeded();
      assert.equal(await lead.getAttribute('data-campaign-motion-state'), 'settled');

      const calendar = group('journey');
      assert.equal(await calendar.locator('[data-campaign-calendar-mark]').count(), 30);
      assert.deepEqual(await calendar.locator('[data-campaign-calendar-mark="launch"] + span').allTextContents(), ['16']);
      assert.deepEqual(await calendar.locator('[data-campaign-calendar-mark="weekend"] + span').allTextContents(), ['27','28','29']);
      for (const [key, mark] of [
        ['journey', '[data-campaign-calendar-progress]'],
        ['phases', '[data-campaign-signal]'],
        ['rollout', '.jrv2-campaign-release [data-campaign-step]'],
        ['form-rates', '[data-campaign-bar]'],
        ['email', '[data-campaign-bar]'],
        ['sales', '[data-campaign-bar]'],
        ['shares', '[data-campaign-bar]'],
        ['context', '[data-campaign-bar]'],
        ['periods', '[data-campaign-arc]'],
      ]) {
        const panel = group(key);
        const control = panel.getByRole('button', { name: /^Replay/ });
        // Centre the panel, since an already-visible button can sit inside
        // the observer's excluded bottom margin and never trigger autoplay.
        await panel.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
        await awaitState(key, 'settled');
        await control.click();
        await awaitState(key, 'playing');
        await page.waitForFunction(({key, mark}) => {
          const element = document.querySelector('[data-campaign-motion-group="' + key + '"] ' + mark);
          if (key === 'periods') return element.getAttribute('stroke-dasharray') !== '35.5 100';
          if (key === 'phases') return Number(element.getAttribute('stroke-dashoffset')) > 0;
          return element.style.transform || element.style.getPropertyValue('--jrv-campaign-cue');
        }, { key, mark });
        await awaitState(key, 'settled');
        assert.ok(await panel.evaluate(el => el.scrollWidth <= el.clientWidth + 1), key + ': fits viewport');
        if (['journey', 'phases', 'rollout', 'periods', 'email'].includes(key)) {
          await panel.screenshot({path: dir + '/campaign-' + width + '-' + key + '.png', animations: 'disabled'});
        }
      }
      const calendarReplay = calendar.getByRole('button', { name: 'Replay campaign journey' });
      await calendarReplay.click();
      await awaitState('journey', 'playing');
      const pause = calendar.getByRole('button', { name: 'Pause calendar' });
      await pause.click();
      await awaitState('journey', 'paused');
      const active = calendar.locator('[data-calendar-active]');
      const pausedDay = await active.textContent();
      await page.waitForTimeout(300);
      assert.equal(await active.textContent(), pausedDay);
      await calendar.getByRole('button', { name: 'Resume calendar' }).click();
      await awaitState('journey', 'playing');
      assert.deepEqual(await calendar.locator('[data-calendar-phase="early"] [data-campaign-calendar-mark] + span').allTextContents(), ['9','10']);
      assert.equal(await calendar.locator('[data-calendar-phase="final"] [data-campaign-calendar-mark] + span').textContent(), '30');

      const phase = group('phases');
      const cyberMonday = phase.getByRole('button', { name: '30 November', exact: true });
      await cyberMonday.focus();
      await page.keyboard.press('Enter');
      assert.equal(await cyberMonday.getAttribute('aria-pressed'), 'true');
      assert.equal(await phase.locator('[data-campaign-preview]').getByText('Last day of the campaign').count(), 2);
      const rollout = group('rollout');
      await rollout.getByRole('button', { name: 'Show stage: Public launch' }).click();
      await awaitState('rollout', 'settled');
      assert.equal(await rollout.locator('[data-campaign-price-readout]').textContent(), '75');
      await rollout.getByRole('button', { name: 'Show stage: Campaign end boundary' }).click();
      await awaitState('rollout', 'settled');
      assert.equal(await rollout.locator('[data-campaign-price-readout]').textContent(), '100');

      const period = group('periods');
      const arcs = period.locator('[data-campaign-arc]');
      const lengths = await arcs.evaluateAll(elements => elements.map(el => el.getAttribute('stroke-dasharray')));
      assert.deepEqual(lengths, ['35.5 100', '41.8 100', '22.7 100']);
      assert.equal(await period.locator('.jrv2-campaign-doughnut-total [data-campaign-number]').textContent(), '100%');
      await period.getByRole('button', { name: 'Replay campaign period chart' }).click();
      await awaitState('periods', 'playing');
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await period.locator('[data-campaign-replay]').waitFor({ state: 'hidden' });
      assert.deepEqual(await arcs.evaluateAll(elements => elements.map(el => el.getAttribute('stroke-dasharray'))), lengths);
      assert.equal(await campaign.locator('[data-campaign-replay]:visible').count(), 0);
      assert.equal(await campaign.locator('[data-campaign-number]').evaluateAll(elements =>
        elements.every(el => el.textContent === el.dataset.campaignNumber && !el.style.color)), true);
      assert.deepEqual(errors, []);
    } finally { await page.close(); }
  }
  // Homepage story cues replay independently and keep all copy visible.
  for (const width of [390, 1366]) {
    const context = await browser.newContext({ viewport: { width, height: 768 }, hasTouch: width === 390, reducedMotion: 'no-preference' });
    try {
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(base + '/', { waitUntil: 'domcontentloaded' });
      for (const key of ['storefront', 'theme', 'systems', 'approach', 'reviews']) {
        const story = page.locator('[data-home-story="' + key + '"]');
        const control = story.getByRole('button', { name: /^Replay/ });
        await story.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
        await story.and(page.locator('[data-home-story-state="settled"]')).waitFor();
        assert.ok((await control.boundingBox()).height >= 44);
        assert.equal(await control.locator('svg[aria-hidden="true"]').count(), 1);
        if (key === 'reviews' && width === 390) {
          await control.tap();
        } else {
          await control.focus();
          await page.keyboard.press('Enter');
        }
        await story.and(page.locator('[data-home-story-state="playing"]')).waitFor();
        await page.waitForFunction(key => {
          const cue = document.querySelector('[data-home-story="' + key + '"] [data-home-story-cue]');
          const progress = Number(cue.style.getPropertyValue('--jrv-story-progress'));
          return progress > 0 && progress < 1;
        }, key);
        if (key === 'reviews') {
          assert.equal(await story.locator('[data-home-story-cue]').count(), 5);
          // Five historic reviews own the five animated rules. The Christmas
          // team quote is a sixth, independently readable static testimonial.
          assert.equal(await story.locator('.jrv2-reviews-layout blockquote:visible').count(), 5);
          assert.equal(await story.locator('#christmas-client-feedback blockquote:visible').count(), 1);
          assert.equal(await story.locator('#christmas-client-feedback [data-home-story-cue]').count(), 0);
          assert.equal(await story.getByRole('heading', {name:'Performance review feedback'}).count(), 0);
        }
        if (key === 'systems') {
          await page.waitForFunction(() => {
            const packet = document.querySelector('[data-home-story-packet]');
            const cue = document.querySelector('.jrv2-flagship-notify [data-home-story-cue]');
            const marker = packet.getBoundingClientRect();
            const target = cue.getBoundingClientRect();
            return packet.style.getPropertyValue('--jrv-packet-colour') === 'var(--jrv-ember)' &&
              Math.abs(marker.left + marker.width / 2 - target.left) < 2 &&
              Math.abs(marker.top + marker.height / 2 - target.top - target.height / 2) < 2;
          });
        }
        await story.and(page.locator('[data-home-story-state="settled"]')).waitFor();
        await story.screenshot({ path: dir + '/homepage-story-' + key + '-' + width + '.png' });
      }
      assert.equal(await page.locator('.jrv2-lab-journey-steps .jrv2-home-story-icon[aria-hidden="true"]').count(), 4);
      assert.equal(await page.locator('.jrv2-mini-visual-items .jrv2-home-story-icon[aria-hidden="true"]').count(), 3);
      const approach = page.locator('[data-home-story="approach"]');
      const design = page.getByRole('button', { name: /02 Design/ });
      await design.click();
      await approach.and(page.locator('[data-home-story-state="playing"]')).waitFor();
      assert.equal(await design.getAttribute('aria-pressed'), 'true');
      assert.ok(await approach.getByText('System map').isVisible());
      const reviews = page.locator('[data-home-story="reviews"]');
      await reviews.getByRole('button', { name: 'Replay review highlights' }).click();
      await reviews.and(page.locator('[data-home-story-state="playing"]')).waitFor();
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await approach.getByRole('button', { name: /^Replay/ }).waitFor({ state: 'hidden' });
      assert.equal(await page.locator('.jrv2-home-story-replay:visible').count(), 0);
      assert.ok(await page.locator('[data-home-story-cue]').evaluateAll(cues =>
        cues.every(cue => !cue.style.getPropertyValue('--jrv-story-progress'))));
      assert.equal(await reviews.getAttribute('data-home-story-state'), null);
      assert.equal(await reviews.locator('.jrv2-reviews-layout blockquote:visible').count(), 5);
      assert.equal(await reviews.locator('#christmas-client-feedback blockquote:visible').count(), 1);
      await page.getByRole('button', { name: /03 Engineer/ }).click();
      assert.ok(await approach.getByText('Responsive QA').isVisible());
      assert.equal(await approach.getAttribute('data-home-story-state'), null);

      const studio = page.getByRole('region', { name: 'Interactive portfolio project studio' });
      await studio.getByRole('button', { name: 'Wholesale' }).click();
      const b2b = studio.getByRole('button', { name: 'B2B', exact: true });
      const retail = studio.getByRole('button', { name: 'Retail', exact: true });
      const pricingReplay = studio.getByRole('button', { name: 'Replay pricing transition' });
      const indicator = studio.locator('.jrv2-pricing-indicator');
      const isFlipping = () => page.waitForFunction(() =>
        Boolean(document.querySelector('.jrv2-pricing-indicator').style.transform));
      const waitForStatic = () => page.waitForFunction(() =>
        [...document.querySelectorAll('[data-pricing-flip]')].every(el => !el.style.transform));
      assert.equal(await b2b.getAttribute('aria-pressed'), 'true');
      assert.equal(await pricingReplay.isVisible(), false);
      await retail.click();
      assert.equal(await retail.getAttribute('aria-pressed'), 'true');
      assert.ok(await studio.getByText('$172.00', { exact: true }).isVisible());
      assert.equal(await indicator.evaluate(el => el.style.transform), '');
      await studio.getByRole('button', { name: 'Add one Demo Cut A' }).click();
      assert.ok(await studio.getByText('$200.00', { exact: true }).isVisible());

      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await pricingReplay.waitFor();
      assert.ok((await pricingReplay.boundingBox()).height >= 44);
      await b2b.focus();
      await page.keyboard.press('Space');
      await isFlipping();
      assert.equal(await b2b.getAttribute('aria-pressed'), 'true');
      assert.ok(await studio.getByText('$190.00', { exact: true }).isVisible());
      await waitForStatic();
      await pricingReplay.focus();
      await page.keyboard.press('Enter');
      await isFlipping();
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await pricingReplay.waitFor({state: 'hidden'});
      await waitForStatic();
      assert.ok(await studio.getByText('$190.00', { exact: true }).isVisible());
      assert.equal(await b2b.getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('[data-home-story-packet]').evaluate(el => el.style.transform), '');
      assert.deepEqual(errors, []);
    } finally { await context.close(); }
  }
  // No JavaScript: figures and the final-state geometry are still present.
  const staticContext = await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
  try {
    const staticPage = await staticContext.newPage();
    assert.equal((await staticPage.goto(base + '/', {waitUntil:'domcontentloaded'}))?.status(), 200);
    assert.equal(await staticPage.locator('[data-hero-phrase]:visible').count(), 3);
    assert.equal(await staticPage.locator('.jrv2-hero-replay').isVisible(), false);
    assert.equal(await staticPage.locator('[data-home-story]').count(), 5);
    assert.equal(await staticPage.locator('.jrv2-home-story-replay:visible').count(), 0);
    assert.equal(await staticPage.locator('#testimonials .jrv2-reviews-layout blockquote:visible').count(), 5);
    assert.equal(await staticPage.locator('#christmas-client-feedback blockquote:visible').count(), 1);
    assert.equal(await staticPage.locator('#testimonials blockquote:visible').count(), 6);
    assert.equal(await staticPage.getByRole('heading', {name:'Performance review feedback'}).count(), 0);
    assert.equal(await staticPage.locator('.jrv2-lab-journey li').count(), 4);
    assert.equal(await staticPage.locator('.jrv2-theme-map li').count(), 3);
    assert.equal(await staticPage.getByRole('img', { name: /^Conceptual event flow/ }).count(), 1);
    assert.equal(await staticPage.locator('[data-home-story-packet]').evaluate(el => getComputedStyle(el).opacity), '0');
    const campaign = staticPage.locator('#black-friday-case-study');
    assert.ok((await campaign.textContent()).includes('+227.4%'));
    assert.equal(await campaign.locator('[data-campaign-bar]').count(),22);
    assert.equal(await campaign.locator('[data-campaign-motion-group="journey"] ol > li').count(),4);
    assert.equal(await campaign.locator('[data-campaign-motion-group="phases"] ol > li').count(),3);
    assert.equal(await campaign.locator('[data-campaign-motion-group="access"] ul > li').count(),2);
    assert.equal(await campaign.locator('[data-campaign-motion-group="rollout"] ul > li').count(),3);
    for (const key of ['access','rollout']) assert.equal(await campaign.locator('[data-campaign-motion-group="' + key + '"] [data-campaign-replay]').isVisible(),false);
    assert.equal(await campaign.locator('[data-campaign-motion-group="phases"] [data-campaign-replay]').isVisible(),false);
    assert.equal(await campaign.locator('[data-campaign-replay]').first().isVisible(),false);
    assert.ok(await campaign.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
    assert.equal((await staticPage.goto(base + '/projects/black-friday-case-study',{waitUntil:'domcontentloaded'}))?.status(),200);
    const standalone=staticPage.locator('#black-friday-case-study');
    assert.equal(await standalone.locator('figure').count(),10);
    const methodology=standalone.locator('.jrv2-campaign-methodology-detail').first();
    await methodology.locator('summary').click();
    assert.ok(await methodology.getByText(/First-time purchasers are not new email subscribers/).isVisible());
    assert.equal(await standalone.locator('[data-campaign-column]').count(),30);
    await standalone.locator('.jrv2-campaign-daily-data summary').click();
    assert.equal(await standalone.locator('.jrv2-campaign-daily-data tbody tr:visible').count(),30);
    await standalone.locator('[data-campaign-demo="template"] summary').click();
    assert.equal(await standalone.locator('[data-campaign-demo="template"] button').count(),0);
    assert.equal(await standalone.locator('[data-campaign-phase-title]').textContent(),'Main campaign');
    assert.equal(await standalone.locator('[data-campaign-bar]').count(),22);
    assert.ok((await standalone.textContent()).includes('+227.4%'));
    assert.equal(await standalone.locator('[data-campaign-replay]:visible').count(),0);
    assert.equal(await standalone.locator('[data-campaign-connector]').count(),2);
    assert.ok(await standalone.locator('[data-campaign-connector]').evaluateAll(elements=>elements.every(el=>getComputedStyle(el).transform==='none')));
  } finally { await staticContext.close(); }
  console.log('GSAP hero browser QA PASSED');
} finally {
  await browser.close();
}
