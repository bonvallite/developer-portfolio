import Link from 'next/link';
import CampaignMotion from './CampaignMotion';

// 11 December 2026: one server-rendered source for the full homepage section
// and the dedicated case study. Keep all historical evidence and diagrams
// together; only heading levels and cross-route navigation vary by context.
// The outer homepage section or standalone article owns the stable anchor.
// The approved visual concept uses original illustrative artwork and device
// drawings, never a merchant screenshot or actual product photograph.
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

const campaignChapters = [
  {id:'campaign-strategy', label:'Launch strategy'},
  {id:'campaign-templates', label:'Curated templates'},
  {id:'campaign-acquisition', label:'Acquisition and pricing'},
  {id:'campaign-results', label:'Commercial results'},
  {id:'campaign-methodology', label:'Evidence and methodology'},
] as const;

export default function CampaignCaseStudy({ standalone = false }: { standalone?: boolean }) {
  // Maintain one H1 on the dedicated page and a valid subordinate outline
  // inside the homepage. The shared copy and all six motion groups are identical.
  // Keep the compact header separate from the numbered semantic chapters.
  const StoryTitle = standalone ? 'h1' : 'h2';
  const ChapterTitle = standalone ? 'h2' : 'h3';
  const DetailTitle = standalone ? 'h3' : 'h4';

  return (
    <CampaignMotion>
          <header className="jrv2-lab-layout jrv2-campaign-intro">
            <div className="jrv2-lab-copy">
              <span className="jrv2-campaign-kicker">November 2026 / Ecommerce strategy and engineering</span>
              <StoryTitle id="jrv2-campaign-title">Black Friday: one range, a record month</StoryTitle>
              <p>Our team focused November 2026 on one premium beef range rather than a storewide sale. I supported Shopify campaign execution, collection merchandising and performance review.</p>
              <div className="jrv2-campaign-actions">
                {standalone ? <a className="jrv2-campaign-primary" href="#campaign-results">Explore the results</a> : <Link className="jrv2-campaign-primary" href="/projects/black-friday-case-study">Read the full case study</Link>}
                <Link className="jrv2-campaign-link" href="/ecommerce-management">Ecommerce management</Link>
              </div>
            </div>
            {/* Crop of the owner-approved generated design concept, not a
                merchant asset. Native dimensions reserve space; the homepage
                loads it lazily because this section follows the projects. */}
            <div className="jrv2-campaign-art">
              <img src="/portfolio/campaign-hero-concept.webp" width={288} height={139} alt="" loading={standalone ? 'eager' : 'lazy'} decoding="async" />
              <span>Illustrative campaign artwork</span>
            </div>
          </header>
          <div className="jrv2-campaign-scoreboard">
            <div className="jrv2-campaign-lead">
              <p className="jrv2-campaign-lead-label">Highest recorded sales month</p>
              <p className="jrv2-campaign-result">+227.4%</p>
              <p>November total sales growth versus October 2026.</p>
              <p>3.27 times October sales across the store.</p>
            </div>
          <dl className="jrv2-campaign-kpis" aria-label="November performance comparisons">
            {campaignGrowth.map(metric => <div key={metric.label}>
              <dt>{metric.label}</dt>
              <dd><strong>{metric.value}</strong><span>{metric.note}</span></dd>
            </div>)}
          </dl>
          </div>
          <nav className="jrv2-campaign-chapter-nav" aria-label="Black Friday case study chapters">
            <p>Explore the case study</p>
            <ul role="list">
              {campaignChapters.map((chapter,index) => <li key={chapter.id}><a href={'#' + chapter.id}><span aria-hidden="true">{String(index + 1).padStart(2,'0')}</span>{chapter.label}</a></li>)}
            </ul>
          </nav>
          <section className="jrv2-campaign-chapter" id="campaign-strategy">
            <div className="jrv2-campaign-chapter-head">
              <span className="jrv2-campaign-chapter-number" aria-hidden="true">01</span>
              <div><ChapterTitle>Launch strategy</ChapterTitle>
                <p>A single-range promotion, from early access to Cyber Monday.</p></div>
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
          </section>
          <section className="jrv2-campaign-chapter" id="campaign-templates">
            <div className="jrv2-campaign-chapter-head">
              <span className="jrv2-campaign-chapter-number" aria-hidden="true">02</span>
              <div><ChapterTitle>Curated templates</ChapterTitle>
                <p>A purpose-built collection and a reusable, responsive campaign hero.</p></div>
            </div>
          {/* Curated collection template: independently written description of
              the hero architecture and documented phase configuration only.
              Do not embed private theme assets, Liquid, admin links or offer codes. */}
          <div className="jrv2-campaign-template">
            {/* Original simplified device illustration. It communicates
                responsive composition without reproducing a client design. */}
            <div className="jrv2-campaign-template-overview">
              <div className="jrv2-campaign-device-art">
                <svg viewBox="0 0 360 205" role="img" aria-label="Illustration of a desktop and mobile collection template">
                  <rect className="jrv2-device-shell" x="14" y="14" width="276" height="160" rx="8" />
                  <rect className="jrv2-device-screen" x="22" y="25" width="260" height="137" rx="4" />
                  <path className="jrv2-device-line" d="M23 46H281 M38 35H82 M219 35H268" />
                  <rect className="jrv2-device-hero" x="32" y="55" width="240" height="62" rx="4" />
                  <path className="jrv2-device-detail" d="M43 73H124 M43 84H100 M43 96H79 M165 106L194 74 216 95 230 82 257 106Z" />
                  <rect className="jrv2-device-card" x="32" y="125" width="74" height="25" rx="3" />
                  <rect className="jrv2-device-card" x="115" y="125" width="74" height="25" rx="3" />
                  <rect className="jrv2-device-card" x="198" y="125" width="74" height="25" rx="3" />
                  <path className="jrv2-device-shell" d="M4 174H300L285 184H19Z" />
                  <rect className="jrv2-device-shell" x="265" y="64" width="85" height="137" rx="10" />
                  <rect className="jrv2-device-screen" x="271" y="73" width="73" height="119" rx="5" />
                  <path className="jrv2-device-line" d="M277 85H303 M327 85H338" />
                  <rect className="jrv2-device-hero" x="277" y="95" width="61" height="42" rx="3" />
                  <path className="jrv2-device-detail" d="M282 105H313 M282 114H302 M282 129L295 119 305 128 318 116 333 129Z" />
                  <rect className="jrv2-device-card" x="277" y="145" width="29" height="34" rx="3" />
                  <rect className="jrv2-device-card" x="309" y="145" width="29" height="34" rx="3" />
                </svg>
                <span>Illustrative responsive layouts</span>
              </div>
            <div className="jrv2-campaign-analysis">
              <div>
                <DetailTitle>Curated campaign templates</DetailTitle>
                <p>A dedicated Shopify collection template focused the shopping journey on the selected range. A reusable Liquid hero used merchant-editable artwork and phase blocks, with shared product education across the campaign.</p>
              </div>
              <div>
                <DetailTitle>Responsive hero design</DetailTitle>
                <p>Figma-guided desktop and mobile layouts used responsive image variants, WebP fallback artwork and prioritised hero loading. The configured phase windows changed the headline, subheading and shopping CTA without rebuilding the template.</p>
              </div>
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
          </section>
          <section className="jrv2-campaign-chapter" id="campaign-acquisition">
            <div className="jrv2-campaign-chapter-head">
              <span className="jrv2-campaign-chapter-number" aria-hidden="true">03</span>
              <div><ChapterTitle>Acquisition and pricing</ChapterTitle>
                <p>Optional registration, two shopping paths and coordinated public pricing.</p></div>
            </div>
          {/* Owner-described acquisition and public pricing strategy. The
              subscriber offer is distinct from the rollout audience. Native
              rollouts schedule catalogue status, not deferred price edits.
              These static diagrams do not subscribe users or apply discounts. */}
          <div className="jrv2-campaign-template jrv2-campaign-acquisition">
            <div className="jrv2-campaign-analysis">
              <div>
                <DetailTitle>Subscriber acquisition and early access</DetailTitle>
                <p>Existing email subscribers received an exclusive early-access offer. New visitors could qualify through a full-page sign-up. The premium range created a reason to subscribe before the public promotion.</p>
                <p>Sign-up redirected visitors to the campaign landing page. Dismissing it preserved the homepage route, with a campaign hero and CTA. The sign-up entry point remained part of the public campaign.</p>
              </div>
              <div>
                <DetailTitle>Code-free pricing with Shopify Rollouts</DetailTitle>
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
                  <svg className="jrv2-campaign-connector jrv2-campaign-connector-branch" viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-campaign-connector><path d="M50 0V5H25V16 M50 5H75V16" vectorEffect="non-scaling-stroke" /></svg>
                  <ul className="jrv2-campaign-flow-lanes" role="list">
                    {campaignAccessPaths.map((path,index) => <li key={path.label}>
                      <span className="jrv2-campaign-node" aria-hidden="true" data-campaign-node>{index === 0 ? 'A' : 'B'}</span>
                      <div><span className="jrv2-campaign-date">{path.label}</span><strong>{path.title}</strong><p>{path.detail}</p></div>
                    </li>)}
                  </ul>
                  <svg className="jrv2-campaign-connector jrv2-campaign-connector-branch" viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-campaign-connector><path d="M25 0V8H75V0 M50 8V16" vectorEffect="non-scaling-stroke" /></svg>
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
                  <svg className="jrv2-campaign-connector jrv2-campaign-connector-branch" viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-campaign-connector><path d="M16.7 0V8H83.3V0 M50 0V16" vectorEffect="non-scaling-stroke" /></svg>
                  <p className="jrv2-campaign-flow-terminal">Scheduled Shopify Rollout</p>
                  <svg className="jrv2-campaign-connector jrv2-campaign-connector-down" viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-campaign-connector><path d="M50 0V16" vectorEffect="non-scaling-stroke" /></svg>
                  <p className="jrv2-campaign-flow-terminal is-outcome">Code-free public campaign pricing</p>
                  <p className="jrv2-campaign-chart-note">Prepared catalogue status and theme changes are coordinated; email-subscriber eligibility is a separate mechanism.</p>
                </div>
              </figure>
            </div>
          </div>
          </section>
          <section className="jrv2-campaign-chapter" id="campaign-results">
            <div className="jrv2-campaign-chapter-head">
              <span className="jrv2-campaign-chapter-number" aria-hidden="true">04</span>
              <div><ChapterTitle>Commercial results</ChapterTitle>
                <p>Compare store-wide sales, contribution, traffic, conversion and basket value.</p></div>
            </div>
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
            <div><DetailTitle>Traffic and conversion</DetailTitle><p>Sessions grew 12.3% month on month, while online store conversion improved from 0.49% to 1.21%. The 16 to 30 November window converted at 1.47%.</p></div>
            <div><DetailTitle>Range focus and basket value</DetailTitle><p>Nine of the ten highest-net-sales products came from the selected range. Its top three cuts generated 42.8% of net sales. Average order value rose 29.4% on the comparable Shopify reporting basis.</p></div>
          </div>
          </section>
          <section className="jrv2-campaign-chapter" id="campaign-methodology">
            <div className="jrv2-campaign-chapter-head">
              <span className="jrv2-campaign-chapter-number" aria-hidden="true">05</span>
              <div><ChapterTitle>Evidence and methodology</ChapterTitle>
                <p>Reporting definitions and the limits of the outcome claims.</p></div>
            </div>
          <p className="jrv2-campaign-note">Store-wide result, not campaign-attributed revenue. Source: anonymised November 2026 performance reporting and Shopify Analytics, Australia/Brisbane. Monthly growth comparisons use comparable Shopify total-sales, all-orders and average-order-value reporting; conversion is session-based. Client identity, absolute financial amounts and underlying report are withheld.</p>
          </section>
          <div className="jrv2-campaign-actions jrv2-campaign-end">
            {standalone ? <Link className="jrv2-campaign-link" href="/#black-friday-case-study">Back to homepage case study</Link> : <Link className="jrv2-campaign-primary" href="/projects/black-friday-case-study">Explore the full case study</Link>}
            <Link className="jrv2-campaign-link" href="/ecommerce-management">Management services</Link>
          </div>
    </CampaignMotion>
  );
}
