'use client';

import { useState } from 'react';
import HomeStoryMotion from './HomeStoryMotion';
import {
  ArrowUpRight, CheckCircle2, ClipboardCheck, Code2, Database, Filter,
  LayoutTemplate, Map, MonitorSmartphone, Network, RefreshCw, Search, Workflow,
} from 'lucide-react';

// Progressive enhancement for the homepage's four-part delivery story.
// No remote calls, visitor tracking, client details or fabricated performance data.
// A complete first step is rendered before hydration.
// Only the selected step heading is announced on change. Other step content
// stays in the normal reading order without duplicating a large live region.
// 4 Dec: show the selected stage's actual activities as a native list rather
// than simulated window chrome, static progress or implied completion.
const journey = [
  {
    number: '01', key: 'Discover', title: 'Find the real friction.',
    problem: 'Start with the customer journey, the platform limitations and the commercial requirement. Separate what is known from what still needs evidence.',
    outcome: 'A clear scope, success criteria and a practical order of work.',
    activities: [['Journey review', Search], ['Data quality', Database], ['Opportunity map', Map]], code: 'Define the problem',
  },
  {
    number: '02', key: 'Design', title: 'Make complex feel clear.',
    problem: 'Connect storefront experience, product data, operational rules and integrations. Prototype the flow before committing to a production change.',
    outcome: 'A responsive interface and a system design people can understand.',
    activities: [['Experience design', LayoutTemplate], ['System map', Network], ['Acceptance criteria', ClipboardCheck]], code: 'Design the experience',
  },
  {
    number: '03', key: 'Engineer', title: 'Build for the real world.',
    problem: 'Implement accessible Liquid or React interfaces, reliable API handling and purposeful automation. Document dependencies and failure states.',
    outcome: 'Tested, maintainable features with considered fallback behaviour.',
    activities: [['Shopify & Liquid', Code2], ['APIs & workflows', Workflow], ['Responsive QA', MonitorSmartphone]], code: 'Build and verify',
  },
  {
    number: '04', key: 'Improve', title: 'Measure what matters.',
    problem: 'Review conversion paths, instrumentation and operational outcomes. Use verified evidence to decide what to improve next, without inventing wins.',
    outcome: 'A clear follow-up plan, reliable reporting and fewer hidden issues.',
    activities: [['Funnel analysis', Filter], ['Technical SEO', Search], ['Iteration', RefreshCw]], code: 'Review and improve',
  },
] as const;

export default function HomeJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = journey[activeIndex];

  return <div className="jrv2-journey">
    <div className="jrv2-journey-tabs" role="group" aria-label="Explore the commerce delivery process">
      {journey.map((item, index) =>
        <button key={item.number} type="button"
          aria-pressed={index === activeIndex}
          className={'jrv2-journey-tab' + (index === activeIndex ? ' is-active' : '')}
          onClick={() => setActiveIndex(index)}>
          <span>{item.number}</span><strong>{item.key}</strong>
        </button>
      )}
    </div>
    <div className="jrv2-journey-display">
      <div className="jrv2-journey-story">
        <h3 aria-live="polite" aria-atomic="true">{active.title}</h3>
        <p>{active.problem}</p>
        <div className="jrv2-journey-result"><CheckCircle2 size={21} aria-hidden="true" /><span><strong>Deliverable</strong>{active.outcome}</span></div>
        <a href="/#contact" className="jrv2-text-link">Discuss your project <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
      <HomeStoryMotion story="approach" replayLabel="Replay current project approach" selection={activeIndex}>
        <figure className="jrv2-journey-visual">
          <figcaption>{active.code}</figcaption>
          <ul role="list" className="jrv2-mini-visual-items">
            {active.activities.map(([label, Icon]) => <li key={label}>
              <span className="jrv2-home-story-cue" data-home-story-cue aria-hidden="true"/>
              <Icon size={18} className="jrv2-home-story-icon" aria-hidden="true"/>
              {label}
            </li>)}
          </ul>
        </figure>
      </HomeStoryMotion>
    </div>
  </div>;
}
