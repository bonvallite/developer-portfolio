// Live public-site audit. No deployment, external navigation, form submission
// or analytics delivery. Browser request interception records attempted tracking
// before blocking it; consent acceptance is tested only with stubbed providers.
// Unlike Lighthouse, this job checks rendered states and interaction contracts.
// The production target is fixed; candidate mode accepts only a loopback build.
// Candidate mode blocks release on serious/critical axe findings; production
// records serious findings for triage without mislabelling them as compliance.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
const require = createRequire(join(process.env.AUDIT_TOOLS, 'package.json'));
const playwright = require('playwright');
const engine = process.env.AUDIT_ENGINE || 'chromium';
assert.ok(['chromium','firefox','webkit'].includes(engine),'Supported browser engine');
const axe = require('axe-core');
const canonicalOrigin = 'https://www.jrvallite.com';
const candidate = process.env.AUDIT_LOCAL_CANDIDATE === '1';
const origin = candidate ? 'http://127.0.0.1:3100' : canonicalOrigin;
// Candidate builds use the new canonical route. The independent production
// audit also runs before that candidate is merged and can see the old route.
const carrierPath = '/carrier-system-integration';
const oldCarrierPath = '/cartoncloud-integration';
const carrierOnProduction = candidate ? null : await fetch(origin+carrierPath, {
  method:'HEAD',redirect:'manual',signal:AbortSignal.timeout(30000),
});
const routes = ['/', carrierOnProduction?.status === 404 ? oldCarrierPath : carrierPath, '/analytics-lab',
  '/b2b-modernisation', '/projects/spend-and-save',
  '/projects/commerce-integration-engineering', '/projects/black-friday-case-study'];
const sizes = [{width:1366,height:768}, {width:390,height:844}, {width:320,height:568}];
const report = { timestamp: new Date().toISOString(), target: origin,
  engine, candidate, browser: null, samples: [], interactions: [], http: [], failures: [] };
