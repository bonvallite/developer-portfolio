// Run against a local production build with Playwright installed.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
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
  // Hero editor: stable identity, independent template settings and date boundaries.
  const hero=page.locator('#hero-simulator');
  const readJSON=async()=>{await hero.getByRole('button',{name:'JSON',exact:true}).click();return JSON.parse((await hero.locator('pre code span').allTextContents()).map(line=>line.replace(/^\d+  /,'')).join('\n'));};
  await hero.getByLabel('Hero heading',{exact:true}).fill('Homepage QA');
  await hero.getByRole('button',{name:'Add slide',exact:true}).click();
  const id=await hero.getByLabel('Selected slide').inputValue();
  await hero.getByLabel('Hero heading',{exact:true}).fill('Independent QA slide');
  await hero.getByRole('button',{name:'Move slide up'}).click();
  let json=await readJSON();
  assert.equal(json.sections.hero.blocks.regular.block_order[1],id);
  assert.equal(json.sections.hero.blocks.regular.blocks[id].settings.heading,'Independent QA slide');
  await hero.getByRole('button',{name:'Remove slide'}).click();
  json=await readJSON();
  assert.ok(!json.sections.hero.blocks.regular.blocks[id]);
  await hero.getByLabel('Template',{exact:true}).selectOption('collection');
  assert.equal(await hero.getByLabel('Hero heading',{exact:true}).inputValue(),'Explore essentials');
  await hero.getByLabel('Template',{exact:true}).selectOption('index');
  assert.equal(await hero.getByLabel('Hero heading',{exact:true}).inputValue(),'Homepage QA');
  await hero.getByLabel('Enable scheduled campaign').check();
  for(const [date,expected] of [['2026-11-30','Evergreen'],['2026-12-01','Campaign'],['2026-12-08','Campaign'],['2026-12-09','Evergreen']]){
   await hero.getByLabel('Simulated UTC date').fill(date);
   assert.ok((await hero.locator('[data-scheduled-hero] small').textContent()).includes(expected));
  }
  await hero.getByLabel('End date',{exact:true}).fill('2026-11-30');
  assert.ok((await hero.locator('[data-scheduled-hero] small').textContent()).includes('Evergreen'));
  await hero.getByRole('button',{name:'Replay hero rendering'}).click();
  assert.equal(await hero.locator('.te-current strong').textContent(),'Storefront');
  // Both lab containers must inherit the canonical palette.
  const palettes=await page.locator('.te-lab').evaluateAll(els=>els.map(el=>({bg:getComputedStyle(el).backgroundColor,fg:getComputedStyle(el).color})));
  assert.equal(palettes.length,2);
  for(const palette of palettes)assert.deepEqual(palette,{bg:'rgb(11, 20, 25)',fg:'rgb(234, 244, 243)'});
  const ref=page.locator('#reference-source');
  const files=ref.locator('.te-tabs button');
  assert.equal(await files.count(),8);
  for(const button of await files.all()){
   const path=await button.textContent();
   await button.click();
   const actual=await ref.locator('.te-reference-line').evaluateAll(els=>els.map(el=>el.lastChild?.textContent??'').join('\n'));
   const expected=readFileSync('examples/shopify/modular-hero/'+path,'utf8').split('\n').map(line=>line||' ').join('\n');
   assert.equal(actual,expected,path);
  }
  for(const button of await ref.locator('[data-reference-stage]').all()){
   await button.focus();
   await button.press('Enter');
   assert.equal(await button.getAttribute('aria-pressed'),'true');
   assert.equal(await ref.locator('[data-reference-highlight]').count(),1);
  }
  await ref.getByRole('button',{name:'Replay reference execution'}).click();
  assert.equal(await ref.locator('.te-current strong').textContent(),'Storefront');
  assert.deepEqual(errors,[]);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow at '+width);
  // Portfolio acquisition regression: rendered canonicals, service entities and isolated drafts.
  const base=process.env.BASE_URL||'http://localhost:3000';
  for(const route of ['/shopify-developer','/ecommerce-management','/shopify-cro','/shopify-app-development']){
   assert.equal((await page.goto(base+route)).status(),200);
   assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://www.jrvallite.com'+route);
   const schemas=await page.locator('script[type="application/ld+json"]').allTextContents();
   assert.ok(schemas.map(JSON.parse).some(s=>s.mainEntity?.['@type']==='Service'));
   assert.equal(await page.locator('nav[aria-label="Explore other Shopify services"] a').count(),3);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' overflow '+width);
  }
  await page.goto(base+'/');
  await page.locator('#theme-engineering-feature a[href="/theme-engineering"]').waitFor();
  const lead=page.locator('.jrv2-lead');
  const brief=lead.locator('textarea');
  await brief.fill('Synthetic project QA');
  await lead.getByRole('button',{name:'I am hiring'}).click();
  assert.equal(await brief.inputValue(),'');
  await brief.fill('Synthetic role QA');
  await lead.getByRole('button',{name:'I have a Shopify project'}).click();
  assert.equal(await brief.inputValue(),'Synthetic project QA');
  assert.ok(!(await lead.getByRole('link',{name:'Open email draft'}).getAttribute('href')).includes('Synthetic'));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Homepage overflow '+width);
  assert.deepEqual(errors,[]);
  await page.close();
 }
 const motion=await browser.newPage({reducedMotion:'no-preference'});
 await motion.goto((process.env.BASE_URL||'http://localhost:3000')+'/theme-engineering');
 await motion.getByRole('button',{name:'Replay data flow'}).click();
 await motion.locator('#code-explorer').getByText('Storefront',{exact:true}).last().waitFor();
 await motion.getByRole('button',{name:'Replay component distribution'}).click();
 await motion.getByRole('button',{name:'Replay hero rendering'}).click();
 await motion.locator('#hero-simulator .te-current').filter({hasText:'Storefront'}).waitFor();
 const reference=motion.locator('#reference-source');
 await reference.getByRole('button',{name:'Replay reference execution'}).click();
 await reference.locator('.te-current').filter({hasText:'Storefront'}).waitFor({timeout:20000});
 await reference.getByRole('button',{name:'Replay reference execution'}).click();
 await reference.getByRole('button',{name:'Stop replay'}).click();
 const stopped=await reference.locator('.te-current strong').textContent();
 await motion.waitForTimeout(1600);
 assert.equal(await reference.locator('.te-current strong').textContent(),stopped);
 await motion.close();
 console.log('Theme engineering browser checks passed');
} finally {await browser.close();}
