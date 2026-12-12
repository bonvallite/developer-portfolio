'use client';

import { useEffect, useState } from 'react';
import { Fingerprint, Radio, ShieldCheck, ShoppingBag } from 'lucide-react';
import StoryMotion from '../../components/StoryMotion';
import './callback-comparison.css';

const stages = [
  { title: 'Receive callback', Icon: Radio, passed: 'The Worker receives a fictional carrier event.' },
  { title: 'Verify signature', Icon: ShieldCheck, passed: 'The callback passes authentication.' },
  { title: 'Check event ID', Icon: Fingerprint, passed: 'The proposed guard finds no completed event with this ID.' },
  { title: 'Write to Shopify', Icon: ShoppingBag, passed: 'Apply the tracking update in the simulation.' },
] as const;

// Teaching outcomes for fixed scenarios. No callback payloads, network
// requests or security checks are executed by this comparison. The duplicate
// stop represents the proposed guard, separate from the reviewed Worker.
const scenarios = [
  {
    id: 'valid',
    label: 'Valid callback',
    last: 3,
    verdict: 'Shopify write simulated',
    detail: 'The authenticated event reaches the write step once in this simulation.',
  },
  {
    id: 'duplicate',
    label: 'Duplicate event',
    last: 2,
    stop: 'The proposed guard finds that this event ID has already been processed.',
    verdict: 'Duplicate stopped',
    detail: 'The proposed guard stops the repeat before a second Shopify write. The reviewed Worker can still record status events on repeat callbacks.',
  },
  {
    id: 'invalid',
    label: 'Invalid signature',
    last: 1,
    stop: 'Signature verification rejects this callback.',
    verdict: 'Callback rejected',
    detail: 'The callback stops at authentication, before the event ID check or any Shopify write.',
  },
] as const;

type Scenario = typeof scenarios[number];

export default function CallbackComparison() {
  const [scenario, setScenario] = useState<Scenario>(scenarios[0]);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  return (
    <section id="callback-comparison" className="cie-callback-comparison" aria-labelledby="cie-callback-comparison-title">
      <h3 id="cie-callback-comparison-title">How far does the callback get?</h3>
      <p className="cie-callback-intro">Compare three fictional tracking callbacks. The event ID check demonstrates a proposed duplicate safeguard.</p>
      <div className="cie-callback-choices" role="group" aria-label="Callback comparison scenario">
        {scenarios.map(item => (
          <button key={item.id} type="button" disabled={!hydrated}
            aria-pressed={scenario.id === item.id} onClick={() => setScenario(item)}>
            {item.label}
          </button>
        ))}
      </div>
      <StoryMotion surface="project" story="carrier-callback-comparison" stepDelay={0.4}
        selection={scenario.id} replayLabel="Replay callback comparison">
        <ol className="cie-callback-stages" aria-label="Callback stages">
          {stages.map(({ title, Icon, passed }, index) => {
            const reached = index <= scenario.last;
            const stopped = index === scenario.last && 'stop' in scenario;
            return (
              <li key={title} data-project-story-cue={reached ? '' : undefined}
                data-callback-step={stopped ? 'stopped' : reached ? 'reached' : 'unreached'}
                data-callback-continues={index < scenario.last ? '' : undefined}>
                <div className="cie-callback-stage-label">
                  <Icon size={18} aria-hidden="true"/>
                  <span>{stopped ? 'Stops here' : !reached ? 'Not reached' : index === scenario.last ? 'Simulated' : 'Passed'}</span>
                </div>
                <h4>{title}</h4>
                <p>{stopped ? scenario.stop : reached ? passed : 'This stage is skipped for the selected callback.'}</p>
              </li>
            );
          })}
        </ol>
        <div className="cie-callback-outcome" data-callback-outcome={scenario.id} aria-live="polite" aria-atomic="true">
          <strong>{scenario.verdict}</strong><p>{scenario.detail}</p>
        </div>
      </StoryMotion>
    </section>
  );
}
