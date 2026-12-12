// Check the actual project routes, including keyboard replay, touch,
// preference changes and meaningful static diagrams before hydration.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const base = process.env.PROJECT_STORY_BASE_URL || 'http://127.0.0.1:3100';
const output = 'artifacts/project-story-motion';
const examples = [
  ['/projects/storefront-engineering', 'storefront-journey'],
  ['/projects/spend-and-save', 'reward-journey'],
  ['/projects/commerce-integration-engineering', 'customer-communication'],
  ['/analytics-lab', 'analytics-decisions'],
  ['/b2b-modernisation', 'catalogue-entitlement'],
  ['/carrier-system-integration', 'carrier-system-contributions'],
  ['/theme-engineering', 'theme-layers'],
  ['/shipping-integration', 'shipping-diagnosis'],
  ['/data-extraction-automation', 'data-pipeline'],
  ['/eve-curls', 'market-settings'],
  ['/conversion-audit', 'conversion-audit'],
];

await mkdir(output,{recursive:true});
const browser = await chromium.launch({channel:'chrome',headless:true});

async function checkStory([route,key],width) {
  const page = await browser.newPage({
    viewport:{width,height:820}, reducedMotion:'no-preference',
    isMobile:width===390, hasTouch:width===390,
  });
  const errors = [];
  page.on('pageerror',error=>errors.push(error.message));
  try {
    assert.equal((await page.goto(base+route,{waitUntil:'domcontentloaded',timeout:45000})).status(),200);
    const story = page.locator('[data-project-story="'+key+'"]');
    const replay = story.getByRole('button',{name:/^Replay/});
    const state = value => story.and(page.locator('[data-project-story-state="'+value+'"]'));
    await story.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    await state('settled').waitFor({timeout:14000});
    assert.ok((await replay.boundingBox()).height>=44);
    assert.equal(await replay.locator('svg[aria-hidden="true"]').count(),1);
    const selected = await story.locator('[aria-pressed="true"]').allTextContents();

    if(width===390) await replay.tap();
    else {
      await replay.focus();
      await page.keyboard.press('Enter');
    }
    await state('playing').waitFor({timeout:10000});
    await page.waitForFunction(key=>[...document.querySelectorAll('[data-project-story="'+key+'"] [data-project-story-cue]')].some(cue=>{
      const progress=Number(cue.style.getPropertyValue('--jrv-story-progress'));
      return progress>0 && progress<1;
    }),key,{timeout:10000});
    await state('settled').waitFor({timeout:10000});
    assert.deepEqual(await story.locator('[aria-pressed="true"]').allTextContents(),selected);
    assert.ok(await story.evaluate(el=>el.scrollWidth<=el.clientWidth+1));

    // Capture small story panels for review. The native controls and their
    // text remain visible while changing reduced motion cancels active cues.
    if(['storefront-journey','customer-communication','catalogue-entitlement','data-pipeline'].includes(key)) {
      await story.screenshot({path:output+'/'+key+'-'+width+'.png'});
    }
    await replay.click();
    await state('playing').waitFor({timeout:10000});
    await page.emulateMedia({reducedMotion:'reduce'});
    await replay.waitFor({state:'hidden'});
    assert.equal(await story.getAttribute('data-project-story-state'),null);
    assert.ok(await story.locator('[data-project-story-cue]').evaluateAll(cues=>
      cues.length>0 && cues.every(cue=>!cue.style.getPropertyValue('--jrv-story-progress'))));
    assert.deepEqual(errors,[]);
    console.log(width+'px '+key+': viewport, replay and runtime reduced motion passed');
  } finally { await page.close(); }
}

