'use client';

import { useEffect, useState } from 'react';
import { ChartNoAxesCombined, MousePointerClick, ShoppingCart } from 'lucide-react';
import StoryMotion from '../components/StoryMotion';
import './cart-diagnosis.css';

const stages = [
  { title: 'Shopper action', Icon: MousePointerClick },
  { title: 'Shopify cart', Icon: ShoppingCart },
  { title: 'GA4 event', Icon: ChartNoAxesCombined },
] as const;

// Illustrative observations only. The demo never writes to a cart or sends analytics.
const scenarios = [
  {
    id: 'broken-cart',
    label: 'Broken Add to Cart',
    steps: [
      { status: 'Action taken', signal: 'Add to Cart pressed', evidence: 'The shopper selects a variant and taps the button.' },
      { status: 'Cart failed', signal: '0 → 0 items', evidence: 'The cart request fails and the cart stays empty.' },
      { status: 'Not expected', signal: 'No add_to_cart event', evidence: 'This test records successful additions only. The cart never reached that point.' },
    ],
    stop: 1,
    diagnosis: 'Storefront failure',
    explanation: 'The cart did not change, so investigate the storefront action first.',
    fix: 'Check the cart response and correct the variant ID or request payload. Surface an error if Shopify rejects the add.',
    verify: 'Confirm the correct variant and quantity appear in the cart on mobile and desktop.',
  },
  {
    id: 'missing-event',
    label: 'Missing GA4 event',
    steps: [
      { status: 'Action taken', signal: 'Add to Cart pressed', evidence: 'The shopper selects a variant and taps the button.' },
      { status: 'Cart updated', signal: '0 → 1 item', evidence: 'Shopify confirms the add and the cart shows the selected variant.' },
      { status: 'Event missing', signal: 'No add_to_cart event', evidence: 'The event is absent from GA4 DebugView during a test with analytics consent granted.' },
    ],
    stop: 2,
    diagnosis: 'Measurement failure',
    explanation: 'The Shopify cart confirms the action. The break is in the analytics trail.',
    fix: 'Check the GA4 tag or pixel trigger. Send add_to_cart after Shopify confirms the add, subject to analytics consent.',
    verify: 'In a consented test, confirm DebugView shows exactly one event with the correct item and quantity. Confirm it stays suppressed when consent is denied.',
  },
] as const;

type Scenario = typeof scenarios[number];

export default function CartDiagnosis() {
  const [scenario, setScenario] = useState<Scenario>(scenarios[0]);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  return (
    <section id="cart-diagnosis" className="cart-diagnosis" aria-labelledby="cart-diagnosis-title">
      <h2 id="cart-diagnosis-title">Did the cart fail or did tracking miss it?</h2>
      <p className="cart-diagnosis-intro">Compare two fictional tests of the same Add to Cart action.</p>
      <div className="cart-diagnosis-choices" role="group" aria-label="Add to Cart diagnosis scenario">
        {scenarios.map(item => (
          <button key={item.id} type="button" disabled={!hydrated}
            aria-pressed={scenario.id === item.id} onClick={() => setScenario(item)}>
            {item.label}
          </button>
        ))}
      </div>
      <StoryMotion surface="project" story="cart-diagnosis" selection={scenario.id}
        stepDelay={0.32} replayLabel="Replay cart diagnosis">
        <ol className="cart-diagnosis-trace" aria-label="Add to Cart evidence trail">
          {stages.map(({ title, Icon }, index) => {
            const { status, signal, evidence } = scenario.steps[index];
            return (
              <li key={title} className="jrv-project-story-step"
                data-project-story-cue={index <= scenario.stop ? '' : undefined}
                data-story-emphasis={index === scenario.stop ? '' : undefined}
                data-cart-diagnosis-continues={index < scenario.stop ? '' : undefined}>
                <h3><Icon size={18} className="jrv-project-story-icon" aria-hidden="true" />{title}</h3>
                <p className="cart-diagnosis-signal"><code>{signal}</code></p>
                <p><strong>{status}.</strong> {evidence}</p>
              </li>
            );
          })}
        </ol>
        <div className="cart-diagnosis-result">
          <div>
            <h3 aria-live="polite" aria-atomic="true">{scenario.diagnosis}</h3>
            <p>{scenario.explanation}</p>
          </div>
          <div>
            <h3>Fix and verify</h3>
            <p>{scenario.fix}</p>
            <p><strong>Verify.</strong> {scenario.verify}</p>
          </div>
        </div>
      </StoryMotion>
    </section>
  );
}
