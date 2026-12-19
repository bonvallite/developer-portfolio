import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';
import './christmas-sales-story.css';

// Publication-approved, relative-only Shopify Analytics snapshot. The channel
// filter includes Online Store and Draft Orders (completed telephone sales as
// confirmed by the owner; not unconverted drafts). Both Saturday–Friday windows
// are complete in Brisbane time. Daily indices use the prior daily mean = 100, rounded
// to whole numbers; percentage changes are computed before rounding the index.
// Never put underlying revenue, order counts, client IDs or raw reports here.
const metrics = [
  { value: '+145.71%', label: 'Combined sales', note: 'Online Store and telesales, week on week' },
  { value: '+88.81%', label: 'Combined orders', note: 'Compared with the previous seven days' },
  { value: '+27.42%', label: 'Combined average order value', note: 'Higher order volume and average value' },
] as const;

// Same calendar dates, not matched weekdays. Both years use the exact same
// two-channel filter; the source AOV is Shopify-reported, not total sales/orders.
const yearMetrics = [
  { value: '+186.14%', label: 'Combined sales', note: '2.86 times the same period in 2025' },
  { value: '+251.39%', label: 'Combined orders', note: 'More than triple the prior-year volume' },
  { value: '−16.91%', label: 'Combined average order value', note: 'Lower than last year; volume drove growth' },
] as const;
const yearIndices = { prior: 100, current: 286, max: 300 } as const;

const daily = [
  { day: 'Sat', date: '12 Dec', prior: 39, current: 130, dod: 4.5, wow: 229.8 },
  { day: 'Sun', date: '13 Dec', prior: 48, current: 215, dod: 65.7, wow: 350.4 },
  { day: 'Mon', date: '14 Dec', prior: 130, current: 499, dod: 132.2, wow: 283.3 },
  { day: 'Tue', date: '15 Dec', prior: 88, current: 233, dod: -53.4, wow: 165.5 },
  { day: 'Wed', date: '16 Dec', prior: 121, current: 208, dod: -10.7, wow: 71.8 },
  { day: 'Thu', date: '17 Dec', prior: 150, current: 249, dod: 19.7, wow: 65.8 },
  { day: 'Fri', date: '18 Dec', prior: 124, current: 187, dod: -24.8, wow: 50.5 },
] as const;
// Shared, rounded-up chart maximum accommodates the 14 December telesales peak.
const chartMax = 500;

function signed(value: number) {
  return (value >= 0 ? '+' : '−') + Math.abs(value).toFixed(1) + '%';
}

// Static-first labelled bars remain understandable without colour, scripting
// or animation. Both series share the same zero-based scale.
function IndexBar({ value, current, scale = chartMax, indexLabel }: { value: number; current?: boolean; scale?: number; indexLabel?: string }) {
  return <div className={'jrv2-christmas-bar' + (current ? ' is-current' : '')}>
    <span className="jrv2-christmas-track" aria-hidden="true">
      <span style={{ inlineSize: (value / scale * 100) + '%' }} />
    </span>
    <span className="jrv2-christmas-index"><span className="sr-only">{indexLabel ?? (current ? 'Current week index: ' : 'Previous week index: ')}</span>{value}</span>
  </div>;
}

