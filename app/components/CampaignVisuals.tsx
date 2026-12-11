// The screen reader value stays stable throughout playback. The CSS sizing
// copy reserves final digit width while the aria-hidden copy counts up.
export function CampaignMetric({
  value, ember = false, period = false,
}: { value: string; ember?: boolean; period?: boolean }) {
  return <span className={'jrv2-campaign-metric' + (ember ? ' is-ember' : '')} data-final={value}>
    <span className="sr-only">{value}</span>
    <span aria-hidden="true" data-campaign-number={value} data-campaign-period-number={period || undefined}>{value}</span>
  </span>;
}

export function CampaignReplay({ label }: { label: string }) {
  return <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label={label}>Replay</button>;
}

const calendarMilestones = [
  { phase: 'early', dates: '9 and 10 November', label: 'Subscriber early access' },
  { phase: 'launch', dates: '16 November', label: 'Public launch' },
  { phase: 'main', dates: '16 to 26 November', label: 'Main campaign' },
  { phase: 'weekend', dates: '27 to 29 November', label: 'Black Friday weekend' },
  { phase: 'final', dates: '30 November', label: 'Cyber Monday' },
] as const;

function calendarPhase(day: number) {
  if (day === 9 || day === 10) return 'early';
  if (day === 16) return 'launch';
  if (day >= 17 && day <= 26) return 'main';
  if (day >= 27 && day <= 29) return 'weekend';
  if (day === 30) return 'final';
  return 'neutral';
}

// November 2026 started on a Sunday. Only the approved milestones are
// highlighted. The static legend exposes the schedule independently of colour.
export function CampaignCalendar() {
  return <div className="jrv2-campaign-calendar">
    <strong>November 2026</strong>
    <div className="jrv2-campaign-calendar-grid" aria-hidden="true">
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => <span key={day}>{day}</span>)}
      {Array.from({length: 30}, (_, index) => {
        const day = index + 1;
        const phase = calendarPhase(day);
        const label = calendarMilestones.find(item => item.phase === phase)?.label ?? 'November timeline';
        return <span key={day} className="jrv2-campaign-calendar-day"
          data-campaign-calendar-day={day} data-calendar-phase={phase} data-stage-label={label}>
          <i data-campaign-calendar-mark={phase} />
          <span>{day}</span>
        </span>;
      })}
    </div>
    <div className="jrv2-campaign-calendar-status">
      <div aria-hidden="true">
        <p data-campaign-calendar-caption>30 November · Cyber Monday</p>
        <span className="jrv2-campaign-track"><span className="jrv2-campaign-fill" data-campaign-calendar-progress /></span>
      </div>
      <button type="button" className="jrv2-campaign-replay" hidden data-campaign-pause>Pause calendar</button>
    </div>
    <ul className="jrv2-campaign-calendar-legend" role="list">
      {calendarMilestones.map(({phase, dates, label}) => <li key={phase} data-calendar-phase={phase}>
        <i aria-hidden="true" />
        <span>{dates} · {label}</span>
      </li>)}
    </ul>
  </div>;
}

// pathLength normalises the circumference to 100. The same verified values
// determine the clockwise arcs and the adjacent text legend.
export function CampaignDoughnut({ periods }: { periods: readonly { tone: string; value: number }[] }) {
  let start = 0;
  return <div className="jrv2-campaign-doughnut-wrap">
    <svg className="jrv2-campaign-doughnut" viewBox="0 0 128 128" aria-hidden="true" focusable="false">
      <circle className="jrv2-campaign-doughnut-track" cx="64" cy="64" r="49" />
      <g transform="rotate(-90 64 64)">
        {periods.map(({tone, value}) => {
          const offset = start;
          start += value;
          return <circle key={tone} className={'is-' + tone} cx="64" cy="64" r="49" pathLength="100"
            strokeDasharray={value + ' 100'} strokeDashoffset={-offset} data-campaign-arc={value} />;
        })}
      </g>
    </svg>
    <div className="jrv2-campaign-doughnut-total">
      <strong><CampaignMetric value="100%" /></strong>
      <span>Total sales</span>
    </div>
  </div>;
}

export function CampaignBar({ value, max = 100, ember = false }: { value: number; max?: number; ember?: boolean }) {
  return <span className="jrv2-campaign-track" aria-hidden="true">
    <span className={'jrv2-campaign-fill' + (ember ? ' is-ember' : '')} style={{width: (value / max * 100) + '%'}} data-campaign-bar />
  </span>;
}
