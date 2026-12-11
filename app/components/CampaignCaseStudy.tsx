import Link from 'next/link';
import CampaignMotion from './CampaignMotion';
import { CampaignBar, CampaignCalendar, CampaignDoughnut, CampaignHeroWireframe, CampaignMetric, CampaignReplay } from './CampaignVisuals';
import { CampaignTemplatePreview, CampaignRolloutPreview } from './CampaignExamples';

// 11 December 2026: one server-rendered source for the full homepage section
// and the dedicated case study. Keep all historical evidence and diagrams
// together; only heading levels and cross-route navigation vary by context.
// The outer homepage section or standalone article owns the stable anchor.
// The approved visual concept uses original illustrative artwork and device
// drawings, never a merchant screenshot or actual product photograph.
// 11 Dec audit: prioritise the lead result in the intro and keep measured
// results separate from historical implementation and acquisition hypotheses.
// 11 Dec release review: keep the hero focused on the result and actions;
// preserve the detailed role narrative and report methodology in the chapters.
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
  {date:'16 November', title:'Launch the range', detail:'Coordinated theme and catalogue activation, with no promo code required.'},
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

// Disjoint windows of total sales, derived from the November report (p. 2).
// The middle share excludes the four-day weekend; never imply attribution.
const campaignPeriods = [
  {label:'Before public launch', date:'1 to 15 November', value:35.5, tone:'before'},
  {label:'Main campaign', date:'16 to 26 November', value:41.8, tone:'main'},
  {label:'Black Friday to Cyber Monday', date:'27 to 30 November', value:22.7, tone:'weekend'},
] as const;

// Month-on-month comparisons, not an additive causal decomposition. Reuse
// existing KPI values where possible and keep their original reporting bases.
const campaignFactors = [
  {label:'Sessions', value:12.3},
  {label:'Conversion', value:Number.parseFloat(campaignGrowth[2].value)},
  {label:'Orders', value:Number.parseFloat(campaignGrowth[4].value)},
  {label:'Average order value', value:Number.parseFloat(campaignGrowth[3].value)},
  {label:'Total sales', value:227.4},
] as const;

// Separate denominators from the November report (pp. 2, 3 and 5).
// Do not infer subscriber counts, profitability or a threshold's causal lift.
const campaignEmailRates = [
  {label:'Open rate', value:34.1, note:'Unique opens per delivered message, weighted across sends'},
  {label:'Click rate', value:1.4, note:'Unique clicks per delivered message, weighted across sends'},
] as const;
const campaignContext = [
  {label:'Returning customers', value:38.0, note:'Share of November total sales'},
  {label:'Free-shipping threshold', value:82.8, note:'Share of paid, non-cancelled orders in the basket analysis, after discounts and before shipping'},
  {label:'Online Store', value:93.5, note:'Share of November total sales by sales channel'},
  {label:'Contribution to the year', value:25.5, note:'Share of trailing 12-month total sales'},
] as const;

// Verified Shopify daily total sales, 1 to 30 November, Brisbane time.
// Each day's value is rounded to the nearest integer with the month's
// highest day (30 November) = 100. The source financial amounts stay private.
const campaignDailyIndex = [94,50,10,12,16,19,21,0,69,35,47,13,20,17,58,62,28,42,39,46,29,39,89,52,65,74,68,45,93,100] as const;

