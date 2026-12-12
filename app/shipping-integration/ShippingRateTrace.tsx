'use client';

import { useEffect, useState } from 'react';
import { BadgeCheck, MapPin, ShoppingCart } from 'lucide-react';
import StoryMotion from '../components/StoryMotion';
import ProjectStoryCue from '../components/ProjectStoryCue';

// Invented AUD amounts and eligibility rules for the public illustration.
// These samples explain the sequence without modelling any merchant's settings.
const standardRate = 12;
const recurringRate = 8;
const freeDeliveryThreshold = 120;
const format = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' });
const money = (amount: number) => format.format(amount);

const carts = [
  { label: 'One-time cart below threshold', type: 'one-time', subtotal: 85, eligibleZone: true },
  { label: 'One-time cart at threshold', type: 'one-time', subtotal: 120, eligibleZone: true },
  { label: 'First subscription order', type: 'first', subtotal: 70, eligibleZone: true },
  { label: 'Recurring subscription order', type: 'recurring', subtotal: 140, eligibleZone: true },
  { label: 'Mixed cart', type: 'mixed', subtotal: 125, eligibleZone: true },
  { label: 'Cart outside the delivery zone', type: 'one-time', subtotal: 140, eligibleZone: false },
] as const;

const cartTypes = {
  'one-time': { title: 'One-time purchase', detail: 'Use the standard chilled rate and check the cart subtotal against the threshold.' },
  first: { title: 'First subscription cycle', detail: 'Use the first-cycle shipping offer in this example.' },
  recurring: { title: 'Recurring subscription cycle', detail: 'Use the renewal rule for this cart. Its subtotal does not determine the rate.' },
  mixed: { title: 'One-time and subscription items', detail: 'Use one chilled rate and compare the combined subtotal with the threshold.' },
};

type RateTrace = {
  steps: { title: string; detail: string }[];
  charges: { original: number; discount: number } | null;
};

function traceRate(cart: (typeof carts)[number]): RateTrace {
  if (!cart.eligibleZone) {
    return {
      steps: [{ title: 'Delivery zone blocks the rate', detail: 'This address is outside the sample chilled-delivery zone. Checkout stops here before checking order type or subtotal.' }],
      charges: null,
    };
  }

  const steps = [
    { title: 'Delivery zone is eligible', detail: 'This address can receive the example chilled-delivery service.' },
    cartTypes[cart.type],
  ];
  if (cart.type === 'first') {
    return {
      steps: [...steps, { title: 'First-cycle shipping discount', detail: 'The sample introductory offer discounts the full standard chilled rate.' }],
      charges: { original: standardRate, discount: standardRate },
    };
  }
  if (cart.type === 'recurring') {
    return {
      steps: [...steps, { title: 'Recurring subscription rate', detail: 'The renewal rule supplies its own chilled rate without an introductory discount.' }],
      charges: { original: recurringRate, discount: 0 },
    };
  }

  const qualifies = cart.subtotal >= freeDeliveryThreshold;
  return {
    steps: [...steps, {
      title: qualifies ? 'Free-delivery threshold met' : 'Below the free-delivery threshold',
      detail: qualifies
        ? `The subtotal meets the ${money(freeDeliveryThreshold)} threshold, so the full chilled rate is discounted.`
        : `The subtotal is below ${money(freeDeliveryThreshold)}, so the standard chilled rate applies.`,
    }],
    charges: { original: standardRate, discount: qualifies ? standardRate : 0 },
  };
}

const icons = [MapPin, ShoppingCart, BadgeCheck];

export default function ShippingRateTrace() {
  const [selected, setSelected] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const cart = carts[selected];
  const { steps, charges } = traceRate(cart);
  const decidingRule = steps[steps.length - 1].title;

  return (
    <section id="shipping-rate-demo" className="shipping-rate-demo" aria-labelledby="shipping-rate-demo-title">
      <h3 id="shipping-rate-demo-title">Which rule sets the checkout rate?</h3>
      <p id="shipping-rate-demo-note">Choose a sample cart to trace the decision. All carts, rates and rules in this demo are fictional.</p>
      <div className="shipping-rate-controls">
        <label htmlFor="shipping-sample-cart">Sample cart</label>
        <select id="shipping-sample-cart" value={selected} disabled={!hydrated}
          aria-describedby="shipping-rate-demo-note" onChange={event => setSelected(Number(event.target.value))}>
          {carts.map((item, index) => <option key={item.label} value={index}>{item.label}</option>)}
        </select>
        <dl className="shipping-rate-cart">
          <div><dt>Cart subtotal</dt><dd>{money(cart.subtotal)}</dd></div>
          <div><dt>Chilled-delivery zone</dt><dd>{cart.eligibleZone ? 'Inside zone' : 'Outside zone'}</dd></div>
        </dl>
      </div>
      <StoryMotion surface="project" story="shipping-cart-trace" replayLabel="Replay sample cart trace"
        selection={selected} stepDelay={0.4}>
        <div className="shipping-rate-layout">
          <ol className="shipping-rate-steps" aria-label="Eligibility checks">
            {steps.map((step, index) => {
              const Icon = icons[index];
              const decisive = index === steps.length - 1;
              return (
                <li key={index} className="jrv-project-story-step" data-story-emphasis={decisive ? '' : undefined}>
                  <ProjectStoryCue />
                  <div className="shipping-rate-step-label">
                    <Icon size={17} className="jrv-project-story-icon" aria-hidden="true" />
                    <span>{decisive ? 'Deciding rule' : 'Eligibility check'}</span>
                  </div>
                  <h4>{step.title}</h4>
                  <p>{step.detail}</p>
                </li>
              );
            })}
          </ol>
          <div className="shipping-rate-outcome" aria-live="polite" aria-atomic="true">
            <h4>Checkout rate</h4>
            <strong>{charges ? money(charges.original - charges.discount) : 'No rate available'}</strong>
            <p>{decidingRule}</p>
            {charges && (
              <dl>
                <div><dt>Original rate</dt><dd>{money(charges.original)}</dd></div>
                <div><dt>Shipping discount</dt><dd>{charges.discount ? '−' : ''}{money(charges.discount)}</dd></div>
              </dl>
            )}
          </div>
        </div>
      </StoryMotion>
    </section>
  );
}