async function checkCartDiagnosis(width) {
  const page = await browser.newPage({ viewport:{width,height:820}, hasTouch:width === 390 });
  try {
    await page.goto(base + '/conversion-audit#cart-diagnosis', { waitUntil:'domcontentloaded' });
    const demo = page.getByRole('region', { name:'Did the cart fail or did tracking miss it?' });
    const story = demo.locator('[data-project-story="cart-diagnosis"]');
    const state = value => story.and(page.locator('[data-project-story-state="'+value+'"]'));
    const broken = demo.getByRole('button', { name:'Broken Add to Cart' });
    const missing = demo.getByRole('button', { name:'Missing GA4 event' });
    const replay = demo.getByRole('button', { name:'Replay cart diagnosis' });

    await state('settled').waitFor();
    assert.equal(await broken.getAttribute('aria-pressed'),'true');
    assert.equal(await story.locator('[data-project-story-cue]').count(),2);
    assert.ok(await story.getByText('0 → 0 items', { exact:true }).isVisible());
    assert.ok(await story.getByText(/correct the variant ID or request payload/).isVisible());
    await demo.screenshot({ path:output+'/cart-diagnosis-broken-'+width+'.png' });

    if (width === 390) await missing.tap();
    else { await missing.focus(); await page.keyboard.press('Enter'); }
    await state('playing').waitFor();
    assert.equal(await missing.getAttribute('aria-pressed'),'true');
    assert.equal(await story.locator('[data-project-story-cue]').count(),3);
    assert.ok(await story.getByText('0 → 1 item', { exact:true }).isVisible());
    assert.ok(await story.getByText(/exactly one event with the correct item and quantity/).isVisible());
    await state('settled').waitFor();
    await demo.screenshot({ path:output+'/cart-diagnosis-ga4-'+width+'.png' });

    await replay.click();
    await state('playing').waitFor();
    assert.equal(await missing.getAttribute('aria-pressed'),'true');
    await page.emulateMedia({ reducedMotion:'reduce' });
    await replay.waitFor({ state:'hidden' });
    assert.equal(await story.getAttribute('data-project-story-state'),null);
    assert.ok(await story.locator('[data-project-story-cue]').evaluateAll(cues =>
      cues.every(cue => !cue.style.getPropertyValue('--jrv-story-progress'))));
    await broken.click();
    assert.ok(await story.getByRole('heading', { name:'Storefront failure' }).isVisible());
    assert.equal(await story.getAttribute('data-project-story-state'),null);
    console.log(width+'px cart diagnosis: both outcomes, replay and reduced motion passed');
  } finally { await page.close(); }
}

async function checkExtractionCoverage(width) {
  const page = await browser.newPage({ viewport:{width,height:820}, hasTouch:width === 390 });
  try {
    await page.goto(base + '/data-extraction-automation#extraction-coverage', { waitUntil:'domcontentloaded' });
    const demo = page.locator('#extraction-coverage');
    const story = demo.locator('[data-project-story="extraction-coverage"]');
    const state = value => story.and(page.locator('[data-project-story-state="'+value+'"]'));
    const missing = demo.getByRole('checkbox', { name:'Simulate a missing Search Console chunk' });
    const replay = demo.getByRole('button', { name:'Replay extraction coverage' });

    await state('settled').waitFor();
    assert.equal(await missing.isChecked(),true);
    assert.ok(await demo.getByText('Offset 200', { exact:true }).isVisible());
    assert.ok(await demo.getByText('240 of 240 rows', { exact:true }).isVisible());
    const gap = demo.locator('.extraction-coverage-steps [data-story-emphasis]');
    assert.ok(await gap.getByText('1–30 May', { exact:true }).isVisible());
    assert.ok(await gap.getByText('Missing', { exact:true }).isVisible());
    assert.ok(await demo.getByText(/Search Console 2 of 3 chunks/).isVisible());
    await demo.screenshot({ path:output+'/extraction-coverage-'+width+'.png' });

    if (width === 390) await missing.tap();
    else { await missing.focus(); await page.keyboard.press('Space'); }
    await state('playing').waitFor();
    assert.equal(await missing.isChecked(),false);
    assert.equal(await gap.count(),0);
    assert.ok(await demo.getByRole('heading',{name:'Complete extraction'}).isVisible());
    assert.ok(await demo.getByText(/Search Console 3 of 3 chunks/).isVisible());
    await state('settled').waitFor();
    await replay.click();
    await state('playing').waitFor();
    assert.equal(await missing.isChecked(),false);
    await page.emulateMedia({ reducedMotion:'reduce' });
    await replay.waitFor({ state:'hidden' });
    assert.equal(await story.getAttribute('data-project-story-state'),null);
    assert.ok(await story.locator('[data-project-story-cue]').evaluateAll(cues =>
      cues.length === 7 && cues.every(cue => !cue.style.getPropertyValue('--jrv-story-progress'))));
    await missing.check();
    assert.ok(await demo.getByRole('heading',{name:'Partial extraction'}).isVisible());
    assert.equal(await story.getAttribute('data-project-story-state'),null);
    console.log(width+'px extraction coverage: missing and complete manifests, replay and reduced motion passed');
  } finally { await page.close(); }
}

