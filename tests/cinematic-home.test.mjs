// Regression guard for the cinematic Ember & Teal JRV portfolio and its four flagship labs.
// Source checks complement (but do not replace) real rendered browser QA,
// Lighthouse measurement, confidentiality review or accessibility testing.
// Audience shortcuts must be clear, direct and consent-safe on the first
// screen, without removing either the project studio or résumé route.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const home = read('app/page.tsx');
const studio = read('app/components/CommerceWorkbench.tsx');
const studioCss = read('app/components/commerce-workbench.css');
const css = read('app/cinematic-home.css');
const globalCss = read('app/globals.css');
const journey = read('app/components/HomeJourney.tsx');
const leads = read('app/components/ProjectEnquiryForm.tsx');
const dock = read('app/components/QuickContactDock.tsx');
const headers = read('next.config.ts');

test('cinematic homepage includes one service-led hero and clear navigation targets', () => {
  assert.match(home, /<h1 id="jrv2-title">/);
  assert.equal((home.match(/<h1/g) ?? []).length, 1, 'Exactly one homepage H1');
  for (const id of ['home','work','services','approach','hiring','about','contact']) {
    assert.ok(home.includes('id="' + id + '"'), 'Missing section #' + id);
  }
  assert.match(home, /<BookCall href=\{booking\}/);
  assert.match(home, /Explore my work/);
  // 29 Nov: project-first hero; résumé access remains in navigation and hiring section.
  assert.match(home, /className="jrv2-cta jrv2-cta-primary" href="#contact">Discuss a Shopify project/);
  assert.match(home, /className="jrv2-cta jrv2-cta-ghost" href="#work">Explore my work/);
  assert.match(home, /<Link href="\/resume">Résumé<\/Link>/);
  assert.match(home, /<Link href="\/resume">Explore résumé designs/);
  assert.match(home, /<ProjectEnquiryForm source="homepage"/);
  assert.match(home, /<HomeJourney\s*\/>/);
});

test('all four hiring and client service pages remain linked and routable', () => {
  for (const route of ['/shopify-developer','/ecommerce-management','/shopify-cro','/shopify-app-development']) {
    assert.ok(home.includes("href: '" + route + "'"), route + ' missing from service map');
    assert.ok(existsSync(new URL('../app' + route + '/page.tsx', import.meta.url)), route + ' page missing');
  }
});

test('selected evidence remains linked with honest fictional / verified distinctions', () => {
  for (const route of ['/projects/spend-and-save', '/analytics-lab', '/carrier-system-integration', '/b2b-modernisation', '/experience', '/resume']) {
    assert.ok(home.includes(route), 'Case-study/hiring route missing ' + route);
  }
  assert.match(home, /fictional dashboard data/);
  assert.ok(existsSync(new URL('../app/analytics-lab/page.tsx', import.meta.url)), 'Interactive Python lab missing');
  assert.match(home, /Independent interactive demonstration/);
  assert.doesNotMatch(home, /client secret|real customer email|million in revenue/i);
});

