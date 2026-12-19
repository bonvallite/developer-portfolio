import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight, ArrowUpRight, Code2, Compass, Layers3,
  MoveUpRight, Search, ShieldCheck, ShoppingBag, Workflow,
} from 'lucide-react';
import HomeJourney from './components/HomeJourney';
import StoryMotion from './components/StoryMotion';
import CommerceWorkbench from './components/CommerceWorkbench';
import StorefrontShowcase from './experience/StorefrontShowcase';
import FeaturedSystemsLab from './components/FeaturedSystemsLab';
import { storefronts } from './data/storefronts';
import ProjectEnquiryForm from './components/ProjectEnquiryForm';
import BookCall from './components/BookCall';
import { getProjectContact } from '../lib/project-contact';
import GsapHeroMotion from './components/GsapHeroMotion';
import CampaignCaseStudy, { novemberSalesGrowth } from './components/CampaignCaseStudy';
import HomeClientReviews from './components/HomeClientReviews';
import ChristmasSalesStory from './components/ChristmasSalesStory';
import PortfolioIdentity from './components/PortfolioIdentity';
import HeroContactLinks from './components/HeroContactLinks';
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
// The hero leads with Shopify projects and evidence. Experience is available
// through the main navigation and owns the hiring and résumé paths.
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
// 11 Dec 2026: share the complete anonymised campaign story with its own
// dedicated project route. Keep the homepage anchor and all existing projects.
// No absolute revenue, merchant identity, private report, source or tracking.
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

