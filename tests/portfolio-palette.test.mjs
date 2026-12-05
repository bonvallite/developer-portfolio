// JRV portfolio colour-system regression, 22 November 2026.
// Checks only public, active presentation code. It does not alter sample data,
// client demos, privacy permissions, or the functionality of résumé exports.
// A distinct light editorial canvas / paper résumé remains readable; their
// public-site accents still use the same teal-and-ember brand family.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const globalCss = read('app/globals.css');
const homeCss = read('app/cinematic-home.css');
const serviceCss = read('app/components/cinematic-service.css');
const resumeCss = read('app/resume/resume.css');
const editorialCss = read('app/editorial-homepage-demo/demo.module.css');
const icon = read('app/icon.svg');
const activeFiles = [
  'app/globals.css', 'app/cinematic-home.css',
  'app/components/cinematic-service.css',
  'app/data-extraction-automation/page.tsx',
  'app/data-extraction-automation/visual-demo.css',
  'app/css-lab/css-lab.module.css',
  'app/b2b-demo/page.tsx',
  'app/python-automation/page.tsx',
  'app/privacy/page.tsx',
  'app/projects/spend-and-save/spend-save-base.css',
  'app/b2b-modernisation/cinematic.css',
  'app/b2b-modernisation/b2b-showcase.css',
  'app/resume/resume.css',
  'app/resume/resume-export.ts',
  'app/editorial-homepage-demo/demo.module.css',
  'public/portfolio/eve-curls-markets.svg',
];
// Shared inner-page editorial components preserve evidence and contact paths.
test('inner-page summaries use direct headings, open layouts and accessible links', () => {
  const service = read('app/components/ServicePage.tsx');
  const context = read('app/components/CaseStudyContext.tsx');
  assert.match(service, /<figure className="jrv-svc-hero-art">/);
  assert.match(service, /<ol className="jrv-svc-process">/);
  assert.doesNotMatch(service, /jrv-svc-art-heading|jrv-svc-art-footer|jrv-svc-art-steps/);
  assert.doesNotMatch(serviceCss, /\.jrv-svc \.service-card-grid article:hover/);
  assert.match(serviceCss, /min-block-size:44px/);
  assert.match(context, /Evidence boundary:/);
  assert.doesNotMatch(context, /CASE STUDY \/ TECHNICAL EVIDENCE/);
  assert.match(globalCss, /\.case-context-grid article\{border-block-start:1px solid var\(--jrv-border\)/);
  assert.match(read('app/experience/page.tsx'), /<h1>Shopify and ecommerce experience<\/h1>/);
  assert.match(read('app/shopify-flow/page.tsx'), /<h1>Shopify Flow automation patterns<\/h1>/);
});

test('shared site has one documented obsidian teal and ember palette', () => {
  assert.match(globalCss, /--jrv-bg:#0b1419/);
  assert.match(globalCss, /--jrv-teal:#38c7bc/);
  assert.match(globalCss, /--jrv-ember:#f28c52/);
  assert.match(globalCss, /--jrv-fg:#eaf4f3/);
  assert.match(globalCss, /\.primary\{background:var\(--jrv-ember\);color:var\(--jrv-bg\)\}/);
  assert.match(serviceCss, /\.jrv-svc\{background:var\(--jrv-bg\);color:var\(--jrv-fg\)/);
  assert.match(serviceCss, /background:var\(--jrv-ember\)/);
  assert.doesNotMatch(homeCss, /--jrv-(?:bg|teal|muted|border):/);
  assert.match(homeCss, /--jrv-paper:var\(--jrv-fg\)/);
  assert.match(homeCss, /--jrv-home-border:#31505a/);
  assert.match(homeCss, /outline:3px solid var\(--jrv-focus\)/);
  assert.doesNotMatch(homeCss, /--jrv-gold:/);
});
test('previous brand gold is absent from the active site styles', () => {
  const retiredColours = /#(?:d9b47c|947a41|e2b33c|ddb981|e6bc80|dfba86|d7ac74|cfa06b|b99461)\b/i;
  for (const path of activeFiles) {
    const contents = read(path);
    assert.doesNotMatch(contents, retiredColours, path + ' still uses old JRV gold/bronze');
  }
});
test('illustrative editorial and résumé layouts retain independent reading surfaces', () => {
  assert.match(editorialCss, /--cream:#edf6f4/);
  assert.match(editorialCss, /--ember:#f28c52/);
  assert.match(editorialCss, /--forest:#102b35/);
  assert.match(resumeCss, /\.resume-paper\.paper-classic/);
  assert.match(resumeCss, /\.resume-paper\.paper-modern/);
  assert.match(resumeCss, /#f28c52/);
  assert.match(resumeCss, /#17636b/);
  assert.match(read('app/resume/resume-export.ts'), /subtle JRV ember rules/);
});
test('indexed favicon keeps approved 64px JRV artwork format and transparent palette', () => {
  assert.match(icon, /JRV developer portfolio favicon, electric teal on obsidian/);
  const base64 = icon.match(/data:image\/png;base64,([A-Za-z0-9+/=]+)/)?.[1];
  assert.ok(base64, 'Favicon must embed a self-contained indexed PNG');
  const bytes = Buffer.from(base64, 'base64');
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  const chunks = new Map();
  let position = 8;
  while (position < bytes.length) {
    const length = bytes.readUInt32BE(position);
    const type = bytes.toString('ascii', position + 4, position + 8);
    chunks.set(type, bytes.subarray(position + 8, position + 8 + length));
    position += 12 + length;
  }
  assert.equal(chunks.get('IHDR')?.readUInt32BE(0), 64);
  assert.equal(chunks.get('IHDR')?.readUInt32BE(4), 64);
  assert.equal(chunks.get('PLTE')?.length, 96);
  assert.equal(chunks.get('tRNS')?.length, 32);
  assert.ok(chunks.has('IDAT'), 'Approved icon artwork is still embedded');
  const colours = chunks.get('PLTE');
  assert.equal(colours.subarray(0, 3).toString('hex'), '0b1419');
  assert.equal(colours.subarray(10 * 3, 10 * 3 + 3).toString('hex'), '38c7bc');
  assert.notEqual(colours.subarray(10 * 3, 10 * 3 + 3).toString('hex'), 'd9b47c');
});

// A permanent design-system contract guards future changes. The dated palette
// note is historical; docs/JRV_DESIGN_SYSTEM.md must reflect the real :root.
test('living design system documents every canonical JRV CSS token and its value', () => {
  const guide = read('docs/JRV_DESIGN_SYSTEM.md');
  const rootTokens = globalCss.match(/:root\{([^}]*)\}/)?.[1] || '';
  const source = [...rootTokens.matchAll(/(--jrv-[a-z-]+):\s*(#[0-9a-f]{6})\b/gi)];
  assert.equal(source.length, 10, 'Update the living design system whenever token inventory changes');
  const names = new Set();
  const tick = String.fromCharCode(96);
  for (const [, name, hex] of source) {
    assert.ok(!names.has(name), name + ': duplicated CSS token');
    names.add(name);
    const pattern = new RegExp('\\|\\s*' + tick + name + tick +
      '\\s*\\|\\s*' + tick + '(#[A-Fa-f0-9]{6})' + tick + '\\s*\\|', 'g');
    const rows = [...guide.matchAll(pattern)];
    assert.equal(rows.length, 1, name + ': expected exactly one living design-system row');
    assert.equal(rows[0][1].toLowerCase(), hex.toLowerCase(),
      name + ': code ' + hex + ' differs from design-system document ' + rows[0][1]);
  }
  assert.match(guide, /## Required process for every future visual update/);
  assert.match(guide, /## Design-system history \(maintained\)/);
});
test('contributor instructions always point back to the living JRV design system', () => {
  for (const path of [
    'AGENTS.md', 'README.md', 'CONTRIBUTING.md',
    'ENGINEERING_STANDARDS.md', '.github/pull_request_template.md',
  ]) {
    assert.ok(read(path).includes('docs/JRV_DESIGN_SYSTEM.md'),
      path + ': missing maintained brand design-system reference');
  }
});

test('restored website gallery and experience cards share the maintained JRV palette', () => {
  const siteHome = read('app/page.tsx');
  const global = read('app/globals.css');
  const home = read('app/cinematic-home.css');
  const names = ['--jrv-bg', '--jrv-surface', '--jrv-teal', '--jrv-ember', '--jrv-focus'];
  for (const token of names) {
    assert.ok(global.includes(token + ':'), token + ': canonical source missing');
    assert.ok(home.includes('var(' + token + ')') || token === '--jrv-bg',
      token + ': gallery must reuse the shared site colour family');
  }
  assert.ok(siteHome.includes('jrv2-websites'));
  assert.ok(home.includes('.jrv2-websites .cinematic-showcase'));
  assert.ok(global.includes('.flow-page{min-height:100vh;background:var(--jrv-bg)}'));
  assert.ok(global.includes('.experience-grid article{border:1px solid var(--jrv-border);background:var(--jrv-surface);'));
  assert.ok(global.includes('.cinematic-showcase-slide .storefront-preview-card{position:relative;background:linear-gradient(150deg,var(--jrv-surface),var(--jrv-bg))'));
});

test('four flagship engineering project styles retain the same JRV brand family', () => {
  const projects = [
    'app/projects/spend-and-save/spend-save-visual.css',
    'app/analytics-lab/analytics-studio.css',
    'app/cartoncloud-integration/cartoncloud-showcase.css',
    'app/b2b-modernisation/b2b-showcase.css',
  ];
  for (const path of projects) {
    const css = read(path).toLowerCase();
    for (const colour of ['#0b1419', '#38c7bc', '#f28c52']) {
      assert.ok(css.includes(colour), path + ': lost canonical brand colour ' + colour);
    }
  }
  assert.ok(read('docs/JRV_DESIGN_SYSTEM.md').includes(
    '11. **Published website references:**'));
});

test('new Shopify systems flagship uses the maintained JRV palette and preserves the published gallery', () => {
  const featured = read('app/components/featured-systems-lab.css');
  const component = read('app/components/FeaturedSystemsLab.tsx');
  const caseCss = read('app/projects/commerce-integration-engineering/engineering-lab.css').toLowerCase();
  const siteHome = read('app/page.tsx');
  const guide = read('docs/JRV_DESIGN_SYSTEM.md');
  for (const token of ['--jrv-bg','--jrv-teal','--jrv-ember']) {
    assert.ok(featured.includes('var(' + token + ')'),
      token + ': flagship should share canonical site tokens');
  }
  for (const hex of ['#0b1419','#38c7bc','#f28c52']) {
    assert.ok(caseCss.includes(hex), hex + ': engineering route should match JRV palette');
  }
  assert.match(featured,/prefers-reduced-motion:reduce/);
  assert.match(component,/fictional|Fictional/);
  assert.match(siteHome,/<FeaturedSystemsLab\s*\/>/);
  assert.match(siteHome,/<StorefrontShowcase stores=\{storefronts\}\s*\/>/);
  assert.ok(siteHome.indexOf('<StorefrontShowcase stores={storefronts}/>') < siteHome.indexOf('<FeaturedSystemsLab />'),
    'The published website gallery remains ahead of the systems flagship');
  // PR #100 remains published alongside PR #101's production hardening.
  // v1.14 mobile consent accessibility is published alongside the earlier
  // PR #100/101/102 commerce and hiring showcases; preserve release history.
  assert.match(guide,/12\. \*\*Published systems engineering flagship:/);
  // v1.16 is published through PR #125; retain v1.15 and earlier release evidence.
  // Only the documented release expectation changes; the palette and UI checks remain.
  assert.match(guide,/\*\*Version:\*\* 1\.16 \(Hallmark editorial and motion refinement\), published 5 December 2026/);
  assert.match(guide,/\*\*Latest release: PR #125, 5 December 2026\*\*/);
  assert.match(guide,/\| 26 November 2026 \| 1\.15 \| Publish stable GSAP 3/);
  assert.match(guide,/PR #106 merged 26 November 2026/);
  assert.match(guide,/\| 23 November 2026 \| 1\.14 \| Published:/);
  assert.match(guide,/PR #103 merged 23 November 2026/);
  assert.match(guide,/\| 23 November 2026 \| 1\.13 \| Published: separate project enquiries/);
  assert.match(guide,/PR #102 merged 23 November 2026/);
  assert.match(guide,/\| 23 November 2026 \| 1\.12 \| Integrate same-origin WebP-only storefront previews/);
  assert.match(guide,/PR #101 merged 23 November 2026/);
  assert.match(guide,/\| 23 November 2026 \| 1\.11 \| Publish PR #100 to production/);
  assert.match(guide,/PR #100 was approved and merged/);
});

// Shared dark UI focus uses the maintained semantic token, while light preview
// and archive controls retain their independent contrast-safe treatment.
test('shared dark surfaces inherit canonical keyboard focus and logical gutters', () => {
  for (const selector of [".standards-page a:focus-visible",".hiring-services-grid article a:focus-visible,.hiring-services-cta a:focus-visible",".service-card-grid a:focus-visible,.service-back:focus-visible,.service-footer a:focus-visible",".case-context-grid a:focus-visible",".cinematic-showcase:focus-visible",".cinematic-showcase-navigation button:focus-visible,.cinematic-showcase-index button:focus-visible",".jrv-quick-dock a:focus-visible"]) {
    const start = globalCss.indexOf(selector);
    assert.ok(start >= 0, selector);
    const rule = globalCss.slice(start, globalCss.indexOf('}', start));
    assert.ok(rule.includes('solid var(--jrv-focus)'), selector + ': canonical focus');
  }
  assert.ok(globalCss.includes('.container{max-width:1180px;margin:0 auto;padding-inline:32px}'));
  assert.ok(globalCss.includes('.container{padding-inline:21px}'));
  assert.ok(globalCss.includes('@media(forced-colors:active)'));
  assert.ok(globalCss.includes('{outline-color:Highlight}'));
});

// Lazy image placeholders must not repaint indefinitely while offscreen.
test('preview loading frames use a static brand background', () => {
  assert.doesNotMatch(globalCss, /pa-preview-skeleton/);
  assert.ok(globalCss.includes('background:linear-gradient(110deg,var(--jrv-bg),var(--jrv-surface),var(--jrv-bg))'));
});