async function checkMarketFlip(width) {
  const page = await browser.newPage({ viewport:{width,height:820}, hasTouch:width === 390 });
  try {
    await page.goto(base + '/eve-curls#interactive-market-demo', { waitUntil:'domcontentloaded' });
    const demo = page.locator('.markets-demo');
    const comparison = demo.locator('.markets-changes');
    const selector = demo.getByRole('combobox', { name:'Preview a market' });
    const replay = demo.getByRole('button', { name:'Replay market changes' });
    const markers = comparison.locator('[data-market-flip-marker]');
    const moving = () => page.waitForFunction(() =>
      [...document.querySelectorAll('[data-market-flip-marker]')].some(el=>el.style.transform));

    assert.equal(await selector.inputValue(),'gb');
    assert.equal(await comparison.count(),0);
    const switzerland = demo.getByRole('button', { name:'Switzerland' });
    if (width === 390) await switzerland.tap();
    else { await switzerland.focus(); await page.keyboard.press('Enter'); }
    await moving();
    assert.equal(await selector.inputValue(),'ch');
    assert.equal(await switzerland.getAttribute('aria-pressed'),'true');
    assert.equal(await markers.count(),3);
    assert.ok(await comparison.getByRole('heading',{name:'United Kingdom → Switzerland'}).isVisible());
    assert.ok(await demo.locator('.markets-checkout-preview').getByText('Kasse',{exact:true}).isVisible());
    assert.ok(await demo.locator('.markets-products-heading').getByText('Swiss sample catalogue',{exact:true}).isVisible());
    await replay.click();
    await moving();
    assert.equal(await selector.inputValue(),'ch');

    await selector.selectOption('nl');
    await selector.selectOption('fr');
    await moving();
    assert.equal(await markers.count(),2);
    assert.ok(await comparison.getByText('Unchanged',{exact:true}).isVisible());
    assert.equal(await comparison.locator('.markets-change-unchanged').textContent(),'UnchangedEUR');
    assert.ok(await demo.locator('.markets-checkout-preview').getByText('Paiement',{exact:true}).isVisible());
    await page.emulateMedia({ reducedMotion:'reduce' });
    await replay.waitFor({ state:'hidden' });
    assert.ok(await markers.evaluateAll(els=>els.every(el=>!el.style.transform)));
    await selector.selectOption('es');
    assert.ok(await comparison.getByRole('heading',{name:'France → Spain'}).isVisible());
    assert.equal(await selector.inputValue(),'es');
    assert.ok(await markers.evaluateAll(els=>els.every(el=>!el.style.transform)));
    assert.equal(await replay.isVisible(),false);
    console.log(width+'px market changes: Flip, shared currency, replay and reduced motion passed');
  } finally { await page.close(); }
}

try {
  // Exercise both responsive layouts without running 22 browsers at once.
  for(const width of [390,1366]) {
    for(let index=0;index<examples.length;index+=3) {
      await Promise.all(examples.slice(index,index+3).map(example=>checkStory(example,width)));
    }
  }
  await Promise.all([390,1366].flatMap(width => [checkCartDiagnosis(width),checkExtractionCoverage(width),checkMarketFlip(width)]));
  const staticContext=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:740}});
  try {
    const page=await staticContext.newPage();
    for(const [route,key] of examples) {
      assert.equal((await page.goto(base+route,{waitUntil:'domcontentloaded'})).status(),200);
      const story=page.locator('[data-project-story="'+key+'"]');
      assert.ok(await story.isVisible());
      assert.ok(await story.locator('[data-project-story-cue]').first().isVisible());
      assert.equal(await story.locator('.jrv-story-replay').isVisible(),false);
      assert.ok(await story.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    }
    const cartDiagnosis = page.locator('#cart-diagnosis');
    assert.ok(await cartDiagnosis.getByRole('heading',{name:'Storefront failure'}).isVisible());
    assert.ok(await cartDiagnosis.getByRole('heading',{name:'Fix and verify'}).isVisible());
    assert.ok(await cartDiagnosis.getByRole('button',{name:'Missing GA4 event'}).isDisabled());
    assert.equal(await cartDiagnosis.locator('.jrv-story-replay').isVisible(),false);
    await page.goto(base+'/data-extraction-automation#extraction-coverage',{waitUntil:'domcontentloaded'});
    const extraction = page.locator('#extraction-coverage');
    assert.ok(await extraction.getByRole('heading',{name:'Partial extraction'}).isVisible());
    assert.ok(await extraction.getByText(/Search Console 2 of 3 chunks/).isVisible());
    assert.ok(await extraction.getByRole('checkbox').isDisabled());
    assert.equal(await extraction.locator('.jrv-story-replay').isVisible(),false);
    await page.goto(base+'/eve-curls#interactive-market-demo',{waitUntil:'domcontentloaded'});
    assert.ok(await page.locator('.markets-products-heading').getByText('UK sample catalogue',{exact:true}).isVisible());
    assert.equal(await page.locator('.markets-changes').count(),0);
  } finally { await staticContext.close(); }
  console.log('Project story motion browser QA PASSED');
} finally { await browser.close(); }