// Klaviyo November form values: aggregate submissions divided by aggregate
// views for the two desktop/mobile forms in each stage. These are event
// rates, not deduplicated subscribers. Counts, form IDs and audience data
// are not published. Rates are rounded to one decimal for presentation.
const campaignFormRates = [
  {label:'Early access',value:5.3},
  {label:'Public campaign',value:4.7},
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
  // inside the homepage. Both placements share the same motion groups.
  // Keep the compact header separate from the numbered semantic chapters.
  const StoryTitle = standalone ? 'h1' : 'h2';
  const ChapterTitle = standalone ? 'h2' : 'h3';
  const DetailTitle = standalone ? 'h3' : 'h4';

  return (
    <CampaignMotion>
          {/* Keep the reading and focus order headline, result, actions,
              artwork, then scoreboard. Detailed role copy lives in strategy;
              no hidden or motion-dependent primary evidence. */}
          <header className="jrv2-lab-layout jrv2-campaign-intro">
            <div className="jrv2-lab-copy jrv2-campaign-heading">
              <span className="jrv2-campaign-kicker">November 2026 / Ecommerce strategy and engineering</span>
              <StoryTitle id="jrv2-campaign-title">Black Friday: one range, a record month</StoryTitle>
            </div>
            <dl className="jrv2-campaign-lead" data-campaign-motion-group="lead">
              <dt className="jrv2-campaign-lead-label">Highest recorded sales month</dt>
              <dd>
                <strong className="jrv2-campaign-result"><CampaignMetric value="+227.4%" ember /></strong>
                <span>November total sales growth versus October 2026.</span>
                <CampaignReplay label="Replay headline sales growth" />
              </dd>
            </dl>
            <div className="jrv2-lab-copy jrv2-campaign-summary">
              <div className="jrv2-campaign-actions">
                {standalone ? <a className="jrv2-campaign-primary" href="#campaign-results">Explore the results</a> : <Link className="jrv2-campaign-primary" href="/projects/black-friday-case-study">View case study</Link>}
                <Link className="jrv2-campaign-link" href="/ecommerce-management">Ecommerce management</Link>
              </div>
            </div>
            {/* Owner-approved generated concept crop, not merchant artwork.
                Native dimensions reserve space; the homepage loads it lazily. */}
            <div className="jrv2-campaign-art">
              <img src="/portfolio/campaign-hero-concept.webp" width={288} height={139} alt="" loading={standalone ? 'eager' : 'lazy'} decoding="async" />
              <span>Illustrative campaign artwork</span>
            </div>
          </header>
          <div className="jrv2-campaign-scoreboard" data-campaign-motion-group="scoreboard">
          <CampaignReplay label="Replay November performance comparisons" />
          <dl className="jrv2-campaign-kpis" aria-label="November performance comparisons">
            {campaignGrowth.map(metric => <div key={metric.label}>
              <dt>{metric.label}</dt>
              <dd><strong><CampaignMetric value={metric.value} /></strong>
                <span>{metric.label === 'Conversion rate growth' ? <><CampaignMetric value="0.49%" /> to <CampaignMetric value="1.21%" ember /></> : metric.note}</span></dd>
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
          <div className="jrv2-campaign-strategy-context" data-campaign-motion-group="strategy-result">
            <p>Our team focused November 2026 on one premium beef range rather than a storewide sale. I supported Shopify campaign execution, collection merchandising and performance review.</p>
            <p><CampaignMetric value="3.27" ember /> times October sales across the store.</p>
            <CampaignReplay label="Replay October sales comparison" />
          </div>
          <figure className="jrv2-campaign-strategy" data-campaign-motion-group="journey">
            <figcaption className="jrv2-campaign-figure-head">How we launched</figcaption>
            <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label="Replay campaign journey">Replay</button>
            <CampaignCalendar />
            <ol className="jrv2-campaign-steps" role="list">
              {campaignStages.map((stage, index) => <li key={stage.title}>
                <span className="jrv2-campaign-node" aria-hidden="true" data-campaign-node>{index + 1}</span>
                <div><span className="jrv2-campaign-date">{stage.date}</span><strong>{stage.title}</strong><p>{stage.detail}</p></div>
              </li>)}
            </ol>
          </figure>
          <div className="jrv2-campaign-analysis">
            <div><DetailTitle>Commercial challenge</DetailTitle><p>Focus attention on one premium range rather than use a storewide sale. The campaign combined product education, subscriber early access and a dedicated buying journey.</p></div>
            <div><DetailTitle>My contribution</DetailTitle><p>I supported the Shopify storefront execution, curated collection merchandising and commercial performance review described in this case study. The campaign and recorded outcome were a team effort.</p></div>
          </div>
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
              <p className="jrv2-campaign-flow-terminal jrv2-campaign-phase-selector" data-campaign-step>Brisbane date selects the hero state</p>
              <ol className="jrv2-campaign-steps jrv2-campaign-phase-states" role="list">
                {campaignHeroPhases.map(phase => <li key={phase.title}>
                  <div><span className="jrv2-campaign-date">{phase.date}</span><strong>{phase.title}</strong><p>{phase.detail}</p></div>
                  <CampaignHeroWireframe />
                </li>)}
              </ol>
              <p className="jrv2-campaign-flow-terminal is-outcome jrv2-campaign-phase-output" data-campaign-step>One responsive hero serves the selected headline, subheading and CTA</p>
            </figure>
            <CampaignTemplatePreview phases={campaignHeroPhases} />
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
            {/* Give each explanation its own diagram and reading sequence.
                Preserve both earlier paragraphs and both shopping paths. */}
            <div className="jrv2-campaign-architecture-row">
              <div className="jrv2-campaign-analysis jrv2-campaign-architecture-copy">
              <div>
                <DetailTitle>Subscriber acquisition and early access</DetailTitle>
                <p>Existing email subscribers received an exclusive early-access offer. New visitors could qualify through a full-page sign-up. The premium range created a reason to subscribe before the public promotion.</p>
                <p>Sign-up redirected visitors to the campaign landing page. Dismissing it preserved the homepage route, with a campaign hero and CTA. The sign-up entry point remained part of the public campaign.</p>
              </div>
              </div>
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
            </div>
            <div className="jrv2-campaign-architecture-row">
              <div className="jrv2-campaign-analysis jrv2-campaign-architecture-copy">
              <div>
                <DetailTitle>Code-free pricing with Shopify Rollouts</DetailTitle>
                <p>For the public launch, we coordinated the campaign theme and a prepared promotional catalogue through Shopify Markets and Rollouts. The selected range displayed campaign pricing without requiring customers to enter a promo code.</p>
                <p>Catalogue activation and the storefront launch were coordinated. This was designed to simplify purchasing while retaining the optional email sign-up route.</p>
              </div>
              </div>
              <figure className="jrv2-campaign-strategy jrv2-campaign-architecture" data-campaign-motion-group="rollout">
                <figcaption className="jrv2-campaign-figure-head">Coordinated pricing rollout</figcaption>
                <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label="Replay pricing rollout">Replay</button>
                <div className="jrv2-campaign-flow">
                  <ol className="jrv2-campaign-release" role="list" aria-label="Campaign release timeframe">
                    <li data-campaign-step><span>Before 16 November</span><strong>Prepare theme and catalogue</strong></li>
                    <li data-campaign-step><span>16 November</span><strong>Public launch</strong></li>
                    <li data-campaign-step><span>16 to 30 November</span><strong>Public campaign window</strong></li>
                  </ol>
                  <ul className="jrv2-campaign-rollout-inputs" role="list">
                    {campaignRolloutInputs.map((input,index) => <li key={input.label}>
                      <span className="jrv2-campaign-node" aria-hidden="true" data-campaign-node>{index + 1}</span>
                      <div><strong>{input.label}</strong><p>{input.detail}</p></div>
                    </li>)}
                  </ul>
                  <svg className="jrv2-campaign-connector jrv2-campaign-connector-branch" viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-campaign-connector><path d="M16.7 0V8H83.3V0 M50 0V16" vectorEffect="non-scaling-stroke" /></svg>
                  <p className="jrv2-campaign-flow-terminal" data-campaign-step>Scheduled Shopify Rollout</p>
                  <svg className="jrv2-campaign-connector jrv2-campaign-connector-down" viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-campaign-connector><path d="M50 0V16" vectorEffect="non-scaling-stroke" /></svg>
                  <p className="jrv2-campaign-flow-terminal is-outcome" data-campaign-step>Code-free public campaign pricing</p>
                  <p className="jrv2-campaign-chart-note">Prepared catalogue status and theme changes are coordinated; email-subscriber eligibility is a separate mechanism.</p>
                </div>
              </figure>
            </div>
            <CampaignRolloutPreview inputs={campaignRolloutInputs} />
            <div className="jrv2-campaign-acquisition-evidence">
              <figure className="jrv2-campaign-chart" data-campaign-motion-group="form-rates">
                <figcaption className="jrv2-campaign-figure-head">Campaign sign-up form performance</figcaption>
                <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label="Replay form performance">Replay</button>
                <p className="jrv2-campaign-chart-note">Klaviyo form submissions divided by form views, across desktop and mobile campaign forms. Chart scale: 0 to 10%.</p>
                <ul className="jrv2-campaign-bars" role="list">
                  {campaignFormRates.map(item => <li key={item.label}>
                    <div><span>{item.label}</span><strong><CampaignMetric value={item.value.toFixed(1) + '%'} /></strong></div>
                    <CampaignBar value={item.value} max={10} />
                  </li>)}
                </ul>
                <p className="jrv2-campaign-evidence-note">Combined submission rate: <CampaignMetric value="4.8%" ember />. Repeat views and submissions are possible; this is not a unique-subscriber count.</p>
              </figure>
              <div className="jrv2-campaign-email-evidence" data-campaign-motion-group="email">
                <div className="jrv2-campaign-metric-heading">
                  <DetailTitle>Email campaign evidence</DetailTitle>
                  <CampaignReplay label="Replay email campaign evidence" />
                </div>
                <p>Matching campaign emails included early access, non-opener retargeting, product education, launch announcements and final-day reminders. The reviewed sends averaged the following delivery-weighted rates.</p>
                <dl className="jrv2-campaign-context-metrics">
                  {campaignEmailRates.map(item => <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd><strong><CampaignMetric value={item.value.toFixed(1) + '%'} /></strong><CampaignBar value={item.value} /><span>{item.note}</span></dd>
                  </div>)}
                </dl>
                <p>These measures describe engagement, not incremental sales or distinct people reached across the campaign.</p>
              </div>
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
              <p className="jrv2-campaign-chart-note">October 2026 = 100. Selected comparison months, not dollar values. Chart scale: 0 to 350.</p>
              <ul className="jrv2-campaign-bars" role="list">
                {campaignIndex.map(item => <li key={item.label}>
                  <div><span>{item.label}</span><strong><CampaignMetric value={item.value.toFixed(1)} ember={item.label === 'Nov 2026'} /></strong></div>
                  <CampaignBar value={item.value} max={350} ember={item.label === 'Nov 2026'} />
                </li>)}
              </ul>
            </figure>
            <figure className="jrv2-campaign-chart" data-campaign-motion-group="shares">
              <figcaption className="jrv2-campaign-figure-head">What contributed to the month</figcaption>
              <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label="Replay contribution chart">Replay</button>
              <p className="jrv2-campaign-chart-note">Separate measures; the shares overlap and are not parts of a single total.</p>
              <ul className="jrv2-campaign-bars" role="list">
                {campaignShares.map(item => <li key={item.label}>
                  <div><span>{item.label}</span><strong><CampaignMetric value={item.value.toFixed(1) + '%'} /></strong></div>
                  <CampaignBar value={item.value} />
                  <small>{item.basis}</small>
                </li>)}
              </ul>
            </figure>
          </div>
          {/* Actual daily totals converted to a rounded peak-day index.
              The accessible table remains usable without JavaScript. */}
          <figure className="jrv2-campaign-chart jrv2-campaign-daily-chart" data-campaign-motion-group="daily">
            <figcaption className="jrv2-campaign-figure-head">November sales trajectory</figcaption>
            <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label="Replay daily sales chart">Replay</button>
            <p className="jrv2-campaign-chart-note">Store-wide daily total sales. 30 November, the highest day of the month, is indexed to 100. Values are rounded; an index of zero does not necessarily mean zero sales.</p>
            <div className="jrv2-campaign-daily-plot" aria-hidden="true">
              {campaignDailyIndex.map((value,index) => <span key={index} className={'jrv2-campaign-daily-slot ' + (index < 15 ? 'is-before' : index < 26 ? 'is-main' : 'is-weekend')}>
                <span className="jrv2-campaign-daily-column" style={{height:value + '%'}} data-campaign-column />
              </span>)}
            </div>
            <div className="jrv2-campaign-daily-axis" aria-hidden="true"><span>1 Nov</span><span>16 Nov</span><span>30 Nov</span></div>
            <ul className="jrv2-campaign-daily-key" role="list">
              <li><span className="jrv2-campaign-period-key is-before" aria-hidden="true"/>1 to 15 Nov: before public launch</li>
              <li><span className="jrv2-campaign-period-key is-main" aria-hidden="true"/>16 to 26 Nov: main campaign</li>
              <li><span className="jrv2-campaign-period-key is-weekend" aria-hidden="true"/>27 to 30 Nov: final weekend</li>
            </ul>
            <dl className="jrv2-campaign-milestones">
              <div><dt>Public launch / 16 Nov</dt><dd><CampaignMetric value="62" /></dd></div>
              <div><dt>Black Friday / 27 Nov</dt><dd><CampaignMetric value="68" /></dd></div>
              <div><dt>Cyber Monday / 30 Nov</dt><dd><CampaignMetric value="100" ember /></dd></div>
            </dl>
            <details className="jrv2-campaign-disclosure jrv2-campaign-daily-data">
              <summary>View all 30 daily index values</summary>
              <table>
                <caption>Daily sales index, November 2026 (peak day = 100)</caption>
                <thead><tr><th scope="col">Day</th><th scope="col">Sales index</th><th scope="col">Period</th></tr></thead>
                <tbody>{campaignDailyIndex.map((value,index) => <tr key={index}>
                  <th scope="row">{index + 1} Nov</th><td>{value}</td><td>{index < 15 ? 'Before launch' : index < 26 ? 'Main campaign' : 'Final weekend'}</td>
                </tr>)}</tbody>
              </table>
            </details>
          </figure>
          {/* Additional evidence uses verified relative figures only.
              Period shares form a partition; growth factors do not. */}
          <div className="jrv2-campaign-charts jrv2-campaign-extra-charts">
            <figure className="jrv2-campaign-chart" data-campaign-motion-group="periods">
              <figcaption className="jrv2-campaign-figure-head">Sales by campaign period</figcaption>
              <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label="Replay campaign period chart">Replay</button>
              <p className="jrv2-campaign-chart-note">Share of November total sales. The three date windows are non-overlapping, not campaign attribution.</p>
              <div className="jrv2-campaign-period-chart">
              <CampaignDoughnut periods={campaignPeriods} />
              <ul className="jrv2-campaign-period-legend" role="list">
                {campaignPeriods.map(period => <li key={period.tone}>
                  <span className={'jrv2-campaign-period-key is-' + period.tone} aria-hidden="true" />
                  <div><strong><CampaignMetric value={period.value.toFixed(1) + '%'} ember={period.tone === 'weekend'} /></strong><span>{period.label}</span><small>{period.date}</small></div>
                </li>)}
              </ul>
              </div>
            </figure>
            <figure className="jrv2-campaign-chart" data-campaign-motion-group="factors">
              <figcaption className="jrv2-campaign-figure-head">Growth beyond traffic</figcaption>
              <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label="Replay growth comparison">Replay</button>
              <p className="jrv2-campaign-chart-note">November versus October. Comparable measures, not an additive breakdown of the sales increase. Chart scale: 0 to 250%.</p>
              <ul className="jrv2-campaign-bars" role="list">
                {campaignFactors.map(item => <li key={item.label}>
                  <div><span>{item.label}</span><strong><CampaignMetric value={'+' + item.value.toFixed(1) + '%'} ember={item.label === 'Total sales'} /></strong></div>
                  <CampaignBar value={item.value} max={250} ember={item.label === 'Total sales'} />
                </li>)}
              </ul>
            </figure>
          </div>
          <div className="jrv2-campaign-context" data-campaign-motion-group="context">
            <div className="jrv2-campaign-metric-heading">
              <DetailTitle>Commercial context</DetailTitle>
              <CampaignReplay label="Replay commercial context" />
            </div>
            <dl className="jrv2-campaign-context-metrics">
              {campaignContext.map(item => <div key={item.label}>
                <dt>{item.label}</dt>
                <dd><strong><CampaignMetric value={item.value.toFixed(1) + '%'} ember={item.label === 'Contribution to the year'} /></strong><CampaignBar value={item.value} ember={item.label === 'Contribution to the year'} /><span>{item.note}</span></dd>
              </div>)}
            </dl>
          </div>
          <div className="jrv2-campaign-analysis" data-campaign-motion-group="analysis">
            <div><DetailTitle>Traffic and conversion</DetailTitle><p>Sessions grew <CampaignMetric value="12.3%" /> month on month, while online store conversion improved from <CampaignMetric value="0.49%" /> to <CampaignMetric value="1.21%" />. The 16 to 30 November window converted at <CampaignMetric value="1.47%" ember />.</p></div>
            <div><DetailTitle>Range focus and basket value</DetailTitle><p>Nine of the ten highest-net-sales products came from the selected range. Its top three cuts generated <CampaignMetric value="42.8%" /> of net sales. Average order value rose <CampaignMetric value="29.4%" ember /> on the comparable Shopify reporting basis.</p></div>
            <CampaignReplay label="Replay traffic and basket results" />
          </div>
          </section>
          <section className="jrv2-campaign-chapter" id="campaign-methodology">
            <div className="jrv2-campaign-chapter-head">
              <span className="jrv2-campaign-chapter-number" aria-hidden="true">05</span>
              <div><ChapterTitle>Evidence and methodology</ChapterTitle>
                <p>Reporting definitions and the limits of the outcome claims.</p></div>
            </div>
          {/* Keep the main attribution caveat visible. Preserve the complete
              reporting definitions and follow-up narrative in native
              disclosures, rather than forcing all prose onto one screen. */}
          <p className="jrv2-campaign-methodology-lead">Store-wide result, not campaign-attributed revenue.</p>
          <dl className="jrv2-campaign-evidence-index">
            <div><dt>Shopify Analytics</dt><dd>Sales, conversion and daily indices</dd></div>
            <div><dt>Klaviyo reports</dt><dd>Form submissions and email engagement</dd></div>
            <div><dt>Reporting boundaries</dt><dd>Relative measures, no causal attribution</dd></div>
          </dl>
          <details className="jrv2-campaign-disclosure jrv2-campaign-methodology-detail">
            <summary>Read reporting definitions and evidence</summary>
            <div className="jrv2-campaign-methodology-copy">
              <p className="jrv2-campaign-note">Store-wide result, not campaign-attributed revenue. Source: anonymised November 2026 performance reporting and Shopify Analytics, Australia/Brisbane. Monthly growth comparisons use comparable Shopify total-sales, all-orders and average-order-value reporting; conversion is session-based. Client identity, absolute financial amounts and underlying report are withheld.</p>
              <p className="jrv2-campaign-note">Additional evidence: Shopify daily total sales for 1 to 30 November; Klaviyo form and matching campaign-email reports for November. The daily index uses the month's highest day as 100, not the October monthly baseline. Form rates aggregate event counts by phase; email rates weight each matching send by delivery count. Neither is a deduplicated audience or a causal estimate.</p>
              <div className="jrv2-campaign-analysis jrv2-campaign-lessons"><div><DetailTitle>Measurement boundaries</DetailTitle><p>First-time purchasers are not new email subscribers. The separately verified form submission and email engagement rates do not establish unique subscriber growth, incremental revenue, repeat purchases or profitability. The public promotion did not require a promo code; individual orders could still use codes.</p></div></div>
            </div>
          </details>
          <details className="jrv2-campaign-disclosure jrv2-campaign-methodology-detail">
            <summary>Review post-campaign priorities</summary>
            <div className="jrv2-campaign-analysis jrv2-campaign-lessons"><div><DetailTitle>Post-campaign priorities</DetailTitle><p>The November review identified customer retention, checkout reliability, shipping-rule validation, gift economics and catalogue housekeeping as follow-up priorities. These are opportunities for subsequent work, not claims that all issues were resolved during the campaign.</p></div></div>
          </details>
          </section>
          <div className="jrv2-campaign-actions jrv2-campaign-end">
            {standalone ? <Link className="jrv2-campaign-link" href="/#black-friday-case-study">Back to homepage case study</Link> : <Link className="jrv2-campaign-primary" href="/projects/black-friday-case-study">View case study</Link>}
            <Link className="jrv2-campaign-link" href="/ecommerce-management">Management services</Link>
          </div>
    </CampaignMotion>
  );
}