// Keep the full merchant-facing scope under the four existing service routes.
const services = [
  {
    title: 'Shopify development', href: '/shopify-developer', link: 'Explore development',
    offerings: [
      ['Store planning and audits', 'Review the store, apps, data and workflows. Prioritise issues, define the scope and plan the launch.'],
      ['Store builds and redesigns', 'Set up Shopify storefronts, implement Figma designs, customise premium themes and build responsive homepages, product pages, collections, landing pages, navigation and carts.'],
      ['Custom theme development', 'Build reusable Liquid sections, blocks and templates. Use theme settings, metafields and metaobjects so your team can update content in Shopify.'],
      ['Testing, launch and ongoing support', 'Test changes in unpublished themes, validate desktop and mobile journeys, checkout and tracking, then prepare release notes, rollback plans and handover guides.'],
    ],
  },
  {
    title: 'Ecommerce management', href: '/ecommerce-management', link: 'Explore management',
    offerings: [
      ['Catalogue and merchandising', 'Migrate catalogues, organise products and variants, improve product data and imagery, and set up collections, merchandising rules and bundles.'],
      ['Day-to-day store operations', 'Maintain content, pricing, promotions, sales channels and apps. Coordinate campaigns, troubleshoot issues and prioritise improvements from store data.'],
      ['Promotions and campaign launches', 'Build campaign landing pages, schedule homepage changes, coordinate catalogue pricing and set up early access, discounts, spend-and-save offers and gifts with purchase.'],
      ['Shopify Markets and international selling', 'Configure market-specific catalogues, currencies, pricing and localised content. Verify the storefront and checkout in each market.'],
      ['B2B and wholesale', 'Configure wholesale catalogues, buyer eligibility, tiered pricing, volume and weight thresholds, purchasing rules and Shopify Flow notifications.'],
      ['Email and customer communications', 'Support Klaviyo campaigns, subscriber sign-up and early access, email performance reporting, and order or shipment notifications.'],
    ],
  },
  {
    title: 'Conversion optimisation', href: '/shopify-cro', link: 'Explore CRO',
    offerings: [
      ['Conversion and usability audits', 'Review the buying journey from product discovery to checkout using Shopify Analytics, GA4, Microsoft Clarity and Hotjar. Prioritise fixes and define how to measure their impact.'],
      ['Analytics, tracking and reporting', 'Set up or troubleshoot GA4 events and Google Tag Manager. Reconcile Shopify and GA4 totals, check attribution and consent behaviour, and automate reporting exports with Python or JavaScript.'],
      ['Technical SEO, accessibility and speed', 'Review metadata, indexing, navigation and internal links. Diagnose slow pages, script conflicts, layout shifts and mobile accessibility issues.'],
    ],
  },
  {
    title: 'Custom apps & integrations', href: '/shopify-app-development', link: 'Explore integrations',
    offerings: [
      ['Custom apps and API integrations', 'Build Shopify apps and integrations with REST, GraphQL, OAuth, webhooks and Cloudflare Workers. Connect ERP and inventory tools such as Zoho Books.'],
      ['Shopify Flow and operations automation', 'Automate order and customer tagging, eligibility checks, post-checkout rewards, alerts, scheduled reporting and other back-office tasks.'],
      ['Subscriptions, shipping and delivery', 'Support Recharge and Zapiet setups. Review delivery zones, checkout rates, recurring orders, mixed carts, delivery estimates and shipping eligibility.'],
      ['Fulfilment and order tracking', 'Connect Shopify with warehouse, carrier and inventory systems. Automate order handoffs, tracking updates and shipment notifications, with handling for failed or duplicate events.'],
    ],
  },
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
    id: '03', tag: 'Serverless integration', title: 'Shopify and Carrier System integration',
    intro: 'Order estimates, warehouse events and tracking updates.',
    challenge: 'Systems need to exchange updates reliably, without duplicate events or brittle manual steps.',
    response: 'A documented architecture for authentication, webhook processing and recoverable synchronisation.',
    href: '/carrier-system-integration', link: 'Explore the integration',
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
  const { booking, delivery, preview } = getProjectContact();
  return <div className="jrv2-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
    <a href="#jrv2-intro" className="jrv2-skip">Skip to main content</a>
    <div className="jrv2-topline"><div className="jrv2-wrap"><span>JRV commerce engineering</span><span>Shopify, systems and experience</span></div></div>
    <header className="jrv2-header">
      <div className="jrv2-wrap jrv2-header-inner">
        <a href="#home" className="jrv2-wordmark" aria-label="{JRV} Shopify Commerce Engineering, back to top"><span>{'{JRV}'}</span><small>Shopify commerce engineering</small></a>
        <nav aria-label="Primary navigation" className="jrv2-main-nav">
          <a href="#work">Projects</a><a href="#websites">Websites</a><a href="#systems-lab">Systems</a><a href="#services">Expertise</a><a href="#approach">Approach</a>
          <Link href="/theme-engineering">Theme engineering</Link><Link href="/experience">Experience</Link>
        </nav>
        <BookCall href={booking} className="jrv2-header-cta jrv-booking" />
        <details className="jrv2-mobile-menu"><summary>Menu <span aria-hidden="true">☰</span></summary><nav aria-label="Mobile navigation"><a href="#work">Projects</a><a href="#websites">Websites</a><a href="#systems-lab">Systems</a><a href="#services">Expertise</a><a href="#approach">Approach</a><Link href="/theme-engineering">Theme engineering</Link><Link href="/experience">Experience</Link><a href="#contact">Get in touch</a></nav></details>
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
            <div id="jrv2-intro" tabIndex={-1} className="jrv2-eyebrow"><span data-hero-phrase>9 years of Shopify and ecommerce experience</span></div>
            <h1 id="jrv2-title">
              <span data-hero-phrase>I build Shopify stores.</span>{' '}
              <span data-hero-phrase className="jrv2-hero-emphasis">And the systems behind them.</span>
            </h1>
            <p className="jrv2-hero-lead">Shopify development and ecommerce management, spanning Liquid storefronts, B2B, custom apps and fulfilment automation.</p>
            <div className="jrv2-hero-actions"><a className="jrv2-cta jrv2-cta-primary" href="#contact">Discuss a Shopify project <ArrowUpRight size={17} aria-hidden="true"/></a><a className="jrv2-cta jrv2-cta-ghost" href="#work">Explore my work <ArrowRight size={17} aria-hidden="true"/></a></div>
            <PortfolioIdentity />
            <HeroContactLinks />
          </GsapHeroMotion>
          <div className="jrv2-hero-showcase" id="studio" aria-label="Explore four interactive portfolio project previews">
            <CommerceWorkbench />
            <span className="jrv2-hero-orbit jrv2-hero-orbit-one" aria-hidden="true"/><span className="jrv2-hero-orbit jrv2-hero-orbit-two" aria-hidden="true"/>
          </div>
        </div>
      </section>

      <div className="jrv2-capability-strip" aria-label="Core skills and technologies"><div className="jrv2-wrap"><span>Shopify & Liquid</span><span>JavaScript</span><span>API engineering</span><span>B2B commerce</span><span>Technical SEO</span><span>Conversion optimisation</span></div></div>

      {/* Round only the homepage headline. Keep the store-wide comparison and the link to full evidence alongside it. */}
      <section className="jrv2-campaign-proof" id="black-friday-result" aria-labelledby="jrv2-campaign-proof-title">
        <div className="jrv2-wrap jrv2-campaign-proof-inner">
          <div>
            <h2 id="jrv2-campaign-proof-title"><span>+{Math.round(Number.parseFloat(novemberSalesGrowth))}%</span> sales in November</h2>
            <p>Store-wide Shopify sales, November 2026 vs October 2026.</p>
          </div>
          <div>
            <p>For Black Friday, we focused on one premium range and launched a curated Shopify collection with campaign pricing applied automatically.</p>
            <Link href="/projects/black-friday-case-study" className="jrv2-campaign-proof-link">Read the Black Friday case study <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      {/* 19 Dec 2026: separate, publication-approved Christmas snapshot.
          Keep the Online Store comparisons distinct from November and other channels,
          with relative values only and the team quote linked in Testimonials. */}
      <ChristmasSalesStory />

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


      {/* 11 Dec: retain the complete commercial showcase at its original anchor.
          The dedicated case study uses this same server-rendered source, with
          all six figures, methodology and correct contextual heading levels. */}
      <section className="jrv2-section jrv2-campaign" id="black-friday-case-study" aria-labelledby="jrv2-campaign-title">
        <CampaignCaseStudy />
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
          <StoryMotion story="storefront" replayLabel="Replay storefront customer journey">
            <figure className="jrv2-lab-journey">
              <figcaption>Example customer journey</figcaption>
              <ol className="jrv2-lab-journey-steps">
                <li><span className="jrv2-home-story-cue" data-home-story-cue aria-hidden="true"/><strong><Compass size={19} className="jrv2-home-story-icon" aria-hidden="true"/>Discover</strong><p>Editorial homepages and campaigns introduce the range.</p></li>
                <li><span className="jrv2-home-story-cue" data-home-story-cue aria-hidden="true"/><strong><Layers3 size={19} className="jrv2-home-story-icon" aria-hidden="true"/>Explore</strong><p>Collection navigation and delivery guidance help customers find suitable products.</p></li>
                <li><span className="jrv2-home-story-cue" data-home-story-cue aria-hidden="true"/><strong><Search size={19} className="jrv2-home-story-icon" aria-hidden="true"/>Evaluate</strong><p>Product education, variants and responsive controls support a decision.</p></li>
                <li><span className="jrv2-home-story-cue" data-home-story-cue aria-hidden="true"/><strong><ShoppingBag size={19} className="jrv2-home-story-icon" aria-hidden="true"/>Purchase</strong><p>The cart leads to Shopify-managed checkout in a real implementation.</p></li>
              </ol>
            </figure>
          </StoryMotion>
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
          <StoryMotion story="theme" replayLabel="Replay theme architecture" simultaneous>
            <figure className="jrv2-theme-map">
              <figcaption>How merchant settings become storefront content (conceptual)</figcaption>
              <ul role="list" className="jrv2-theme-map-steps">
                <li><span className="jrv2-home-story-cue" data-home-story-cue aria-hidden="true"/><Code2 size={27} aria-hidden="true"/><strong>Section schema</strong><p>Defines editable settings and allowed blocks.</p></li>
                <li><span className="jrv2-home-story-cue" data-home-story-cue aria-hidden="true"/><Layers3 size={27} aria-hidden="true"/><strong>JSON templates</strong><p>Compose sections and store their configured settings and blocks.</p></li>
                <li><span className="jrv2-home-story-cue" data-home-story-cue aria-hidden="true"/><Workflow size={27} aria-hidden="true"/><strong>Liquid sections and blocks</strong><p>Render content using those settings and Shopify data.</p></li>
              </ul>
            </figure>
          </StoryMotion>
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
          </div><p>{storefronts.length} public storefronts I have helped build, manage or improve. Browse desktop and mobile homepage previews, then explore the live sites.</p></div>
          <StorefrontShowcase stores={storefronts}/>
          <div className="jrv2-websites-list" aria-labelledby="jrv2-websites-index-title">
            <div className="jrv2-websites-index-head">
              <h3 id="jrv2-websites-index-title">All {storefronts.length} websites</h3>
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
          replacement for the earlier carrier system case study or selected work. */}
      <FeaturedSystemsLab />

      <section className="jrv2-section jrv2-services" id="services" aria-labelledby="jrv2-services-title">
        <div className="jrv2-wrap">
          <div className="jrv2-section-head"><div><h2 id="jrv2-services-title">Shopify and ecommerce expertise</h2></div><p>Plan, build, launch, run or improve your Shopify store. Choose the services your project needs.</p></div>
          <div className="jrv2-services-grid">
            {services.map(service => (
              <article key={service.href} className="jrv2-service">
                <h3>{service.title}</h3>
                <ul>
                  {service.offerings.map(([name, description]) => (
                    <li key={name}><strong>{name}</strong><p>{description}</p></li>
                  ))}
                </ul>
                <Link href={service.href}>{service.link} <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </article>
            ))}
          </div>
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

      <HomeClientReviews />

      <section className="jrv2-section jrv2-about" id="about" aria-labelledby="jrv2-about-title">
        <div className="jrv2-wrap jrv2-about-layout"><div><h2 id="jrv2-about-title">Technical depth. Commercial perspective.</h2></div><div><p>I work across the layers of ecommerce that customers see and the systems that keep a business running. That means storefront design, B2B logic, fulfilment automation, analytics diagnostics and ongoing improvement.</p><p>The aim is straightforward: reduce unnecessary complexity, build useful experiences and leave the next person with something they can maintain.</p><Link href="/experience" className="jrv2-text-link">Professional experience <ArrowUpRight size={17} aria-hidden="true"/></Link><div className="jrv2-about-tags" id="skills"><span>Liquid</span><span>TypeScript</span><span>React</span><span>Shopify Flow</span><span>APIs and webhooks</span><span>Analytics</span></div></div></div>
      </section>

      <section className="jrv2-contact-section" id="contact" aria-labelledby="jrv2-contact-title"><div className="jrv2-wrap">
        {/* Keep engagement options beside the existing merchant enquiry form. */}
        <div className="jrv2-contact-heading">
          <h2 id="jrv2-contact-title">Pricing and enquiries</h2>
          <p>I work with Shopify businesses on one-off gigs, scoped projects, and ongoing part-time or full-time engagements. All rates and terms are negotiable based on the scope of work, the services you need and the level of support.</p>
        </div>
        <ProjectEnquiryForm source="homepage" accessKey={delivery} preview={preview} />
      </div></section>
    </main>
    <footer className="jrv2-footer"><div className="jrv2-wrap">
      <div className="jrv2-footer-top"><div><a className="jrv2-wordmark" href="#home" aria-label="JRV, back to top"><span>{'{JRV}'}</span></a><p>Commerce engineering for thoughtful Shopify experiences and reliable operations.</p></div><div className="jrv2-footer-links"><div><strong>Explore</strong><Link href="/theme-engineering">Theme engineering</Link><Link href="/experience">Experience</Link><Link href="/projects/commerce-integration-engineering">Systems engineering lab</Link><Link href="/editorial-homepage-demo">Storefront demo</Link><Link href="/data-extraction-automation">Data engineering</Link><Link href="/shopify-flow">Shopify Flow</Link></div><div><strong>Connect</strong><a href="mailto:hello@jrvallite.com" data-jrv-track="email" data-jrv-intent="general" data-jrv-source="footer">Email</a><a href="https://www.linkedin.com/in/bonvallite/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://g.dev/bonvallite" target="_blank" rel="noopener noreferrer">Google Developer</a><a href="https://en.wikipedia.org/wiki/Special:Contributions/Bonvallite" target="_blank" rel="noopener noreferrer">Wikipedia contributions</a></div><div><strong>ACCOUNT / LEGAL</strong><Link href="/privacy">Privacy & analytics</Link><a href="https://webmail.jrvallite.com/" target="_blank" rel="noopener noreferrer nofollow">Webmail login</a></div></div></div>
      <div className="jrv2-footer-bottom"><span>© {new Date().getFullYear()} JRV Shopify commerce engineering</span><span>No client data in the demos</span><a href="#home">Back to top</a></div>
    </div></footer>
  </div>;
}
