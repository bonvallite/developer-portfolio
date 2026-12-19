import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';
import './christmas-sales-story.css';

// Publication-approved, relative-only Shopify Analytics snapshot. Online Store
// is the channel filter; both Saturday-Friday windows are complete in Brisbane
// time. Daily indices use the previous week's mean daily sales = 100, rounded
// to whole numbers; percentage changes are computed before rounding the index.
// Never put underlying revenue, order counts, client IDs or raw reports here.
const metrics = [
  { value: '+105.77%', label: 'Online Store sales', note: 'Compared with the previous seven days' },
  { value: '+100.81%', label: 'Online Store orders', note: 'More than double the previous week' },
  { value: '+0.59%', label: 'Online Store average order value', note: 'Growth was primarily volume-driven' },
] as const;

const daily = [
  { day: 'Sat', date: '12 Dec', prior: 39, current: 130, dod: 4.5, wow: 229.8 },
  { day: 'Sun', date: '13 Dec', prior: 48, current: 216, dod: 65.7, wow: 350.4 },
  { day: 'Mon', date: '14 Dec', prior: 131, current: 215, dod: -0.2, wow: 64.8 },
  { day: 'Tue', date: '15 Dec', prior: 88, current: 233, dod: 8.3, wow: 165.5 },
  { day: 'Wed', date: '16 Dec', prior: 119, current: 208, dod: -10.7, wow: 75.4 },
  { day: 'Thu', date: '17 Dec', prior: 151, current: 250, dod: 19.7, wow: 65.8 },
  { day: 'Fri', date: '18 Dec', prior: 125, current: 188, dod: -24.8, wow: 50.5 },
] as const;
const chartMax = 250;

function signed(value: number) {
  return (value >= 0 ? '+' : '−') + Math.abs(value).toFixed(1) + '%';
}

// Static-first labelled bars remain understandable without colour, scripting
// or animation. Both series share the same zero-based scale.
function IndexBar({ value, current }: { value: number; current?: boolean }) {
  return <div className={'jrv2-christmas-bar' + (current ? ' is-current' : '')}>
    <span className="jrv2-christmas-track" aria-hidden="true">
      <span style={{ inlineSize: (value / chartMax * 100) + '%' }} />
    </span>
    <span className="jrv2-christmas-index"><span className="sr-only">{current ? 'Current week index: ' : 'Previous week index: '}</span>{value}</span>
  </div>;
}

export default function ChristmasSalesStory() {
  return (
    <section className="jrv2-section jrv2-christmas" id="christmas-sales" aria-labelledby="christmas-sales-title">
      <div className="jrv2-wrap">
        <header className="jrv2-christmas-header">
          <div>
            <p className="jrv2-christmas-period">Christmas 2026 · 12–18 December</p>
            <h2 id="christmas-sales-title">Online sales doubled in the Christmas lead-up</h2>
          </div>
          <p>Supporting a premium Wagyu and Angus retailer through a busy seasonal campaign, with storefront updates, delivery messaging, promotional checks and ongoing ecommerce operations.</p>
        </header>
        <dl className="jrv2-christmas-metrics" aria-label="Online Store week-on-week results">
          {metrics.map(({value, label, note}) => <div key={label}>
            <dt>{label}</dt>
            <dd><strong>{value}</strong><span>{note}</span></dd>
          </div>)}
        </dl>
        <figure className="jrv2-christmas-chart" aria-labelledby="christmas-trend-title">
          <figcaption>
            <h3 id="christmas-trend-title">Daily sales momentum</h3>
            <p>Every day exceeded the corresponding weekday in the preceding week.</p>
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
          <div><strong>+155.76% across all Shopify channels</strong><p>Includes draft orders and other sales channels, so it is not the Online Store result above.</p></div>
          <div><strong>7 out of 7 comparable days grew</strong><p>17 December was the strongest Online Store day in this two-week window.</p></div>
        </div>
        <p className="jrv2-christmas-method">Source: Shopify Analytics, Online Store channel, 12 to 18 December 2026 vs 5 to 11 December 2026 (Australia/Brisbane). Relative figures only; no absolute revenue or order counts. Interim results represent a team effort and are not incremental campaign attribution or sole individual impact.</p>
        <a className="jrv2-christmas-link" href="#christmas-client-feedback">Read the client team's feedback <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
