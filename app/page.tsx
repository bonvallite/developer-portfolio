import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight, ArrowUpRight, BriefcaseBusiness,
  Code2, Layers3, MoveUpRight, ShieldCheck, Sparkles, Workflow,
} from 'lucide-react';
import HomeJourney from './components/HomeJourney';
import CommerceWorkbench from './components/CommerceWorkbench';
import StorefrontShowcase from './experience/StorefrontShowcase';
import FeaturedSystemsLab from './components/FeaturedSystemsLab';
import { storefronts } from './data/storefronts';
import LeadComposer from './components/LeadComposer';
import GsapHeroMotion from './components/GsapHeroMotion';
import CampaignMotion from './components/CampaignMotion';
import './cinematic-home.css';
import './components/commerce-workbench.css';

// 2026-11-20 Ember & Teal iteration. Public copy is service-led and intentionally
// avoids personal-name SEO, private account identifiers and invented outcomes.
// Project descriptions distinguish demonstrated interfaces from verified work.
// Featured case-study links and the public footer email carry optional,
// consent-gated, fixed-value click markers without exposing URL or message data.
// The previous site remains recoverable at backup/2026-11-20-pre-cinematic-rebuild.
// 21 Nov visual upgrade: replace the static hero console with a working,
// accessible four-project studio. Existing case studies, canonical metadata,
// CTA routes, synthetic-data boundaries, and privacy settings are unchanged.
// 22 Nov 2026: restore all eleven public storefront references, homepage
// previews and a static link list. The existing image service is lazy,
// cached and has a visible fallback. References do not imply endorsement,
// exclusive design credit or measured outcomes.
// 21 Nov 2026 crawl: concise homepage description keeps Shopify, CRO, B2B
// and integration search intent while avoiding truncated search snippets.
// 22 Nov 2026 audience journey: replace generic hero proof badges with two
// direct client/hiring paths. They reuse existing homepage contact and
// experience routes, not a new form or visitor analytics. All four project
// demos, source-safe evidence and existing public SEO metadata remain intact.
// 24 Nov 2026: the selected-work footer now links to the fictional,\n// brand-neutral commerce experience lab without changing the four flagship\n// cards, eleven-site gallery, contact tracking or existing metadata.\n// 23 Nov 2026: approved PR #100 now publishes a separate, fictional-data
// Shopify app systems section after the preserved 11-site gallery. All four
// original case studies, homepage navigation and website previews remain.
// 4 Dec 2026: use descriptive, sentence-case section headings and one concise
// hero introduction; remove decorative status/section markers. Keep the factual
// experience label as the native skip destination, all routes,
// audience choices, interactive labs, evidence disclaimers and consent intact.
// 4 Dec: Phase 7.2 uses readable labels and comma-separated metadata;
// remove decorative capability dots without changing the actual skill names.
// 5 Dec: compact first-screen introduction and meaningful short link labels
// address the measured Hallmark fold and wrapping findings. Retain both
// audience paths, all project links, technical evidence and consent behaviour.
// 11 Dec 2026: expand the anonymised commercial case study with relative
// store-wide results and locally scoped motion. No absolute revenue, merchant
// identity, private report, client source, or new tracking.
export const metadata: Metadata = {
  title: 'Shopify Developer, Ecommerce Management & CRO',
  description: 'Shopify developer for ecommerce teams. Explore Liquid storefronts, CRO, B2B workflows, custom apps and API integration case studies.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: 'https://www.jrvallite.com/',
    title: 'Shopify Development & Ecommerce Engineering | JRV',
    description: 'Building considered Shopify experiences, connected workflows and conversion-focused commerce systems.',
  },
};

// 11 Dec: relative figures only, from the November reporting period reviewed.
// Sales indices use October 2026 = 100; each contribution has its own
// denominator. Conversion is session-based; order and AOV changes use the
// same Shopify all-orders basis in both months. Do not include raw financial
// values, identifiers, report copies, or private merchant implementation.
const campaignGrowth = [
  {label:'Annual sales growth', value:'+563.9%', note:'vs November 2025'},
  {label:'Previous record exceeded', value:'+129.2%', note:'vs September 2026'},
  {label:'Conversion rate growth', value:'+149.2%', note:'0.49% to 1.21%'},
  {label:'Average order value growth', value:'+29.4%', note:'vs October 2026'},
  {label:'Order growth', value:'+152.9%', note:'vs October 2026'},
] as const;
const campaignIndex = [
  {label:'Nov 2025', value:49.3},
  {label:'Sep 2026', value:142.9},
  {label:'Oct 2026', value:100},
  {label:'Nov 2026', value:327.4},
] as const;
const campaignShares = [
  {label:'Selected product range', value:69.1, basis:'of monthly net sales'},
  {label:'Campaign period, 16 to 30 Nov', value:64.5, basis:'of monthly total sales'},
  {label:'First-time customers', value:62.0, basis:'of monthly total sales'},
  {label:'Black Friday to Cyber Monday', value:22.7, basis:'of monthly total sales'},
] as const;
const campaignStages = [
  {date:'Early November', title:'Build anticipation', detail:'Exclusive email-subscriber offer and sign-up acquisition.'},
  {date:'16 November', title:'Launch the range', detail:'Coordinated theme and catalogue activation, with no public promo code.'},
  {date:'17 to 26 November', title:'Sustain demand', detail:'Product education, curated selections and campaign reminders.'},
  {date:'27 to 30 November', title:'Close the campaign', detail:'Black Friday through Cyber Monday, with final-day reminders.'},
] as const;

