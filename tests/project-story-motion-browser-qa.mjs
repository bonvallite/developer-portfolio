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

try {
  // Exercise both responsive layouts without running 22 browsers at once.
  for(const width of [390,1366]) {
    for(let index=0;index<examples.length;index+=3) {
      await Promise.all(examples.slice(index,index+3).map(example=>checkStory(example,width)));
    }
  }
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
  } finally { await staticContext.close(); }
  console.log('Project story motion browser QA PASSED');
} finally { await browser.close(); }