test('homepage is fast-first and animates without large external hero payloads', () => {
  assert.match(home, /<CommerceWorkbench\s*\/>/);
  assert.match(studio, /jrv2-console jrv2-workbench/);
  assert.doesNotMatch(home, /<Image\b|<video\b|<iframe\b|<RotationArchive\b/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /max-width:720px/);
  assert.match(css, /max-width:490px/);
  assert.doesNotMatch(globalCss, /fonts\.googleapis\.com/);
  assert.doesNotMatch(home, /fonts\.googleapis\.com|google\.com\/s2\/favicons/);
  assert.doesNotMatch(studio, /fetch\(|sendBeacon\(|localStorage|sessionStorage|gtag\(/);
  assert.match(studioCss, /prefers-reduced-motion:reduce/);
});

test('project studio demonstrates four genuine, fictional client-side interactions', () => {
  for (const route of ['/projects/spend-and-save', '/analytics-lab', '/carrier-system-integration', '/b2b-modernisation']) {
    assert.ok(studio.includes(route), 'Studio deep link missing: ' + route);
  }
  assert.match(studio, /useState<Demo>\('rewards'\)/);
  assert.match(studio, /aria-pressed=\{mode === project\.key\}/);
  assert.match(studio, /aria-valuenow=\{Math\.min\(basket, 300\)\}/);
  assert.match(studio, /setDataSource\(key\)/);
  assert.match(studio, /setEventStep\(index => \(index \+ 1\) % eventSteps\.length\)/);
  assert.match(studio, /const weight = cutA \* 750 \+ cutB \* 1200/);
  assert.match(studio, /const subtotal = cutA \* 2800 \+ cutB \* 3000/);
  assert.match(studio, /const saving = Math\.round\(subtotal \* discount \/ 100\)/);
  assert.match(studio, /Fictional dataset/);
  assert.match(studio, /not a live store/);
  assert.match(studio, /aria-live="polite"/);
  assert.match(home, /jrv2-case-stack/);
  assert.match(studioCss, /var\(--jrv-ember\)/);
  assert.match(studioCss, /var\(--jrv-teal\)/);
  assert.doesNotMatch(studioCss, /--wb-(?:orange|teal|fg):/);
});

test('storytelling and enquiry inputs work independently of optional analytics', () => {
  assert.match(journey, /useState\(0\)/);
  assert.match(journey, /aria-pressed=\{index === activeIndex\}/);
  assert.match(leads, /useActionState\(submitProjectEnquiry.bind/);
  assert.match(leads, /mailto:/);
  assert.match(leads, /data-clarity-mask="true"/);
  assert.match(leads, /maxLength=\{1500\}/);
  assert.doesNotMatch(leads, /fetch\(|localStorage|analytics\.track|gtag\(/);
  assert.match(dock, /handledRoutes\.has\(pathname\)/);
  // The early return preserves the original strict reveal threshold.
  assert.match(dock, /if \(window\.scrollY <= Math\.max\(560, window\.innerHeight \* 0\.7\)\) \{\s*setVisible\(false\);\s*return;/);
  assert.match(dock, /window\.requestAnimationFrame\(update\)/);
  assert.match(dock, /window\.cancelAnimationFrame\(frame\)/);
  assert.match(dock, /mailto:hello@jrvallite\.com/);
});

// Guard that choosing another approach stage announces its heading only,
// rather than re-reading the entire decorative workflow to screen readers.
test('journey only announces its selected step heading when changed', () => {
  assert.match(journey, /<h3 aria-live="polite" aria-atomic="true">\{active\.title\}<\/h3>/);
  assert.doesNotMatch(journey, /<div className="jrv2-journey-display" aria-live=/);
});

test('common response headers reduce referrer, framing and device exposure', () => {
  assert.match(headers, /'Referrer-Policy', value: 'no-referrer'/);
  assert.match(headers, /'X-Content-Type-Options', value: 'nosniff'/);
  assert.match(headers, /'X-Frame-Options', value: 'DENY'/);
  assert.match(headers, /'Permissions-Policy'/);
  assert.match(headers, /source: '\/resume\/:path\*'/);
  assert.match(headers, /source: '\/case-studies\/ecommerce-analytics\/:path\*'/);
});

// The 4 Dec editorial candidate keeps the factual skip target, the established
// H1 and native routes, but removes redundant status and section decoration.
test('homepage uses direct section headings and a concise hero introduction', () => {
  assert.match(home, /id="jrv2-intro" tabIndex=\{-1\} className="jrv2-eyebrow"><span data-hero-phrase>9 years of Shopify and ecommerce experience/);
  assert.equal((home.match(/className="jrv2-hero-lead"/g) ?? []).length, 1);
  assert.doesNotMatch(home, /jrv2-pulse|jrv2-hero-support|className="jrv2-overline"/);
  assert.doesNotMatch(css, /\.jrv2-pulse\b|\.jrv2-hero-support\b/);
  for (const [id, title] of [
    ['work', 'Selected engineering projects'], ['lab', 'Shopify storefront engineering lab'],
    ['theme-feature', 'Reusable Shopify theme engineering'], ['services', 'Shopify and ecommerce expertise'],
    ['approach', 'How I approach a project'], ['principles', 'Engineering principles'],
    ['audience', 'Work with me'], ['contact', 'Your next move'],
  ]) assert.ok(home.includes(`<h2 id="jrv2-${id}-title">${title}</h2>`), title);
});

// Featured lab illustrations are native explanatory lists, with distinct
// layouts and links to the original interactive case studies.
test('featured lab stories use distinct compositions and preserve destinations', () => {
  for (const fragment of [
    'jrv2-lab-feature-storefront', 'jrv2-lab-feature-theme',
    'jrv2-lab-journey-steps', 'jrv2-theme-map-steps',
    '<figcaption>Example customer journey</figcaption>',
    'How merchant settings become storefront content (conceptual)',
    'className="jrv2-lab-cta" href="/projects/storefront-engineering#technical-lab"',
    'className="jrv2-lab-cta" href="/theme-engineering"',
    'Original fictional demonstration. No merchant data or live checkout.',
    'Original reference implementation and interactive simulations, not a live merchant theme.',
  ]) assert.ok(home.includes(fragment), fragment);
  assert.doesNotMatch(home, /jrv2-lab-preview/);
  assert.doesNotMatch(css, /\.jrv2-lab-preview/);
  assert.match(css, /\.jrv2-theme-map-steps\{display:grid;grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(css, /@media\(max-width:620px\)\{\.jrv2-theme-map-steps\{grid-template-columns:minmax\(0,1fr\)/);
});

// The four real studio demos remain interactive. The index is an editorial
// article list, not another imitation dashboard or collection of hover cards.
test('open project and service summaries preserve evidence and destinations', () => {
  assert.match(home, /className="jrv2-case" key=\{item.id\}/);
  assert.match(home, /<dl className="jrv2-case-story">/);
  assert.match(home, /item\.stack\.join\(', '\)/);
  assert.match(home, /data-jrv-track="case" data-jrv-case=\{item.visual\}/);
  assert.doesNotMatch(home, /CaseVisual|jrv2-case-visual|jrv2-service-top/);
  assert.doesNotMatch(css + studioCss, /\.jrv2-case-visual\b|\.jrv2-service-top\b|\.jrv2-case:hover|\.jrv2-service:hover/);
  for (const name of ['Spend & Save order rewards', 'Python ecommerce analytics', 'Shopify and Carrier System integration', 'Shopify B2B buying experience']) {
    assert.ok(home.includes(name), name);
  }
});

// The homepage inherits the exact root palette and keeps only documented
// supporting shades; typography and CTA defaults have one owning stylesheet.
test('homepage and workbench use canonical colour tokens without duplicate hero overrides', () => {
  const canonicalHex = /#(?:0b1419|122b34|38c7bc|8ce3da|f28c52|ffb58b|eaf4f3|a9c1c3|365b63)(?![0-9a-f])/i;
  assert.doesNotMatch(css + studioCss, canonicalHex);
  assert.match(css, /--jrv-home-ember-hover:#ffab79/);
  assert.match(css, /--jrv-home-ghost-hover:#91e2d9/);
  assert.equal((css.match(/\.jrv2-cta-primary\{/g) ?? []).length, 1);
  assert.equal((css.match(/\.jrv2-cta-primary:hover\{/g) ?? []).length, 1);
  assert.match(css, /\.jrv2-page \.jrv2-hero h1\{font-size:clamp\(43px,3\.85vw,61px\)/);
  assert.doesNotMatch(studioCss, /\.jrv2-page \.jrv2-hero (?:h1|\.jrv2-hero-lead)/);
  assert.doesNotMatch(studioCss, /\.jrv2-page \.jrv2-hero-inner/);
});

test('homepage studio and approach preserve real interactions without fake window chrome', () => {
  assert.doesNotMatch(studio + journey, /jrv2-console-dots|jrv2-mini-window-head|●/);
  assert.doesNotMatch(css + studioCss, /\.jrv2-console-dots\b|\.jrv2-mini-window-head\b/);
  assert.match(studio, /Local logic, fictional data/);
  assert.match(studio, /Interactive concept, not a live store/);
  assert.match(journey, /<figure className="jrv2-journey-visual">/);
  assert.match(journey, /active\.activities\.map\(\(\[label, Icon\]\) => <li key=\{label\}>/);
  assert.doesNotMatch(studioCss, /transition:\s*(?:width|height)\b/);
  assert.doesNotMatch(studioCss.replace(/--[\w-]+:\s*#[0-9a-f]+\s*;/gi, ''), /#[0-9a-f]{3,8}\b/i);
});

test('Hallmark responsive correction preserves native navigation and contrast', () => {
  assert.match(css, /@media\(max-width:1340px\)\{/);
  assert.match(read('app/components/project-enquiry.css'), /border:1px solid var\(--jrv-muted\)/);
  assert.doesNotMatch(home, /jrv2-scroll-note/);
  assert.match(home, /Explore storefront lab/);
  assert.match(home, /Explore theme lab/);
  assert.doesNotMatch(css, /\.jrv2-hero\{min-height:760px/);
});

test('first-screen visitor paths make Shopify project and hiring goals explicit', () => {
  for (const fragment of [
    'aria-label="Choose how to work together"',
    'className="jrv2-hero-paths"',
    '<a href="#contact" className="jrv2-hero-path">',
    '<Link href="/experience" className="jrv2-hero-path">',
    'Ecommerce teams', 'Hiring teams',
    'Discuss a Shopify challenge', 'Review Shopify experience',
    'Cloudflare Workers', 'Python analytics', 'Custom apps',
  ]) {
    assert.ok(home.includes(fragment), 'Homepage hero missing audience or capability: ' + fragment);
  }
  assert.ok(home.indexOf('jrv2-hero-paths') < home.indexOf('id="work"'),
    'First-screen audience paths must precede selected work');
  for (const forbidden of ['jrv2-hero-proof', '<form', 'fetch(', 'sendBeacon(']) {
    assert.ok(!home.includes(forbidden), 'Unexpected hero decoration or data submission: ' + forbidden);
  }
  for (const fragment of [
    '.jrv2-hero-paths{', '.jrv2-hero-path{',
    'grid-template-columns:minmax(0,1fr)',
    'min-height:75px', '.jrv2-hero-path:hover',
  ]) {
    assert.ok(css.includes(fragment), 'Missing responsive or interactive path CSS: ' + fragment);
  }
});

test('published storefronts are visible on the cinematic homepage and shared with experience', () => {
  const list = read('app/data/storefronts.ts');
  const experience = read('app/experience/page.tsx');
  const gallery = read('app/experience/StorefrontShowcase.tsx');
  const image = read('app/experience/StorefrontPreview.tsx');
  const captures = read('scripts/capture-storefronts.mjs');
  const entries = [...list.matchAll(/^\s*\['([^']+)',\s*'(https:\/\/[^']+)'\],?$/gm)];
  assert.equal(entries.length, 11, 'Eleven owner-approved live storefronts');
  assert.equal(new Set(entries.map(x => x[1])).size, 11, 'Storefront names unique');
  assert.equal(new Set(entries.map(x => x[2])).size, 11, 'Storefront URLs unique');
  for (const [, name, url] of entries) {
    assert.ok(captures.includes("'" + name + "'"), name + ': capture workflow missing');
    assert.ok(home.includes('storefronts.map(([name, url], index)'), name + ': public homepage list missing');
    assert.match(url, /^https:\/\//);
  }
  assert.ok(!list.includes("['Skull Seeker'"), 'Retired site must stay excluded');
  assert.ok(home.includes('id="websites"') && home.includes('<StorefrontShowcase stores={storefronts}/>'));
  assert.ok(home.includes('href="#websites"'));
  assert.ok(home.includes('All 11 websites'));
  assert.ok(home.includes('Homepage previews were captured on 19 November 2026'));
  assert.ok(home.includes('locally hosted captures only, with direct live-site links'));
  assert.doesNotMatch(home, /Previews are public snapshots from an independent service/);
  assert.ok(list.includes('21 locally hosted, checksum-verified'));
  assert.ok(home.includes('href="/experience#storefronts"'));
  assert.ok(experience.includes('id="storefronts"'));
  assert.ok(experience.includes('<StorefrontShowcase stores={secondaryStorefronts}/>'));
  assert.match(experience, /Australian premium beef company specialising in Wagyu and Angus/);
  assert.doesNotMatch(experience, /Peter Augustus|peteraugustus/i);
  assert.ok(experience.includes('href="/#websites"'));
  assert.ok(gallery.includes('StorefrontPreview name={name} url={url}'));
  assert.ok(image.includes('loading="lazy"') && image.includes('onError={recoverImage}') && image.includes('approvedStaticStorefrontShot'));
  assert.ok(image.includes('View live site'), 'Screenshot errors must preserve navigation');
  assert.ok(image.includes('setUnavailable(true)'), 'Missing or failed image must show live-site fallback');
  assert.ok(image.includes('preview not archived'), 'Missing capture gets an honest label');
  assert.doesNotMatch(image, /mshots|wordpress\.com/i, 'No third-party screenshot network calls');
  assert.doesNotMatch(gallery, /mshots|wordpress\.com/i, 'Gallery must not call external screenshot service');
  assert.ok(list.includes("slug === 'axlrodd' && device === 'desktop'"), 'Exclude incomplete captured desktop view');
  assert.ok(css.includes('.jrv2-websites-links{'));
  assert.ok(css.includes('grid-template-columns:minmax(0,1fr)'));
  assert.ok(globalCss.includes('.cinematic-showcase'));
  assert.ok(globalCss.includes('background:var(--jrv-surface)'));
});

test('all 21 imported public homepage captures match archived source checksums', () => {
  // The importer was temporary and must not survive into the release branch.
  assert.ok(!existsSync(new URL('../.github/workflows/import-storefront-captures.yml', import.meta.url)),
    'Do not retain the temporary contents-write capture workflow');
  const provenance = JSON.parse(read('public/portfolio/storefronts/capture-provenance.json'));
  assert.equal(provenance.sourceRun, 44490966868, 'Screenshots must come from the known public capture run');
  assert.equal(provenance.assets.length, 21, 'Only reviewed screenshot positions should be published');
  assert.match(provenance.excluded, /axlrodd-desktop/);
  const filenames = new Set();
  for (const image of provenance.assets) {
    assert.match(image.filename, /^[a-z0-9-]+-(?:desktop|mobile)\.webp$/);
    assert.ok(!filenames.has(image.filename), 'Duplicate homepage preview file');
    filenames.add(image.filename);
    const file = readFileSync(new URL('../public/portfolio/storefronts/' + image.filename, import.meta.url));
    assert.equal(file.length, image.size, image.filename + ': unexpected image size');
    assert.equal(createHash('sha256').update(file).digest('hex'), image.sha256,
      image.filename + ': changed screenshot requires provenance/visual review');
  }
  assert.ok(!filenames.has('axlrodd-desktop.webp'), 'Incomplete Axlrodd desktop capture must remain excluded');
});

// Vercel already supplies preview noindex; the application adds a scoped
// defence-in-depth rule, never a production-wide indexing restriction.
test('preview-wide indexing restriction is environment scoped', () => {
  assert.ok(headers.includes("...(process.env.VERCEL_ENV === 'preview'"));
  assert.ok(headers.includes("? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]"));
  assert.match(headers, /source: '\/:path\*'/);
});

// The expanded commercial story retains the existing anchor, project map,
// public-safe outcome qualification, relative-only reporting and static charts.
test('Black Friday case study has an indexed, qualified performance story', () => {
  const anchor = home.match(/<section[^>]+id="black-friday-case-study"[\s\S]*?<\/section>/)?.[0];
  assert.ok(anchor?.includes('<CampaignCaseStudy />'), 'Full shared commercial story exists at its homepage anchor');
  const section = read('app/components/CampaignCaseStudy.tsx');
  const route = read('app/projects/black-friday-case-study/page.tsx');
  assert.match(route, /<CampaignCaseStudy standalone \/>/);
  assert.match(route, /canonical: '\/projects\/black-friday-case-study'/);
  assert.match(section, /const StoryTitle = standalone \? 'h1' : 'h2'/);
  assert.match(section, /const ChapterTitle = standalone \? 'h2' : 'h3'/);
  assert.match(section, /const DetailTitle = standalone \? 'h3' : 'h4'/);
  assert.match(section, /<header className="jrv2-lab-layout jrv2-campaign-intro">/);
  assert.match(route, /<article className="jrv2-section jrv2-campaign"/);
  assert.match(route, /className="jrv2-campaign-brand" href="\/"\s*>/);
  assert.doesNotMatch(route, /className="jrv2-campaign-brand"[^>]*aria-label/);
  assert.ok(section.indexOf('<StoryTitle id="jrv2-campaign-title">') < section.indexOf('<strong className="jrv2-campaign-result">'));
  assert.ok(section.indexOf('<strong className="jrv2-campaign-result">') < section.indexOf('src="/portfolio/campaign-hero-concept.webp"'));
  assert.match(section, /View case study<\/Link>/);
  assert.match(section, /value:35\.5, tone:'before'/);
  assert.match(section, /value:41\.8, tone:'main'/);
  assert.match(section, /value:22\.7, tone:'weekend'/);
  assert.match(section, /data-campaign-motion-group="periods"/);
  assert.match(section, /data-campaign-motion-group="factors"/);
  for(const value of ['value:38.0','value:82.8','value:93.5','value:25.5']) assert.ok(section.includes(value));
  assert.match(section, /First-time purchasers are not new email subscribers/);
  assert.match(section, /jrv2-campaign-methodology-lead">Store-wide result, not campaign-attributed revenue\.<\/p>/);
  assert.equal((section.match(/<details className="jrv2-campaign-disclosure jrv2-campaign-methodology-detail"/g) ?? []).length,2);
  assert.match(section, /item\.value\.toFixed\(1\) \+ '%'/);
  const intro=section.slice(section.indexOf('<header className="jrv2-lab-layout jrv2-campaign-intro">'),section.indexOf('</header>'));
  assert.doesNotMatch(intro, /Our team focused November/);
  assert.match(section, /Our team focused November 2026 on one premium beef range/);
  assert.match(section, /no promo code required/);
  assert.equal((section.match(/<section className="jrv2-campaign-chapter"/g) ?? []).length,5);
  assert.equal((section.match(/data-campaign-connector>/g) ?? []).length,2);
  assert.match(section, /src="\/portfolio\/campaign-hero-concept\.webp" width=\{288\} height=\{139\} alt=""/);
  assert.ok(existsSync(new URL('../public/portfolio/campaign-hero-concept.webp',import.meta.url)));
  assert.match(section, /Illustrative responsive layouts/);
  assert.match(css, /\.jrv2-campaign-scoreboard\{/);
  assert.match(css, /\.jrv2-campaign-connector\{/);
  assert.match(section, /href="\/projects\/black-friday-case-study"/);
  assert.match(section, /href="\/#black-friday-case-study"/);
  for (const id of ['campaign-strategy','campaign-templates','campaign-acquisition','campaign-results','campaign-methodology']) {
    assert.ok(section.includes('id="' + id + '"'), id + ' chapter preserved');
    assert.ok(section.includes("id:'" + id + "'"), id + ' navigation preserved');
  }
  assert.ok(home.indexOf('id="work"') < home.indexOf('id="black-friday-case-study"'));
  assert.ok(home.indexOf('id="black-friday-case-study"') < home.indexOf('aria-labelledby="jrv2-lab-title"'));
  assert.match(anchor, /aria-labelledby="jrv2-campaign-title"/);
  assert.match(section, /one premium beef range/);
  assert.match(section, /Highest recorded sales month/);
  assert.match(section, /\+227\.4%/);
  assert.match(section, /href="\/ecommerce-management">Ecommerce management<\/Link>/);
  assert.match(section, /Store-wide result, not campaign-attributed revenue/);
  assert.match(section, /Client identity, absolute financial amounts and underlying report are withheld/);
  assert.match(section, /October 2026 = 100/);
  assert.match(section, /Separate measures; the shares overlap/);
  assert.equal((section.match(/data-campaign-motion-group="/g) ?? []).length, 16);
  assert.equal((section.match(/<figure[^>]*>\s*<figcaption/g) ?? []).length, 10);
  const index=section.match(/const campaignDailyIndex = \[([\d,]+)\] as const/)?.[1]?.split(',').map(Number);
  assert.equal(index?.length,30);
  assert.equal(Math.max(...index),100);
  assert.equal(index[15],62);
  assert.equal(index[26],68);
  assert.equal(index[29],100);
  assert.match(section, /data-campaign-motion-group="daily"/);
  assert.match(section, /data-campaign-motion-group="form-rates"/);
  assert.match(section, /Repeat views and submissions are possible/);
  assert.match(section, /value:5\.3/);
  assert.match(section, /value:4\.7/);
  assert.match(section, /label:'Combined submission rate',value:4\.8/);
  assert.match(section, /<CampaignTemplatePreview phases=\{campaignHeroPhases\} \/>/);
  assert.match(section, /<CampaignRolloutPreview inputs=\{campaignRolloutInputs\} \/>/);
  const examples=read('app/components/CampaignExamples.tsx');
  assert.match(examples, /<details className="jrv2-campaign-disclosure jrv2-campaign-demo"/);
  assert.match(examples, /aria-pressed=\{/);
  assert.doesNotMatch(examples, /<form\b|<input\b|fetch\(|sendBeacon|localStorage|dataLayer/);
  assert.match(section, /<DetailTitle>Subscriber acquisition and early access<\/DetailTitle>/);
  assert.match(section, /<DetailTitle>Code-free pricing with Shopify Rollouts<\/DetailTitle>/);
  assert.match(section, /without requiring customers to enter a promo code/);
  assert.match(section, /Email registration was optional for public campaign shopping/);
  assert.match(section, /email-subscriber eligibility is a separate mechanism/);
  assert.match(section, /data-campaign-motion-group="access"/);
  assert.match(section, /data-campaign-motion-group="rollout"/);
  assert.match(section, /label:'Sign up', title:'Email subscriber'/);
  assert.match(section, /label:'Dismiss', title:'Homepage visitor'/);
  assert.match(section, /label:'Catalogues', detail:'Prepare the selected range’s promotional prices.'/);
  assert.doesNotMatch(section, /<form\b|<input\b|\b15%\b/);
  assert.match(section, /<DetailTitle>Curated campaign templates<\/DetailTitle>/);
  assert.match(section, /dedicated Shopify collection template/);
  assert.match(section, /merchant-editable artwork and phase blocks/);
  assert.match(section, /three configured content windows in Brisbane time/);
  assert.match(section, /A default phase is available outside the scheduled windows/);
  assert.match(section, /data-campaign-motion-group="phases"/);
  assert.match(section, /date:'16 to 26 November', title:'Main campaign'/);
  assert.match(section, /date:'27 to 29 November', title:'Black Friday weekend'/);
  assert.match(section, /date:'30 November', title:'Cyber Monday'/);
  assert.doesNotMatch(section, /admin\.shopify\.com|\{%|content_for|\.liquid\b/i);
  assert.match(section, /value:'\+563\.9%'/);
  assert.match(section, /value:'\+129\.2%'/);
  assert.match(section, /value:'\+149\.2%'/);
  assert.match(section, /value:'\+29\.4%'/);
  assert.match(section, /value:'\+152\.9%'/);
  assert.match(section, /label:'Nov 2026', value:327\.4/);
  assert.match(section, /value:69\.1, basis:'of monthly net sales'/);
  assert.match(section, /value:64\.5, basis:'of monthly total sales'/);
  assert.doesNotMatch(section, /(?:A\$|AUD\s*\d|\$\s*\d|Peter Augustus|Black Onyx|data-jrv-track|<script|<iframe)/i);
  assert.match(read('app/ecommerce-management/page.tsx'), /href: "\/#black-friday-case-study"/);
  assert.match(css, /\.jrv2-campaign-link\{[^}]*min-block-size:44px/);
  assert.match(css, /\.jrv2-campaign-link:focus-visible\{[^}]*var\(--jrv-focus\)/);
  assert.match(css, /\.jrv2-campaign-replay\{[^}]*min-block-size:44px/);
  assert.match(css, /\.jrv2-campaign-note\{max-width:60ch;margin:0\}/);
  assert.match(css, /\.jrv2-campaign-figure-head,\.jrv2-campaign-analysis h3\{[^}]*font-variant-numeric:tabular-nums/);
  assert.match(section, /The 16 to 30 November window converted at <CampaignMetric value="1\.47%"/);
});