// Public-safe summary of the curated hero's configured content windows.
// These are historical Brisbane-local date labels, not a live scheduler or
// discount engine. No original merchant Liquid, artwork or admin identifiers.
const campaignHeroPhases = [
  {date:'16 to 26 November', title:'Main campaign', detail:'Range offer and product education.'},
  {date:'27 to 29 November', title:'Black Friday weekend', detail:'Weekend-specific headline and shopping CTA.'},
  {date:'30 November', title:'Cyber Monday', detail:'Final-day message and urgency CTA.'},
] as const;

// Historical acquisition paths and rollout inputs, described by the owner.
// Keep marketing email opt-in separate from rollout eligibility. These are
// explanatory routes, not live forms, access controls, pricing rules or offers.
const campaignAccessPaths = [
  {label:'Sign up', title:'Email subscriber', detail:'Qualify for the early-access incentive; redirect to the campaign page after registration.'},
  {label:'Dismiss', title:'Homepage visitor', detail:'Continue browsing; reach the campaign from the homepage hero and shopping CTA.'},
] as const;
const campaignRolloutInputs = [
  {label:'Markets', detail:'Define the relevant market context.'},
  {label:'Catalogues', detail:'Prepare the selected range’s promotional prices.'},
  {label:'Theme', detail:'Prepare the curated storefront and campaign entry points.'},
] as const;

// Open service summaries link to the existing detailed service routes.
const services = [
  { title: 'Shopify development', summary: 'Reusable Liquid sections, merchant-editable templates, responsive product and collection pages, and maintainable theme systems.', href: '/shopify-developer', link: 'Explore development' },
  { title: 'Ecommerce management', summary: 'Product operations, B2B catalogues, merchandising, promotions, reporting and the daily details that keep a store moving.', href: '/ecommerce-management', link: 'Explore management' },
  { title: 'Conversion optimisation', summary: 'Customer-journey diagnostics, analytics quality, discoverability, technical SEO and evidence-led prioritisation.', href: '/shopify-cro', link: 'Explore CRO' },
  { title: 'Custom apps & integrations', summary: 'APIs, webhooks, serverless processing, Shopify Flow and operational systems designed for reliable handover.', href: '/shopify-app-development', link: 'Explore integrations' },
];

// Four flagship case studies: rewards, analytics, integrations and B2B.
// 4 Dec: editorial index replaces duplicate static visuals; the visual key
// remains the existing consent-gated case tracking value used by the studio.
const cases = [
  {
    id: '01', tag: 'Customer experience and automation', title: 'Spend & Save order rewards',
    intro: 'Customer-facing reward milestones and post-checkout fulfilment.',
    challenge: 'Give shoppers meaningful progress without promising a cart gift that has not been added yet.',
    response: 'An interactive ladder demo explains how cart visuals, rules and Shopify Flow work together.',
    href: '/projects/spend-and-save', link: 'Explore the reward journey',
    visual: 'rewards', note: 'Conceptual rules and a fictional demonstration',
    stack: ['Liquid', 'JavaScript', 'Shopify Flow'],
  },
  {
    id: '02', tag: 'Data engineering and analytics', title: 'Python ecommerce analytics',
    intro: 'Python pipeline, funnel, module explorer and synthetic acquisition data.',
    challenge: 'Multiple platforms define and export different underlying records.',
    response: 'Source-specific retrieval patterns, structured CSV outputs and a transparent record of limitations.',
    href: '/analytics-lab', link: 'Try the Python analytics lab',
    visual: 'analytics', note: 'Real engineering patterns, fictional dashboard data',
    stack: ['Python', 'GA4', 'Data validation'],
  },
  {
    id: '03', tag: 'Serverless integration', title: 'Shopify and CartonCloud integration',
    intro: 'Order estimates, warehouse events and tracking updates.',
    challenge: 'Systems need to exchange updates reliably, without duplicate events or brittle manual steps.',
    response: 'A documented architecture for authentication, webhook processing and recoverable synchronisation.',
    href: '/cartoncloud-integration', link: 'Explore the integration',
    visual: 'integration', note: 'Architectural case study; no production secrets',
    stack: ['Cloudflare Workers', 'Webhooks', 'Shopify APIs'],
  },
  {
    id: '04', tag: 'B2B storefront systems', title: 'Shopify B2B buying experience',
    intro: 'Catalogue pricing tiers and weight-based B2B buying.',
    challenge: 'Business buying decisions often involve catalogue rules and complex quantity requirements.',
    response: 'A fictional-data experience designed to make purchasing rules easier to navigate and validate.',
    href: '/b2b-modernisation', link: 'See the B2B experience',
    visual: 'b2b', note: 'Independent interactive demonstration',
    stack: ['Shopify B2B', 'Catalogues', 'UI engineering'],
  },
] as const;

