// Run against a local production build with Playwright installed.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try {
 for(const width of [390,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto((process.env.BASE_URL||'http://localhost:3000')+'/theme-engineering');
  const editor=page.locator('#editor');
  await editor.getByLabel('Heading',{exact:true}).fill('Test collection');
  assert.equal(await editor.locator('.te-preview h3').textContent(),'Test collection');
  await editor.getByRole('button',{name:'Add block'}).click();
  assert.equal(await editor.locator('[data-card]').count(),5);
  await editor.getByRole('button',{name:'Remove',exact:true}).last().click();
  assert.equal(await editor.locator('[data-card]').count(),4);
  const code=page.locator('#code-explorer');
  await code.getByRole('button',{name:'Replay data flow'}).click();
  await code.getByRole('button',{name:'JSON',exact:true}).click();
  assert.ok((await code.locator('pre').textContent()).includes('block_order'));
  const feature=page.locator('#feature-lab');
  await feature.getByRole('button',{name:'Accessories',exact:true}).click();
  assert.equal(await feature.locator('[data-feature-product]').count(),2);
  await feature.locator('input[type=date]').fill('2026-12-09');
  assert.ok((await feature.locator('[data-campaign-preview]').textContent()).includes('Evergreen'));
  assert.deepEqual(errors,[]);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow at '+width);
  await page.close();
 }
 const motion=await browser.newPage({reducedMotion:'no-preference'});
 await motion.goto((process.env.BASE_URL||'http://localhost:3000')+'/theme-engineering');
 await motion.getByRole('button',{name:'Replay data flow'}).click();
 await motion.locator('#code-explorer').getByText('Storefront',{exact:true}).last().waitFor();
 await motion.getByRole('button',{name:'Replay component distribution'}).click();
 await motion.close();
 console.log('Theme engineering browser checks passed');
} finally {await browser.close();}
