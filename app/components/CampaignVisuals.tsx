// Each visual number starts with its verified value in the HTML. Assistive
// technology reads that same value throughout playback. The CSS sizing copy
// reserves the final width while the visible digits change.
export function CampaignMetric({ value, ember = false }: { value: string; ember?: boolean }) {
  return <span className={'jrv2-campaign-metric' + (ember ? ' is-ember' : '')} data-final={value}>
    <span className="sr-only">{value}</span>
    <span aria-hidden="true" data-campaign-number={value}>{value}</span>
  </span>;
}

export function CampaignReplay({ label }: { label: string }) {
  return <button className="jrv2-campaign-replay" type="button" hidden data-campaign-replay aria-label={label}>Replay</button>;
}

// November 2026 started on a Sunday. The pre-launch cells represent the
// reporting window, since the exact start of early access is unspecified.
export function CampaignCalendar() {
  return <div className="jrv2-campaign-calendar" aria-hidden="true">
    <strong>November 2026</strong>
    <div className="jrv2-campaign-calendar-grid">
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => <span key={day}>{day}</span>)}
      {Array.from({length: 30}, (_, index) => {
        const day = index + 1;
        const phase = day < 16 ? 'before' : day === 16 ? 'launch' : day < 27 ? 'main' : 'weekend';
        return <span key={day} className="jrv2-campaign-calendar-day" data-calendar-phase={phase}>
          <i data-campaign-calendar-mark={phase} />
          <span>{day}</span>
        </span>;
      })}
    </div>
  </div>;
}

// A phase changes the copy and CTA slots in a shared layout. The phase list
// in CampaignCaseStudy supplies accessible dates and content descriptions.
export function CampaignHeroWireframe() {
  return <svg className="jrv2-campaign-hero-wireframe" viewBox="0 0 180 72" aria-hidden="true" focusable="false">
    <rect x="1" y="1" width="178" height="70" rx="6" />
    <path d="M1 15H179 M11 8H35 M148 8H169 M115 61L136 38 148 50 155 44 169 61" />
    <path data-campaign-wireframe d="M12 28H97 M12 39H77 M12 53H58V61H12Z" />
  </svg>;
}

// pathLength normalises the circumference to 100. The three disjoint
// report windows determine both the final arcs and the adjacent text legend.
export function CampaignDoughnut({ periods }: { periods: readonly { tone: string; value: number }[] }) {
  let start = 0;
  return <svg className="jrv2-campaign-doughnut" viewBox="0 0 128 128" aria-hidden="true" focusable="false">
    <circle className="jrv2-campaign-doughnut-track" cx="64" cy="64" r="49" />
    <g transform="rotate(-90 64 64)">
      {periods.map(({tone, value}) => {
        const offset = start;
        start += value;
        return <circle key={tone} className={'is-' + tone} cx="64" cy="64" r="49" pathLength="100"
          strokeDasharray={value + ' 100'} strokeDashoffset={-offset} data-campaign-arc />;
      })}
    </g>
  </svg>;
}

export function CampaignBar({ value, max = 100, ember = false }: { value: number; max?: number; ember?: boolean }) {
  return <span className="jrv2-campaign-track" aria-hidden="true">
    <span className={'jrv2-campaign-fill' + (ember ? ' is-ember' : '')} style={{width: (value / max * 100) + '%'}} data-campaign-bar />
  </span>;
}