const output = 'artifacts/live-browser-audit';
await mkdir(output, {recursive:true});
const browser = await playwright[engine].launch(engine === 'chromium' ? {channel:'chrome',headless:true} : {headless:true});
report.browser = browser.version();
const check = async (label, fn) => {
  try { await fn(); console.log('PASS ' + label); }
  catch (e) { report.failures.push({label,message:String(e.message).slice(0,500)}); console.log('FAIL ' + label + ': ' + String(e.message).slice(0,500)); }
};
const tracking = /googletagmanager\.com|google-analytics\.com|analytics\.google\.com|clarity\.ms|vercel-insights\.com|\/_vercel\/insights/i;
async function session(viewport) {
  const context = await browser.newContext({viewport, reducedMotion:'reduce', locale:'en-AU', serviceWorkers:'block'});
  const requests = [], errors = [];
  // Only first-party GET/HEAD and ordinary static content are permitted.
  // Stub optional scripts, abort all other third-party/non-read requests.
  await context.route('**/*', async route => {
    const req = route.request();
    const url = new URL(req.url());
    if (tracking.test(req.url())) {
      requests.push(url.hostname + url.pathname);
      return route.fulfill({status:200, contentType:'application/javascript', body:''});
    }
    if (url.origin !== origin || !['GET','HEAD'].includes(req.method())) return route.abort();
    return route.continue();
  });
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(String(e.message).slice(0,300)));
  return {context,page,requests,errors};
}
try {
  for (const viewport of sizes) for (const path of routes) {
    const {context,page,requests,errors} = await session(viewport);
    const label = viewport.width + 'px ' + path;
    await check(label, async () => {
      const response = await page.goto(origin+path,{waitUntil:'load',timeout:45000});
      assert.equal(response?.status(),200);
      assert.equal(new URL(page.url()).origin,origin);
      await page.locator('h1').first().waitFor({state:'visible'});
      await page.evaluate(() => document.fonts.ready);
      await page.addScriptTag({content:axe.source});
      const result = await page.evaluate(async () => {
        const a = await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
        return { violations:a.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})), incomplete:a.incomplete.map(v=>({id:v.id,nodes:v.nodes.length})), passes:a.passes.length };
      });
      const state = await page.evaluate(() => ({
        h1:document.querySelectorAll('h1').length, main:document.querySelectorAll('main').length,
        overflow:document.documentElement.scrollWidth>innerWidth+3,
        canonical:document.querySelector('link[rel=canonical]')?.href || null
      }));
      const sample = {path,viewport:viewport.width,...state,axe:result,trackingAttempts:requests.length,runtimeErrors:errors.length};
      report.samples.push(sample);
      console.log('AUDIT_SAMPLE '+JSON.stringify({path,width:viewport.width,h1:state.h1,main:state.main,overflow:state.overflow,axe:result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length})),tracking:requests.length,errors:errors.length}));
      assert.equal(state.h1,1,'Single H1');
      assert.equal(state.overflow,false,'Horizontal overflow');
      assert.equal(state.canonical?.replace(/\/$/,''),(canonicalOrigin+path).replace(/\/$/,''),'Canonical');
      assert.equal(requests.length,0,'Optional tracking before consent');
      assert.equal(errors.length,0,'Runtime exceptions');
      assert.equal(result.violations.filter(v=>v.impact==='critical'||(candidate&&v.impact==='serious')).length,0,candidate?'Serious/critical axe violations in candidate':'Critical axe violations');
    });
    await context.close();
  }
  for (const viewport of sizes.slice(0,2)) {
    const {context,page,requests,errors} = await session(viewport);
    const label = viewport.width+'px homepage interactions';
    await check(label, async () => {
      await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:45000});
      const consent = page.locator('.jrv-consent');
      await consent.waitFor({state:'visible'});
      assert.equal(requests.length,0);
      await page.getByRole('button',{name:'Reject optional'}).click();
      await consent.waitFor({state:'hidden'});
      await page.reload({waitUntil:'domcontentloaded'});
      await consent.waitFor({state:'hidden'});
      assert.equal(requests.length,0,'Rejection persists after reload');
      const showcase = page.locator('#websites .cinematic-showcase');
      const choices = showcase.locator('.cinematic-showcase-index button');
      // Confirm hydration through a real selection before testing keyboard shortcuts.
      await choices.filter({hasText:'Eve Curls'}).click();
      await choices.filter({hasText:'Eve Curls'}).and(page.locator('[aria-pressed="true"]')).waitFor();
      await showcase.focus(); await page.keyboard.press('End');
      await choices.last().and(page.locator('[aria-pressed="true"]')).waitFor();
      await page.keyboard.press('Home');
      await choices.first().and(page.locator('[aria-pressed="true"]')).waitFor();
      await choices.filter({hasText:'Eve Curls'}).click();
      assert.equal((await showcase.locator('.cinematic-showcase-current').innerText()).trim(),'Eve Curls');
      const skip=page.getByRole('link',{name:'Skip to main content'});
      await skip.focus(); await page.keyboard.press('Enter');
      await page.waitForFunction(()=>document.activeElement?.id==='jrv2-intro');
      await page.keyboard.press('Tab');
      assert.ok(await page.evaluate(()=>document.querySelector('main')?.contains(document.activeElement)));
      assert.equal(await page.locator('.jrv2-console').evaluate(el=>getComputedStyle(el).animationName),'none');
      assert.equal(requests.length,0,'No tracking after rejection and interactions');
      await page.getByRole('button',{name:'Change analytics privacy choices'}).click();
      await page.getByRole('button',{name:'Allow analytics'}).click();
      await page.waitForFunction(()=>Array.isArray(window.dataLayer));
      // Provider scripts are intercepted above; never transmit synthetic events.
      await page.getByRole('button',{name:'Change analytics privacy choices'}).click();
      await page.getByRole('button',{name:'Reject optional'}).click();
      await page.waitForFunction(()=>localStorage.getItem('jrv-optional-analytics-consent-v1')==='rejected');
      requests.length=0;
      await page.reload({waitUntil:'load'});
      await page.waitForTimeout(1000);
      assert.equal(requests.length,0,'No tracking after withdrawal/reload');
      assert.equal(await page.evaluate(()=>Array.isArray(window.dataLayer)),false);
      assert.equal(errors.length,0,'Interaction runtime exceptions');
      report.interactions.push({width:viewport.width,pass:true});
    });
    await context.close();
  }
  // Sample computed contrast and accessibility with the published campaign
  // disclosures expanded. All provider requests remain intercepted.
  for(const viewport of sizes) {
    const {context,page,requests,errors}=await session(viewport);
    const label=viewport.width+'px expanded campaign accessibility';
    await check(label,async()=>{
      assert.equal((await page.goto(origin+'/projects/black-friday-case-study',{waitUntil:'load',timeout:45000}))?.status(),200);
      const campaign=page.locator('#black-friday-case-study');
      // A pull request also audits the previous production deployment. Its
      // legacy disclosures still receive the same checks until release.
      const hasStoryboard=await campaign.locator('[data-campaign-preview]').count()>0;
      if(candidate || hasStoryboard){
        const phase=campaign.locator('[data-campaign-motion-group="phases"]');
        await phase.getByRole('button',{name:'30 November',exact:true}).click();
        assert.equal(await phase.locator('[data-campaign-preview]').getByText('Last day of the campaign').count(),2);
        const release=campaign.locator('[data-campaign-motion-group="rollout"]');
        await release.getByRole('button',{name:'Show stage: Public launch',exact:true}).click();
        assert.equal(await release.locator('[data-campaign-price-readout]').textContent(),'75');
        assert.equal(await campaign.locator('[data-campaign-replay]:visible').count(),0);
      }
      const template=campaign.locator('[data-campaign-demo="template"]');
      await template.locator('summary').click();
      const cyber=template.getByRole('button',{name:'Cyber Monday',exact:true});
      await cyber.waitFor({state:'visible'});
      await cyber.focus();
      await page.keyboard.press('Enter');
      assert.equal(await cyber.getAttribute('aria-pressed'),'true');
      const rollout=campaign.locator('[data-campaign-demo="rollout"]');
      await rollout.locator('summary').click();
      await rollout.getByRole('button',{name:'Public storefront',exact:true}).click();
      await campaign.locator('.jrv2-campaign-daily-data summary').click();
      for(const summary of await campaign.locator('.jrv2-campaign-methodology-detail summary').all()) await summary.click();
      assert.equal(await campaign.locator('.jrv2-campaign-daily-data tbody tr:visible').count(),30);
      await page.addScriptTag({content:axe.source});
      const result=await page.evaluate(async hasStoryboard=>{
        const a=await window.axe.run('#black-friday-case-study',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
        const selectors=[hasStoryboard?'.jrv2-campaign-result [data-campaign-number]':'.jrv2-campaign-result',
          '.jrv2-campaign-lead dd>span',hasStoryboard?'.jrv2-campaign-context dd [data-campaign-number]':'.jrv2-campaign-context dd strong','.jrv2-campaign-intro .jrv2-campaign-primary','.jrv2-campaign-intro .jrv2-campaign-link','.jrv2-campaign-daily-chart .jrv2-campaign-chart-note','.jrv2-campaign-methodology-detail summary','[data-campaign-demo="template"] button[aria-pressed="true"]','[data-campaign-demo="template"] button[aria-pressed="false"]'];
        const rgb=s=>s.match(/[\d.]+/g)?.map(Number)||[];
        const luminance=a=>a.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
        const contrast=selectors.map(selector=>{
          const el=document.querySelector(selector);
          if(!el)return {selector,ratio:null};
          const fg=rgb(getComputedStyle(el).color);
          let bg=[];
          for(let node=el;node;node=node.parentElement){
            const style=getComputedStyle(node);
            const colour=rgb(style.backgroundColor);
            if(style.backgroundImage!=='none')break;
            if(colour.length===3||(colour.length===4&&colour[3]===1)){bg=colour;break;}
          }
          if(fg.length<3||bg.length<3)return {selector,ratio:null};
          const l1=luminance(fg),l2=luminance(bg);
          return {selector,ratio:Math.round((Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05)*100)/100};
        });
        return {violations:a.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length})),contrast,overflow:document.documentElement.scrollWidth>innerWidth+3};
      },hasStoryboard);
      console.log('CAMPAIGN_EXPANDED '+JSON.stringify({width:viewport.width,...result}));
      assert.equal(result.violations.filter(v=>v.impact==='serious'||v.impact==='critical').length,0,'Expanded campaign serious/critical violations');
      assert.ok(result.contrast.every(v=>v.ratio!==null&&v.ratio>=4.5),'Sampled solid-surface text contrast: '+JSON.stringify(result.contrast));
      assert.equal(result.overflow,false);
      assert.equal(requests.length,0);
      assert.equal(errors.length,0);
      report.interactions.push({width:viewport.width,pass:true,campaignExpanded:result});
    });
    await context.close();
  }
  for (const path of candidate ? [] : [...routes,'/robots.txt','/sitemap.xml','/experience','/privacy']) {
    await check('HTTP '+path,async()=>{
      const r=await fetch(origin+path,{redirect:'manual',signal:AbortSignal.timeout(30000)});
      const headers=Object.fromEntries(r.headers);
      report.http.push({path,status:r.status,headers:Object.fromEntries(Object.entries(headers).filter(([k])=>/^(x-robots-tag|x-frame-options|x-content-type-options|strict-transport-security|referrer-policy|permissions-policy|cross-origin-opener-policy|content-type)$/.test(k)))});
      assert.equal(r.status,200);
      assert.equal(headers['x-frame-options']?.toUpperCase(),'DENY');
      assert.equal(headers['x-content-type-options'],'nosniff');
      assert.ok(headers['strict-transport-security']);
      assert.ok(!/noindex/i.test(headers['x-robots-tag']||''));
      const body=await r.text();
      if(path==='/robots.txt') assert.ok(body.includes(origin+'/sitemap.xml'));
      if(path==='/sitemap.xml') assert.ok(body.includes(origin+'/'));
    });
  }
} finally {
  await browser.close();
  await writeFile(output+'/report.json',JSON.stringify(report,null,2)+'\n');
}
console.log('AUDIT_RESULT '+JSON.stringify({samples:report.samples.length,interactions:report.interactions.length,http:report.http.length,failures:report.failures,axeViolations:report.samples.reduce((n,s)=>n+s.axe.violations.length,0)}));
assert.equal(report.samples.length,sizes.length * routes.length,'Complete rendered coverage');
assert.equal(report.interactions.length,2+sizes.length,'Complete interaction coverage');
assert.equal(report.http.length,candidate?0:routes.length+4,'Complete HTTP coverage');
assert.equal(report.failures.length,0,'Audit failures; inspect retained report');