const tenets = [
  ['01', 'Think commercially', 'An elegant screen matters, but so do merchandising, operational reality and the path to a decision.'],
  ['02', 'Engineer carefully', 'Readable systems, accessible interactions, fallback states and documented dependencies make improvements sustainable.'],
  ['03', 'Respect the evidence', 'Measured outcomes and fictional demonstrations stay separate. No client records or invented success metrics.'],
] as const;

// WebSite schema documents the public brand and professional service themes,
// not the owner's private identity or an unverified corporate organisation.
const schema = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://www.jrvallite.com/#website',
  name: 'JRV | Shopify Commerce Engineering',
  url: 'https://www.jrvallite.com/',
  description: 'Shopify development, ecommerce management, conversion optimisation and custom commerce integrations.',
}).replace(/</g, '\\u003c');

export default function Home() {
  return <div className="jrv2-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
    <a href="#jrv2-intro" className="jrv2-skip">Skip to main content</a>
    <div className="jrv2-topline"><div className="jrv2-wrap"><span>JRV commerce engineering</span><span>Shopify, systems and experience</span></div></div>
    <header className="jrv2-header">
      <div className="jrv2-wrap jrv2-header-inner">
        <a href="#home" className="jrv2-wordmark" aria-label="{JRV} Shopify Commerce Engineering, back to top"><span>{'{JRV}'}</span><small>Shopify commerce engineering</small></a>
        <nav aria-label="Primary navigation" className="jrv2-main-nav">
          <a href="#work">Projects</a><a href="#websites">Websites</a><a href="#systems-lab">Systems</a><a href="#services">Expertise</a><a href="#approach">Approach</a>
          <Link href="/theme-engineering">Theme engineering</Link><Link href="/experience">Experience</Link><Link href="/resume">Résumé</Link>
        </nav>
        <a href="#contact" className="jrv2-header-cta">Start a conversation <ArrowUpRight size={15} aria-hidden="true" /></a>
        <details className="jrv2-mobile-menu"><summary>Menu <span aria-hidden="true">☰</span></summary><nav aria-label="Mobile navigation"><a href="#work">Projects</a><a href="#websites">Websites</a><a href="#systems-lab">Systems</a><a href="#services">Expertise</a><a href="#approach">Approach</a><Link href="/theme-engineering">Theme engineering</Link><Link href="/experience">Experience</Link><Link href="/resume">Résumé</Link><a href="#contact">Get in touch</a></nav></details>
      </div>
    </header>

    {/* Native main landmark excludes repeated navigation and the footer.
        The skip link focuses the first meaningful hero element without adding a tab stop. */}
    <main id="main-content">
      <section className="jrv2-hero" id="home" aria-labelledby="jrv2-title">
        <div className="jrv2-hero-grid" aria-hidden="true" />
        <div className="jrv2-wrap jrv2-hero-inner">
          {/* GSAP enhances this copy only after hydration; static HTML and
              keyboard-accessible links remain visible without JavaScript. */}
          <GsapHeroMotion>
            <div id="jrv2-intro" tabIndex={-1} className="jrv2-eyebrow">9 years of Shopify and ecommerce experience</div>
            <h1 id="jrv2-title">I build Shopify stores.<br/><span>And the systems behind them.</span></h1>
            <p className="jrv2-hero-lead">Shopify development and ecommerce management, spanning Liquid storefronts, B2B, custom apps and fulfilment automation.</p>
            <div className="jrv2-hero-actions"><a className="jrv2-cta jrv2-cta-primary" href="#contact">Discuss a Shopify project <ArrowUpRight size={17} aria-hidden="true"/></a><a className="jrv2-cta jrv2-cta-ghost" href="#work">Explore my work <ArrowRight size={17} aria-hidden="true"/></a></div>
            {/* Choose a visitor goal immediately, without competing lead forms.
                Project enquiries use the existing consent-safe homepage contact;
                hiring teams can inspect public experience and case evidence. */}
            <nav className="jrv2-hero-paths" aria-label="Choose how to work together">
              <a href="#contact" className="jrv2-hero-path">
                <BriefcaseBusiness size={22} aria-hidden="true" />
                <span className="jrv2-hero-path-text"><small>Ecommerce teams</small><strong>Discuss a Shopify challenge</strong><span>Storefronts, CRO, B2B and automation</span></span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <Link href="/experience" className="jrv2-hero-path">
                <Sparkles size={22} aria-hidden="true" />
                <span className="jrv2-hero-path-text"><small>Hiring teams</small><strong>Review Shopify experience</strong><span>Technical work and practical responsibilities</span></span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </nav>
          </GsapHeroMotion>
          <div className="jrv2-hero-showcase" id="studio" aria-label="Explore four interactive portfolio project previews">
            <CommerceWorkbench />
            <span className="jrv2-hero-orbit jrv2-hero-orbit-one" aria-hidden="true"/><span className="jrv2-hero-orbit jrv2-hero-orbit-two" aria-hidden="true"/>
          </div>
        </div>
      </section>

      <div className="jrv2-capability-strip" aria-label="Core skills and technologies"><div className="jrv2-wrap"><span>Shopify & Liquid</span><span>JavaScript</span><span>API engineering</span><span>B2B commerce</span><span>Technical SEO</span><span>Conversion optimisation</span></div></div>

      <section className="jrv2-section jrv2-work" id="work" aria-labelledby="jrv2-work-title">
        <div className="jrv2-wrap">
          <div className="jrv2-section-head"><div><h2 id="jrv2-work-title">Selected engineering projects</h2></div><p>Try the four working previews in the studio above, then explore the problems, architecture, implementation choices, and demonstrations behind each project.</p></div>
          {/* 4 Dec: open editorial rows keep the project names, problem,
              response, evidence boundaries and native case links. The actual
              interactive previews remain in CommerceWorkbench above. */}
          <div className="jrv2-case-grid">
            {cases.map(item => <article className="jrv2-case" key={item.id} aria-labelledby={'jrv2-case-title-' + item.id}>
              <div className="jrv2-case-heading">
                <p className="jrv2-case-category">{item.tag}</p>
                <h3 id={'jrv2-case-title-' + item.id}>{item.title}</h3>
                <p className="jrv2-case-lede">{item.intro}</p>
                <p className="jrv2-case-stack">{item.stack.join(', ')}</p>
              </div>
              <div className="jrv2-case-content">
                <dl className="jrv2-case-story">
                  <div><dt>Challenge</dt><dd>{item.challenge}</dd></div>
                  <div><dt>Approach</dt><dd>{item.response}</dd></div>
                </dl>
                <div className="jrv2-case-bottom"><span className="jrv2-case-note">{item.note}</span><Link href={item.href} className="jrv2-case-link" data-jrv-track="case" data-jrv-case={item.visual}>{item.link} <MoveUpRight size={16} aria-hidden="true"/></Link></div>
              </div>
            </article>)}
          </div>
          <div className="jrv2-work-after"><p>Explore the original storefront lab and detailed project archive.</p><Link href="/projects/storefront-engineering#technical-lab">Storefront lab <ArrowUpRight size={17} aria-hidden="true"/></Link><Link href="/experience">Project archive <ArrowUpRight size={17} aria-hidden="true"/></Link></div>
        </div>
      </section>


      {/* 11 Dec 2026: expanded commercial evidence story, separate from the
          four engineering flagships. Indexed and percentage-only data with
          explicit denominators; static SSR remains authoritative. Animation
          enhances decorative chart fills and journey markers, not the values.
          Curated template engineering is described separately from commercial
          outcomes; the historic hero states are explanatory, not live offers. */}
      <section className="jrv2-section jrv2-campaign" id="black-friday-case-study" aria-labelledby="jrv2-campaign-title">
        <CampaignMotion>
          <div className="jrv2-lab-layout jrv2-campaign-intro">
            <div className="jrv2-lab-copy">
              <h2 id="jrv2-campaign-title">Black Friday: one range, a record month</h2>
              <p>Our team focused November 2026 on one premium beef range rather than a storewide sale. I supported Shopify campaign execution, collection merchandising and performance review.</p>
              <Link className="jrv2-campaign-link" href="/ecommerce-management">Ecommerce management</Link>
            </div>
            <div className="jrv2-campaign-lead">
              <p className="jrv2-campaign-lead-label">Highest recorded sales month</p>
              <p className="jrv2-campaign-result">+227.4%</p>
              <p>November total sales growth versus October 2026.</p>
              <p>3.27 times October sales across the store.</p>
            </div>
          </div>
          <dl className="jrv2-campaign-kpis" aria-label="November performance comparisons">
            {campaignGrowth.map(metric => <div key={metric.label}>
              <dt>{metric.label}</dt>
              <dd><strong>{metric.value}</strong><span>{metric.note}</span></dd>
            </div>)}
          </dl>
          <div className="jrv2-campaign-charts">
            <figure className="jrv2-campaign-chart" data-campaign-motion-group="sales">
              <figcaption className="jrv2-campaign-figure-head">Sales growth, indexed</figcaption>
              <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label="Replay sales chart">Replay</button>
              <p className="jrv2-campaign-chart-note">October 2026 = 100. Selected comparison months, not dollar values.</p>
              <ul className="jrv2-campaign-bars" role="list">
                {campaignIndex.map(item => <li key={item.label}>
                  <div><span>{item.label}</span><strong>{item.value.toFixed(1)}</strong></div>
                  <span className="jrv2-campaign-track" aria-hidden="true"><span className={'jrv2-campaign-fill' + (item.label === 'Nov 2026' ? ' is-record' : '')} style={{width: (item.value / 350 * 100) + '%'}} data-campaign-bar /></span>
                </li>)}
              </ul>
            </figure>
            <figure className="jrv2-campaign-chart" data-campaign-motion-group="shares">
              <figcaption className="jrv2-campaign-figure-head">What contributed to the month</figcaption>
              <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label="Replay contribution chart">Replay</button>
              <p className="jrv2-campaign-chart-note">Separate measures; the shares overlap and are not parts of a single total.</p>
              <ul className="jrv2-campaign-bars" role="list">
                {campaignShares.map(item => <li key={item.label}>
                  <div><span>{item.label}</span><strong>{item.value.toFixed(1)}%</strong></div>
                  <span className="jrv2-campaign-track" aria-hidden="true"><span className="jrv2-campaign-fill is-record" style={{width: item.value + '%'}} data-campaign-bar /></span>
                  <small>{item.basis}</small>
                </li>)}
              </ul>
            </figure>
          </div>
          <div className="jrv2-campaign-analysis">
            <div><h3>Traffic and conversion</h3><p>Sessions grew 12.3% month on month, while online store conversion improved from 0.49% to 1.21%. The 16 to 30 November window converted at 1.47%.</p></div>
            <div><h3>Range focus and basket value</h3><p>Nine of the ten highest-net-sales products came from the selected range. Its top three cuts generated 42.8% of net sales. Average order value rose 29.4% on the comparable Shopify reporting basis.</p></div>
          </div>
          <figure className="jrv2-campaign-strategy" data-campaign-motion-group="journey">
            <figcaption className="jrv2-campaign-figure-head">How we launched</figcaption>
            <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label="Replay campaign journey">Replay</button>
            <ol className="jrv2-campaign-steps" role="list">
              {campaignStages.map((stage, index) => <li key={stage.title}>
                <span className="jrv2-campaign-node" aria-hidden="true" data-campaign-node>{index + 1}</span>
                <div><span className="jrv2-campaign-date">{stage.date}</span><strong>{stage.title}</strong><p>{stage.detail}</p></div>
              </li>)}
            </ol>
          </figure>
          {/* Curated collection template: independently written description of
              the hero architecture and documented phase configuration only.
              Do not embed private theme assets, Liquid, admin links or offer codes. */}
          <div className="jrv2-campaign-template">
            <div className="jrv2-campaign-analysis">
              <div>
                <h3>Curated campaign templates</h3>
                <p>A dedicated Shopify collection template focused the shopping journey on the selected range. A reusable Liquid hero used merchant-editable artwork and phase blocks, with shared product education across the campaign.</p>
              </div>
              <div>
                <h3>Responsive hero design</h3>
                <p>Figma-guided desktop and mobile layouts used responsive image variants, WebP fallback artwork and prioritised hero loading. The configured phase windows changed the headline, subheading and shopping CTA without rebuilding the template.</p>
              </div>
            </div>
            <figure className="jrv2-campaign-strategy jrv2-campaign-phases" data-campaign-motion-group="phases">
              <figcaption className="jrv2-campaign-figure-head">Scheduled hero states</figcaption>
              <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label="Replay hero phases">Replay</button>
              <p className="jrv2-campaign-chart-note">One reusable hero, three configured content windows in Brisbane time. A default phase is available outside the scheduled windows.</p>
              <ol className="jrv2-campaign-steps" role="list">
                {campaignHeroPhases.map((phase, index) => <li key={phase.title}>
                  <span className="jrv2-campaign-node" aria-hidden="true" data-campaign-node>{index + 1}</span>
                  <div><span className="jrv2-campaign-date">{phase.date}</span><strong>{phase.title}</strong><p>{phase.detail}</p></div>
                </li>)}
              </ol>
            </figure>
          </div>
          {/* Owner-described acquisition and public pricing strategy. The
              subscriber offer is distinct from the rollout audience. Native
              rollouts schedule catalogue status, not deferred price edits.
              These static diagrams do not subscribe users or apply discounts. */}
          <div className="jrv2-campaign-template jrv2-campaign-acquisition">
            <div className="jrv2-campaign-analysis">
              <div>
                <h3>Subscriber acquisition and early access</h3>
                <p>Existing email subscribers received an exclusive early-access offer. New visitors could qualify through a full-page sign-up. The premium range created a reason to subscribe before the public promotion.</p>
                <p>Sign-up redirected visitors to the campaign landing page. Dismissing it preserved the homepage route, with a campaign hero and CTA. The sign-up entry point remained part of the public campaign.</p>
              </div>
              <div>
                <h3>Code-free pricing with Shopify Rollouts</h3>
                <p>For the public launch, we coordinated the campaign theme and a prepared promotional catalogue through Shopify Markets and Rollouts. The selected range displayed campaign pricing without requiring customers to enter a promo code.</p>
                <p>Catalogue activation and the storefront launch were coordinated. This was designed to simplify purchasing while retaining the optional email sign-up route.</p>
              </div>
            </div>
            <div className="jrv2-campaign-charts jrv2-campaign-acquisition-diagrams">
              <figure className="jrv2-campaign-strategy jrv2-campaign-architecture" data-campaign-motion-group="access">
                <figcaption className="jrv2-campaign-figure-head">Two paths to the campaign</figcaption>
                <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label="Replay customer access paths">Replay</button>
                <div className="jrv2-campaign-flow">
                  <p className="jrv2-campaign-flow-terminal">Full-page email sign-up</p>
                  <ul className="jrv2-campaign-flow-lanes" role="list">
                    {campaignAccessPaths.map((path,index) => <li key={path.label}>
                      <span className="jrv2-campaign-node" aria-hidden="true" data-campaign-node>{index === 0 ? 'A' : 'B'}</span>
                      <div><span className="jrv2-campaign-date">{path.label}</span><strong>{path.title}</strong><p>{path.detail}</p></div>
                    </li>)}
                  </ul>
                  <p className="jrv2-campaign-flow-terminal is-outcome">Curated campaign landing page</p>
                  <p className="jrv2-campaign-chart-note">Email registration was optional for public campaign shopping. The diagram shows paths, not measured sign-up or conversion counts.</p>
                </div>
              </figure>
              <figure className="jrv2-campaign-strategy jrv2-campaign-architecture" data-campaign-motion-group="rollout">
                <figcaption className="jrv2-campaign-figure-head">Coordinated pricing rollout</figcaption>
                <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label="Replay pricing rollout">Replay</button>
                <div className="jrv2-campaign-flow">
                  <ul className="jrv2-campaign-rollout-inputs" role="list">
                    {campaignRolloutInputs.map((input,index) => <li key={input.label}>
                      <span className="jrv2-campaign-node" aria-hidden="true" data-campaign-node>{index + 1}</span>
                      <div><strong>{input.label}</strong><p>{input.detail}</p></div>
                    </li>)}
                  </ul>
                  <p className="jrv2-campaign-flow-terminal">Scheduled Shopify Rollout</p>
                  <p className="jrv2-campaign-flow-terminal is-outcome">Code-free public campaign pricing</p>
                  <p className="jrv2-campaign-chart-note">Prepared catalogue status and theme changes are coordinated; email-subscriber eligibility is a separate mechanism.</p>
                </div>
              </figure>
            </div>
          </div>
          <p className="jrv2-campaign-note">Store-wide result, not campaign-attributed revenue. Source: anonymised November 2026 performance reporting and Shopify Analytics, Australia/Brisbane. Monthly growth comparisons use comparable Shopify total-sales, all-orders and average-order-value reporting; conversion is session-based. Client identity, absolute financial amounts and underlying report are withheld.</p>
        </CampaignMotion>
      </section>

      {/* 24 Nov 2026: additive, brand-neutral Shopify lab showcase.
          4 Dec 2026: use a native ordered list to explain the customer journey,
          not a simulated dashboard. This is an illustration, not live checkout;
          the existing CTA opens the interactive technical lab. The four original
          project cards and website gallery remain unchanged. */}
      <section className="jrv2-section jrv2-lab-feature jrv2-lab-feature-storefront" aria-labelledby="jrv2-lab-title">
        <div className="jrv2-wrap jrv2-lab-layout">
          <div className="jrv2-lab-copy">
            <h2 id="jrv2-lab-title">Shopify storefront engineering lab</h2>
            <p>Explore how a Shopify shopping experience comes together, from editorial hero and product education to navigation, product options, and the code that connects them.</p>
            <p className="jrv2-lab-tags">Liquid, CSS, JavaScript and Online Store 2.0</p>
            <Link className="jrv2-lab-cta" href="/projects/storefront-engineering#technical-lab">Explore storefront lab <ArrowUpRight size={18} aria-hidden="true"/></Link>
            <p className="jrv2-lab-disclaimer">Original fictional demonstration. No merchant data or live checkout.</p>
          </div>
          <figure className="jrv2-lab-journey">
            <figcaption>Example customer journey</figcaption>
            <ol className="jrv2-lab-journey-steps">
              <li><strong>Discover</strong><p>Editorial homepages and campaigns introduce the range.</p></li>
              <li><strong>Explore</strong><p>Collection navigation and delivery guidance help customers find suitable products.</p></li>
              <li><strong>Evaluate</strong><p>Product education, variants and responsive controls support a decision.</p></li>
              <li><strong>Purchase</strong><p>The cart leads to Shopify-managed checkout in a real implementation.</p></li>
            </ol>
          </figure>
        </div>
      </section>

      {/* 29 Nov: additive source-backed theme showcase.
          4 Dec 2026: use a wide architectural composition distinct from the
          customer journey. The three roles describe conceptual relationships,
          not a literal execution sequence. The reference and simulations
          are not a live merchant theme. */}
      <section className="jrv2-section jrv2-lab-feature jrv2-lab-feature-theme" id="theme-engineering-feature" aria-labelledby="jrv2-theme-feature-title">
        <div className="jrv2-wrap jrv2-lab-layout">
          <div className="jrv2-lab-copy jrv2-theme-intro">
            <div>
              <h2 id="jrv2-theme-feature-title">Reusable Shopify theme engineering</h2>
              <p>Custom sections, reusable blocks and independent JSON templates let marketing teams update supported content without editing theme code. Complex functionality stays in documented Liquid, CSS and JavaScript.</p>
              <p className="jrv2-lab-tags">Liquid, schema, JSON templates and GSAP</p>
            </div>
            <div className="jrv2-theme-action">
              <Link className="jrv2-lab-cta" href="/theme-engineering">Explore theme lab <ArrowUpRight size={18} aria-hidden="true"/></Link>
              <p className="jrv2-lab-disclaimer">Original reference implementation and interactive simulations, not a live merchant theme.</p>
            </div>
          </div>
          <figure className="jrv2-theme-map">
            <figcaption>How merchant settings become storefront content (conceptual)</figcaption>
            <ul role="list" className="jrv2-theme-map-steps">
              <li><Code2 size={27} aria-hidden="true"/><strong>Section schema</strong><p>Defines editable settings and allowed blocks.</p></li>
              <li><Layers3 size={27} aria-hidden="true"/><strong>JSON templates</strong><p>Compose sections and store their configured settings and blocks.</p></li>
              <li><Workflow size={27} aria-hidden="true"/><strong>Liquid sections and blocks</strong><p>Render content using those settings and Shopify data.</p></li>
            </ul>
          </figure>
        </div>
      </section>

      {/* Public storefront references are separate from the four fictional
          interactive engineering labs. One active desktop/mobile pair at a
          time uses locally hosted 19 Nov 2026 WebPs, with direct live-site
          links when captures are missing or fail. Keep the 11-link index. */}
      <section className="jrv2-section jrv2-websites" id="websites" aria-labelledby="jrv2-websites-title">
        <div className="jrv2-wrap">
          <div className="jrv2-section-head"><div>
            <h2 id="jrv2-websites-title">Websites I’ve built and worked on</h2>
          </div><p>Eleven public storefronts I have helped build, manage or improve. Browse desktop and mobile homepage previews, then explore the live sites.</p></div>
          <StorefrontShowcase stores={storefronts}/>
          <div className="jrv2-websites-list" aria-labelledby="jrv2-websites-index-title">
            <div className="jrv2-websites-index-head">
              <h3 id="jrv2-websites-index-title">All 11 websites</h3>
              <span>Visit the published homepages</span>
            </div>
            {/* Use the native link text as the accessible name; describe the new tab separately. */}
            <div className="jrv2-websites-links">
              {storefronts.map(([name, url], index) =>
                <a key={url} href={url} target="_blank" rel="noopener noreferrer" aria-description="Opens in a new tab">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{name}</strong>
                  <ArrowUpRight size={16} aria-hidden="true"/>
                </a>)}
            </div>
          </div>
          <div className="jrv2-websites-after">
            <p>These are self-reported contributions, not client endorsements or claims of exclusive authorship. Homepage previews were captured on 19 November 2026 and may show promotions or overlays. The gallery uses locally hosted captures only, with direct live-site links when a preview is unavailable; current homepages may look different.</p>
            <Link href="/experience#storefronts">Storefront case studies <ArrowUpRight size={16} aria-hidden="true"/></Link>
          </div>
        </div>
      </section>

      {/* Keep all eleven published homepage previews above the new engineering
          flagship. The published engineering project is a separate addition, not a
          replacement for the earlier CartonCloud case study or selected work. */}
      <FeaturedSystemsLab />

      <section className="jrv2-section jrv2-services" id="services" aria-labelledby="jrv2-services-title">
        <div className="jrv2-wrap">
          <div className="jrv2-section-head"><div><h2 id="jrv2-services-title">Shopify and ecommerce expertise</h2></div><p>Hire for a defined challenge or a broader commerce engineering role. Each area is backed by technical work you can examine.</p></div>
          {/* Open summaries use headings and native links instead of numbered
              service badges, repeated icons and fixed-height hover cards. */}
          <div className="jrv2-services-grid">{services.map(s=><article key={s.href} className="jrv2-service"><h3>{s.title}</h3><p>{s.summary}</p><Link href={s.href}>{s.link} <ArrowUpRight size={17} aria-hidden="true" /></Link></article>)}</div>
          <div className="jrv2-service-bridge"><span>Need help deciding where to start?</span><a href="#contact">Share your challenge <ArrowRight size={17} aria-hidden="true"/></a></div>
        </div>
      </section>

      <section className="jrv2-section jrv2-approach" id="approach" aria-labelledby="jrv2-approach-title">
        <div className="jrv2-wrap">
          <div className="jrv2-section-head"><div><h2 id="jrv2-approach-title">How I approach a project</h2></div><p>Every effective Shopify improvement has a before, a decision, an implementation and an outcome worth checking.</p></div>
          <HomeJourney />
        </div>
      </section>

      <section className="jrv2-section jrv2-principles" id="engineering-quality" aria-labelledby="jrv2-principles-title">
        <div className="jrv2-wrap"><div className="jrv2-section-head"><div><h2 id="jrv2-principles-title">Engineering principles</h2></div><p>Performance, accessibility, privacy and reliability are engineering decisions, not decoration added at the end.</p></div>
          <div className="jrv2-tenets">{tenets.map(item=><article key={item[0]}><span>{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p></article>)}</div>
          <div className="jrv2-evidence-ribbon"><ShieldCheck size={24} aria-hidden="true"/><p>Source-safe case studies, fictional demonstration data, regression checks and honest limitations.</p><Link href="/engineering-standards">Review engineering standards <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
        </div>
      </section>

      <section className="jrv2-section jrv2-audience" id="hiring" aria-labelledby="jrv2-audience-title">
        <div className="jrv2-wrap"><div className="jrv2-audience-header"><h2 id="jrv2-audience-title">Work with me</h2></div>
          <div className="jrv2-audience-grid">
            <article id="client-enquiries"><div className="jrv2-audience-label"><BriefcaseBusiness size={21} aria-hidden="true"/> Ecommerce businesses</div><h3>Have a store challenge?</h3><p>Need theme improvements, a more effective buying journey, custom app work, B2B logic or clearer analytics? Begin with the requirement.</p><a href="#contact">Discuss your project <ArrowUpRight size={18} aria-hidden="true"/></a></article>
            <article><div className="jrv2-audience-label"><Sparkles size={21} aria-hidden="true"/> Employers & recruiters</div><h3>Building your team?</h3><p>Looking for Shopify development, ecommerce management, CRO or integrations expertise? Review the experience and see the technical examples.</p><Link href="/resume">Explore résumé designs <ArrowUpRight size={18} aria-hidden="true"/></Link><Link href="/experience" className="jrv2-audience-secondary">Professional experience <ArrowRight size={16} aria-hidden="true"/></Link></article>
          </div>
        </div>
      </section>

      <section className="jrv2-section jrv2-about" id="about" aria-labelledby="jrv2-about-title">
        <div className="jrv2-wrap jrv2-about-layout"><div><h2 id="jrv2-about-title">Technical depth. Commercial perspective.</h2></div><div><p>I work across the layers of ecommerce that customers see and the systems that keep a business running. That means storefront design, B2B logic, fulfilment automation, analytics diagnostics and ongoing improvement.</p><p>The aim is straightforward: reduce unnecessary complexity, build useful experiences and leave the next person with something they can maintain.</p><Link href="/experience" className="jrv2-text-link">Professional experience <ArrowUpRight size={17} aria-hidden="true"/></Link><div className="jrv2-about-tags" id="skills"><span>Liquid</span><span>TypeScript</span><span>React</span><span>Shopify Flow</span><span>APIs and webhooks</span><span>Analytics</span></div></div></div>
      </section>

      <section className="jrv2-contact-section" id="contact" aria-labelledby="jrv2-contact-title"><div className="jrv2-wrap">
        <div className="jrv2-contact-heading"><h2 id="jrv2-contact-title">Your next move</h2><p>From targeted Shopify improvements to bigger commerce systems, start with a practical conversation.</p></div>
        <LeadComposer />
      </div></section>
    </main>
    <footer className="jrv2-footer"><div className="jrv2-wrap">
      <div className="jrv2-footer-top"><div><a className="jrv2-wordmark" href="#home" aria-label="JRV, back to top"><span>{'{JRV}'}</span></a><p>Commerce engineering for thoughtful Shopify experiences and reliable operations.</p></div><div className="jrv2-footer-links"><div><strong>Explore</strong><Link href="/theme-engineering">Theme engineering</Link><Link href="/experience">Experience</Link><Link href="/projects/commerce-integration-engineering">Systems engineering lab</Link><Link href="/editorial-homepage-demo">Storefront demo</Link><Link href="/data-extraction-automation">Data engineering</Link><Link href="/shopify-flow">Shopify Flow</Link></div><div><strong>Connect</strong><a href="mailto:hello@jrvallite.com" data-jrv-track="email" data-jrv-intent="general" data-jrv-source="footer">Email</a><Link href="/resume">Résumé designs</Link><a href="https://www.linkedin.com/in/bonvallite/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://g.dev/bonvallite" target="_blank" rel="noopener noreferrer">Google Developer</a><a href="https://en.wikipedia.org/wiki/Special:Contributions/Bonvallite" target="_blank" rel="noopener noreferrer">Wikipedia contributions</a></div><div><strong>ACCOUNT / LEGAL</strong><Link href="/privacy">Privacy & analytics</Link><Link href="/experience#training">Professional training</Link><a href="https://webmail.jrvallite.com/" target="_blank" rel="noopener noreferrer nofollow">Webmail login</a></div></div></div>
      <div className="jrv2-footer-bottom"><span>© {new Date().getFullYear()} JRV Shopify commerce engineering</span><span>No client data in the demos</span><a href="#home">Back to top</a></div>
    </div></footer>
  </div>;
}
