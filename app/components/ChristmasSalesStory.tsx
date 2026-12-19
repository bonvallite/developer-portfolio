import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';
import './christmas-sales-story.css';

// Publication-approved, relative-only Shopify Analytics overall sales snapshot.
// No channel filter or segmentation. Both Saturday–Friday windows are complete
// in Brisbane time. Daily indices use the prior daily mean = 100, rounded
// to whole numbers; percentage changes are computed before rounding the index.
// Never put underlying revenue, order counts, client IDs or raw reports here.
const metrics = [
  { value: '+155.76%', label: 'Total sales', note: 'Compared with the previous seven days' },
  { value: '+96.32%', label: 'Orders', note: 'Nearly double the previous week' },
  { value: '+27.92%', label: 'Average order value', note: 'Higher order volume and average value' },
] as const;

// Same calendar dates, not matched weekdays. Both years use overall sales;
// the source AOV is Shopify-reported, not total sales/orders.
const yearMetrics = [
  { value: '+186.86%', label: 'Total sales', note: '2.87 times the same period in 2025' },
  { value: '+237.97%', label: 'Orders', note: 'More than triple the prior-year volume' },
  { value: '−13.22%', label: 'Average order value', note: 'Lower than last year; volume drove growth' },
] as const;
const yearIndices = { prior: 100, current: 287, max: 300 } as const;

const daily = [
  { day: 'Sat', date: '12 Dec', prior: 39, current: 138, dod: 10.2, wow: 255.6 },
  { day: 'Sun', date: '13 Dec', prior: 47, current: 218, dod: 57.4, wow: 361.1 },
  { day: 'Mon', date: '14 Dec', prior: 129, current: 520, dod: 138.6, wow: 303.3 },
  { day: 'Tue', date: '15 Dec', prior: 92, current: 268, dod: -48.3, wow: 193.2 },
  { day: 'Wed', date: '16 Dec', prior: 120, current: 205, dod: -23.5, wow: 71.8 },
  { day: 'Thu', date: '17 Dec', prior: 148, current: 252, dod: 22.9, wow: 70.1 },
  { day: 'Fri', date: '18 Dec', prior: 126, current: 188, dod: -25.4, wow: 50.0 },
] as const;
// Shared, rounded-up chart maximum accommodates the 14 December sales peak.
const chartMax = 550;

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
            <h2 id="christmas-sales-title">Sales more than doubled in the Christmas lead-up</h2>
          </div>
          <p>Supporting a premium Wagyu and Angus retailer through a busy seasonal campaign, with storefront updates, delivery messaging, promotional checks and ongoing ecommerce operations.</p>
        </header>
        <dl className="jrv2-christmas-metrics" aria-label="Overall week-on-week sales results">
          {metrics.map(({value, label, note}) => <div key={label}>
            <dt>{label}</dt>
            <dd><strong>{value}</strong><span>{note}</span></dd>
          </div>)}
        </dl>
        <section className="jrv2-christmas-yoy jrv2-christmas-chart" aria-labelledby="christmas-yoy-title">
          <h3 id="christmas-yoy-title">Same dates, one year earlier</h3>
          <p>12–18 December 2025 vs 2026</p>
          <dl className="jrv2-christmas-metrics" aria-label="Overall year-on-year results">
            {yearMetrics.map(({value, label, note}) => <div key={label}>
              <dt>{label}</dt>
              <dd><strong className={value.startsWith('−') ? 'is-decrease' : undefined}>{value}</strong><span>{note}</span></dd>
            </div>)}
          </dl>
          <div className="jrv2-christmas-year-bars" aria-label="Year-on-year sales index, 2025 equals 100">
            <span>2025</span><IndexBar value={yearIndices.prior} scale={yearIndices.max} indexLabel="2025 sales index: " />
            <span>2026</span><IndexBar value={yearIndices.current} scale={yearIndices.max} current indexLabel="2026 sales index: " />
          </div>
          <p className="jrv2-christmas-year-note">Sales index: 2025 = 100. Compared by calendar date, not matched weekday.</p>
        </section>
        <figure className="jrv2-christmas-chart" aria-labelledby="christmas-trend-title">
          <figcaption>
            <h3 id="christmas-trend-title">Daily sales momentum</h3>
            <p>Total sales exceeded the corresponding weekday every day.</p>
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
          <div><strong>7 out of 7 comparable days grew</strong><p>Every day improved compared with the same weekday in the previous week.</p></div>
          <div><strong>14 December was the strongest sales day</strong><p>Sales reached their highest daily level in this two-week window.</p></div>
        </div>
        <p className="jrv2-christmas-method">Source: Shopify Analytics, total sales, 12 to 18 December 2026 vs 5 to 11 December 2026 (Australia/Brisbane); year-on-year comparison uses 12 to 18 December 2025. Relative figures only; no absolute revenue or order counts. Interim results represent a team effort and are not incremental campaign attribution or sole individual impact.</p>
        <a className="jrv2-christmas-link" href="#christmas-client-feedback">Read the client team's feedback <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