export default function ChristmasSalesStory() {
  return (
    <section className="jrv2-section jrv2-christmas" id="christmas-sales" aria-labelledby="christmas-sales-title">
      <div className="jrv2-wrap">
        <header className="jrv2-christmas-header">
          <div>
            <p className="jrv2-christmas-period">Christmas 2026 · 12–18 December</p>
            <h2 id="christmas-sales-title">Online and telesales more than doubled in the Christmas lead-up</h2>
          </div>
          <p>Supporting a premium Wagyu and Angus retailer through a busy seasonal campaign, with storefront updates, delivery messaging, promotional checks and ongoing ecommerce operations.</p>
        </header>
        <dl className="jrv2-christmas-metrics" aria-label="Combined Online Store and telesales week-on-week results">
          {metrics.map(({value, label, note}) => <div key={label}>
            <dt>{label}</dt>
            <dd><strong>{value}</strong><span>{note}</span></dd>
          </div>)}
        </dl>
        <section className="jrv2-christmas-yoy jrv2-christmas-chart" aria-labelledby="christmas-yoy-title">
          <h3 id="christmas-yoy-title">Same dates, one year earlier</h3>
          <p>12–18 December 2025 vs 2026 · Online Store and telesales</p>
          <dl className="jrv2-christmas-metrics" aria-label="Combined year-on-year results">
            {yearMetrics.map(({value, label, note}) => <div key={label}>
              <dt>{label}</dt>
              <dd><strong className={value.startsWith('−') ? 'is-decrease' : undefined}>{value}</strong><span>{note}</span></dd>
            </div>)}
          </dl>
          <div className="jrv2-christmas-year-bars" aria-label="Year-on-year sales index, 2025 equals 100">
            <span>2025</span><IndexBar value={yearIndices.prior} scale={yearIndices.max} indexLabel="2025 sales index: " />
            <span>2026</span><IndexBar value={yearIndices.current} scale={yearIndices.max} current indexLabel="2026 sales index: " />
          </div>
          <p className="jrv2-christmas-year-note">Sales index: 2025 = 100. All Shopify channels grew +186.86% year on year. Compared by calendar date, not matched weekday.</p>
        </section>
        <figure className="jrv2-christmas-chart" aria-labelledby="christmas-trend-title">
          <figcaption>
            <h3 id="christmas-trend-title">Daily sales momentum</h3>
            <p>Combined Online Store and telesales exceeded the corresponding weekday every day.</p>
            <div className="jrv2-christmas-legend">
              <span><i aria-hidden="true" />5–11 Dec</span>
              <span><i aria-hidden="true" />12–18 Dec</span>
              <span>Index: previous week daily average = 100</span>
            </div>
          </figcaption>
          <ol className="jrv2-christmas-daily" role="list">
            {daily.map(({day, date, prior, current, dod, wow}) => <li key={date}>
              <span className="jrv2-christmas-day"><strong>{day}</strong><span>{date}</span></span>
              <div className="jrv2-christmas-bars">
                <IndexBar value={prior} />
                <IndexBar value={current} current />
              </div>
              <div className="jrv2-christmas-changes">
                <span><strong>{signed(wow)}</strong><small>vs same weekday</small></span>
                <span><strong>{dod >= 0 ? <ArrowUp size={15} aria-hidden="true" /> : <ArrowDown size={15} aria-hidden="true" />}{signed(dod)}</strong><small>vs previous day</small></span>
              </div>
            </li>)}
          </ol>
        </figure>
        <div className="jrv2-christmas-context">
          <div><strong>+105.77% Online Store sales</strong><p>The self-service storefront more than doubled on its own.</p></div>
          <div><strong>16.54% of combined sales from telesales</strong><p>Telephone orders recorded through Shopify Draft Orders are included in the headline.</p></div>
          <div><strong>+155.76% across all Shopify channels</strong><p>Includes the combined result above and additional Shopify sales channels.</p></div>
          <div><strong>7 out of 7 comparable days grew</strong><p>14 December was the strongest combined sales day in this two-week window.</p></div>
        </div>
        <p className="jrv2-christmas-method">Source: Shopify Analytics, Online Store and Draft Orders sales channels, 12 to 18 December 2026 vs 5 to 11 December 2026 (Australia/Brisbane); year-on-year comparison uses 12 to 18 December 2025. Telesales are orders recorded as sales through Draft Orders; unconverted drafts are excluded. Relative figures only; no absolute revenue or order counts. Interim results represent a team effort and are not incremental campaign attribution or sole individual impact.</p>
        <a className="jrv2-christmas-link" href="#christmas-client-feedback">Read the client team's feedback <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
