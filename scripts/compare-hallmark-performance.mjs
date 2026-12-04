// 5 Dec 2026: paired local Lighthouse audit; strict sample completeness,
// advisory medians and deltas. Never represent lab timing as field CWV,
// INP, live CDN latency, or a production deployment test.
import assert from 'node:assert/strict';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.argv[2] || 'reports';
const routes = ['/', '/shopify-developer', '/projects/commerce-integration-engineering'];
const metrics = {
  performance: r => r.categories.performance.score * 100,
  accessibility: r => r.categories.accessibility.score * 100,
  bestPractices: r => r.categories['best-practices'].score * 100,
  seo: r => r.categories.seo.score * 100,
  lcpMs: r => r.audits['largest-contentful-paint'].numericValue,
  cls: r => r.audits['cumulative-layout-shift'].numericValue,
  tbtMs: r => r.audits['total-blocking-time'].numericValue,
};
const median = values => [...values].sort((a,b)=>a-b)[1];
const round = value => Number(value.toFixed(3));
const byVariant = {};
for (const variant of ['baseline','candidate']) {
  const dir = join(root,variant);
  const files = (await readdir(dir)).filter(name => /^lhr-.*\.json$/.test(name));
  assert.equal(files.length, routes.length*3, variant+': nine reports required');
  const reports = await Promise.all(files.map(async name=>JSON.parse(await readFile(join(dir,name),'utf8'))));
  byVariant[variant] = {};
  for (const route of routes) {
    const matched = reports.filter(r => new URL(r.requestedUrl).pathname === route);
    assert.equal(matched.length,3,variant+': three reports for '+route);
    for (const r of matched) {
      assert.equal(new URL(r.requestedUrl).origin,'http://127.0.0.1:3100');
      assert.equal(new URL(r.finalDisplayedUrl || r.finalUrl).pathname,route);
      assert.ok(!r.runtimeError,variant+': Lighthouse runtime error');
      for (const getter of Object.values(metrics)) assert.ok(Number.isFinite(getter(r)),variant+': missing metric');
    }
    byVariant[variant][route] = Object.fromEntries(Object.entries(metrics).map(([name,getter])=>[name,round(median(matched.map(getter)))]));
  }
}
const report = {
  baseline:process.env.BASELINE_SHA, candidate:process.env.CANDIDATE_SHA,
  device:process.env.AUDIT_DEVICE, samples:18,
  conditions:'Same runner, same resolved package lock, local Next production builds, three Lighthouse samples per route/revision. No live CDN or field data.',
  routes:routes.map(route=>{
    const baseline=byVariant.baseline[route], candidate=byVariant.candidate[route];
    return {route,baseline,candidate,delta:Object.fromEntries(Object.keys(metrics).map(name=>[name,round(candidate[name]-baseline[name])]))};
  }),
};
await writeFile(join(root,'comparison.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
