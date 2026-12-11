'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type Phase = { date: string; title: string; detail: string; headline: string; action: string };

const campaignReleaseStages = [
  { date: 'Before 16 November', title: 'Prepare theme and catalogue', price: 100 },
  { date: '16 November', title: 'Public launch', price: 75 },
  { date: '16 to 30 November', title: 'Public campaign window', price: 75 },
  { date: '1 December', title: 'Campaign end boundary', price: 100 },
] as const;

// Manual selection stays available in reduced motion. Send the selection
// after React commits it, so the parent timeline can replay the current DOM.
function useSchematicSelection() {
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(0);
  const previous = useRef(0);

  useEffect(() => { setReady(true); }, []);
  useEffect(() => {
    if (previous.current === selected) return;
    root.current?.dispatchEvent(new CustomEvent('campaign-selection', {
      bubbles: true, detail: { previous: previous.current, selected },
    }));
    previous.current = selected;
  }, [selected]);

  return { root, ready, selected, setSelected };
}

export function CampaignSignal({ path }: { path: string }) {
  return <svg className="jrv2-campaign-signal" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d={path} vectorEffect="non-scaling-stroke" />
    <path d={path} vectorEffect="non-scaling-stroke" pathLength="100" strokeDasharray="100 100"
      data-campaign-signal />
  </svg>;
}

// The two responsive device previews read one selected phase and use generic
// campaign copy. The historical configuration list remains visible.
export function CampaignHeroSchematic({ phases }: { phases: readonly Phase[] }) {
  const { root, ready, selected, setSelected } = useSchematicSelection();
  const phase = phases[selected];

  return <div className="jrv2-campaign-schematic" ref={root}>
    <ol className="jrv2-campaign-phase-states" role="list" aria-label="Configured hero date windows">
      {phases.map((item, index) => <li key={item.title}>
        <strong>{item.title}</strong>
        <p>{item.detail}</p>
        <button type="button" hidden={!ready} aria-pressed={selected === index}
          className="jrv2-campaign-stage-button" onClick={() => setSelected(index)}>{item.date}</button>
        <span className="jrv2-campaign-static-date" hidden={ready}>{item.date}</span>
      </li>)}
    </ol>
    <CampaignSignal path="M16.67 0V8H83.33V0 M50 0V20" />
    <p className="jrv2-campaign-flow-terminal">Evaluate date in Brisbane time</p>
    <CampaignSignal path="M50 0V20" />
    <p className="jrv2-campaign-flow-terminal">Liquid selects the matching phase</p>
    <CampaignSignal path="M50 0V8H25V20 M50 8H75V20" />
    <div className="jrv2-campaign-hero-previews" role="group" aria-label={'Illustrative responsive hero previews: ' + phase.title}>
      {['Desktop', 'Mobile'].map(device => <div className="jrv2-campaign-hero-preview" key={device} data-campaign-preview>
        <span>{device}</span>
        <strong>{phase.headline}</strong>
        <p>{phase.detail}</p>
        <span className="jrv2-campaign-preview-cta">{phase.action}</span>
      </div>)}
    </div>
    <p className="jrv2-campaign-chart-note">Both layouts use the same selected headline, subheading and CTA.</p>
  </div>;
}

export function CampaignReleaseSchematic({ children }: { children: ReactNode }) {
  const { root, ready, selected, setSelected } = useSchematicSelection();
  const stage = campaignReleaseStages[selected];
  return <div className="jrv2-campaign-release-demo" ref={root}>
    <ol className="jrv2-campaign-release" role="list" aria-label="Campaign release timeframe">
      {campaignReleaseStages.map(({date, title, price}, index) => <li key={date} data-campaign-step data-campaign-price={price}>
        <span>{date}</span><strong>{title}</strong>
        <button type="button" className="jrv2-campaign-stage-button" hidden={!ready}
          aria-pressed={selected === index} onClick={() => setSelected(index)} aria-label={'Show stage: ' + title}>Show stage</button>
      </li>)}
    </ol>
    {children}
    <div className="jrv2-campaign-price">
      <span>Illustrative storefront price index</span>
      <span className="sr-only">{stage.price}</span>
      <strong aria-hidden="true" data-campaign-price-readout={stage.price}>{stage.price}</strong>
      <span>100 before launch · 75 during the campaign · 100 at close</span>
      <p>This illustration uses an invented index. It does not disclose prices or discount rates, and the end state illustrates a possible restoration.</p>
    </div>
  </div>;
}
